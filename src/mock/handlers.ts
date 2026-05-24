import type { ApiResponse, PaginatedResponse, SearchResults } from '@/types/api';
import type { Match } from '@/types/match';
import type { NewsArticle } from '@/types/news';
import { getAllMatches, getMatchById, getLiveMatches, filterMatches, searchMatches, simulateLiveTick } from './matches';
import { getAllArticles, getFeaturedArticle, getArticleById, getArticlesByCategory, searchArticles } from './news';
import { mockTeams, searchTeams } from './teams';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

function delay(ms = 200 + Math.random() * 400): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function wrapResponse<T>(data: T, meta?: ApiResponse<T>['meta']): ApiResponse<T> {
  return { data, meta };
}

function wrapPaginated<T>(
  items: T[],
  page: number,
  pageSize: number,
  total: number,
): PaginatedResponse<T[]> {
  return {
    data: items,
    meta: {
      total,
      page,
      pageSize,
      hasMore: page * pageSize < total,
    },
  };
}

export const mockApi = {
  // --- Matches ---
  async getMatches(params: {
    date?: string;
    competitionId?: string;
    status?: string;
    page?: number;
    pageSize?: number;
  }): Promise<ApiResponse<Match[]>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    const page = params.page || 1;
    const pageSize = params.pageSize || 20;
    const filtered = filterMatches(params);
    return wrapPaginated(filtered, page, pageSize, filtered.length);
  },

  async getLiveMatches(): Promise<ApiResponse<Match[]>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    // Simulate live data changes
    simulateLiveTick();
    return wrapResponse(getLiveMatches());
  },

  async getMatchDetail(id: string): Promise<ApiResponse<Match>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    const match = getMatchById(id);
    if (!match) throw { code: 404, message: '未找到该比赛' };
    return wrapResponse(match);
  },

  async getMatchEvents(id: string): Promise<ApiResponse<Match['events']>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    const match = getMatchById(id);
    if (!match) throw { code: 404, message: '未找到该比赛' };
    return wrapResponse(match.events);
  },

  async getMatchStatistics(id: string): Promise<ApiResponse<Match['statistics']>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    const match = getMatchById(id);
    if (!match) throw { code: 404, message: '未找到该比赛' };
    return wrapResponse(match.statistics);
  },

  async getHeadToHead(team1Id: string, team2Id: string) {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    const match = getAllMatches().find(
      (m) =>
        (m.homeTeam.id === team1Id && m.awayTeam.id === team2Id) ||
        (m.homeTeam.id === team2Id && m.awayTeam.id === team1Id),
    );
    return wrapResponse(match?.headToHead || null);
  },

  async searchMatches(query: string): Promise<ApiResponse<Match[]>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    return wrapResponse(searchMatches(query));
  },

  // --- News ---
  async getNewsList(category?: string, page = 1, pageSize = 10): Promise<ApiResponse<NewsArticle[]>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    const result = getArticlesByCategory(category as never, page, pageSize);
    return wrapPaginated(result.articles, page, pageSize, result.articles.length * 2);
  },

  async getFeaturedNews(): Promise<ApiResponse<NewsArticle>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    return wrapResponse(getFeaturedArticle());
  },

  async getNewsDetail(id: string): Promise<ApiResponse<NewsArticle>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    const article = getArticleById(id);
    if (!article) throw { code: 404, message: '未找到该文章' };
    return wrapResponse(article);
  },

  async searchNews(query: string): Promise<ApiResponse<NewsArticle[]>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay();
    return wrapResponse(searchArticles(query));
  },

  // --- Search ---
  async search(query: string): Promise<ApiResponse<SearchResults>> {
    if (!USE_MOCK) throw new Error('Mock disabled');
    await delay(300);
    return wrapResponse({
      matches: searchMatches(query),
      teams: searchTeams(query),
      news: searchArticles(query),
    });
  },
};
