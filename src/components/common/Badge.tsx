import { cn } from '@/utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'live' | 'finished' | 'scheduled';
  className?: string;
}

const variants = {
  default: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  live: 'bg-accent-red text-white',
  finished: 'bg-gray-200 text-gray-500 dark:bg-gray-600 dark:text-gray-400',
  scheduled: 'bg-primary-100 text-primary-700 dark:bg-primary-800 dark:text-primary-200',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      )}
    >
      {variant === 'live' && (
        <span className="live-pulse inline-block h-1.5 w-1.5 rounded-full bg-white" />
      )}
      {children}
    </span>
  );
}
