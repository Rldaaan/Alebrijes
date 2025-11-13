import React, { useState, useMemo, useEffect } from "react";
import "./TiendaPage.css";
// 1. IMPORTAR EL HOOK DEL CARRITO
import { useCart } from './context/CartContext'; 

export default function TiendaPage() {
    // 2. EXTRAER LA FUNCIÓN addToCart
    const { addToCart } = useCart(); 

    const items = [
        { id: 1, title: "Aguila", image: "aguila.png", price: 42000, description: "Aguila decorado con chaquiras. Pieza única." },
        { id: 2, title: "Oso Mesero", image: "/Oso.JPG", price: 38000, description: "Oso mesero con detalles huicholes tradicionales." },
        { id: 3, title: "León", image: "/Leon.JPG", price: 55000, description: "León en gran formato, acabado en chaquiras." },
        { id: 4, title: "Elefante", image: "/Elefante.JPG", price: 47000, description: "Elefante trabajado en policromía y mosaico de chaquiras." },
        { id: 5, title: "Colibrí", image: "/Colibri.JPG", price: 18000, description: "Colibrí pequeño, ideal para colección." },
        { id: 6, title: "Caballo", image: "/Caballo.JPG", price: 32000, description: "Caballo con motivos geométricos y colores vibrantes." },
        { id: 7, title: "Búho", image: "/Buho.jpg", price: 21000, description: "Búho ornamentado, perfecto para interior." },
        { id: 8, title: "Bulldog", image: "/BullDog.jpg", price: 36000, description: "Bulldog estilizado con técnica tradicional." },
        { id: 9, title: "Jaguar", image: "/Jaguar.jpg", price: 62000, description: "Jaguar imponente con mosaicos intrincados." },
        { id: 10, title: "Cráneo", image: "/Cabeza.jpg", price: 15000, description: "Cráneo decorativo con colores simbólicos." },
        { id: 11, title: "Panda", image: "/Panda.jpg", price: 29000, description: "Panda contemporáneo, acabado fino." },
        { id: 12, title: "Hombre con maleta", image: "/Hombre con maleta.jpg", price: 20000, description: "Figura con narrativa y técnica mixta." },
    ];

    // filtros y UI
    const [query, setQuery] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("default");

    // UI / toast / modal
    const [toast, setToast] = useState("");
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        if (!toast) return;
        const id = setTimeout(() => setToast(""), 2000);
        return () => clearTimeout(id);
    }, [toast]);

    // 3. FUNCIÓN UNIFICADA PARA AGREGAR AL CARRITO
    function handleAddToCart(item) {
        // Objeto que se añade al contexto (siempre con cantidad 1 al agregar desde tienda)
        const itemToAdd = {
            id: item.id,
            title: item.title,
            price: item.price,
            image: item.image,
            cantidad: 1, // Siempre se añade uno desde la vista de la tienda
        };

        // Llama a la función real del contexto
        addToCart(itemToAdd); 
        
        // Muestra la notificación visual
        setToast(`Añadido: ${item.title}`);
        
        // Cierra el modal si estaba abierto
        if (selected) setSelected(null);
    }

    function clearFilters() {
        setQuery("");
        setMinPrice("");
        setMaxPrice("");
        setSortBy("default");
    }

    // Filtrado y orden memoizados
    const filtered = useMemo(() => {
        let res = items.slice();

        // búsqueda por nombre (case-insensitive)
        if (query.trim()) {
            const q = query.trim().toLowerCase();
            res = res.filter((it) => it.title.toLowerCase().includes(q) || (it.description || "").toLowerCase().includes(q));
        }

        // filtros de precio
        const min = parseFloat(minPrice);
        const max = parseFloat(maxPrice);
        if (!Number.isNaN(min)) res = res.filter((it) => it.price >= min);
        if (!Number.isNaN(max)) res = res.filter((it) => it.price <= max);

        // orden
        if (sortBy === "price-asc") res.sort((a, b) => a.price - b.price);
        else if (sortBy === "price-desc") res.sort((a, b) => b.price - a.price);
        else if (sortBy === "name-asc") res.sort((a, b) => a.title.localeCompare(b.title));
        else if (sortBy === "name-desc") res.sort((a, b) => b.title.localeCompare(a.title));

        return res;
    }, [items, query, minPrice, maxPrice, sortBy]);

    return (
        <div className="tienda-root">
            {/* FILTROS (sin título principal) */}
            <div className="tienda-filters">
                <div className="filter-row">
                    <input
                        className="filter-input"
                        type="text"
                        placeholder="Buscar producto..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        aria-label="Buscar producto"
                    />

                    <div className="price-group">
                        <input
                            className="filter-input price"
                            type="number"
                            min="0"
                            placeholder="Min precio"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            aria-label="Precio mínimo"
                        />
                        <span className="price-sep">—</span>
                        <input
                            className="filter-input price"
                            type="number"
                            min="0"
                            placeholder="Max precio"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            aria-label="Precio máximo"
                        />
                    </div>

                    <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Ordenar productos">
                        <option value="default">Orden predeterminado</option>
                        <option value="price-asc">Precio: menor → mayor</option>
                        <option value="price-desc">Precio: mayor → menor</option>
                        <option value="name-asc">Nombre A → Z</option>
                        <option value="name-desc">Nombre Z → A</option>
                    </select>

                    <button className="btn-clear" onClick={clearFilters} aria-label="Limpiar filtros">Limpiar</button>
                </div>
            </div>

            {/* GRID */}
            <main>
                <div className="tienda-grid">
                    {filtered.map((item) => (
                        <article className="tienda-card" key={item.id}>
                            <div
                                className="thumb"
                                onClick={() => setSelected(item)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") setSelected(item);
                                }}
                            >
                                <img src={item.image} alt={item.title} loading="lazy" />
                                <div className="price-badge">${item.price.toLocaleString("es-MX")}</div>

                                {/* iconos sobre la imagen (se mantienen) */}
                                <div className="hover-info">
                                    <button
                                        className="btn-icon"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // 4. LLAMAR A LA FUNCIÓN REAL AL HACER CLIC EN EL ÍCONO
                                            handleAddToCart(item); 
                                        }}
                                        title="Agregar al carrito"
                                        aria-label={`Agregar ${item.title} al carrito`}
                                    >
                                        <svg viewBox="0 0 24 24" className="icon-small">
                                            <path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.44C8.89 16.37 9.45 17 10.17 17h7.66v-2H10.9l.5-.9h6.24c.66 0 1.18-.55 1-1.2L18.1 6H7z"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className="card-meta">
                                <h3>{item.title}</h3>
                                <p className="desc">{item.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </main>

            {/* Toast */}
            {toast && <div className="toast">{toast}</div>}

            {/* Modal */}
            {selected && (
                <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
                    <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelected(null)} aria-label="Cerrar">✕</button>
                        <div className="modal-body">
                            <div className="modal-left">
                                <img src={selected.image} alt={selected.title} />
                            </div>
                            <div className="modal-right">
                                <h2>{selected.title}</h2>
                                <p className="modal-price">${selected.price.toLocaleString("es-MX")}</p>
                                <p className="modal-desc">{selected.description}</p>

                                <div className="modal-actions">
                                    <button className="btn-primary" onClick={() => { 
                                        // 5. LLAMAR A LA FUNCIÓN REAL DENTRO DEL MODAL
                                        handleAddToCart(selected); 
                                    }}>
                                        Agregar al carrito
                                    </button>
                                    <button className="btn-secondary" onClick={() => setSelected(null)}>Cerrar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
