import type { HeadToHeadRecord } from '@/types/match';
import { formatScore } from '@/utils/formatScore';

interface HeadToHeadProps {
  h2h: HeadToHeadRecord;
  homeTeamName: string;
  awayTeamName: string;
}

export function HeadToHead({ h2h, homeTeamName, awayTeamName }: HeadToHeadProps) {
  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
          <p className="text-xs text-gray-500">{homeTeamName}胜</p>
          <p className="text-xl font-bold text-primary-500">{h2h.homeWins}</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
          <p className="text-xs text-gray-500">平局</p>
          <p className="text-xl font-bold text-gray-500">{h2h.draws}</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
          <p className="text-xs text-gray-500">{awayTeamName}胜</p>
          <p className="text-xl font-bold text-accent-red">{h2h.awayWins}</p>
        </div>
      </div>

      <p className="text-xs text-gray-400">
        历史交锋 {h2h.totalMatches} 场
      </p>

      {/* Recent matches */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium">近期交锋</h4>
        {h2h.recentMatches.map((m) => (
          <div
            key={m.id}
            className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2 dark:border-gray-700"
          >
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xs text-gray-400">{m.date}</span>
              <span>{m.competition}</span>
            </div>
            <span className="text-sm font-bold tabular-nums">{formatScore(m.score)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
