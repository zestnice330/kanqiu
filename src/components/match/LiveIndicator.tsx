import { cn } from '@/utils/cn';

export function LiveIndicator({ minute, extraMinute }: { minute?: number; extraMinute?: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="live-pulse inline-block h-2 w-2 rounded-full bg-accent-red" />
      <span className="text-xs font-bold text-accent-red uppercase">LIVE</span>
      {minute !== undefined && (
        <span className="text-xs font-mono text-accent-red">
          {minute}'{extraMinute ? `+${extraMinute}` : ''}
        </span>
      )}
    </div>
  );
}
