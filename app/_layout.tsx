import { useEffect, useState } from 'react';
import { Slot, useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { hasPin } from '../src/infrastructure/storage/pinStorage';
import { initDatabase } from '../src/infrastructure/database/productRepository';
import { colors } from '../src/presentation/theme/colors';

export default function RootLayout() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await initDatabase();

        const pinExists = await hasPin();
        if (pinExists) {
          router.replace('/(auth)/unlock');
        } else {
          router.replace('/(auth)/welcome');
        }
      } catch (error) {
        console.error('Erro ao inicializar app:', error);
      } finally {
        setReady(true);
      }
    }

    prepare();
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.primary }}>
        <ActivityIndicator size="large" color={colors.green} />
      </View>
    );
  }

  return <Slot />;
}