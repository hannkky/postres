import React from 'react';
import { DessertCard } from './DessertCard';

export function DessertList({ desserts, isFavorite, onToggleFavorite, loading, onSelectDessert, selectedId }) {
  if (!desserts.length) {
    return (
      <div className="empty-state">
        <p>{loading ? 'Cargando postres desde la API...' : 'No encontramos postres que coincidan con tu busqueda.'}</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {desserts.map((dessert) => (
        <DessertCard
          key={dessert.id}
          dessert={dessert}
          isFavorite={isFavorite(dessert.id)}
          onToggleFavorite={onToggleFavorite}
          onSelect={onSelectDessert}
          selected={dessert.id === selectedId}
        />
      ))}
    </div>
  );
}
