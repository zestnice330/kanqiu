import { cn } from '@/utils/cn';

export function Loading({ fullScreen = false, className = '' }: { fullScreen?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center',
        fullScreen ? 'min-h-screen' : 'min-h-[200px]',
        className,
      )}
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-primary-500" />
    </div>
  );
}
