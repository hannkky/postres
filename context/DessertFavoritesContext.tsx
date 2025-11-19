import React, { ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import type { Dessert } from '../hooks/useDesserts';

type StorageLike = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

const memoryStore = new Map<string, string>();

const Storage: StorageLike = (() => {
  try {
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      const local = window.localStorage;
      return {
        async getItem(key) {
          return local.getItem(key);
        },
        async setItem(key, value) {
          local.setItem(key, value);
        },
        async removeItem(key) {
          local.removeItem(key);
        },
      };
    }
  } catch (error) {
    console.warn('Fallo al acceder a localStorage, usando memoria en su lugar.', error);
  }

  return {
    async getItem(key) {
      return memoryStore.has(key) ? memoryStore.get(key)! : null;
    },
    async setItem(key, value) {
      memoryStore.set(key, value);
    },
    async removeItem(key) {
      memoryStore.delete(key);
    },
  };
})();

type DessertFavoritesContextValue = {
  favorites: Dessert[];
  loadingFavorites: boolean;
  toggleFavorite: (dessert: Dessert) => void;
  isFavorite: (id: string) => boolean;
  clearFavorites: () => void;
};

const DessertFavoritesContext = createContext<DessertFavoritesContextValue | undefined>(undefined);

const STORAGE_KEY = '@fitlink.favoriteDesserts';

export function DessertFavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Dessert[]>([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await Storage.getItem(STORAGE_KEY);
        if (!mounted) return;
        if (raw) setFavorites(JSON.parse(raw));
      } catch (error) {
        console.error('Error al cargar favoritos de postres:', error);
      } finally {
        if (mounted) setLoadingFavorites(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (loadingFavorites) return;
    Storage.setItem(STORAGE_KEY, JSON.stringify(favorites)).catch((error) =>
      console.error('Error al guardar favoritos de postres:', error)
    );
  }, [favorites, loadingFavorites]);

  const toggleFavorite = useCallback((dessert: Dessert) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === dessert.id);
      if (exists) return prev.filter((fav) => fav.id !== dessert.id);
      return [...prev, dessert];
    });
  }, []);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.some((dessert) => dessert.id === id),
    [favorites]
  );

  const value = useMemo(
    () => ({ favorites, loadingFavorites, toggleFavorite, isFavorite, clearFavorites }),
    [favorites, loadingFavorites, toggleFavorite, isFavorite, clearFavorites]
  );

  return <DessertFavoritesContext.Provider value={value}>{children}</DessertFavoritesContext.Provider>;
}

export function useDessertFavorites() {
  const context = useContext(DessertFavoritesContext);
  if (!context) throw new Error('useDessertFavorites debe usarse dentro de DessertFavoritesProvider');
  return context;
}
