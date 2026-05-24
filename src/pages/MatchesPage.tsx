import { useEffect } from 'react';
import { useMatchStore } from '@/stores/matchStore';
import { MatchFilterBar } from '@/components/match/MatchFilterBar';
import { DateGroupedMatchList } from '@/components/match/DateGroupedMatchList';
import { ErrorState } from '@/components/common/ErrorState';

export default function MatchesPage() {
  const { matches, isLoading, error, fetchMatches } = useMatchStore();

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">赛事</h1>
      <MatchFilterBar />

      {error ? (
        <ErrorState message={error} onRetry={() => fetchMatches()} />
      ) : (
        <DateGroupedMatchList matches={matches} isLoading={isLoading} />
      )}
    </div>
  );
}
