import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'postres.favoriteDesserts';

const FavoritesContext = createContext(undefined);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setFavorites(JSON.parse(raw));
    } catch (error) {
      console.warn('No se pudo leer favoritos desde localStorage:', error);
    }
  }, []);

  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.warn('No se pudo guardar favoritos en localStorage:', error);
    }
  }, [favorites]);

  const toggleFavorite = (dessert) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === dessert.id);
      return exists ? prev.filter((item) => item.id !== dessert.id) : [...prev, dessert];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const clearFavorites = () => setFavorites([]);

  const isFavorite = (id) => favorites.some((dessert) => dessert.id === id);

  const value = { favorites, toggleFavorite, removeFavorite, clearFavorites, isFavorite };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites debe usarse dentro de FavoritesProvider');
  return context;
}
