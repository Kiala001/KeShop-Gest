import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = { size?: number };

// Ícone de impressão digital verde com brilho
export function FingerprintGlow({ size = 120 }: Props) {
  const halo = size * 1.6;
  return (
    <View style={[styles.halo, { width: halo, height: halo, borderRadius: halo / 2 }]}>
      <View style={styles.glow}>
        <Ionicons name="finger-print" size={size} color="#22E33A" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  halo: {
    backgroundColor: 'rgba(34, 227, 58, 0.07)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    shadowColor: '#22E33A',
    shadowOpacity: 0.9,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 0 },
  },
});