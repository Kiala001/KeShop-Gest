import React from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logo } from '../../src/presentation/components/auth/Logo';
import { colors } from '../../src/presentation/theme/colors';

// Tons usados apenas nesta tela (mockup)
const LIME = '#B8F03A';
const BG_TOP = '#0E5A2B';
const BG_MID = '#073D1D';
const BG_BOTTOM = '#03210F';
const BTN_LEFT = '#5CBF2A';
const BTN_RIGHT = '#2E9E2B';

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Fundo em degradê verde escuro (diagonal) */}
      <LinearGradient
        colors={[BG_TOP, BG_MID, BG_BOTTOM]}
        locations={[0, 0.5, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Onda decorativa */}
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
          <Path
            d="M0,34 C110,100 270,92 400,6"
            fill="none"
            stroke="url(#waveStroke)"
            strokeWidth={2}
          />
        </Svg>
      </View>

      <View style={[styles.content, { paddingTop: insets.top }]}>
        <Logo size="large" light />

        <Text style={styles.tagline}>
          Controle<Text style={styles.dot}> • </Text>Organize
          <Text style={styles.dot}> • </Text>
          <Text style={styles.taglineAccent}>Cresça</Text>
        </Text>

        <Text style={styles.subtitle}>
          A sua loja,{'\n'}sempre no controlo!
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) + 24 }]}>
        <Pressable
          onPress={() => router.push('/(auth)/create-pin')}
          style={({ pressed }) => [styles.buttonWrap, pressed && styles.buttonPressed]}
          accessibilityRole="button"
          accessibilityLabel="Começar"
        >
          <LinearGradient
            colors={[BTN_LEFT, BTN_RIGHT]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Começar</Text>
            <Text style={styles.buttonArrow}></Text>
          </LinearGradient>
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_BOTTOM,
  },
  waveWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '60%',
    height: 160,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  tagline: {
    marginTop: 12,
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    fontWeight: '500',
  },
  dot: {
    color: LIME,
    fontWeight: '700',
  },
  taglineAccent: {
    color: LIME,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 40,
    fontSize: 19,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 26,
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 24,
    gap: 22,
  },
  buttonWrap: {
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  button: {
    height: 58,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
  },
  buttonText: {
    flex: 1,
    textAlign: 'center',
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 20, // compensa a seta para centrar o texto como no mockup
  },
  buttonArrow: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '500',
  },
  about: {
    textAlign: 'center',
    color: colors.white,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});