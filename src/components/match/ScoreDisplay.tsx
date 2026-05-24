import type { Score } from '@/types/match';
import { cn } from '@/utils/cn';

interface ScoreDisplayProps {
  score: Score;
  isLive?: boolean;
  className?: string;
}

export function ScoreDisplay({ score, isLive, className }: ScoreDisplayProps) {
  const hasScore = score.home !== null && score.away !== null;

  return (
    <div className={cn('flex items-center gap-3 font-bold tabular-nums', className)}>
      <span className={cn('text-2xl', isLive && 'text-accent-red')}>
        {score.home ?? '-'}
      </span>
      <span className="text-lg text-gray-300 dark:text-gray-600">:</span>
      <span className={cn('text-2xl', isLive && 'text-accent-red')}>
        {score.away ?? '-'}
      </span>
    </div>
  );
}
