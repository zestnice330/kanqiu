import type { Match, MatchEvent, MatchStatistics, HeadToHeadRecord } from '@/types/match';
import type { ApiResponse } from '@/types/api';
import { mockApi } from '@/mock/handlers';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const matchesApi = {
  async getMatches(params: {
    date?: string;
    competitionId?: string;
    status?: string;
    page?: number;
    pageSize?: number;
  }): Promise<ApiResponse<Match[]>> {
    if (USE_MOCK) return mockApi.getMatches(params);
    throw new Error('Real API not implemented');
  },

  async getLiveMatches(): Promise<ApiResponse<Match[]>> {
    if (USE_MOCK) return mockApi.getLiveMatches();
    throw new Error('Real API not implemented');
  },

  async getMatchDetail(id: string): Promise<ApiResponse<Match>> {
    if (USE_MOCK) return mockApi.getMatchDetail(id);
    throw new Error('Real API not implemented');
  },

  async getMatchEvents(id: string): Promise<ApiResponse<MatchEvent[]>> {
    if (USE_MOCK) return mockApi.getMatchEvents(id);
    throw new Error('Real API not implemented');
  },

  async getMatchStatistics(id: string): Promise<ApiResponse<MatchStatistics>> {
    if (USE_MOCK) return mockApi.getMatchStatistics(id);
    throw new Error('Real API not implemented');
  },

  async getHeadToHead(team1Id: string, team2Id: string): Promise<ApiResponse<HeadToHeadRecord | null>> {
    if (USE_MOCK) return mockApi.getHeadToHead(team1Id, team2Id);
    throw new Error('Real API not implemented');
  },

  async searchMatches(query: string): Promise<ApiResponse<Match[]>> {
    if (USE_MOCK) return mockApi.searchMatches(query);
    throw new Error('Real API not implemented');
  },
};
