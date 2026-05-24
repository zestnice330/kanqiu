export const ROUTES = {
  HOME: '/',
  MATCHES: '/matches',
  MATCH_DETAIL: '/matches/:matchId',
  NEWS: '/news',
  NEWS_DETAIL: '/news/:newsId',
  SEARCH: '/search',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
} as const;

export function matchDetailRoute(matchId: string) {
  return `/matches/${matchId}`;
}

export function newsDetailRoute(newsId: string) {
  return `/news/${newsId}`;
}
