import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from './context/CartContext';
import './WelcomePage.css';

const WelcomePage = () => {
  const { totalUnits } = useCart();
  // Lista de imágenes (deben estar en /public)
  const obras = [
    '/aguila.png',
    '/cabeza de toro.png',
    '/balonRM.png',

  ];

  return (
    <div className="welcome-container">
      <header className="header">
        <div className="logo-container">
          <img src="/Logo prueba.png" alt="Logo" className="logo" />
        </div>
        <nav className="nav-links">
          <ul>
            <li><Link to="/tienda">Tienda</Link></li>
            <li><Link to="/contact">Contacto</Link></li>
            <li><Link to="/about">Quiénes Somos</Link></li>
            <li><Link to="/monumental">Obras Monumentales</Link></li>
            <li><Link to="/collaborators">Colaboradores</Link></li>
          <li className="cart-item">
            <Link to="/carrito" className="cart-link" aria-label={`Carrito: ${totalUnits} ítems`}>
                    <FaShoppingCart className="cart-icon" />
                    {totalUnits > 0 && (
                        <span className="cart-badge">{totalUnits}</span>
                    )}
                </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Sección Sobre De Mi Tierra Bella */}
      <section className="about-section">
        <div className="about-content">
          {/* VIDEO IZQUIERDA */}
          <div className="about-video">
            <video controls width="100%" poster="/Perro globo.jpg">
              <source src="/DE MI TIERRA BELLA.mov" type="video/mp4" />
              Tu navegador no soporta la etiqueta de video.
            </video>
          </div>

          {/* IMAGEN + TEXTO DERECHA */}
          <div className="about-text-container">
            <img src="/Logo prueba.png" alt="Menchaca Studio" className="about-image" />
            <div className="about-text">
              <h1>Sobre De Mi Tierra Bella</h1>
              <p>
                Jose es un artista mexicano, fundador y director de Mi Tierra Bella, grupo que, en la actualidad, se constituye como el principal promotor del Arte Huichol.
              </p>
              <p>
                Impulsado por su gran pasión y su amor por el arte mexicano, invita a un grupo de artesanos huicholes y, en 2010, funda De Mi Tierra Bella, rescatando con ello, al Arte Huichol del olvido y desafortunadamente también, de su casi extinción, mediante la respetuosa difusión de la muy particular e incomparable belleza del Arte Wixárika, que prepondera, por su fantástica e intrincada aplicación y su significancia espiritual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======== DESCUBRE NUESTRAS OBRAS ======== */}
      <section className="works-section">
        <h2>Descubre nuestras obras</h2>
        <div className="works-carousel">
          {obras.map((obra, index) => (
            <div key={index} className="obra-slide">
              <img src={obra} alt={`Obra ${index + 1}`} className="obra-image" />
            </div>
          ))}
        </div>
      </section>
      {/* ======== BOTÓN DE WHATSAPP ======== */}
<a 
  href="https://wa.me/5215512345678" 
  className="whatsapp-float" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <img src="/WP ICONO.png" alt="WhatsApp" className="whatsapp-icon" />
</a>

    </div>
  );
};

export default WelcomePage;
