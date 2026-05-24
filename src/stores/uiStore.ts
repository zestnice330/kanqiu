import { create } from 'zustand';
import type { ToastData } from '@/components/common/Toast';
import { getStorageItem, setStorageItem } from '@/utils/storage';

interface UIState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  toasts: ToastData[];

  toggleSidebar: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addToast: (toast: Omit<ToastData, 'id'>) => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  sidebarOpen: false,
  theme: getStorageItem<'light' | 'dark'>('theme', 'light'),
  toasts: [],

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  setTheme: (theme) => {
    setStorageItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    set({ theme });
  },

  addToast: (toast) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
    set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }));
  },

  removeToast: (id) => {
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
  },
}));

// Initialize theme on load
const savedTheme = getStorageItem<'light' | 'dark'>('theme', 'light');
if (savedTheme === 'dark') {
  document.documentElement.classList.add('dark');
}
