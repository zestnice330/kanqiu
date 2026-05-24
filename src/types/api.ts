export interface ApiResponse<T> {
  data: T;
  meta?: {
    total: number;
    page: number;
    pageSize: number;
    hasMore?: boolean;
  };
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  meta: {
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
  };
}

export interface MatchQueryParams {
  date?: string;
  competitionId?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

export interface SearchResults {
  matches: import('@/types/match').Match[];
  teams: import('@/types/match').Team[];
  news: import('@/types/news').NewsArticle[];
}
