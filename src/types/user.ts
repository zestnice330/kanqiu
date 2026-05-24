export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  createdAt: string;
}

export interface UserPreferences {
  favoriteTeamIds: string[];
  favoriteCompetitionIds: string[];
  notificationEnabled: boolean;
  timezone: string;
  language: 'zh' | 'en';
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  favoriteTeamIds: [],
  favoriteCompetitionIds: [],
  notificationEnabled: true,
  timezone: 'Asia/Shanghai',
  language: 'zh',
};
