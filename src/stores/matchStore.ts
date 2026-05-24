import { create } from 'zustand';
import type { Match } from '@/types/match';
import { MatchStatus } from '@/types/match';
import type { MatchQueryParams } from '@/types/api';
import { matchesApi } from '@/api/matches';

interface MatchState {
  matches: Match[];
  liveMatches: Match[];
  selectedDate: string;
  selectedCompetitionId: string | null;
  selectedStatus: string;
  isLoading: boolean;
  error: string | null;

  fetchMatches: (params?: MatchQueryParams) => Promise<void>;
  fetchLiveMatches: () => Promise<void>;
  setDate: (date: string) => void;
  setCompetition: (id: string | null) => void;
  setStatus: (status: string) => void;
  updateLiveScore: (matchId: string, score: { home: number; away: number }, minute: number) => void;
}

const today = new Date().toISOString().split('T')[0];

export const useMatchStore = create<MatchState>((set, get) => ({
  matches: [],
  liveMatches: [],
  selectedDate: today,
  selectedCompetitionId: null,
  selectedStatus: 'ALL',
  isLoading: false,
  error: null,

  fetchMatches: async (params?: MatchQueryParams) => {
    const state = get();
    const queryParams = {
      date: params?.date ?? state.selectedDate,
      competitionId: params?.competitionId ?? state.selectedCompetitionId ?? undefined,
      status: params?.status ?? state.selectedStatus,
      page: params?.page ?? 1,
      pageSize: params?.pageSize ?? 50,
    };

    set({ isLoading: true, error: null });
    try {
      const res = await matchesApi.getMatches(queryParams);
      set({ matches: res.data as Match[], isLoading: false });
    } catch (e: unknown) {
      const err = e as { message?: string };
      set({ error: err.message || '加载失败', isLoading: false });
    }
  },

  fetchLiveMatches: async () => {
    try {
      const res = await matchesApi.getLiveMatches();
      set({ liveMatches: res.data as Match[] });
    } catch {
      // Silently fail for live updates
    }
  },

  setDate: (date) => {
    set({ selectedDate: date });
    get().fetchMatches({ date });
  },

  setCompetition: (id) => {
    set({ selectedCompetitionId: id });
    get().fetchMatches({ competitionId: id ?? undefined });
  },

  setStatus: (status) => {
    set({ selectedStatus: status });
    get().fetchMatches({ status });
  },

  updateLiveScore: (matchId, score, minute) => {
    set((state) => ({
      liveMatches: state.liveMatches.map((m) =>
        m.id === matchId
          ? { ...m, score: { home: score.home, away: score.away }, minute }
          : m,
      ),
      matches: state.matches.map((m) =>
        m.id === matchId
          ? { ...m, score: { home: score.home, away: score.away }, minute }
          : m,
      ),
    }));
  },
}));
