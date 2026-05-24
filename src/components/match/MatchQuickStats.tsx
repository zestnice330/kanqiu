import type { MatchStatistics } from '@/types/match';

interface MatchQuickStatsProps {
  stats: MatchStatistics;
}

export function MatchQuickStats({ stats }: MatchQuickStatsProps) {
  const items = [
    { label: '控球率', home: `${stats.possession.home}%`, away: `${stats.possession.away}%` },
    { label: '射门', home: stats.shots.home, away: stats.shots.away },
    { label: '射正', home: stats.shotsOnTarget.home, away: stats.shotsOnTarget.away },
    { label: '角球', home: stats.corners.home, away: stats.corners.away },
    { label: '黄牌', home: stats.yellowCards.home, away: stats.yellowCards.away },
  ];

  return (
    <div className="flex gap-3 overflow-x-auto pb-1">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex shrink-0 items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs dark:bg-gray-800"
        >
          <span className="font-medium tabular-nums">{item.home}</span>
          <span className="text-gray-400">{item.label}</span>
          <span className="font-medium tabular-nums">{item.away}</span>
        </div>
      ))}
    </div>
  );
}
