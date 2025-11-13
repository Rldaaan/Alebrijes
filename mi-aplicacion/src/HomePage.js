import React, { useState } from 'react';
// La instancia de la base de datos de nuestro archivo de configuración local
import { db } from './firebase'; 
// Funciones de Firestore directamente del SDK oficial
import { collection, query, where, getDocs } from 'firebase/firestore'; 
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // 'db' la instancia de Firestore'
      const userRef = collection(db, 'usuarios'); 
      const q = query(userRef, where('username', '==', username));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        if (userData.password === password) {
          // Si las credenciales son correctas, navega
          navigate('/welcome');
        } else {
          setError('Contraseña incorrecta.');
        }
      } else {
        setError('Usuario no encontrado.');
      }
    } catch (error) {
      setError('Error al validar las credenciales. Consulta la consola.');
      console.error("Error al realizar la consulta: ", error);
    }
  };

  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleRegister}>
        <label htmlFor="username">Usuario:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <label htmlFor="password">Contraseña:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input type="submit" value="Iniciar sesión" />
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default HomePage;