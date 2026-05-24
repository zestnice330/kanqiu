import type { ApiResponse, SearchResults } from '@/types/api';
import { mockApi } from '@/mock/handlers';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const searchApi = {
  async search(query: string): Promise<ApiResponse<SearchResults>> {
    if (USE_MOCK) return mockApi.search(query);
    throw new Error('Real API not implemented');
  },
};
