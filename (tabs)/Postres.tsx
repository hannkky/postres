import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { DessertHeader } from '@/components/desserts/DessertHeader';
import { DessertList } from '@/components/desserts/DessertList';
import { DessertSearch } from '@/components/desserts/DessertSearch';
import { fonts } from '@/constants/fonts';
import { DessertFavoritesProvider, useDessertFavorites } from '@/context/DessertFavoritesContext';
import { useDesserts } from '@/hooks/useDesserts';

function PostresScreenContent() {
  const { desserts, loading, error, refetch, metadata } = useDesserts();
  const { favorites, toggleFavorite, isFavorite, loadingFavorites } = useDessertFavorites();
  const [query, setQuery] = useState('');

  const filteredDesserts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return desserts;
    return desserts.filter((dessert) => dessert.name.toLowerCase().includes(normalizedQuery));
  }, [query, desserts]);

  const lastUpdatedLabel = metadata.lastUpdated
    ? `Actualizado ${metadata.lastUpdated.toLocaleTimeString()}`
    : 'Actualizando catálogo...';

  const listHeader = (
    <View>
      <DessertHeader totalCount={metadata.total} favorites={favorites} lastUpdatedLabel={lastUpdatedLabel} />
      <DessertSearch query={query} onChangeQuery={setQuery} />
      {(loading || loadingFavorites) && (
        <View style={styles.inlineStatus}>
          <ActivityIndicator color="#A6FF00" size="small" />
          <Text style={styles.inlineStatusText}>Sincronizando postres y favoritos…</Text>
        </View>
      )}
      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable hitSlop={8} onPress={refetch}>
            <Text style={styles.retryText}>Reintentar</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <DessertList
        desserts={filteredDesserts}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        refreshing={loading}
        onRefresh={refetch}
        header={listHeader}
        emptyMessage={query ? 'No encontramos postres que coincidan con tu búsqueda.' : undefined}
      />
    </SafeAreaView>
  );
}

export default function PostresScreen() {
  return (
    <DessertFavoritesProvider>
      <PostresScreenContent />
    </DessertFavoritesProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000000' },
  inlineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  inlineStatusText: { color: '#9E9EA0', fontFamily: fonts.regular },
  errorBox: {
    marginHorizontal: 20,
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#2F1212',
    borderWidth: 1,
    borderColor: '#703030',
  },
  errorText: { color: '#FF9DA3', fontFamily: fonts.regular, marginBottom: 6 },
  retryText: { color: '#FFFFFF', fontFamily: fonts.semibold },
});

