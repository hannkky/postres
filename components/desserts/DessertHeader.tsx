import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/fonts';
import type { Dessert } from '@/hooks/useDesserts';

type DessertHeaderProps = {
  totalCount: number;
  favorites: Dessert[];
  lastUpdatedLabel?: string;
};

export function DessertHeader({ totalCount, favorites, lastUpdatedLabel }: DessertHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Explora postres artesanales</Text>
      <Text style={styles.subtitle}>
        Encontramos {totalCount} recetas dulces desde la API pública de TheMealDB.
        {'\n'}
        {lastUpdatedLabel}
      </Text>
      {favorites.length ? (
        <View>
          <Text style={styles.favoritesLabel}>Tus favoritos ({favorites.length})</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.favoritesRow}>
            {favorites.slice(0, 6).map((fav) => (
              <View key={fav.id} style={styles.favoritePill}>
                <Text numberOfLines={1} style={styles.favoriteText}>
                  {fav.name}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      ) : (
        <Text style={styles.helper}>Agrega tus postres favoritos para verlos aquí.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 12 },
  title: { color: '#FFFFFF', fontFamily: fonts.semibold, fontSize: 24, marginBottom: 6 },
  subtitle: { color: '#9E9EA0', fontFamily: fonts.regular, lineHeight: 20, marginBottom: 14 },
  favoritesLabel: { color: '#FFFFFF', fontFamily: fonts.semibold, marginBottom: 8 },
  favoritesRow: { gap: 8 },
  favoritePill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#2A2A2C',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#3C3C3E',
    maxWidth: 140,
  },
  favoriteText: { color: '#FFFFFF', fontFamily: fonts.regular },
  helper: { color: '#9E9EA0', fontFamily: fonts.regular },
});

