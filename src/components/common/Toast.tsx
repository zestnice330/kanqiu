import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';

export interface ToastData {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export function Toast({ toast, onRemove }: { toast: ToastData; onRemove: (id: string) => void }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const colors = {
    success: 'bg-green-500',
    error: 'bg-accent-red',
    info: 'bg-primary-500',
  };

  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-lg px-4 py-3 text-sm text-white shadow-lg',
        colors[toast.type],
        exiting ? 'toast-exit' : 'toast-enter',
      )}
    >
      <span>{toast.message}</span>
      <button onClick={() => onRemove(toast.id)} className="ml-2 opacity-70 hover:opacity-100">
        ✕
      </button>
    </div>
  );
}

export function ToastContainer({
  toasts,
  onRemove,
}: {
  toasts: ToastData[];
  onRemove: (id: string) => void;
}) {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed right-4 top-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  );
}
