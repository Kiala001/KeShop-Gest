import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as LocalAuthentication from 'expo-local-authentication';
import { LinearGradient } from 'expo-linear-gradient';
import { PinDots } from '../../src/presentation/components/auth/PinDots';
import { NumericKeypad } from '../../src/presentation/components/auth/NumericKeypad';
import { Logo } from '../../src/presentation/components/auth/Logo';
import {
  verifyPin,
  incrementFailedAttempts,
  resetFailedAttempts,
  getFailedAttempts,
  getLockDuration,
  setLockUntil,
  getLockUntil,
  isBiometricEnabled,
} from '../../src/infrastructure/storage/pinStorage';
import { colors } from '../../src/presentation/theme/colors';

const MAX_ATTEMPTS = 5;
const LOCK_TIME_MS = 30 * 1000;

export default function UnlockScreen() {
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [biometricAvailable, setBiometricAvailable] = useState(false);

  useEffect(() => {
    checkStatus();
  }, []);

  const checkStatus = async () => {
    const lockUntil = await getLockUntil();
    if (lockUntil && Date.now() < lockUntil) {
      setLocked(true);
    }

    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    const biometricOn = await isBiometricEnabled();

    setBiometricAvailable(hasHardware && isEnrolled && biometricOn);
    setLoading(false);

    if (hasHardware && isEnrolled && biometricOn) {
      tryBiometric();
    }
  };

  const tryBiometric = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Desbloquear KE SHOP II',
      fallbackLabel: 'Usar senha',
      disableDeviceFallback: false,
    });

    if (result.success) {
      await resetFailedAttempts();
      router.replace('/(tabs)');
    }
  };

  const handlePress = (value: string) => {
    if (locked || pin.length >= 6) return;
    setError(false);
    setPin((prev) => prev + value);
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
    setError(false);
  };

  const handleSubmit = async () => {
    if (pin.length !== 6 || locked) return;

    const isValid = await verifyPin(pin);

    if (isValid) {
      await resetFailedAttempts();
      router.replace('/(tabs)');
      return;
    }

    setError(true);
    setPin('');

    const attempts = await incrementFailedAttempts();
    const duration = await getLockDuration(attempts);

    if (duration > 0) {
        const until = Date.now() + duration;
        await setLockUntil(until);
        setLocked(true);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={colors.green} />
      </View>
    );
  }

  if (locked) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.lockedContent}>
          <View style={styles.shield}>
            <Text style={{ fontSize: 48 }}>🛡️</Text>
          </View>
          <Text style={styles.lockedTitle}>Aplicação Bloqueada</Text>
          <Text style={styles.lockedSubtitle}>
            Por favor, desbloqueie para{'\n'}continuar a usar o KE SHOP.
          </Text>

          {biometricAvailable && (
            <Pressable style={styles.fingerprint} onPress={tryBiometric}>
              <Text style={{ fontSize: 64 }}>指纹</Text>
            </Pressable>
          )}

          <Pressable
            style={styles.usePinButton}
            onPress={() => {
              setLocked(false);
              setPin('');
            }}
          >
            <Text style={styles.usePinText}>Usar Senha</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // Tela normal de desbloqueio com PIN
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>
        <Logo size="medium" light />

        <View style={styles.lockIcon}>
          <Text style={{ fontSize: 28 }}>🔒</Text>
        </View>

        <Text style={styles.title}>Desbloquear Aplicação</Text>
        <Text style={styles.subtitle}>
          Digite a sua senha de 6 dígitos.
        </Text>

        <PinDots length={6} filled={pin.length} error={error} />

        {error && (
          <Text style={styles.errorText}>Senha Incorreta! Tente novamente.</Text>
        )}
      </View>

      <View style={styles.keypadContainer}>
        <NumericKeypad
          onPress={handlePress}
          onDelete={handleDelete}
          onSubmit={handleSubmit}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 24,
  },
  lockIcon: {
    marginTop: 24,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  errorText: {
    color: '#FCA5A5',
    marginTop: 8,
    fontWeight: '500',
  },
  keypadContainer: {
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  lockedContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  shield: {
    marginBottom: 24,
  },
  lockedTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 12,
  },
  lockedSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  fingerprint: {
    marginBottom: 40,
  },
  usePinButton: {
    borderWidth: 1.5,
    borderColor: colors.green,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 28,
  },
  usePinText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});