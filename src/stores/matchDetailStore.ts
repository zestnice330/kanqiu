import { create } from 'zustand';
import type { Match, MatchEvent, MatchStatistics, HeadToHeadRecord, Lineup } from '@/types/match';
import { matchesApi } from '@/api/matches';

interface MatchDetailState {
  match: Match | null;
  events: MatchEvent[];
  statistics: MatchStatistics | null;
  headToHead: HeadToHeadRecord | null;
  lineups: { home: Lineup | null; away: Lineup | null };
  activeTab: 'timeline' | 'stats' | 'h2h' | 'lineups';
  isLoading: boolean;
  error: string | null;

  fetchMatchDetail: (matchId: string) => Promise<void>;
  setActiveTab: (tab: MatchDetailState['activeTab']) => void;
  updateFromLive: (data: Partial<Match>) => void;
}

export const useMatchDetailStore = create<MatchDetailState>((set, get) => ({
  match: null,
  events: [],
  statistics: null,
  headToHead: null,
  lineups: { home: null, away: null },
  activeTab: 'timeline',
  isLoading: false,
  error: null,

  fetchMatchDetail: async (matchId: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await matchesApi.getMatchDetail(matchId);
      const match = res.data as Match;
      set({
        match,
        events: match.events || [],
        statistics: match.statistics,
        headToHead: match.headToHead,
        lineups: {
          home: match.homeLineup,
          away: match.awayLineup,
        },
        isLoading: false,
      });
    } catch (e: unknown) {
      const err = e as { message?: string };
      set({ error: err.message || '加载失败', isLoading: false });
    }
  },

  setActiveTab: (tab) => set({ activeTab: tab }),

  updateFromLive: (data) => {
    const { match } = get();
    if (!match) return;
    set({ match: { ...match, ...data } });
  },
}));
