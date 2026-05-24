import type { NewsArticle } from '@/types/news';
import { NewsCard } from './NewsCard';
import { NewsCardSkeleton } from './NewsCardSkeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { newsDetailRoute } from '@/constants/routes';
import { useNavigate } from 'react-router-dom';

interface NewsListProps {
  articles: NewsArticle[];
  isLoading: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
}

export function NewsList({ articles, isLoading, hasMore, onLoadMore }: NewsListProps) {
  const navigate = useNavigate();

  if (isLoading && articles.length === 0) {
    return (
      <div className="grid gap-3 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <NewsCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (articles.length === 0) {
    return <EmptyState title="暂无新闻" description="该分类下暂时没有新闻内容" />;
  }

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-2">
        {articles.map((article) => (
          <NewsCard
            key={article.id}
            article={article}
            onClick={() => navigate(newsDetailRoute(article.id))}
          />
        ))}
      </div>

      {hasMore && onLoadMore && (
        <button
          onClick={onLoadMore}
          disabled={isLoading}
          className="mt-4 w-full rounded-lg py-2 text-center text-sm text-primary-500 hover:bg-gray-50 disabled:opacity-50 dark:hover:bg-gray-700"
        >
          {isLoading ? '加载中…' : '加载更多'}
        </button>
      )}
    </div>
  );
}
