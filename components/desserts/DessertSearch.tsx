import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';

import { fonts } from '@/constants/fonts';

type DessertSearchProps = {
  query: string;
  onChangeQuery: (text: string) => void;
};

export function DessertSearch({ query, onChangeQuery }: DessertSearchProps) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color="#9E9EA0" />
      <TextInput
        style={styles.input}
        placeholder="Buscar postre o bebida dulce"
        placeholderTextColor="#6F6F72"
        value={query}
        onChangeText={onChangeQuery}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#3C3C3E',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 20,
    backgroundColor: '#1C1C1E',
    gap: 8,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontFamily: fonts.regular,
  },
});

