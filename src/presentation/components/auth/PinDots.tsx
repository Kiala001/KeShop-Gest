import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

type Props = {
  length?: number;
  filled: number;
  error?: boolean;
};

export function PinDots({ length = 6, filled, error = false }: Props) {
  return (
    <View style={styles.row}>
      {Array.from({ length }).map((_, i) => {
        const isFilled = i < filled;
        return (
          <View
            key={i}
            style={[
              styles.dot,
              isFilled && styles.dotFilled,
              error && styles.dotError,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 32,
    marginBottom: 36,
  },
  dot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#8A94A6',
    backgroundColor: 'transparent',
  },
  dotFilled: {
    backgroundColor: '#0E7A2B',
    borderColor: '#0E7A2B',
  },
  dotError: {
    borderColor: colors.red,
    backgroundColor: 'transparent',
  },
});