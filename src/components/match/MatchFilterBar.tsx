import { useMatchStore } from '@/stores/matchStore';
import { ALL_COMPETITIONS } from '@/constants/competitions';
import { cn } from '@/utils/cn';

function getRecentDates(): { label: string; value: string }[] {
  const dates: { label: string; value: string }[] = [];
  const today = new Date();

  for (let i = -3; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    let label: string;
    if (i === -3) label = '3天前';
    else if (i === -2) label = '前天';
    else if (i === -1) label = '昨天';
    else if (i === 0) label = '今天';
    else if (i === 1) label = '明天';
    else if (i === 2) label = '后天';
    else label = `${d.getMonth() + 1}/${d.getDate()}`;
    dates.push({ label, value: iso });
  }
  return dates;
}

const statusTabs = [
  { label: '全部', value: 'ALL' },
  { label: '直播中', value: 'LIVE' },
  { label: '已结束', value: 'FINISHED' },
  { label: '未开始', value: 'SCHEDULED' },
];

export function MatchFilterBar() {
  const {
    selectedDate,
    selectedCompetitionId,
    selectedStatus,
    setDate,
    setCompetition,
    setStatus,
  } = useMatchStore();

  const dates = getRecentDates();

  return (
    <div className="mb-4 space-y-3">
      {/* Date chips - horizontally scrollable */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {dates.map((d) => (
          <button
            key={d.value}
            onClick={() => setDate(d.value)}
            className={cn(
              'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
              selectedDate === d.value
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600',
            )}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        {/* Competition dropdown */}
        <select
          value={selectedCompetitionId || ''}
          onChange={(e) => setCompetition(e.target.value || null)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs dark:border-gray-600 dark:bg-surface-dark dark:text-gray-200"
        >
          <option value="">全部赛事</option>
          {ALL_COMPETITIONS.map((comp) => (
            <option key={comp.id} value={comp.id}>
              {comp.shortName}
            </option>
          ))}
        </select>

        {/* Status tabs */}
        <div className="flex rounded-lg bg-gray-100 p-0.5 dark:bg-gray-700">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatus(tab.value)}
              className={cn(
                'rounded-md px-3 py-1 text-xs font-medium transition-colors',
                selectedStatus === tab.value
                  ? 'bg-white text-primary-500 shadow-sm dark:bg-gray-600 dark:text-primary-400'
                  : 'text-gray-500 dark:text-gray-400',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
