import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { colors } from '../../theme/colors';

interface Props {
  size?: 'large' | 'medium';
  light?: boolean;
}

export function Logo({ size = 'large', light = false }: Props) {
  const iconSize = size === 'large' ? 64 : 48;

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { width: iconSize, height: iconSize }]}>
        <Svg width={iconSize} height={iconSize} viewBox="0 0 64 64">
          {/* Carrinho simplificado */}
          <Path
            d="M12 18h6l4 24h28l6-16H26"
            stroke={light ? colors.white : colors.green}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M20 48a3 3 0 1 0 0.01 0M44 48a3 3 0 1 0 0.01 0"
            stroke={light ? colors.white : colors.green}
            strokeWidth="3"
            fill="none"
          />
          {/* Gráfico de barras */}
          <Rect x="34" y="28" width="5" height="12" rx="1" fill={light ? colors.white : colors.green} />
          <Rect x="41" y="22" width="5" height="18" rx="1" fill={light ? colors.white : colors.green} />
          <Rect x="48" y="16" width="5" height="24" rx="1" fill={light ? colors.white : colors.green} />
        </Svg>
      </View>
      <Text style={[styles.title, light && styles.titleLight, size === 'medium' && styles.titleMedium]}>
        KE SHOP II
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.5,
  },
  titleLight: {
    color: colors.white,
  },
  titleMedium: {
    fontSize: 22,
  },
});