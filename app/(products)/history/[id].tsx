import React from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { colors } from '../../../src/presentation/theme/colors';

export default function ProductHistoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Histórico do Produto</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.placeholder}>
          Histórico de vendas e atualizações{'\n'}
          do produto {id}
        </Text>
        <Text style={styles.note}>
          (Esta tela será ligada aos dados reais de vendas{'\n'}
          quando o módulo de Encomendas estiver pronto)
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 54,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: { fontSize: 28, color: colors.white },
  headerTitle: { fontSize: 17, fontWeight: '600', color: colors.white },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  placeholder: {
    fontSize: 16,
    color: colors.gray600,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 16,
  },
  note: {
    fontSize: 13,
    color: colors.gray400,
    textAlign: 'center',
    lineHeight: 20,
  },
});