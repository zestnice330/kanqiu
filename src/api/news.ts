import type { NewsArticle } from '@/types/news';
import type { ApiResponse } from '@/types/api';
import { mockApi } from '@/mock/handlers';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const newsApi = {
  async getNewsList(category?: string, page?: number, pageSize?: number): Promise<ApiResponse<NewsArticle[]>> {
    if (USE_MOCK) return mockApi.getNewsList(category, page, pageSize);
    throw new Error('Real API not implemented');
  },

  async getFeaturedNews(): Promise<ApiResponse<NewsArticle>> {
    if (USE_MOCK) return mockApi.getFeaturedNews();
    throw new Error('Real API not implemented');
  },

  async getNewsDetail(id: string): Promise<ApiResponse<NewsArticle>> {
    if (USE_MOCK) return mockApi.getNewsDetail(id);
    throw new Error('Real API not implemented');
  },

  async searchNews(query: string): Promise<ApiResponse<NewsArticle[]>> {
    if (USE_MOCK) return mockApi.searchNews(query);
    throw new Error('Real API not implemented');
  },
};
