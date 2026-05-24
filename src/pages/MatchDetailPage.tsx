import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMatchDetailStore } from '@/stores/matchDetailStore';
import { useAuthStore } from '@/stores/authStore';
import { LiveIndicator } from '@/components/match/LiveIndicator';
import { ScoreDisplay } from '@/components/match/ScoreDisplay';
import { MatchTimeline } from '@/components/match/MatchTimeline';
import { MatchStats } from '@/components/match/MatchStats';
import { HeadToHead } from '@/components/match/HeadToHead';
import { LineupDisplay } from '@/components/match/LineupDisplay';
import { MatchQuickStats } from '@/components/match/MatchQuickStats';
import { Badge } from '@/components/common/Badge';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { isLive, getStatusLabel } from '@/utils/statusMapper';
import { cn } from '@/utils/cn';

const tabs = [
  { key: 'timeline' as const, label: '时间线' },
  { key: 'stats' as const, label: '数据统计' },
  { key: 'h2h' as const, label: '历史交锋' },
  { key: 'lineups' as const, label: '阵容' },
];

export default function MatchDetailPage() {
  const { matchId } = useParams<{ matchId: string }>();
  const navigate = useNavigate();
  const { match, events, statistics, headToHead, lineups, activeTab, isLoading, error, fetchMatchDetail, setActiveTab } =
    useMatchDetailStore();
  const { isAuthenticated, preferences, toggleFavoriteTeam } = useAuthStore();

  useEffect(() => {
    if (matchId) fetchMatchDetail(matchId);
  }, [matchId, fetchMatchDetail]);

  if (isLoading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={() => matchId && fetchMatchDetail(matchId)} />;
  if (!match) return <ErrorState message="未找到该比赛" />;

  const live = isLive(match.status);
  const isFavorite = match.homeTeam.id && preferences.favoriteTeamIds.includes(match.homeTeam.id) ||
    match.awayTeam.id && preferences.favoriteTeamIds.includes(match.awayTeam.id);

  return (
    <div className="animate-fade-in">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-3 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        返回
      </button>

      {/* Match header */}
      <div className="card mb-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">{match.competition.shortName}</span>
            <span className="text-xs text-gray-400">{match.stage}</span>
          </div>
          <div className="flex items-center gap-2">
            {live && <LiveIndicator minute={match.minute} extraMinute={match.extraMinute} />}
            {!live && <Badge variant={match.status === 'FINISHED' ? 'finished' : 'scheduled'}>{getStatusLabel(match.status)}</Badge>}
            {isAuthenticated && (
              <button
                onClick={() => {
                  toggleFavoriteTeam(match.homeTeam.id);
                  toggleFavoriteTeam(match.awayTeam.id);
                }}
                className={cn('text-lg transition-colors', isFavorite ? 'text-accent-yellow' : 'text-gray-300')}
              >
                {isFavorite ? '★' : '☆'}
              </button>
            )}
          </div>
        </div>

        {/* Teams and score */}
        <div className="flex items-center justify-center gap-6 py-4">
          <div className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-sm font-bold dark:bg-gray-700">
              {match.homeTeam.shortName}
            </div>
            <h2 className="text-center text-lg font-bold">{match.homeTeam.name}</h2>
          </div>

          <div className="text-center">
            <ScoreDisplay score={match.score} isLive={live} />
            {match.halfTimeScore && (
              <p className="mt-1 text-xs text-gray-400">
                半场 {match.halfTimeScore.home}:{match.halfTimeScore.away}
              </p>
            )}
            {match.penaltyScore && (
              <p className="mt-1 text-xs text-gray-400">
                点球 {match.penaltyScore.home}:{match.penaltyScore.away}
              </p>
            )}
          </div>

          <div className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-sm font-bold dark:bg-gray-700">
              {match.awayTeam.shortName}
            </div>
            <h2 className="text-center text-lg font-bold">{match.awayTeam.name}</h2>
          </div>
        </div>

        {/* Quick stats */}
        <MatchQuickStats stats={match.statistics} />

        <p className="mt-3 text-center text-xs text-gray-400">
          {match.venue} · {match.city}
          {match.referee && ` · 主裁判: ${match.referee}`}
          {match.attendance && ` · 观众: ${match.attendance.toLocaleString()}`}
        </p>
      </div>

      {/* Tab bar */}
      <div className="mb-4 flex rounded-lg bg-gray-100 p-1 dark:bg-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'flex-1 rounded-md py-2 text-sm font-medium transition-colors',
              activeTab === tab.key
                ? 'bg-white text-primary-500 shadow-sm dark:bg-gray-600 dark:text-primary-400'
                : 'text-gray-500 dark:text-gray-400',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="card min-h-[200px]">
        {activeTab === 'timeline' && (
          <MatchTimeline
            events={events}
            homeTeamId={match.homeTeam.id}
            homeTeamName={match.homeTeam.name}
            awayTeamName={match.awayTeam.name}
          />
        )}
        {activeTab === 'stats' && statistics && (
          <MatchStats stats={statistics} homeTeamName={match.homeTeam.name} awayTeamName={match.awayTeam.name} />
        )}
        {activeTab === 'h2h' && headToHead && (
          <HeadToHead h2h={headToHead} homeTeamName={match.homeTeam.name} awayTeamName={match.awayTeam.name} />
        )}
        {activeTab === 'lineups' && (lineups.home || lineups.away) && (
          <div className="space-y-6">
            {lineups.home && <LineupDisplay lineup={lineups.home} teamName={match.homeTeam.name} />}
            {lineups.away && <LineupDisplay lineup={lineups.away} teamName={match.awayTeam.name} />}
          </div>
        )}
        {activeTab === 'h2h' && !headToHead && (
          <p className="py-8 text-center text-sm text-gray-400">暂无历史交锋数据</p>
        )}
        {activeTab === 'lineups' && !lineups.home && !lineups.away && (
          <p className="py-8 text-center text-sm text-gray-400">阵容信息暂未公布</p>
        )}
      </div>
    </div>
  );
}
