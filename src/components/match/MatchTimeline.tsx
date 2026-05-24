import type { MatchEvent as MatchEventType } from '@/types/match';
import { MatchEventType as EventType } from '@/types/match';
import { cn } from '@/utils/cn';

function eventIcon(type: EventType): string {
  switch (type) {
    case EventType.GOAL:
    case EventType.PENALTY_GOAL:
      return '⚽';
    case EventType.OWN_GOAL:
      return '⚽';
    case EventType.YELLOW_CARD:
      return '🟨';
    case EventType.RED_CARD:
      return '🟥';
    case EventType.SUBSTITUTION:
      return '🔄';
    case EventType.PENALTY_MISSED:
      return '❌';
    default:
      return '●';
  }
}

interface MatchTimelineProps {
  events: MatchEventType[];
  homeTeamId: string;
  homeTeamName: string;
  awayTeamName: string;
}

export function MatchTimeline({ events, homeTeamId, homeTeamName, awayTeamName }: MatchTimelineProps) {
  if (events.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-gray-400">
        暂无比赛事件记录
      </div>
    );
  }

  return (
    <div className="relative py-2">
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gray-200 dark:bg-gray-700" />

      <div className="space-y-4">
        {events.map((event) => {
          const isHome = event.teamId === homeTeamId;
          const minuteStr = `${event.minute}'${event.extraMinute ? `+${event.extraMinute}` : ''}`;
          const isGoal = event.type === EventType.GOAL || event.type === EventType.PENALTY_GOAL;

          return (
            <div
              key={event.id}
              className={cn('flex items-start gap-3', isHome ? 'flex-row' : 'flex-row-reverse')}
            >
              <div className={cn('flex-1', isHome ? 'text-right' : 'text-left')}>
                <div className={cn('flex items-center gap-2', isHome ? 'justify-end' : 'justify-start')}>
                  <span className={cn('text-sm font-medium', isGoal && 'text-accent-red')}>
                    {event.player}
                  </span>
                  <span className="text-lg">{eventIcon(event.type)}</span>
                </div>
                {event.assistPlayer && (
                  <p className="text-xs text-gray-400">助攻: {event.assistPlayer}</p>
                )}
                {event.substitutionOut && (
                  <p className="text-xs text-gray-400">
                    ↓ {event.substitutionOut} / ↑ {event.substitutionIn}
                  </p>
                )}
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <div
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-medium',
                    isGoal
                      ? 'border-accent-red bg-white text-accent-red dark:bg-surface-dark'
                      : 'border-gray-300 bg-white text-gray-500 dark:border-gray-600 dark:bg-surface-dark',
                  )}
                >
                  {minuteStr}
                </div>
              </div>

              <div className="flex-1" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
