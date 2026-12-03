import React from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../src/presentation/theme/colors';

export default function RegisterProductChoice() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Registar Produto</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.illustration}>
          <Text style={{ fontSize: 64 }}>📦</Text>
          <View style={styles.plusBadge}>
            <Text style={styles.plusText}>+</Text>
          </View>
        </View>

        <Text style={styles.title}>Registar Produto</Text>
        <Text style={styles.subtitle}>
          Como pretendes identificar{'\n'}o produto?
        </Text>

        {/* Options */}
        <View style={styles.options}>
          <Pressable
            style={styles.option}
            onPress={() => router.push('/(products)/new?mode=generate')}
          >
            <View style={styles.optionIcon}>
              <Text style={styles.optionIconText}>#</Text>
            </View>
            <Text style={styles.optionTitle}>Gerar ID</Text>
            <Text style={styles.optionDesc}>Criar um identificador automático</Text>
          </Pressable>

          <Pressable
            style={styles.option}
            onPress={() => router.push('/(products)/scan-qr')}
          >
            <View style={styles.optionIcon}>
              <Text style={styles.optionIconText}>▦</Text>
            </View>
            <Text style={styles.optionTitle}>QR Code</Text>
            <Text style={styles.optionDesc}>Ler um código com a câmara</Text>
          </Pressable>
        </View>

        <Pressable style={styles.cancel} onPress={() => router.back()}>
          <Text style={styles.cancelText}>✕  Cancelar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 54,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  back: {
    fontSize: 28,
    color: colors.gray600,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.gray800,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  illustration: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#DCFCE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
    position: 'relative',
  },
  plusBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.gray800,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: colors.gray600,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
  },
  options: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  option: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  optionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.green,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  optionIconText: {
    fontSize: 24,
    color: colors.white,
    fontWeight: '700',
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.gray800,
    marginBottom: 4,
  },
  optionDesc: {
    fontSize: 12,
    color: colors.gray600,
    textAlign: 'center',
  },
  cancel: {
    marginTop: 40,
    paddingVertical: 14,
  },
  cancelText: {
    fontSize: 16,
    color: colors.gray600,
  },
});