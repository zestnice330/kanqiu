export enum MatchStatus {
  SCHEDULED = 'SCHEDULED',
  FIRST_HALF = 'FIRST_HALF',
  HALFTIME = 'HALFTIME',
  SECOND_HALF = 'SECOND_HALF',
  EXTRA_TIME = 'EXTRA_TIME',
  PENALTIES = 'PENALTIES',
  FINISHED = 'FINISHED',
  EXTRA_TIME_FINISHED = 'EXTRA_TIME_FINISHED',
  PENALTIES_FINISHED = 'PENALTIES_FINISHED',
  POSTPONED = 'POSTPONED',
  CANCELLED = 'CANCELLED',
}

export enum MatchEventType {
  GOAL = 'GOAL',
  PENALTY_GOAL = 'PENALTY_GOAL',
  OWN_GOAL = 'OWN_GOAL',
  YELLOW_CARD = 'YELLOW_CARD',
  RED_CARD = 'RED_CARD',
  SUBSTITUTION = 'SUBSTITUTION',
  PENALTY_MISSED = 'PENALTY_MISSED',
}

export interface Score {
  home: number | null;
  away: number | null;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  fifaRanking: number;
  group: string;
  country: string;
}

export interface Player {
  id: string;
  name: string;
  number: number;
  position: 'GK' | 'DF' | 'MF' | 'FW';
}

export interface MatchEvent {
  id: string;
  type: MatchEventType;
  minute: number;
  extraMinute?: number;
  player: string;
  teamId: string;
  assistPlayer?: string;
  substitutionOut?: string;
  substitutionIn?: string;
}

export interface MatchStatistics {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
  offsides: { home: number; away: number };
  passes: { home: number; away: number };
  passAccuracy: { home: number; away: number };
}

export interface Lineup {
  teamId: string;
  formation: string;
  startingXI: Player[];
  substitutes: Player[];
  coach: string;
}

export interface HeadToHeadRecord {
  totalMatches: number;
  homeWins: number;
  awayWins: number;
  draws: number;
  recentMatches: MatchSummary[];
}

export interface MatchSummary {
  id: string;
  date: string;
  competition: string;
  homeTeam: string;
  awayTeam: string;
  score: Score;
}

export interface Match {
  id: string;
  competition: import('@/types/competition').Competition;
  stage: string;
  homeTeam: Team;
  awayTeam: Team;
  score: Score;
  status: MatchStatus;
  kickoffTime: string;
  minute?: number;
  extraMinute?: number;
  venue: string;
  city: string;
  attendance?: number;
  referee?: string;
  events: MatchEvent[];
  statistics: MatchStatistics;
  homeLineup: Lineup | null;
  awayLineup: Lineup | null;
  headToHead: HeadToHeadRecord | null;
  winnerId: string | null;
  halfTimeScore: Score | null;
  fullTimeScore: Score | null;
  penaltyScore: Score | null;
}
