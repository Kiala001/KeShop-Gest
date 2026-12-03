import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PinDots } from '../../src/presentation/components/auth/PinDots';
import { NumericKeypad } from '../../src/presentation/components/auth/NumericKeypad';
import { ShieldLockIcon } from '../../src/presentation/components/auth/ShieldLockIcon';
import { colors } from '../../src/presentation/theme/colors';

export default function CreatePinScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [pin, setPin] = useState('');

  const handlePress = (value: string) => {
    if (pin.length < 6) {
      setPin((prev) => prev + value);
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (pin.length === 6) {
      router.push({
        pathname: '/(auth)/confirm-pin',
        params: { pin },
      });
    }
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
        <Text style={styles.title}>Criar Senha de Acesso</Text>
        <Text style={styles.description}>
          Defina uma senha de 6 dígitos{'\n'}(apenas números).
        </Text>
      </View>

      <PinDots length={6} filled={pin.length} />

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
});