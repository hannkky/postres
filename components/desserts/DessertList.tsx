import React from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/fonts';
import type { Dessert } from '@/hooks/useDesserts';

import { DessertItem } from './DessertItem';

type DessertListProps = {
  desserts: Dessert[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (dessert: Dessert) => void;
  refreshing: boolean;
  onRefresh: () => void;
  header?: React.ReactElement | null;
  emptyMessage?: string;
};

export function DessertList({
  desserts,
  isFavorite,
  onToggleFavorite,
  refreshing,
  onRefresh,
  header,
  emptyMessage = 'Aún no hay postres para mostrar',
}: DessertListProps) {
  return (
    <FlatList
      data={desserts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <DessertItem dessert={item} onToggleFavorite={() => onToggleFavorite(item)} isFavorite={isFavorite(item.id)} />
      )}
      ListHeaderComponent={header}
      ListEmptyComponent={
        !refreshing ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>{emptyMessage}</Text>
          </View>
        ) : null
      }
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#A6FF00" />}
      contentContainerStyle={desserts.length === 0 ? styles.emptyContent : undefined}
    />
  );
}

const styles = StyleSheet.create({
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyText: {
    color: '#9E9EA0',
    fontFamily: fonts.regular,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});

