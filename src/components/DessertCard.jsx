import React from 'react';

export function DessertCard({ dessert, isFavorite, onToggleFavorite, onSelect, selected }) {
  const handleSelect = () => {
    if (onSelect) onSelect(dessert.id);
  };

  return (
    <article
      className={selected ? 'dessert-card selected' : 'dessert-card'}
      role="button"
      tabIndex={0}
      onClick={handleSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleSelect();
        }
      }}
    >
      <div className="thumb">
        <img src={dessert.thumbnail} alt={dessert.name} loading="lazy" />
      </div>
      <div className="card-body">
        <h3>{dessert.name}</h3>
        <p className="muted small">ID #{dessert.id}</p>
      </div>
      <button
        className={isFavorite ? 'favorite-btn active' : 'favorite-btn'}
        onClick={(event) => {
          event.stopPropagation();
          onToggleFavorite(dessert);
        }}
      >
        {isFavorite ? 'Fav' : 'Add'}
      </button>
    </article>
  );
}
