import type { MatchStatistics } from '@/types/match';
import { cn } from '@/utils/cn';

function StatBar({
  label,
  homeValue,
  awayValue,
  max = 100,
}: {
  label: string;
  homeValue: number;
  awayValue: number;
  max?: number;
}) {
  const total = homeValue + awayValue || 1;
  const homePct = (homeValue / max) * 100;
  const awayPct = (awayValue / max) * 100;

  return (
    <div className="py-1.5">
      <div className="mb-1 flex justify-between text-sm">
        <span className="font-medium tabular-nums">{homeValue}</span>
        <span className="text-xs text-gray-400">{label}</span>
        <span className="font-medium tabular-nums">{awayValue}</span>
      </div>
      <div className="flex h-2 gap-0.5">
        <div className="flex justify-end flex-1">
          <div
            className="h-full rounded-l bg-primary-500 transition-all"
            style={{ width: `${homePct}%` }}
          />
        </div>
        <div className="flex flex-1">
          <div
            className="h-full rounded-r bg-gray-300 transition-all dark:bg-gray-600"
            style={{ width: `${awayPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

interface MatchStatsProps {
  stats: MatchStatistics;
  homeTeamName: string;
  awayTeamName: string;
}

export function MatchStats({ stats, homeTeamName, awayTeamName }: MatchStatsProps) {
  return (
    <div className="space-y-0.5">
      <div className="mb-3 flex justify-between text-xs text-gray-500">
        <span>{homeTeamName}</span>
        <span>{awayTeamName}</span>
      </div>
      <StatBar label="控球率 %" homeValue={stats.possession.home} awayValue={stats.possession.away} />
      <StatBar label="射门" homeValue={stats.shots.home} awayValue={stats.shots.away} max={Math.max(stats.shots.home, stats.shots.away) * 2 || 1} />
      <StatBar label="射正" homeValue={stats.shotsOnTarget.home} awayValue={stats.shotsOnTarget.away} max={Math.max(stats.shotsOnTarget.home, stats.shotsOnTarget.away) * 2 || 1} />
      <StatBar label="角球" homeValue={stats.corners.home} awayValue={stats.corners.away} max={Math.max(stats.corners.home, stats.corners.away) * 2 || 1} />
      <StatBar label="犯规" homeValue={stats.fouls.home} awayValue={stats.fouls.away} max={Math.max(stats.fouls.home, stats.fouls.away) * 2 || 1} />
      <StatBar label="黄牌" homeValue={stats.yellowCards.home} awayValue={stats.yellowCards.away} max={Math.max(stats.yellowCards.home, stats.yellowCards.away) * 2 || 1} />
      <StatBar label="红牌" homeValue={stats.redCards.home} awayValue={stats.redCards.away} max={Math.max(stats.redCards.home, stats.redCards.away) * 2 || 1} />
      <StatBar label="越位" homeValue={stats.offsides.home} awayValue={stats.offsides.away} max={Math.max(stats.offsides.home, stats.offsides.away) * 2 || 1} />
      <StatBar label="传球" homeValue={stats.passes.home} awayValue={stats.passes.away} max={Math.max(stats.passes.home, stats.passes.away) * 2 || 1} />
      <StatBar label="传球成功率 %" homeValue={stats.passAccuracy.home} awayValue={stats.passAccuracy.away} />
    </div>
  );
}
