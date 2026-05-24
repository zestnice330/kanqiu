export type NewsCategory =
  | 'MATCH_REPORT'
  | 'TRANSFER'
  | 'INJURY'
  | 'TACTICS'
  | 'INTERVIEW'
  | 'FEATURE'
  | 'BREAKING';

export const NewsCategoryLabel: Record<NewsCategory, string> = {
  MATCH_REPORT: '战报',
  TRANSFER: '转会',
  INJURY: '伤病',
  TACTICS: '战术',
  INTERVIEW: '采访',
  FEATURE: '专题',
  BREAKING: '快讯',
};

export interface Author {
  id: string;
  name: string;
  avatar: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  coverImage: string;
  author: Author;
  category: NewsCategory;
  tags: string[];
  relatedMatchId?: string;
  readCount: number;
  commentCount: number;
  publishedAt: string;
  updatedAt: string;
}
