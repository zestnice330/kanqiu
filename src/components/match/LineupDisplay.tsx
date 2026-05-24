import type { Lineup } from '@/types/match';

const positionLabels: Record<string, string> = {
  GK: '门将',
  DF: '后卫',
  MF: '中场',
  FW: '前锋',
};

interface LineupDisplayProps {
  lineup: Lineup;
  teamName: string;
}

export function LineupDisplay({ lineup, teamName }: LineupDisplayProps) {
  const positions = ['GK', 'DF', 'MF', 'FW'];

  return (
    <div className="space-y-4">
      <div className="text-sm">
        <span className="font-medium">{teamName}</span>
        <span className="ml-2 text-xs text-gray-400">
          阵型 {lineup.formation} · 主教练: {lineup.coach}
        </span>
      </div>

      {positions.map((pos) => {
        const players = lineup.startingXI.filter((p) => p.position === pos);
        if (players.length === 0) return null;

        return (
          <div key={pos}>
            <p className="mb-1 text-xs font-medium text-gray-400">{positionLabels[pos]}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {players.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 dark:bg-gray-800"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-500 text-xs font-bold text-white">
                    {p.number}
                  </span>
                  <span className="text-sm">{p.name.split(' (')[0]}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {lineup.substitutes.length > 0 && (
        <div>
          <p className="mb-1 text-xs font-medium text-gray-400">替补</p>
          <div className="flex flex-wrap gap-2">
            {lineup.substitutes.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-xs dark:bg-gray-700"
              >
                <span className="font-medium text-primary-500">{p.number}</span>
                {p.name.split(' (')[0]}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
