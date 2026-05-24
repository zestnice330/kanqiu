export function MatchCardSkeleton() {
  return (
    <div className="card animate-pulse">
      <div className="mb-2 flex items-center justify-between">
        <div className="h-3 w-20 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-5 w-12 rounded-full bg-gray-200 dark:bg-gray-700" />
      </div>
      <div className="flex items-center justify-center gap-4">
        <div className="flex flex-col items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
        <div className="h-8 w-20 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="flex flex-col items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  );
}
