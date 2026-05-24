import { create } from 'zustand';
import type { User, UserPreferences } from '@/types/user';
import { DEFAULT_PREFERENCES } from '@/types/user';
import { getStorageItem, setStorageItem, removeStorageItem } from '@/utils/storage';
import { useUIStore } from './uiStore';

interface AuthState {
  user: User | null;
  preferences: UserPreferences;
  token: string | null;
  isAuthenticated: boolean;

  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  toggleFavoriteTeam: (teamId: string) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  loadFromStorage: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  preferences: DEFAULT_PREFERENCES,
  token: null,
  isAuthenticated: false,

  login: async (username: string, _password: string) => {
    // Mock login
    const mockUser: User = {
      id: 'user-1',
      username,
      email: `${username}@example.com`,
      avatar: '',
      createdAt: new Date().toISOString(),
    };
    const mockToken = 'mock_token_' + Date.now();

    setStorageItem('auth_token', mockToken);
    setStorageItem('auth_user', mockUser);

    set({
      user: mockUser,
      token: mockToken,
      isAuthenticated: true,
    });

    useUIStore.getState().addToast({ type: 'success', message: '登录成功' });
    return true;
  },

  register: async (username: string, email: string, _password: string) => {
    const mockUser: User = {
      id: 'user-' + Date.now(),
      username,
      email,
      avatar: '',
      createdAt: new Date().toISOString(),
    };
    const mockToken = 'mock_token_' + Date.now();

    setStorageItem('auth_token', mockToken);
    setStorageItem('auth_user', mockUser);

    set({
      user: mockUser,
      token: mockToken,
      isAuthenticated: true,
    });

    useUIStore.getState().addToast({ type: 'success', message: '注册成功' });
    return true;
  },

  logout: () => {
    removeStorageItem('auth_token');
    removeStorageItem('auth_user');

    set({
      user: null,
      token: null,
      isAuthenticated: false,
      preferences: DEFAULT_PREFERENCES,
    });

    useUIStore.getState().addToast({ type: 'info', message: '已退出登录' });
  },

  toggleFavoriteTeam: (teamId: string) => {
    const { preferences } = get();
    const { favoriteTeamIds } = preferences;
    const exists = favoriteTeamIds.includes(teamId);
    const newFavorites = exists
      ? favoriteTeamIds.filter((id) => id !== teamId)
      : [...favoriteTeamIds, teamId];

    const newPrefs = { ...preferences, favoriteTeamIds: newFavorites };
    setStorageItem('auth_preferences', newPrefs);
    set({ preferences: newPrefs });
  },

  updatePreferences: (prefs) => {
    const newPrefs = { ...get().preferences, ...prefs };
    setStorageItem('auth_preferences', newPrefs);
    set({ preferences: newPrefs });
  },

  loadFromStorage: () => {
    const token = getStorageItem<string | null>('auth_token', null);
    const user = getStorageItem<User | null>('auth_user', null);
    const preferences = getStorageItem<UserPreferences>('auth_preferences', DEFAULT_PREFERENCES);

    if (token && user) {
      set({ token, user, preferences, isAuthenticated: true });
    }
  },
}));
