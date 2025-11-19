import React from 'react';

import { FeaturedRecipe } from './FeaturedRecipe';

export function RecipeModal({ open, dessertId, onClose }) {
  if (!open || !dessertId) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div
        className="modal-card"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Cerrar receta">
          x
        </button>
        <FeaturedRecipe dessertId={dessertId} />
      </div>
    </div>
  );
}
