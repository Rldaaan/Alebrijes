import React, { useState, useMemo } from 'react';
import './MonumentalPage.css';

const SAMPLE_OBRAS = [
  { id: 1, title: 'Caballo', image: 'Caballo.jpg', location: 'Museo Regional', size: '4.2 m x 2.1 m', year: 2024, description: 'Obra monumental realizada con chaquiras tradicionales y base metálica.' },
  { id: 2, title: 'Buho', image: 'Buho.jpg', location: 'Centro Cultural', size: '3.0 m x 1.8 m', year: 2024, description: 'Escultura de buho decorada con motivos huicholes.' },
  { id: 3, title: 'Balon RM', image: 'balonRM.png', location: 'Parque Central', size: '3.5 m x 1.6 m', year: 2025, description: 'Representación de balon RM en gran escala con patrones geométricos.' },
  { id: 4, title: 'Oso', image: 'Oso.jpg', location: 'Parque Central', size: '6.2 m x 2.3 m', year: 2025, description: 'Escultura monumental que representa la fuerza y la presencia del oso en la cosmovisión indígena. Cubierta con patrones huicholes que simbolizan protección y conexión con la tierra.' },
  { id: 5, title: 'Panda', image: 'Panda.jpg', location: 'Hotel American', size: '3.8 m x 2.2 m', year: 2025, description: 'Pieza que fusiona técnicas tradicionales con una figura contemporánea; sus motivos y colores narran historias de armonía y equilibrio entre culturas.' },
  { id: 6, title: 'Leon', image: 'Leon.JPG', location: 'Restaurante Picolos', size: '5.1 m x 6.3 m', year: 2025, description: 'Un león estilizado que transmite poder y nobleza. Los mosaicos de chaquiras recrean energía y liderazgo, con motivos solares y geométricos.' },
  { id: 7, title: 'Jaguar', image: 'Jaguar.jpg', location: 'Museo Maya', size: '8.3 m x 3.3 m', year: 2025, description: 'Representación del jaguar como guardián y símbolo de la selva. Patrones intrincados e intensos colores resaltan su carácter mítico y feroz.' },
  { id: 8, title: 'Aguila', image: 'aguila.png', location: 'Restaurante Bocha', size: '2.2 m x 1.1 m', year: 2025, description: 'Figura alada que simboliza visión y trascendencia. Los detalles en las alas y el plumaje reflejan elementos sagrados de la cosmovisión huichol.' },
  { id: 9, title: 'Colibri', image: 'Colibri.jpg', location: 'Museo Arte', size: '2.2 m x 2.5 m', year: 2025, description: 'Obra delicada y dinámica que evoca agilidad y alegría. Sus pequeñas formas y colores brillantes celebran la vida y la conexión con la naturaleza.' },
];

export default function MonumentalPage({ obras = SAMPLE_OBRAS }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const [showOnly, setShowOnly] = useState('all');

  const filtered = useMemo(() => {
    return obras.filter(o => (showOnly === 'all' ? true : String(o.year) === showOnly));
  }, [obras, showOnly]);

  const years = useMemo(() => {
    const set = new Set(obras.map(o => o.year));
    return ['all', ...Array.from(set).sort((a,b) => b - a).map(String)];
  }, [obras]);

  function loadMore() { setVisibleCount(c => c + 6); }

  // Handler que decide si usar 'contain' según la proporción natural vs caja (aspect-ratio)
  function handleImgLoad(e) {
    const img = e.target;
    if (!img.naturalWidth || !img.naturalHeight) return;
    const naturalRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = 4 / 3; // coincide con el aspecto que usamos en CSS
    // Umbral: si la diferencia es grande, aplicamos contain para evitar recortes extremos
    const threshold = 0.28;
    if (Math.abs(naturalRatio - boxRatio) > threshold) {
      img.classList.add('contain');
    } else {
      img.classList.remove('contain');
    }
  }

  // Toggle overlay para móviles / toque (añade/quita clase en el contenedor .imgwrap)
  function toggleOverlayOnTouch(e) {
    // evitar que el click en elementos internos propague comportamientos no deseados
    const wrap = e.currentTarget;
    wrap.classList.toggle('overlay-open');
  }

  // accesibilidad: permitir toggle con teclado cuando la tarjeta tiene focus
  function onKeyDownWrap(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.currentTarget.classList.toggle('overlay-open');
    }
  }

  return (
    <div className="monumental-root">
      <header className="monumental-header">
        <h1>Obras Monumentales</h1>

        <div className="controls">
          <div className="spacer" />
          <select className="filter" value={showOnly} onChange={e => setShowOnly(e.target.value)} aria-label="Filtrar por año">
            {years.map(y => <option key={y} value={y}>{y === 'all' ? 'Todos los años' : y}</option>)}
          </select>
        </div>
      </header>

      <main>
        <section className="grid">
          {filtered.slice(0, visibleCount).map(obra => (
            <article className="card" key={obra.id}>
              <div
                className="imgwrap"
                tabIndex={0}
                aria-labelledby={`title-${obra.id}`}
                onClick={toggleOverlayOnTouch}
                onKeyDown={onKeyDownWrap}
              >
                <img
                  src={obra.image}
                  alt={obra.title}
                  loading="lazy"
                  onLoad={handleImgLoad}
                />

                {/* Overlay que aparece al hover o focus (y se fija con .overlay-open) */}
                <div className="overlay" role="region" aria-hidden="false">
                  <h4 className="overlay-title">{obra.title}</h4>
                  <dl className="overlay-ficha">
                    <dt>Ubicación</dt><dd>{obra.location}</dd>
                    <dt>Tamaño</dt><dd>{obra.size}</dd>
                    <dt>Año</dt><dd>{obra.year}</dd>
                    <dt>Descripción</dt><dd>{obra.description}</dd>
                  </dl>
                </div>
              </div>

              <div className="meta">
                <h2 id={`title-${obra.id}`} className="title">{obra.title}</h2>
                <div className="dot">•</div>
              </div>
            </article>
          ))}
        </section>

        {filtered.length === 0 && <div className="empty">No se encontraron obras.</div>}

        {visibleCount < filtered.length && (
          <div className="morewrap">
            <button className="loadmore" onClick={loadMore}>Cargar más</button>
          </div>
        )}
      </main>
    </div>
  );
}
