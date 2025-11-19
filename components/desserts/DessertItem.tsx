import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/fonts';
import type { Dessert } from '@/hooks/useDesserts';

type DessertItemProps = {
  dessert: Dessert;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export function DessertItem({ dessert, isFavorite, onToggleFavorite }: DessertItemProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: dessert.thumbnail }} style={styles.cover} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {dessert.name}
        </Text>
        <Text style={styles.meta}>ID #{dessert.id}</Text>
      </View>
      <Pressable onPress={onToggleFavorite} hitSlop={12} style={styles.heartButton}>
        <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={20} color={isFavorite ? '#FF6B81' : '#FFFFFF'} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1C1C1E',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2F2F30',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  cover: { width: '100%', height: 180 },
  content: { paddingHorizontal: 16, paddingVertical: 12 },
  name: { color: '#FFFFFF', fontFamily: fonts.semibold, fontSize: 18, marginBottom: 6 },
  meta: { color: '#9E9EA0', fontFamily: fonts.regular, fontSize: 13 },
  heartButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

