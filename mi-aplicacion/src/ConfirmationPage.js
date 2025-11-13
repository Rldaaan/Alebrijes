import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from './context/CartContext';
import './ConfirmationPage.css';
import { FaCheckCircle, FaPrint, FaArrowLeft } from 'react-icons/fa'; 

const ConfirmationPage = () => {
    // Usamos useLocation para obtener el estado pasado desde CarritoPage
    const location = useLocation();
    const navigate = useNavigate();
    // lastOrder y clearLastOrder vienen del CartContext 
    const { lastOrder, clearLastOrder } = useCart(); 

    // Usamos la orden que se pasó por el state o la que está guardada en el contexto
    const orderData = location.state?.order || lastOrder;

    // Redirigir si no hay datos de orden (evita acceso directo a la URL)
    useEffect(() => {
        if (!orderData) {
            // Navega a la tienda si no hay datos de orden
            navigate('/tienda', { replace: true });
        }
        // Limpiar la última orden del contexto al desmontar la página
        return () => {
            clearLastOrder();
        };
    }, [orderData, navigate, clearLastOrder]);

    if (!orderData) {
        return null; // No renderizar nada mientras redirige
    }

    // Formateo de moneda a peso mex
    const formatCurrency = (amount) => {
        return `$${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
    };

    // Función para simular impresión
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="confirmation-container">
            <div className="confirmation-card">
                <FaCheckCircle className="check-icon" />
                <h1>¡Tu Pedido ha sido Confirmado!</h1>
                <p className="subtitle">Gracias por tu compra. Tu orden ha sido registrada con éxito y será procesada a la brevedad.</p>
                
                <div className="receipt-details">
                    <div className="detail-row">
                        <strong>Número de Pedido:</strong>
                        <span>{orderData.id}</span>
                    </div>
                    <div className="detail-row">
                        <strong>Fecha del Pedido:</strong>
                        <span>{new Date(orderData.date).toLocaleDateString('es-MX')}</span>
                    </div>
                    <div className="detail-row">
                        <strong>Total Pagado:</strong>
                        <span className="total-amount">{formatCurrency(orderData.total)}</span>
                    </div>
                </div>

                <hr />

                <h2>Detalle de la Compra</h2>
                <div className="receipt-items">
                    {orderData.items.map((item) => (
                        <div key={item.id} className="item-row">
                            <span className="item-title">{item.title}</span>
                            <span className="item-qty">{item.cantidad} x</span>
                            <span className="item-price">{formatCurrency(item.price)}</span>
                            <span className="item-subtotal">{formatCurrency(item.price * item.cantidad)}</span>
                        </div>
                    ))}
                </div>

                <div className="receipt-summary">
                    {/* Calculos usados de ejemplo */}
                    <div className="summary-row">
                        <span>Subtotal:</span>
                        <span>{formatCurrency(orderData.total - 1500)}</span> 
                    </div>
                    <div className="summary-row">
                        <span>Costo de Envío:</span>
                        <span>{formatCurrency(0)}</span>
                    </div>
                    <div className="summary-row final">
                        <strong>Total Final:</strong>
                        <strong>{formatCurrency(orderData.total)}</strong>
                    </div>
                </div>

                <div className="confirmation-actions">
                    <button className="btn-print" onClick={handlePrint}>
                        <FaPrint /> Imprimir Comprobante
                    </button>
                    <button className="btn-back" onClick={() => navigate('/tienda')}>
                        <FaArrowLeft /> Volver a la Tienda
                    </button>
                </div>
                
            </div>
            <p className="footer-note">Tu comprobante también fue enviado a tu correo electrónico.</p>
        </div>
    );
};

export default ConfirmationPage;