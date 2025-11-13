//Parte indispensabe para el checkout y vaciar el carritoo cuando haga la compra

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
    collection, 
    addDoc, 
    getFirestore, 
    serverTimestamp as fts, 
    
} from 'firebase/firestore'; 
import { initializeApp } from "firebase/app";
import { 
    getAuth, 
    signInAnonymously, 
    signInWithCustomToken,
    onAuthStateChanged
} from "firebase/auth";

//configuración del firebasee no moverr
const firebaseConfig = { 
    apiKey : "AIzaSyD470hfKrAh4RIhGB4eOi2-EvG7JVmHQUA" , 
    authDomain : "alebrijes-web.firebaseapp.com" , 
    projectId : "alebrijes-web" , 
    storageBucket : "alebrijes-web.firebasestorage.app" , 
    messagingSenderId : "1057376986891" , 
    appId : "1:1057376986891:web:b8c451be32f62b68f6640e" //ID de la aplicación
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// 🚨 CORRECCIÓN ESLINT: Definiendo las variables globales con un fallback
// (Necesario para evitar el error 'no-undef' del compilador/linter)
const APP_ID = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
const initialAuthToken = typeof window.__initial_auth_token !== 'undefined' ? window.__initial_auth_token : null;

const serverTimestamp = fts; 


const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [lastOrder, setLastOrder] = useState(null); 
    const [userId, setUserId] = useState(null);
    const [isAuthReady, setIsAuthReady] = useState(false); 

    // Inicialización y Autenticación de Firebase 
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user) {
                // Si el usuario ya está autenticado o sea yoo
                setUserId(user.uid);
                setIsAuthReady(true);
            } else {
                try {
                    // Intento de inicio de sesión anónimo si no hay usuario
                    const userCredential = await signInAnonymously(auth);
                    setUserId(userCredential.user.uid);
                    console.log("Autenticación anónima exitosa.");
                } catch (error) {
                    console.error("Error al intentar la autenticación anónima:", error);
                    // Si falla la autenticación, seguimos sin userId pero ready.
                    setUserId('anonymous_fallback'); 
                } finally {
                    setIsAuthReady(true);
                }
            }
        });

        // por si falla el token
        if (initialAuthToken && !auth.currentUser) { 
            signInWithCustomToken(auth, initialAuthToken)
                .catch(e => console.error("Error con token inicial:", e));
        }

        return () => unsubscribe();
    }, []);

    // Función para calcular el total
    const calculateTotal = (cartItems) => {
        return cartItems.reduce((acc, item) => acc + (parseFloat(item.price) * parseInt(item.cantidad, 10)), 0);
    };

    // Aqui todo para agregar al carro ese
    const addToCart = (item) => {
        setCart(prevCart => {
            const existingItemIndex = prevCart.findIndex(i => i.id === item.id);
            
            let newCart;
            if (existingItemIndex > -1) {
                newCart = [...prevCart];
                newCart[existingItemIndex] = {
                    ...newCart[existingItemIndex],
                    cantidad: newCart[existingItemIndex].cantidad + item.cantidad
                };
            } else {
                const cantidadNumerica = parseInt(item.cantidad, 10) || 1;
                newCart = [...prevCart, { ...item, cantidad: cantidadNumerica }];
            }
            return newCart;
        });
    };

    // Aqui yase la modificacion del carritooo
    const removeItem = (itemId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== itemId));
    };

    const updateItemQuantity = (itemId, newQuantity) => {
        const quantity = Math.max(1, newQuantity); 
        
        setCart(prevCart => prevCart.map(item =>
            item.id === itemId ? { ...item, cantidad: quantity } : item
        ));
    };

    const clearCart = () => {
        setCart([]);
    };

    const clearLastOrder = () => {
        setLastOrder(null);
    };

    // Todo para el Checkout y Registro en Firestore (O sea la Tabla Pedidos del firebase) 
    const placeOrder = async () => {
        if (cart.length === 0) return null;

        // Comprobación de estado simplificada
        if (!isAuthReady) {
            console.error("Validación de orden fallida: Autenticación no lista."); 
            return null;
        }

        // 1. Crear el objeto de la orden final
        const totalAmount = calculateTotal(cart);
        const orderData = {
            // Usamos el userId que se estableció en el useEffect
            userId: userId, 
            items: cart,
            total: totalAmount,
            status: 'Pendiente',
            timestamp: serverTimestamp() 
        };

        try {
            // EL REGISTRO REAL EN FIREBASE: La ruta: /artifacts/{appId}/public/data/pedidos
            const docRef = await addDoc(collection(db, `artifacts/${APP_ID}/public/data/pedidos`), orderData);
            
            console.log("Orden registrada con éxito. Doc ID:", docRef.id);
            
            // 3. Crear el objeto final para ConfirmationPage
            const newOrder = {
                ...orderData,
                id: docRef.id,
                date: new Date().toISOString(),
            };

            // 4. Guardar la orden y vaciar el carrito
            setLastOrder(newOrder); 
            clearCart(); 
            
            return newOrder;

        } catch (error) {
            console.error("Error al registrar la orden en Firestore:", error);
            // Mostrar un mensaje de error claro al usuario
            window.alert('Error al procesar la orden. Inténtalo de nuevo. Verifica la consola (F12) para más detalles.');
            return null;
        }
    };
    
    //Operacion del calculo totall del carro 
    const totalUnits = cart.reduce((total, item) => total + item.cantidad, 0);

    const value = {
        cart,
        lastOrder, 
        addToCart,
        removeItem,
        updateItemQuantity,
        clearCart,
        placeOrder, 
        clearLastOrder, 
        totalUnits,
        isAuthReady,
        userId 
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};