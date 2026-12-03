import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, StatusBar, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { productRepository } from '../../src/infrastructure/database/productRepository';
import { colors } from '../../src/presentation/theme/colors';

export default function ScanQrScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [torch, setTorch] = useState(false);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);

    const taken = await productRepository.isQrCodeTaken(data);
    if (taken) {
      Alert.alert('QR Code já utilizado', 'Este código já está associado a outro produto.', [
        { text: 'OK', onPress: () => setScanned(false) },
      ]);
      return;
    }

    router.replace({
      pathname: '/(products)/new',
      params: { mode: 'qr', qrCode: data },
    });
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permission}>
        <Text style={styles.permissionText}>
          Precisamos de permissão para usar a câmara
        </Text>
        <Pressable style={styles.permissionBtn} onPress={requestPermission}>
          <Text style={styles.permissionBtnText}>Permitir Câmara</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        enableTorch={torch}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      {/* Overlay */}
      <View style={styles.overlay}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.back}>←</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Ler QR Code</Text>
          <View style={{ width: 28 }} />
        </View>

        <Text style={styles.instruction}>
          Aponte a câmara para o{'\n'}código QR do produto
        </Text>

        {/* Frame */}
        <View style={styles.frame}>
          <View style={[styles.corner, styles.tl]} />
          <View style={[styles.corner, styles.tr]} />
          <View style={[styles.corner, styles.bl]} />
          <View style={[styles.corner, styles.br]} />
        </View>

        <Pressable style={styles.torchBtn} onPress={() => setTorch(!torch)}>
          <Text style={styles.torchText}>
            {torch ? '🔦  Desligar lanterna' : '🔦  Usar lanterna'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  permission: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.primary,
  },
  permissionText: {
    color: colors.white,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  permissionBtn: {
    backgroundColor: colors.green,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 28,
  },
  permissionBtnText: { color: colors.white, fontWeight: '600' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
    paddingBottom: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 54,
    paddingHorizontal: 20,
  },
  back: { fontSize: 28, color: colors.white },
  headerTitle: { fontSize: 17, fontWeight: '600', color: colors.white },
  instruction: {
    textAlign: 'center',
    color: colors.white,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 20,
  },
  frame: {
    width: 260,
    height: 260,
    alignSelf: 'center',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: colors.green,
  },
  tl: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4 },
  tr: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4 },
  bl: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4 },
  br: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4 },
  torchBtn: {
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 28,
  },
  torchText: { color: colors.white, fontSize: 15, fontWeight: '500' },
});