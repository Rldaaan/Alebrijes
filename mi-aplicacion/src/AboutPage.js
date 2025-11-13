import React from 'react';
import './AboutPage.css'; // Importa el archivo CSS

const AboutPage = () => {
  return (
    <div className="about-container">
      {/* Primera sección: texto a la izquierda, imagen a la derecha */}
      <div className="section">
        <div className="about-text">
          <h1>EL ARTISTA</h1>
          <p>
          Ha logrado transformar la vida de cientos de familias integrantes de pueblos indígenas, en su mayoría, con quienes ha impulsado la creación de 200 obras magnas (tamaño real ó mas grandes) exhibidas en Mexico
A través de diversas técnicas que van desde el boceto y moldeado, hasta el embalaje de sus obras, ha desarrollado un proceso inédito de construcción artística colectiva que da como resultado final piezas únicas que hoy estan en galerias. 
          </p>
        </div>
        <div className="about-image">
          <img src="/Artesanias.jpg" alt="Artesanías Huichol" />
        </div>
      </div>

      {/* Segunda sección: imagen a la izquierda, texto a la derecha */}
      <div className="section">
        <div className="about-image">
          <img src="/El_Taller-pz48ej7bhgysjejm36om95efp5t133lqd3rmeklg74.jpg" alt="Artesanías Huichol" />
        </div>
        <div className="about-text">
          <h1>EL TALLER</h1>
          <p>
          En el año 2010 Jose convirtió en taller una parte de su hogar, donde recibió a las primeras familias Wixárikas llegadas de Durango y Nayarit para enseñarles a plasmar en sus obras el arte huichol, que es originario de sus pueblos, para rescatarlo y que este prevalezca. Cuando llegaban, habían hecho mucho por sobrevivir, en el taller, obtuvieron un ingreso por aprender.
En estos años, han sido ya cientos de Wixárikas quienes han aprendido y perfeccionado con el artista la técnica del arte huichol, quienes además han encontrado en esta práctica un trabajo que les permite vivir y sostener a sus familias.
          </p>
        </div>
      </div>

      {/* Tercera sección: texto a la izquierda, imagen a la derecha */}
      <div className="section">
        <div className="about-text">
          <h1>MISIÓN</h1>
          <p>
          Crear piezas artísticas de alto valor cultural a través de la fusión del arte mexicano en todas sus expresiones y el arte contemporáneo, y producirlas en diversas escalas para exhibirlas, poseerlas, obsequiarlas y obtener imágenes de ellas a los que tengan el privilegio de conocerlas.
A través de la difusión de las diversas colecciones de arte elaboradas, Menchaca Studio debe posicionarse hacia finales de esta década como el embajador de arte mexicano más importante del mundo.
          </p>
        </div>
        <div className="about-image">
          <img src="/Mision.jpg" alt="Artesanías Huichol" />
        </div>
      </div>

      {/* Cuarta sección: imagen a la izquierda, texto a la derecha */}
      <div className="section">
        <div className="about-image">
          <img src="/Vision.jpg" alt="Artesanías Huichol" />
        </div>
        <div className="about-text">
          <h1>VISIÓN</h1>
          <p>
          Que la inspiración de las obras, su belleza y su calidad, logren un reconocimiento universal hacia nuestro país por su riqueza artística, que permita mostrar a todos el talento de nuestros pueblos y el misticismo de nuestra cultura.
          </p>
        </div>
      </div>

      {/* Nueva sección: Título centrado, imagen y texto */}
      <div className="centered-section">
        <h1 className="centered-title">VISIÓN GLOBAL DE LAS COLECCIONES</h1>
        <div className="centered-image">
          <img src="/VisionGlobal.jpg" alt="Nuestra Misión" />
        </div>
        <p className="centered-text">
      Ha concebido las colecciones como parte de un todo íntimamente ligado, lo cual nos permite y obliga a sentirnos orgullosos de la riqueza cultural que tenemos, pero que sobre todo nos deja una huella que nos invita a reflexionar de la importancia de defender con todo ese orgullo y convicción nuestras tradiciones, y también de rescatar a las especies vivas que están en peligro de extinción.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
