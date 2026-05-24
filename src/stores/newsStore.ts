import { create } from 'zustand';
import type { NewsArticle, NewsCategory } from '@/types/news';
import { newsApi } from '@/api/news';

interface NewsState {
  articles: NewsArticle[];
  featuredArticle: NewsArticle | null;
  currentArticle: NewsArticle | null;
  selectedCategory: NewsCategory | 'ALL';
  page: number;
  hasMore: boolean;
  isLoading: boolean;
  error: string | null;

  fetchNewsList: (category?: NewsCategory | 'ALL', page?: number) => Promise<void>;
  fetchFeaturedNews: () => Promise<void>;
  fetchArticleDetail: (newsId: string) => Promise<void>;
  loadMore: () => Promise<void>;
  setCategory: (category: NewsCategory | 'ALL') => void;
}

export const useNewsStore = create<NewsState>((set, get) => ({
  articles: [],
  featuredArticle: null,
  currentArticle: null,
  selectedCategory: 'ALL',
  page: 1,
  hasMore: false,
  isLoading: false,
  error: null,

  fetchNewsList: async (category, page = 1) => {
    const cat = category ?? get().selectedCategory;
    set({ isLoading: true, error: null, selectedCategory: cat, page });
    try {
      const res = await newsApi.getNewsList(cat === 'ALL' ? undefined : cat, page);
      const data = res.data as NewsArticle[];
      set({
        articles: page === 1 ? data : [...get().articles, ...data],
        hasMore: res.meta?.hasMore ?? false,
        isLoading: false,
      });
    } catch (e: unknown) {
      const err = e as { message?: string };
      set({ error: err.message || '加载失败', isLoading: false });
    }
  },

  fetchFeaturedNews: async () => {
    try {
      const res = await newsApi.getFeaturedNews();
      set({ featuredArticle: res.data as NewsArticle });
    } catch {
      // Silently fail
    }
  },

  fetchArticleDetail: async (newsId: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await newsApi.getNewsDetail(newsId);
      set({ currentArticle: res.data as NewsArticle, isLoading: false });
    } catch (e: unknown) {
      const err = e as { message?: string };
      set({ error: err.message || '加载失败', isLoading: false });
    }
  },

  loadMore: async () => {
    const { page, hasMore, isLoading } = get();
    if (!hasMore || isLoading) return;
    await get().fetchNewsList(undefined, page + 1);
  },

  setCategory: (category) => {
    get().fetchNewsList(category, 1);
  },
}));
