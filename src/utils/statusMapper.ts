import { MatchStatus } from '@/types/match';

export function getStatusLabel(status: MatchStatus): string {
  const map: Record<MatchStatus, string> = {
    [MatchStatus.SCHEDULED]: '未开始',
    [MatchStatus.FIRST_HALF]: '上半场',
    [MatchStatus.HALFTIME]: '中场休息',
    [MatchStatus.SECOND_HALF]: '下半场',
    [MatchStatus.EXTRA_TIME]: '加时赛',
    [MatchStatus.PENALTIES]: '点球大战',
    [MatchStatus.FINISHED]: '已结束',
    [MatchStatus.EXTRA_TIME_FINISHED]: '加时结束',
    [MatchStatus.PENALTIES_FINISHED]: '点球结束',
    [MatchStatus.POSTPONED]: '已延期',
    [MatchStatus.CANCELLED]: '已取消',
  };
  return map[status] || status;
}

export function isLive(status: MatchStatus): boolean {
  return [
    MatchStatus.FIRST_HALF,
    MatchStatus.HALFTIME,
    MatchStatus.SECOND_HALF,
    MatchStatus.EXTRA_TIME,
    MatchStatus.PENALTIES,
  ].includes(status);
}

export function getStatusColor(status: MatchStatus): string {
  if (isLive(status)) return 'text-accent-red';
  if (status === MatchStatus.FINISHED || status === MatchStatus.EXTRA_TIME_FINISHED || status === MatchStatus.PENALTIES_FINISHED)
    return 'text-gray-500 dark:text-gray-400';
  if (status === MatchStatus.POSTPONED || status === MatchStatus.CANCELLED) return 'text-orange-500';
  return 'text-primary-500';
}
