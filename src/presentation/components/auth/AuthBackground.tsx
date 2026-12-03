import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';

// Fundo verde escuro com onda decorativa (igual ao mockup)
export function AuthBackground() {
  return (
    <>
      <LinearGradient
        colors={['#0E5A2B', '#073D1D', '#03210F']}
        locations={[0, 0.5, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.waveWrap} pointerEvents="none">
        <Svg width="100%" height="100%" viewBox="0 0 400 160" preserveAspectRatio="none">
          <Defs>
            <SvgGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#4CBB3A" stopOpacity="0.45" />
              <Stop offset="1" stopColor="#4CBB3A" stopOpacity="0" />
            </SvgGradient>
            <SvgGradient id="waveStroke" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor="#5CBF2A" stopOpacity="0.2" />
              <Stop offset="0.6" stopColor="#9BE05A" stopOpacity="0.8" />
              <Stop offset="1" stopColor="#C8F58A" stopOpacity="0.9" />
            </SvgGradient>
          </Defs>
          <Path d="M0,34 C110,100 270,92 400,6 L400,160 L0,160 Z" fill="url(#waveFill)" />
          <Path d="M0,34 C110,100 270,92 400,6" fill="none" stroke="url(#waveStroke)" strokeWidth={2} />
        </Svg>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  waveWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 90,
    height: 160,
  },
});