import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';

const PIN_KEY = 'ke_shop_pin_hash';
const BIOMETRIC_KEY = 'ke_shop_biometric_enabled';
const ATTEMPTS_KEY = 'ke_shop_failed_attempts';
const LOCK_UNTIL_KEY = 'ke_shop_lock_until';

export async function hashPin(pin: string): Promise<string> {
  return await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    pin + 'ke_shop_salt_2026'
  );
}

export async function savePin(pin: string): Promise<void> {
  const hashed = await hashPin(pin);
  await SecureStore.setItemAsync(PIN_KEY, hashed);
}

export async function verifyPin(pin: string): Promise<boolean> {
  const stored = await SecureStore.getItemAsync(PIN_KEY);
  if (!stored) return false;
  const hashed = await hashPin(pin);
  return stored === hashed;
}

export async function hasPin(): Promise<boolean> {
  const stored = await SecureStore.getItemAsync(PIN_KEY);
  return !!stored;
}

export async function setBiometricEnabled(enabled: boolean): Promise<void> {
  await SecureStore.setItemAsync(BIOMETRIC_KEY, enabled ? '1' : '0');
}

export async function isBiometricEnabled(): Promise<boolean> {
  const value = await SecureStore.getItemAsync(BIOMETRIC_KEY);
  return value === '1';
}

export async function getFailedAttempts(): Promise<number> {
  const value = await SecureStore.getItemAsync(ATTEMPTS_KEY);
  return value ? parseInt(value, 10) : 0;
}

export async function incrementFailedAttempts(): Promise<number> {
  const current = await getFailedAttempts();
  const next = current + 1;
  await SecureStore.setItemAsync(ATTEMPTS_KEY, String(next));
  return next;
}

export async function resetFailedAttempts(): Promise<void> {
  await SecureStore.deleteItemAsync(ATTEMPTS_KEY);
  await SecureStore.deleteItemAsync(LOCK_UNTIL_KEY);
}

export async function setLockUntil(timestamp: number): Promise<void> {
  await SecureStore.setItemAsync(LOCK_UNTIL_KEY, String(timestamp));
}

export async function getLockUntil(): Promise<number | null> {
  const value = await SecureStore.getItemAsync(LOCK_UNTIL_KEY);
  return value ? parseInt(value, 10) : null;
}

export async function getLockDuration(attempts: number): Promise<number> {
  if (attempts >= 10) return 5 * 60 * 1000;   
  if (attempts >= 7) return 2 * 60 * 1000;    
  if (attempts >= 5) return 30 * 1000;        
  return 0;
}