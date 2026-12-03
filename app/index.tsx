import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native';
import { Redirect } from 'expo-router';

import { hasPin } from '../src/infrastructure/storage/pinStorage';
import { colors } from '../src/presentation/theme/colors';

type Destination = '/(auth)/unlock' | '/(auth)/welcome';

export default function IndexScreen() {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function checkPin() {
      try {
        const pinExists = await hasPin();

        if (mounted) {
          setDestination(
            pinExists ? '/(auth)/unlock' : '/(auth)/welcome'
          );
        }
      } catch (err) {
        console.error('Erro ao verificar PIN:', err);

        if (mounted) {
          setError(true);
        }
      }
    }

    checkPin();

    return () => {
      mounted = false;
    };
  }, []);

  if (destination) {
    return <Redirect href={destination} />;
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.green} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});