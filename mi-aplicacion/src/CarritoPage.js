import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import { useCart } from './context/CartContext'; 
import './CarritoPage.css';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from 'react-icons/fa';

// Los precios a pesos mexicanos
const formatPrice = (price) => {
    return price.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 0 });
};

// Componente principal del Carrito con placeOrder para proceder al pago
export default function CarritoPage() {
    const { 
        cart, 
        removeItem, 
        updateItemQuantity,
        placeOrder 
    } = useCart(); 
    const navigate = useNavigate();
    
    // mensajes de error 
    const [checkoutError, setCheckoutError] = useState(null);

    //Valores numéricos para el cálculo
    const calculateSubtotal = () => {
        return cart.reduce((acc, item) => acc + (parseFloat(item.price) * parseInt(item.cantidad, 10)), 0);
    };
    const subtotal = calculateSubtotal();

    //Aumentar o disminuir la cantidad
    const handleQuantityChange = (itemId, change) => {
        const item = cart.find(i => i.id === itemId);
        if (item) {
            const newQuantity = item.cantidad + change;
            if (newQuantity >= 1) {
                updateItemQuantity(itemId, newQuantity);
            }
        }
    };
    
    //Para el checkout interno (Firebase)
    const handleCheckout = async () => {
        setCheckoutError(null);
        if (cart.length === 0) {
            setCheckoutError("Tu carrito está vacío.");
            return;
        }

        try {
            // Llamar a placeOrder y esperar a que devuelva el objeto de la orden
            const order = await placeOrder(); 
            
            if (order) {
                //Página de confirmación si la orden fue exitosa
                navigate('/confirmacion', { 
                    state: { order: order }, 
                    replace: true
                });
            } else {
                // placeOrder devuelve null si falla por error de Firebase
                setCheckoutError("Error al procesar la orden. Verifica la consola para más detalles (F12).");
            }
        } catch (error) {
            console.error("Ocurrió un error inesperado al finalizar la compra:", error);
            setCheckoutError("Ocurrió un error inesperado al finalizar la compra.");
        }
    };

    // 🔹 NUEVO: función para pagar con PayPal
    const pagarConPayPal = async () => {
        setCheckoutError(null);

        if (cart.length === 0) {
            setCheckoutError("Tu carrito está vacío.");
            return;
        }

        const total = subtotal + 0; // envío 0 por ahora

        try {
            const response = await fetch("http://localhost:4000/api/paypal/create-order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ total }),
            });

            const data = await response.json();
            console.log("Respuesta create-order PayPal:", data);

            if (data.approvalLink) {
                // Redirige a la página de PayPal
                window.location.href = data.approvalLink;
            } else {
                setCheckoutError("No se pudo iniciar el pago con PayPal.");
            }
        } catch (error) {
            console.error("Error al conectar con PayPal:", error);
            setCheckoutError("Ocurrió un error al iniciar el pago con PayPal.");
        }
    };

    return (
        <div className="carrito-page">
            <header className="carrito-header">
                <h1>Mi Carrito de Compras</h1>
                <Link to="/tienda" className="back-link">← Seguir Comprando</Link>
            </header>

            {/* Si el carrito está vacío */}
            {cart.length === 0 ? (
                <div className="empty-cart-message">
                    <FaShoppingBag size={50} style={{ color: '#00897b', marginBottom: '20px' }} />
                    <p>Tu carrito está vacío. ¡Añade algunas obras de arte Huichol!</p>
                    <Link to="/tienda" className="btn-primary">Ir a la Tienda</Link>
                </div>
            ) : (
                <div className="carrito-content">
                    {/* LISTADO DE PRODUCTOS */}
                    <section className="carrito-items-list">
                        <h2>Productos ({cart.length})</h2>
                        {cart.map((item) => (
                            <div className="carrito-item" key={item.id}>
                                <div className="item-details">
                                    <img 
                                        src={item.image || 'https://placehold.co/100x100/A0A0A0/ffffff?text=Producto'} 
                                        alt={item.title} 
                                        className="item-image" 
                                    />
                                    <div className="item-info">
                                        <h3>{item.title}</h3>
                                        <p className="item-price-unit">{formatPrice(item.price)} c/u</p>
                                    </div>
                                </div>
                                
                                {/* Controles de Cantidad */}
                                <div className="item-controls">
                                    <div className="item-quantity-controls">
                                        <button 
                                            onClick={() => handleQuantityChange(item.id, -1)} 
                                            disabled={item.cantidad <= 1}
                                            className="btn-quantity"
                                            aria-label="Restar uno"
                                        >
                                            <FaMinus />
                                        </button>
                                        <span className="quantity-display">{item.cantidad}</span>
                                        <button 
                                            onClick={() => handleQuantityChange(item.id, 1)} 
                                            className="btn-quantity"
                                            aria-label="Sumar uno"
                                        >
                                            <FaPlus />
                                        </button>
                                    </div>

                                    <p className="item-total">{formatPrice(item.price * item.cantidad)}</p>
                                    
                                    {/* Botón de Bote de basura */}
                                    <button 
                                        onClick={() => removeItem(item.id)}
                                        className="btn-remove" 
                                        aria-label={`Eliminar ${item.title}`} 
                                        title="Eliminar ítem"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </section>
                    
                    {/* RESUMEN DEL PEDIDO */}
                    <aside className="carrito-summary">
                        <h2>Resumen del Pedido</h2>
                        <div className="summary-row">
                            <span>Subtotal:</span>
                            <strong>{formatPrice(subtotal)}</strong>
                        </div>
                        <div className="summary-row">
                            <span>Envío:</span>
                            <strong>{formatPrice(0)}</strong> {/* Por lo mientras 0 pero puede cambiar */}
                        </div>
                        <hr/>
                        <div className="summary-row total">
                            <span>Total a Pagar:</span>
                            <strong>{formatPrice(subtotal + 0)}</strong>
                        </div>
                        
                        {/* Mostrar error si existe */}
                        {checkoutError && (
                            <div style={{ color: 'red', textAlign: 'center', marginBottom: '15px' }}>
                                <p>{checkoutError}</p>
                            </div>
                        )}

                        {/* Pago interno */}
                        <button 
                            className="btn-checkout" 
                            onClick={handleCheckout} 
                            disabled={cart.length === 0}
                        >
                            Proceder al Pago
                        </button>

                        {/* 🔹 Botón PayPal */}
                        <button
                            className="btn-checkout"
                            style={{ marginTop: '10px', backgroundColor: '#ffc439', color: '#000' }}
                            onClick={pagarConPayPal}
                            disabled={cart.length === 0}
                        >
                            Pagar con PayPal
                        </button>
                    </aside>
                </div>
            )}
        </div>
    );
}
