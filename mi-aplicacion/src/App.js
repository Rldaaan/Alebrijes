import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PaypalSuccessPage from "./PaypalSuccessPage";
import PaypalCancelPage from "./PaypalCancelPage";

// Componentes de Páginas
import HomePage from './HomePage';
import WelcomePage from './WelcomePage';
import TiendaPage from './TiendaPage';
import ContactPage from './ContactPage';
import AboutPage from './AboutPage';
import MonumentalPage from './MonumentalPage';
import CollaboratorsPage from './CollaboratorsPage';
import CarritoPage from './CarritoPage'; 
import ConfirmationPage from './ConfirmationPage'; // <-- NUEVA IMPORTACIÓN

// Carrito
import { CartProvider } from './context/CartContext'; 

function App() {
	return (
		// Aplicación con el CartProvider
		<Router>
			<CartProvider>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/welcome" element={<WelcomePage />} />
					<Route path="/tienda" element={<TiendaPage />} />
					<Route path="/contact" element={<ContactPage />} />
					<Route path="/about" element={<AboutPage />} />
					<Route path="/monumental" element={<MonumentalPage />} />
					<Route path="/collaborators" element={<CollaboratorsPage />} />
                                        <Route path="/carrito" element={<CarritoPage />} />
                                        <Route path="/paypal-success" element={<PaypalSuccessPage />} />
                                        <Route path="/paypal-cancel" element={<PaypalCancelPage />} />


					
					{/* RUTAS DEL CARRITO */}
					<Route path="/carrito" element={<CarritoPage />} />
					<Route path="/confirmacion" element={<ConfirmationPage />} /> {/* <-- NUEVA RUTA */}
				</Routes>
			</CartProvider>
		</Router>
	);
}

export default App;

