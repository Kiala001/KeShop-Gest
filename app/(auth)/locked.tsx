import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import * as LocalAuthentication from 'expo-local-authentication';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthBackground } from '../../src/presentation/components/auth/AuthBackground';
import { FingerprintGlow } from '../../src/presentation/components/auth/FingerprintGlow';
import { ShieldLockOutline } from '../../src/presentation/components/auth/ShieldLockOutline';
import { colors } from '../../src/presentation/theme/colors';

// Tela "Aplicação Bloqueada" (biometria) com opção de ir para o PIN
export default function LockedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);

  const authenticate = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setFailed(false);

    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Desbloquear KE SHOP II',
        cancelLabel: 'Cancelar',
        disableDeviceFallback: true, // o fallback é o nosso PIN
      });

      if (result.success) {
        router.replace('/(tabs)');
      } else {
        setFailed(true);
      }
    } finally {
      busy.current = false;
    }
  }, [router]);

  // Pede a biometria assim que a tela abre
  useEffect(() => {
    authenticate();
  }, [authenticate]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <AuthBackground />

      <View style={[styles.content, { paddingTop: insets.top + 24 }]}>
        <ShieldLockOutline width={100} />

        <Text style={styles.title}>Aplicação Bloqueada</Text>
        <Text style={styles.subtitle}>
          Por favor, desbloqueie para{'\n'}continuar a usar o KE SHOP II.
        </Text>

        <Pressable
          onPress={authenticate}
          style={styles.fingerprint}
          accessibilityRole="button"
          accessibilityLabel="Usar impressão digital"
        >
          <FingerprintGlow size={110} />
        </Pressable>

        {failed && (
          <Text style={styles.error}>
            Não foi possível autenticar. Toque no ícone para tentar novamente.
          </Text>
        )}
      </View>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) + 24 }]}>
        <Pressable
          onPress={() => router.replace('/(auth)/unlock-pin')}
          style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Usar Senha"
        >
          <Ionicons name="lock-closed" size={20} color={colors.white} />
          <Text style={styles.outlineText}>Usar Senha</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#03210F' },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  title: {
    marginTop: 28,
    fontSize: 28,
    fontWeight: '700',
    color: colors.white,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  fingerprint: { marginTop: 24 },
  error: {
    marginTop: 8,
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  footer: { paddingHorizontal: 24 },
  outlineButton: {
    height: 58,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#3DDC4F',
    backgroundColor: 'rgba(0,0,0,0.15)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  pressed: { opacity: 0.8 },
  outlineText: { color: colors.white, fontSize: 17, fontWeight: '600' },
});