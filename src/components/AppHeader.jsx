import React from 'react';

export function AppHeader({
  total,
  favorites,
  lastUpdatedLabel,
  onRemoveFavorite,
  onClearFavorites,
  onSelectFavorite,
  selectedId,
}) {
  return (
    <header className="hero">
      <div>
        <p className="eyebrow">PostreLab // Cafeteria Digital</p>
        <h1>Explora postres artesanales</h1>
        <p className="muted">
          Consultamos una API publica y mostramos {total} recetas dulces listas para que guardes tus favoritas.
          <br />
          {lastUpdatedLabel}
        </p>
      </div>
      <div className="favorites-preview">
        <div className="favorites-heading">
          <p className="muted small">Tus favoritos ({favorites.length})</p>
          {favorites.length ? (
            <button className="chip-action" onClick={onClearFavorites}>
              Limpiar todo
            </button>
          ) : null}
        </div>
        {favorites.length ? (
          <ul>
            {favorites.map((dessert) => (
              <li key={dessert.id} className={dessert.id === selectedId ? 'selected' : undefined}>
                <button
                  className="chip-pill"
                  onClick={() => onSelectFavorite(dessert.id)}
                  aria-label={`Mostrar receta de ${dessert.name}`}
                >
                  {dessert.name}
                </button>
                <button
                  className="chip-remove"
                  onClick={() => onRemoveFavorite(dessert.id)}
                  aria-label={`Eliminar ${dessert.name}`}
                >
                  x
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted small">Aun no has guardado ningun postre.</p>
        )}
      </div>
    </header>
  );
}
