import { create } from 'zustand';
import type { Match, Team } from '@/types/match';
import type { NewsArticle } from '@/types/news';
import { searchApi } from '@/api/search';
import { getStorageItem, setStorageItem } from '@/utils/storage';

interface SearchState {
  query: string;
  results: {
    matches: Match[];
    teams: Team[];
    news: NewsArticle[];
  };
  isLoading: boolean;
  searchHistory: string[];

  setQuery: (q: string) => void;
  performSearch: (q: string) => Promise<void>;
  clearResults: () => void;
  loadHistory: () => void;
}

export const useSearchStore = create<SearchState>((set, get) => ({
  query: '',
  results: { matches: [], teams: [], news: [] },
  isLoading: false,
  searchHistory: [],

  setQuery: (q) => set({ query: q }),

  performSearch: async (q: string) => {
    if (!q.trim()) return;
    set({ isLoading: true, query: q });

    // Save to history
    const history = getStorageItem<string[]>('search_history', []);
    const newHistory = [q, ...history.filter((h) => h !== q)].slice(0, 10);
    setStorageItem('search_history', newHistory);
    set({ searchHistory: newHistory });

    try {
      const res = await searchApi.search(q);
      set({
        results: res.data as SearchState['results'],
        isLoading: false,
      });
    } catch {
      set({ isLoading: false });
    }
  },

  clearResults: () => set({ results: { matches: [], teams: [], news: [] }, query: '' }),

  loadHistory: () => {
    const history = getStorageItem<string[]>('search_history', []);
    set({ searchHistory: history });
  },
}));
