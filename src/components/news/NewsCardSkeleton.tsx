export function NewsCardSkeleton() {
  return (
    <div className="card flex animate-pulse gap-3">
      <div className="h-20 w-20 shrink-0 rounded-lg bg-gray-200 dark:bg-gray-700" />
      <div className="flex flex-1 flex-col justify-between gap-2">
        <div className="space-y-1.5">
          <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
        <div className="h-3 w-32 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  );
}
