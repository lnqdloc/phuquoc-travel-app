import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants';

export const tokenStorage = {
  getAccessToken: () => AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN),
  setAccessToken: (token: string) => AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token),

  getRefreshToken: () => AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN),
  setRefreshToken: (token: string) => AsyncStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, token),

  clearTokens: () =>
    AsyncStorage.multiRemove([STORAGE_KEYS.ACCESS_TOKEN, STORAGE_KEYS.REFRESH_TOKEN]),
};
