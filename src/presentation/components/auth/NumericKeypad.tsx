import React from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  onPress: (value: string) => void;
  onDelete: () => void;
  onSubmit: () => void;
};

const ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

export function NumericKeypad({ onPress, onDelete, onSubmit }: Props) {
  const { width } = useWindowDimensions();
  const gap = 16;
  const size = Math.min(78, (width - 48 - gap * 2) / 3);

  const keyStyle = [styles.key, { width: size, height: size, borderRadius: size / 2 }];

  return (
    <View style={[styles.wrap, { gap }]}>
      {ROWS.map((row) => (
        <View key={row.join('')} style={[styles.row, { gap }]}>
          {row.map((n) => (
            <Pressable
              key={n}
              style={({ pressed }) => [keyStyle, pressed && styles.pressed]}
              onPress={() => onPress(n)}
              accessibilityRole="button"
              accessibilityLabel={n}
            >
              <Text style={styles.number}>{n}</Text>
            </Pressable>
          ))}
        </View>
      ))}

      <View style={[styles.row, { gap }]}>
        <Pressable
          style={({ pressed }) => [keyStyle, pressed && styles.pressed]}
          onPress={onDelete}
          accessibilityRole="button"
          accessibilityLabel="Apagar"
        >
          <Ionicons name="backspace-outline" size={28} color="#1F2937" />
        </Pressable>

        <Pressable
          style={({ pressed }) => [keyStyle, pressed && styles.pressed]}
          onPress={() => onPress('0')}
          accessibilityRole="button"
          accessibilityLabel="0"
        >
          <Text style={styles.number}>0</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [keyStyle, styles.submit, pressed && styles.pressed]}
          onPress={onSubmit}
          accessibilityRole="button"
          accessibilityLabel="Confirmar"
        >
          <Ionicons name="checkmark" size={32} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  key: {
    backgroundColor: '#E8ECF2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submit: {
    backgroundColor: '#0E7A2B',
  },
  pressed: {
    opacity: 0.7,
  },
  number: {
    fontSize: 30,
    fontWeight: '500',
    color: '#111827',
  },
});