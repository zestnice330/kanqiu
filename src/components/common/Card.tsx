import { cn } from '@/utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'card cursor-pointer animate-fade-in',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      {children}
    </div>
  );
}
