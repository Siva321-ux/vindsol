import { Platform } from 'react-native';

/**
 * Universal Local Storage Helper (Web & Mobile Native)
 */
let AsyncStorageModule = null;

try {
  AsyncStorageModule = require('@react-native-async-storage/async-storage').default;
} catch (e) {
  // Fallback to web localStorage or in-memory map if module loading fails
}

const memoryStore = new Map();

export const storage = {
  async getItem(key) {
    if (Platform.OS === 'web') {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          return window.localStorage.getItem(key);
        }
      } catch (e) {
        console.warn('localStorage getItem error:', e);
      }
      return memoryStore.get(key) || null;
    }

    if (AsyncStorageModule) {
      try {
        return await AsyncStorageModule.getItem(key);
      } catch (e) {
        console.warn('AsyncStorage getItem error:', e);
      }
    }
    return memoryStore.get(key) || null;
  },

  async setItem(key, value) {
    if (Platform.OS === 'web') {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(key, value);
          return;
        }
      } catch (e) {
        console.warn('localStorage setItem error:', e);
      }
      memoryStore.set(key, value);
      return;
    }

    if (AsyncStorageModule) {
      try {
        await AsyncStorageModule.setItem(key, value);
        return;
      } catch (e) {
        console.warn('AsyncStorage setItem error:', e);
      }
    }
    memoryStore.set(key, value);
  },

  async removeItem(key) {
    if (Platform.OS === 'web') {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.removeItem(key);
          return;
        }
      } catch (e) {
        console.warn('localStorage removeItem error:', e);
      }
      memoryStore.delete(key);
      return;
    }

    if (AsyncStorageModule) {
      try {
        await AsyncStorageModule.removeItem(key);
        return;
      } catch (e) {
        console.warn('AsyncStorage removeItem error:', e);
      }
    }
    memoryStore.delete(key);
  },
};
