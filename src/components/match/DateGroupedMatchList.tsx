import type { Match } from '@/types/match';
import { MatchCard } from './MatchCard';
import { MatchCardSkeleton } from './MatchCardSkeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { formatMatchDate, getMatchDateLabel } from '@/utils/formatDate';

interface DateGroupedMatchListProps {
  matches: Match[];
  isLoading: boolean;
}

function groupByDate(matches: Match[]): Map<string, Match[]> {
  const groups = new Map<string, Match[]>();
  matches.forEach((m) => {
    const label = getMatchDateLabel(m.kickoffTime);
    const existing = groups.get(label) || [];
    existing.push(m);
    groups.set(label, existing);
  });
  return groups;
}

export function DateGroupedMatchList({ matches, isLoading }: DateGroupedMatchListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <MatchCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <EmptyState
        title="暂无比赛"
        description="该日期或筛选条件下没有找到比赛数据"
      />
    );
  }

  const groups = groupByDate(matches);

  return (
    <div className="space-y-4">
      {Array.from(groups.entries()).map(([dateLabel, dateMatches]) => (
        <div key={dateLabel}>
          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-500 dark:text-gray-400">
            <span className="inline-block h-1 w-1 rounded-full bg-primary-500" />
            {formatMatchDate(dateMatches[0].kickoffTime)}
            <span className="font-normal text-gray-400">
              {dateLabel}
            </span>
          </h3>
          <div className="space-y-2">
            {dateMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
