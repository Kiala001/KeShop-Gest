import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as LocalAuthentication from 'expo-local-authentication';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { setBiometricEnabled } from '../../src/infrastructure/storage/pinStorage';
import { AuthBackground } from '../../src/presentation/components/auth/AuthBackground';
import { FingerprintGlow } from '../../src/presentation/components/auth/FingerprintGlow';
import { colors } from '../../src/presentation/theme/colors';

export default function SetupBiometricScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    (async () => {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      setAvailable(hasHardware && isEnrolled);
    })();
  }, []);

  const enableBiometric = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Confirme a sua identidade',
      fallbackLabel: 'Cancelar',
    });

    if (result.success) {
      await setBiometricEnabled(true);
      router.replace('/(tabs)');
    } else {
      Alert.alert('Não foi possível ativar', 'Tente novamente ou continue sem biometria.');
    }
  };

  const skip = async () => {
    await setBiometricEnabled(false);
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <AuthBackground />

      <View style={[styles.content, { paddingTop: insets.top }]}>
        <FingerprintGlow size={110} />

        <Text style={styles.title}>Desbloqueio Rápido</Text>
        <Text style={styles.subtitle}>
          Quer ativar a impressão digital ou Face ID{'\n'}
          para desbloquear o KE SHOP II mais rapidamente?
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) + 24 }]}>
        {available ? (
          <>
            <Pressable
              onPress={enableBiometric}
              style={({ pressed }) => [styles.buttonWrap, pressed && styles.pressed]}
            >
              <LinearGradient
                colors={['#5CBF2A', '#2E9E2B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Ativar Biometria</Text>
              </LinearGradient>
            </Pressable>

            <Pressable onPress={skip} hitSlop={8}>
              <Text style={styles.skip}>Agora não</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.notAvailable}>Biometria não disponível neste dispositivo.</Text>
            <Pressable
              onPress={skip}
              style={({ pressed }) => [styles.buttonWrap, pressed && styles.pressed]}
            >
              <LinearGradient
                colors={['#5CBF2A', '#2E9E2B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Continuar</Text>
              </LinearGradient>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#03210F' },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  title: {
    marginTop: 24,
    fontSize: 28,
    fontWeight: '700',
    color: colors.white,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 14,
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(255,255,255,0.88)',
    textAlign: 'center',
  },
  footer: { paddingHorizontal: 24, gap: 20, alignItems: 'center' },
  buttonWrap: {
    width: '100%',
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  pressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  button: {
    height: 58,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: colors.white, fontSize: 18, fontWeight: '600' },
  skip: { color: colors.white, fontSize: 15, textDecorationLine: 'underline' },
  notAvailable: { color: 'rgba(255,255,255,0.75)', textAlign: 'center' },
});