import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  StatusBar,
  Alert,
  Image,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { productRepository } from '../../src/infrastructure/database/productRepository';
import { colors } from '../../src/presentation/theme/colors';

export default function NewProductScreen() {
  const router = useRouter();
  const { mode, qrCode } = useLocalSearchParams<{ mode?: string; qrCode?: string }>();

  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [categoryId, setCategoryId] = useState('cat_perfumes');
  const [description, setDescription] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadId() {
      if (mode === 'generate' || !qrCode) {
        const nextId = await productRepository.getNextId();
        setId(nextId);
      } else {
        setId(qrCode); // quando vem do QR
      }
    }
    loadId();
  }, [mode, qrCode]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Erro', 'O nome do produto é obrigatório');
      return;
    }
    if (!salePrice || isNaN(Number(salePrice))) {
      Alert.alert('Erro', 'Preço de venda inválido');
      return;
    }
    if (!costPrice || isNaN(Number(costPrice))) {
      Alert.alert('Erro', 'Custo de aquisição inválido');
      return;
    }

    setLoading(true);
    try {
      await productRepository.create({
        id,
        qrCode: qrCode || null,
        name: name.trim(),
        salePrice: Number(salePrice),
        costPrice: Number(costPrice),
        categoryId,
        description: description.trim() || null,
        photoUri,
      });

      router.replace('/(tabs)/products');
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível guardar o produto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Novo Produto</Text>
        <Pressable onPress={handleSave} disabled={loading}>
          <Text style={styles.saveIcon}>💾</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Foto + ID */}
        <View style={styles.topRow}>
          <Pressable style={styles.photoBox} onPress={pickImage}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.photo} />
            ) : (
              <>
                <Text style={{ fontSize: 28 }}>📷</Text>
                <Text style={styles.photoText}>Adicionar{'\n'}Foto</Text>
              </>
            )}
          </Pressable>

          <View style={styles.idBox}>
            <Text style={styles.idLabel}>ID do Produto</Text>
            <View style={styles.idRow}>
              <Text style={styles.idValue}>{id}</Text>
              <Pressable>
                <Text style={styles.copyIcon}>📋</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Nome */}
        <Text style={styles.label}>Nome do Produto *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Perfume Dior Sauvage"
          placeholderTextColor="#9CA3AF"
          value={name}
          onChangeText={setName}
        />

        {/* Preços */}
        <View style={styles.priceRow}>
          <View style={styles.priceCol}>
            <Text style={styles.label}>Preço de Venda (Kz) *</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              keyboardType="numeric"
              value={salePrice}
              onChangeText={setSalePrice}
            />
          </View>
          <View style={styles.priceCol}>
            <Text style={styles.label}>Custo de Aquisição (Kz) *</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              keyboardType="numeric"
              value={costPrice}
              onChangeText={setCostPrice}
            />
          </View>
        </View>

        {/* Categoria */}
        <Text style={styles.label}>Categoria</Text>
        <Pressable style={styles.select}>
          <Text style={styles.selectText}>🧴  Perfumes</Text>
          <Text style={styles.selectArrow}>▼</Text>
        </Pressable>

        {/* Descrição */}
        <Text style={styles.label}>Descrição (opcional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Descrição do produto..."
          placeholderTextColor="#9CA3AF"
          multiline
          numberOfLines={4}
          value={description}
          onChangeText={setDescription}
        />

        {/* Botão Guardar */}
        <Pressable
          style={[styles.saveButton, loading && { opacity: 0.7 }]}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'A guardar...' : '✓  Guardar Produto'}
          </Text>
        </Pressable>
      </ScrollView>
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
  saveIcon: { fontSize: 22 },
  content: { padding: 20, paddingBottom: 40 },
  topRow: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  photoBox: {
    width: 110,
    height: 110,
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photo: { width: '100%', height: '100%', borderRadius: 16 },
  photoText: { fontSize: 12, color: colors.gray600, textAlign: 'center', marginTop: 4 },
  idBox: { flex: 1, justifyContent: 'center' },
  idLabel: { fontSize: 13, color: colors.gray600, marginBottom: 6 },
  idRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  idValue: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.gray800 },
  copyIcon: { fontSize: 18 },
  label: { fontSize: 14, fontWeight: '500', color: colors.gray800, marginBottom: 8, marginTop: 4 },
  input: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    fontSize: 15,
    color: colors.gray800,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  textArea: { height: 100, textAlignVertical: 'top', paddingTop: 12 },
  priceRow: { flexDirection: 'row', gap: 12 },
  priceCol: { flex: 1 },
  select: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  selectText: { flex: 1, fontSize: 15, color: colors.gray800 },
  selectArrow: { fontSize: 12, color: colors.gray400 },
  saveButton: {
    backgroundColor: colors.green,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  saveButtonText: { color: colors.white, fontSize: 16, fontWeight: '700' },
});