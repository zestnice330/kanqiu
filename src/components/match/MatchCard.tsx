import { useNavigate } from 'react-router-dom';
import type { Match } from '@/types/match';
import { MatchStatus } from '@/types/match';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import { formatMatchTime, formatMatchDate } from '@/utils/formatDate';
import { formatScore, hasScore } from '@/utils/formatScore';
import { getStatusLabel, isLive, getStatusColor } from '@/utils/statusMapper';
import { cn } from '@/utils/cn';
import { matchDetailRoute } from '@/constants/routes';

interface MatchCardProps {
  match: Match;
  variant?: 'full' | 'compact';
}

export function MatchCard({ match, variant = 'full' }: MatchCardProps) {
  const navigate = useNavigate();
  const live = isLive(match.status);

  const statusBadge = () => {
    if (live) return <Badge variant="live">直播</Badge>;
    if (match.status === MatchStatus.FINISHED || match.status === MatchStatus.EXTRA_TIME_FINISHED || match.status === MatchStatus.PENALTIES_FINISHED)
      return <Badge variant="finished">已结束</Badge>;
    if (match.status === MatchStatus.SCHEDULED)
      return <Badge variant="scheduled">{formatMatchTime(match.kickoffTime)}</Badge>;
    return <Badge>{getStatusLabel(match.status)}</Badge>;
  };

  if (variant === 'compact') {
    return (
      <Card
        onClick={() => navigate(matchDetailRoute(match.id))}
        className="min-w-[180px] max-w-[200px]"
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-gray-500">{match.competition.shortName}</span>
          {statusBadge()}
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col items-center gap-1">
            <span className="text-lg font-bold">{match.homeTeam.shortName}</span>
          </div>
          <div className="text-center">
            {hasScore(match.score) ? (
              <span className={cn('text-lg font-bold tabular-nums', live && 'text-accent-red')}>
                {formatScore(match.score)}
              </span>
            ) : (
              <span className="text-sm text-gray-400">{formatMatchTime(match.kickoffTime)}</span>
            )}
            {live && match.minute !== undefined && (
              <p className="text-xs text-accent-red">{match.minute}'</p>
            )}
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-lg font-bold">{match.awayTeam.shortName}</span>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card onClick={() => navigate(matchDetailRoute(match.id))} className="animate-fade-in">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">{match.competition.shortName}</span>
          <span className="text-xs text-gray-400">{match.stage}</span>
        </div>
        {statusBadge()}
      </div>

      <div className="flex items-center">
        {/* Home team */}
        <div className="flex flex-1 flex-col items-center gap-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xs font-bold dark:bg-gray-700">
            {match.homeTeam.shortName}
          </div>
          <span className="text-sm font-medium">{match.homeTeam.name}</span>
        </div>

        {/* Score */}
        <div className="flex flex-col items-center px-4">
          {hasScore(match.score) ? (
            <>
              <span
                className={cn(
                  'text-2xl font-bold tabular-nums tracking-wider',
                  live && 'text-accent-red',
                )}
              >
                {formatScore(match.score)}
              </span>
              {live && match.minute !== undefined && (
                <span className="mt-0.5 text-xs font-medium text-accent-red">
                  {match.minute}'{match.extraMinute ? `+${match.extraMinute}` : ''}
                </span>
              )}
              {match.halfTimeScore && hasScore(match.halfTimeScore) && (
                <span className="text-xs text-gray-400">
                  半场 {formatScore(match.halfTimeScore)}
                </span>
              )}
            </>
          ) : (
            <>
              <span className="text-xl font-bold text-gray-400">VS</span>
              <span className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {formatMatchTime(match.kickoffTime)}
              </span>
            </>
          )}
        </div>

        {/* Away team */}
        <div className="flex flex-1 flex-col items-center gap-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xs font-bold dark:bg-gray-700">
            {match.awayTeam.shortName}
          </div>
          <span className="text-sm font-medium">{match.awayTeam.name}</span>
        </div>
      </div>

      {match.venue && (
        <p className="mt-2 text-center text-xs text-gray-400">
          {match.venue} · {match.city}
        </p>
      )}
    </Card>
  );
}
