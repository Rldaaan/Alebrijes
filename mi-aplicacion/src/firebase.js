import { initializeApp } from "firebase/app";
//Funcion de AUTH para autenticar al usuario
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
//funcion de FIRESTORE para la base de datos
import { getFirestore, serverTimestamp } from "firebase/firestore";

// Función para generar un ID compatible con navegadores que no soportan crypto.randomUUID
const generateFallbackId = () => {
    return 'temp-' + Math.random().toString(36).substring(2, 9) + Date.now().toString().substring(9);
};

// Función helper para acceder a variables globales de manera segura
const getGlobalVar = (name, defaultValue) => {
    return typeof window !== 'undefined' && typeof window[name] !== 'undefined' ? window[name] : defaultValue;
};

//La configuracion que me dio el firebase del codigo 
const REAL_FIREBASE_CONFIG = {
    apiKey: "AIzaSyD470hfKrAh4RIhGB4eOi2-EvG7JVmHQUA", 
    authDomain: "alebrijes-web.firebaseapp.com",
    projectId: "alebrijes-web",
    storageBucket: "alebrijes-web.firebasestorage.app",
    messagingSenderId: "1057376986891",
    appId: "1:1057376986891:web:b8c451be32f62b68f6640e"
};
const firebaseConfig = REAL_FIREBASE_CONFIG;
const initialAuthToken = getGlobalVar('__initial_auth_token', null); 

// Exportamos el ID de la aplicación para la ruta de pedidos
export const APP_ID = getGlobalVar('__app_id', 'default-app-id');

// INSTANCIAS DE FIREBASE
let app;
export let db = null; 
let auth = null; 

//pa ver si la configuración real tiene una clave API.
if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "TU_API_KEY") {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app); 
    console.log("Firebase config disponible. DB y Auth inicializados con claves reales.");
} else {
    // no inicializamos (para evitar los errores 400).
    console.error("Firebase config no inicializada. Necesitas la configuración REAL en firebase.js.");
}

/**
 * //Inicializa la autenticación del usuario (con token o anónima) y maneja el estado de forma
 * reactiva a través del onAuthStateChanged.
 * @param {function(string): void} onAuthComplete Callback que recibe el UID del usuario y se ejecuta UNA SOLA VEZ
 * cuando la autenticación inicial está lista, sea exitosa o fallida.
 */
export const initializeAuth = (onAuthComplete) => {
    if (!auth) {
        // Si no hay Auth (porque la configuración es DUMMY), usamos un ID de fallback.
        const tempUid = generateFallbackId();
        onAuthComplete(tempUid);
        return;
    }

    // Bandera para asegurar que solo llamamos a onAuthComplete una vez
    let isInitialized = false; 

    // 1. Ejecutamos la autenticación ASÍNCRONA y el LISTENER en paralelo:
    const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
            if (!isInitialized) {
                onAuthComplete(user.uid);
                isInitialized = true;
                console.log("Estado de autenticación listo (UID):", user.uid);
            }
        } else {
            if (!isInitialized) {
                onAuthComplete(generateFallbackId());
                isInitialized = true;
            }
        }
    });

    // 2. Intentamos forzar el inicio de sesión si no hay un usuario activo
    if (!auth.currentUser) {
        (async () => {
            try {
                if (initialAuthToken) {
                    await signInWithCustomToken(auth, initialAuthToken);
                } else {
                    await signInAnonymously(auth);
                }
            } catch (error) {
                if (!isInitialized) {
                    console.error("Error al iniciar sesión en initializeAuth:", error);
                    onAuthComplete(generateFallbackId());
                    isInitialized = true;
                }
            }
        })();
    } else if (!isInitialized) {
        onAuthComplete(auth.currentUser.uid);
        isInitialized = true;
    }
    
    return unsubscribe;
};

// EXPORTAMOS LAS INSTANCIAS RESTANTES (auth y serverTimestamp)
export { auth, serverTimestamp };
