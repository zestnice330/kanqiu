import { useEffect, useRef } from 'react';
import { useMatchStore } from '@/stores/matchStore';
import { LIVE_POLL_INTERVAL } from '@/constants/theme';

export function useLiveUpdates(enabled = true) {
  const fetchLiveMatches = useMatchStore((s) => s.fetchLiveMatches);
  const liveMatches = useMatchStore((s) => s.liveMatches);

  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (!enabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = undefined;
      }
      return;
    }

    fetchLiveMatches();

    intervalRef.current = setInterval(() => {
      fetchLiveMatches();
    }, LIVE_POLL_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, fetchLiveMatches]);

  return liveMatches;
}
