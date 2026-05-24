import type { NewsArticle } from '@/types/news';
import { NewsCategoryLabel } from '@/types/news';
import { Card } from '@/components/common/Card';
import { formatRelativeTime } from '@/utils/formatDate';

interface NewsCardProps {
  article: NewsArticle;
  onClick?: () => void;
}

export function NewsCard({ article, onClick }: NewsCardProps) {
  return (
    <Card onClick={onClick} className="flex gap-3">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700">
        {article.coverImage ? (
          <img src={article.coverImage} alt={article.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-400">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug">{article.title}</h3>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-700">
            {NewsCategoryLabel[article.category]}
          </span>
          <span>{formatRelativeTime(article.publishedAt)}</span>
          <span>{article.readCount.toLocaleString()} 阅读</span>
        </div>
      </div>
    </Card>
  );
}
