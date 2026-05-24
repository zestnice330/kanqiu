import type { Score } from '@/types/match';

export function formatScore(score: Score): string {
  if (score.home === null || score.away === null) return 'vs';
  return `${score.home} : ${score.away}`;
}

export function hasScore(score: Score): boolean {
  return score.home !== null && score.away !== null;
}
