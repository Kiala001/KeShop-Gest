import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar } from 'react-native';
import { colors } from '../../src/presentation/theme/colors';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Olá 👋</Text>
        <Text style={styles.headerTitle}>KE SHOP II</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Cards de resumo */}
        <View style={styles.row}>
          <View style={[styles.card, { backgroundColor: '#DCFCE7' }]}>
            <Text style={styles.cardLabel}>Receitas</Text>
            <Text style={styles.cardValue}>0 Kz</Text>
          </View>
          <View style={[styles.card, { backgroundColor: '#FEE2E2' }]}>
            <Text style={styles.cardLabel}>Despesas</Text>
            <Text style={styles.cardValue}>0 Kz</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.card, { backgroundColor: '#DBEAFE' }]}>
            <Text style={styles.cardLabel}>Lucro Líquido</Text>
            <Text style={styles.cardValue}>0 Kz</Text>
          </View>
          <View style={[styles.card, { backgroundColor: '#FEF3C7' }]}>
            <Text style={styles.cardLabel}>Saldo Total</Text>
            <Text style={styles.cardValue}>0 Kz</Text>
          </View>
        </View>

        {/* Encomendas */}
        <Text style={styles.sectionTitle}>Encomendas</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Pendentes</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Entregues</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Não Pagas</Text>
          </View>
        </View>

        <Text style={styles.placeholder}>
          Dashboard em construção...{'\n'}
          Aqui entrarão os gráficos e rankings.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  greeting: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 15,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '700',
    marginTop: 4,
  },
  content: {
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
  },
  cardLabel: {
    fontSize: 13,
    color: colors.gray600,
    marginBottom: 6,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.gray800,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray800,
    marginTop: 24,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray600,
    marginTop: 4,
  },
  placeholder: {
    marginTop: 40,
    textAlign: 'center',
    color: colors.gray400,
    lineHeight: 22,
  },
});