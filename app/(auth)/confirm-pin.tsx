import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PinDots } from '../../src/presentation/components/auth/PinDots';
import { NumericKeypad } from '../../src/presentation/components/auth/NumericKeypad';
import { ShieldLockIcon } from '../../src/presentation/components/auth/ShieldLockIcon';
import { savePin } from '../../src/infrastructure/storage/pinStorage';
import { colors } from '../../src/presentation/theme/colors';

export default function ConfirmPinScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { pin: originalPin } = useLocalSearchParams<{ pin: string }>();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handlePress = (value: string) => {
    if (pin.length < 6) {
      setError(false);
      setPin((prev) => prev + value);
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
    setError(false);
  };

  const handleSubmit = async () => {
    if (pin.length !== 6) return;

    if (pin !== originalPin) {
      setError(true);
      setPin('');
      return;
    }

    await savePin(pin);
    router.replace('/(auth)/setup-biometric');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }]}>
      <StatusBar barStyle="dark-content" />

      <Pressable
        style={[styles.back, { top: insets.top + 8 }]}
        onPress={() => router.back()}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Voltar"
      >
        <Ionicons name="chevron-back" size={28} color="#111827" />
      </Pressable>

      <View style={styles.header}>
        <ShieldLockIcon width={64} />
        <Text style={styles.title}>Confirmar Senha</Text>
        <Text style={styles.description}>
          Digite novamente a senha{'\n'}de 6 dígitos.
        </Text>
      </View>

      <PinDots length={6} filled={pin.length} error={error} />

      {error && (
        <Text style={styles.errorText}>As senhas não coincidem</Text>
      )}

      <NumericKeypad
        onPress={handlePress}
        onDelete={handleDelete}
        onSubmit={handleSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
  },
  back: {
    position: 'absolute',
    left: 16,
    zIndex: 10,
  },
  header: {
    alignItems: 'center',
    marginTop: 24,
  },
  title: {
    marginTop: 14,
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: '#1F2937',
    textAlign: 'center',
    lineHeight: 22,
  },
  errorText: {
    textAlign: 'center',
    color: colors.red,
    marginTop: -20,
    marginBottom: 16,
    fontWeight: '500',
  },
});