import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_API_SETTINGS, STORAGE_KEYS } from '../constants';
import type { ApiSettings, AuthSession, Claim } from '../types';

export const storageService = {
  async loadAuthSession(): Promise<AuthSession | null> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.authSession);
      return raw ? (JSON.parse(raw) as AuthSession) : null;
    } catch {
      return null;
    }
  },

  async saveAuthSession(session: AuthSession): Promise<void> {
    await AsyncStorage.setItem(
      STORAGE_KEYS.authSession,
      JSON.stringify(session),
    );
  },

  async loadStoredClaims(): Promise<Claim[] | null> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.claimsList);
      return raw ? (JSON.parse(raw) as Claim[]) : null;
    } catch {
      return null;
    }
  },

  async saveStoredClaims(claims: Claim[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.claimsList, JSON.stringify(claims));
  },

  async loadApiSettings(): Promise<ApiSettings> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.apiSettings);
      if (!raw) {
        return DEFAULT_API_SETTINGS;
      }
      return {
        ...DEFAULT_API_SETTINGS,
        ...(JSON.parse(raw) as Partial<ApiSettings>),
      };
    } catch {
      return DEFAULT_API_SETTINGS;
    }
  },

  async saveApiSettings(settings: ApiSettings): Promise<void> {
    await AsyncStorage.setItem(
      STORAGE_KEYS.apiSettings,
      JSON.stringify(settings),
    );
  },

  async clearAllSessionState(): Promise<void> {
    await AsyncStorage.removeMany([
      STORAGE_KEYS.authSession,
      STORAGE_KEYS.claimsList,
      STORAGE_KEYS.apiSettings,
    ]);
  },
};
