import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  StatusBar,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { productRepository } from '../../src/infrastructure/database/productRepository';
import { Product } from '../../src/domain/entities/Product';
import { colors } from '../../src/presentation/theme/colors';

export default function ProductDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useFocusEffect(
    useCallback(() => {
      async function load() {
        if (!id) return;
        const data = await productRepository.getById(id);
        setProduct(data);
      }
      load();
    }, [id])
  );

  if (!product) {
    return (
      <View style={styles.loading}>
        <Text>A carregar...</Text>
      </View>
    );
  }

  const profit = product.salePrice - product.costPrice;
  const formatPrice = (v: number) => v.toLocaleString('pt-AO') + ' Kz';

  const handleDeactivate = () => {
    Alert.alert(
      'Desativar Produto',
      'Tens a certeza que queres desativar este produto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Desativar',
          style: 'destructive',
          onPress: async () => {
            await productRepository.deactivate(product.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Detalhes do Produto</Text>
        <Pressable>
          <Text style={styles.menu}>⋯</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Imagem + Info principal */}
        <View style={styles.topSection}>
          {product.photoUri ? (
            <Image source={{ uri: product.photoUri }} style={styles.image} />
          ) : (
            <View style={[styles.image, styles.placeholder]}>
              <Text style={{ fontSize: 48 }}>📦</Text>
            </View>
          )}

          <View style={styles.info}>
            <Text style={styles.name}>{product.name}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {product.status === 'active' ? 'Activo' : 'Inactivo'}
              </Text>
            </View>
            <Text style={styles.idText}>ID: {product.id}</Text>
          </View>
        </View>

        {/* Preços */}
        <View style={styles.priceCards}>
          <View style={styles.priceCard}>
            <Text style={styles.priceLabel}>Preço de Venda</Text>
            <Text style={[styles.priceValue, { color: colors.green }]}>
              {formatPrice(product.salePrice)}
            </Text>
          </View>
          <View style={styles.priceCard}>
            <Text style={styles.priceLabel}>Custo de Aquisição</Text>
            <Text style={[styles.priceValue, { color: '#3B82F6' }]}>
              {formatPrice(product.costPrice)}
            </Text>
          </View>
        </View>

        {/* Lucro */}
        <View style={styles.profitCard}>
          <Text style={styles.profitIcon}>📊</Text>
          <View>
            <Text style={styles.profitLabel}>Lucro por Unidade</Text>
            <Text style={styles.profitValue}>{formatPrice(profit)}</Text>
          </View>
        </View>

        {/* Categoria e Descrição */}
        <View style={styles.meta}>
          <View style={styles.metaRow}>
            <Text style={styles.metaIcon}>🧴</Text>
            <View>
              <Text style={styles.metaLabel}>Categoria</Text>
              <Text style={styles.metaValue}>{product.categoryName || '—'}</Text>
            </View>
          </View>

          {product.description && (
            <View style={styles.metaRow}>
              <Text style={styles.metaIcon}>📝</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.metaLabel}>Descrição</Text>
                <Text style={styles.metaValue}>{product.description}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Ações */}
        <View style={styles.actions}>
          <Pressable style={[styles.actionBtn, { backgroundColor: '#DCFCE7' }]}>
            <Text style={styles.actionIcon}>✏️</Text>
            <Text style={[styles.actionText, { color: colors.green }]}>Editar</Text>
          </Pressable>

          <Pressable
            style={[styles.actionBtn, { backgroundColor: '#DBEAFE' }]}
            onPress={() => router.push(`/(products)/history/${product.id}`)}
          >
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={[styles.actionText, { color: '#3B82F6' }]}>Histórico</Text>
          </Pressable>

          <Pressable
            style={[styles.actionBtn, { backgroundColor: '#FEE2E2' }]}
            onPress={handleDeactivate}
          >
            <Text style={styles.actionIcon}>🗑️</Text>
            <Text style={[styles.actionText, { color: '#EF4444' }]}>Desativar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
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
  menu: { fontSize: 22, color: colors.white },
  content: { padding: 20 },
  topSection: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  image: { width: 110, height: 110, borderRadius: 16 },
  placeholder: {
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: { flex: 1, justifyContent: 'center' },
  name: { fontSize: 20, fontWeight: '700', color: colors.gray800, marginBottom: 8 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: { fontSize: 12, fontWeight: '600', color: colors.green },
  idText: { fontSize: 13, color: colors.gray500 },
  priceCards: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  priceCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
  },
  priceLabel: { fontSize: 13, color: colors.gray600, marginBottom: 6 },
  priceValue: { fontSize: 18, fontWeight: '700' },
  profitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    borderRadius: 16,
    padding: 16,
    gap: 14,
    marginBottom: 24,
  },
  profitIcon: { fontSize: 28 },
  profitLabel: { fontSize: 13, color: colors.gray600 },
  profitValue: { fontSize: 20, fontWeight: '700', color: colors.green },
  meta: { gap: 16, marginBottom: 32 },
  metaRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  metaIcon: { fontSize: 20, marginTop: 2 },
  metaLabel: { fontSize: 13, color: colors.gray500 },
  metaValue: { fontSize: 15, color: colors.gray800, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 10 },
  actionBtn: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 4,
  },
  actionIcon: { fontSize: 18 },
  actionText: { fontSize: 13, fontWeight: '600' },
});