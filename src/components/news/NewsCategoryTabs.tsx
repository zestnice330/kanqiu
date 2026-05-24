import type { NewsCategory } from '@/types/news';
import { NewsCategoryLabel } from '@/types/news';
import { cn } from '@/utils/cn';

const categories: { key: NewsCategory | 'ALL'; label: string }[] = [
  { key: 'ALL', label: '全部' },
  { key: 'BREAKING', label: NewsCategoryLabel.BREAKING },
  { key: 'MATCH_REPORT', label: NewsCategoryLabel.MATCH_REPORT },
  { key: 'TRANSFER', label: NewsCategoryLabel.TRANSFER },
  { key: 'FEATURE', label: NewsCategoryLabel.FEATURE },
  { key: 'TACTICS', label: NewsCategoryLabel.TACTICS },
  { key: 'INTERVIEW', label: NewsCategoryLabel.INTERVIEW },
  { key: 'INJURY', label: NewsCategoryLabel.INJURY },
];

interface NewsCategoryTabsProps {
  selected: NewsCategory | 'ALL';
  onChange: (category: NewsCategory | 'ALL') => void;
}

export function NewsCategoryTabs({ selected, onChange }: NewsCategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat.key}
          onClick={() => onChange(cat.key)}
          className={cn(
            'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
            selected === cat.key
              ? 'bg-primary-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300',
          )}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
