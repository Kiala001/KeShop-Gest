import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Image,
  StatusBar,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { productRepository } from '../../src/infrastructure/database/productRepository';
import { Product } from '../../src/domain/entities/Product';
import { colors } from '../../src/presentation/theme/colors';

const CATEGORIES = [
  { id: 'all', name: 'Todos' },
  { id: 'perfumes', name: 'Perfumes' },
  { id: 'sapatos', name: 'Sapatos' },
  { id: 'gamer', name: 'Gamer' },
];

export default function ProductsScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const loadProducts = useCallback(async () => {
    const data = await productRepository.getAll({
      search: search || undefined,
      categoryId: selectedCategory,
    });
    setProducts(data);
  }, [search, selectedCategory]);

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [loadProducts])
  );

  const formatPrice = (value: number) =>
    value.toLocaleString('pt-AO') + ' Kz';

  const renderProduct = ({ item }: { item: Product }) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/(products)/${item.id}`)}
    >
      <View style={styles.imageContainer}>
        {item.photoUri ? (
          <Image source={{ uri: item.photoUri }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.placeholderImage]}>
            <Text style={{ fontSize: 28 }}>📦</Text>
          </View>
        )}
        {/* Coroa no primeiro produto (exemplo de destaque) */}
        {item.id === products[0]?.id && (
          <View style={styles.crown}>
            <Text style={{ fontSize: 14 }}>👑</Text>
          </View>
        )}
        <Pressable style={styles.menuButton}>
          <Text style={styles.menuDots}>⋯</Text>
        </Pressable>
      </View>

      <Text style={styles.productName} numberOfLines={2}>
        {item.name}
      </Text>
      <Text style={styles.productId}>{item.id}</Text>
      <Text style={styles.productPrice}>{formatPrice(item.salePrice)}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Produtos</Text>
        <Pressable>
          <Text style={styles.cartIcon}>🛒</Text>
        </Pressable>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Pesquisar por nome ou ID..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Categories */}
      <View style={styles.categories}>
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat.id}
            style={[
              styles.chip,
              selectedCategory === cat.id && styles.chipActive,
            ]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Text
              style={[
                styles.chipText,
                selectedCategory === cat.id && styles.chipTextActive,
              ]}
            >
              {cat.name}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Product Grid */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={renderProduct}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum produto encontrado</Text>
        }
      />

      {/* Floating Button */}
      <Pressable
        style={styles.fab}
        onPress={() => router.push('/(products)/register')}
      >
        <Text style={styles.fabText}>+  Registar Produto</Text>
      </Pressable>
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
    paddingTop: 54,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuIcon: {
    fontSize: 22,
    color: colors.white,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
  },
  cartIcon: {
    fontSize: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.gray800,
  },
  categories: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipActive: {
    backgroundColor: colors.green,
    borderColor: colors.green,
  },
  chipText: {
    fontSize: 14,
    color: colors.gray600,
    fontWeight: '500',
  },
  chipTextActive: {
    color: colors.white,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  card: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 12,
  },
  placeholderImage: {
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  crown: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#FEF3C7',
    borderRadius: 10,
    padding: 2,
  },
  menuButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    padding: 4,
  },
  menuDots: {
    fontSize: 18,
    color: colors.gray600,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray800,
    marginBottom: 2,
  },
  productId: {
    fontSize: 12,
    color: colors.gray400,
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.green,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: colors.green,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.green,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  fabText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  empty: {
    textAlign: 'center',
    marginTop: 60,
    color: colors.gray400,
    fontSize: 15,
  },
});