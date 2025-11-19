import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import { AppHeader } from './components/AppHeader';
import { SearchBar } from './components/SearchBar';
import { DessertList } from './components/DessertList';
import { RecipeModal } from './components/RecipeModal';
import { FavoritesProvider, useFavorites } from './context/FavoritesContext';
import { useDesserts } from './hooks/useDesserts';

function AppContent() {
  const { desserts, loading, error, refetch, metadata } = useDesserts();
  const { favorites, toggleFavorite, removeFavorite, clearFavorites, isFavorite } = useFavorites();
  const [query, setQuery] = useState('');
  const [selectedDessertId, setSelectedDessertId] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const filteredDesserts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return desserts;
    return desserts.filter((dessert) => dessert.name.toLowerCase().includes(normalized));
  }, [query, desserts]);

  const lastUpdatedLabel = metadata.lastUpdated
    ? `Actualizado a las ${metadata.lastUpdated.toLocaleTimeString()}`
    : 'Cargando catalogo...';

  useEffect(() => {
    if (!selectedDessertId) return;
    const exists =
      favorites.some((dessert) => dessert.id === selectedDessertId) ||
      desserts.some((dessert) => dessert.id === selectedDessertId);
    if (!exists) {
      setSelectedDessertId(null);
      setModalOpen(false);
    }
  }, [favorites, desserts, selectedDessertId]);

  const selectDessert = (dessertId) => {
    setSelectedDessertId(dessertId);
    setModalOpen(true);
  };

  const handleRemoveFavorite = (id) => {
    removeFavorite(id);
    setSelectedDessertId((prev) => {
      if (prev === id) {
        setModalOpen(false);
        return null;
      }
      return prev;
    });
  };

  const handleClearFavorites = () => {
    clearFavorites();
    setSelectedDessertId(null);
    setModalOpen(false);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedDessertId(null);
  };

  return (
    <div className="app-shell">
      <AppHeader
        total={metadata.total}
        favorites={favorites}
        lastUpdatedLabel={lastUpdatedLabel}
        onRemoveFavorite={handleRemoveFavorite}
        onClearFavorites={handleClearFavorites}
        onSelectFavorite={selectDessert}
        selectedId={selectedDessertId}
      />
      <SearchBar value={query} onChange={setQuery} />
      <div className="status-row" style={{ justifyContent: 'space-between' }}>
        <span>{loading ? 'Sincronizando postres...' : `${filteredDesserts.length} resultados`}</span>
        <button className="cta" onClick={refetch} disabled={loading}>
          Recargar
        </button>
      </div>
      {error ? <div className="error-box">{error}</div> : null}
      <DessertList
        desserts={filteredDesserts}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        loading={loading}
        onSelectDessert={selectDessert}
        selectedId={selectedDessertId}
      />
      <RecipeModal open={isModalOpen} dessertId={selectedDessertId} onClose={closeModal} />
    </div>
  );
}

function App() {
  return (
    <FavoritesProvider>
      <AppContent />
    </FavoritesProvider>
  );
}

export default App;
