import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNewsStore } from '@/stores/newsStore';
import { NewsCategoryLabel } from '@/types/news';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { formatRelativeTime } from '@/utils/formatDate';

export default function NewsDetailPage() {
  const { newsId } = useParams<{ newsId: string }>();
  const navigate = useNavigate();
  const { currentArticle, isLoading, error, fetchArticleDetail } = useNewsStore();

  useEffect(() => {
    if (newsId) fetchArticleDetail(newsId);
  }, [newsId, fetchArticleDetail]);

  if (isLoading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={() => newsId && fetchArticleDetail(newsId)} />;
  if (!currentArticle) return <ErrorState message="未找到该文章" />;

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate(-1)}
        className="mb-3 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        返回
      </button>

      <article>
        <span className="mb-2 inline-block rounded bg-primary-500 px-2 py-0.5 text-xs text-white">
          {NewsCategoryLabel[currentArticle.category]}
        </span>
        <h1 className="mt-2 text-2xl font-bold leading-snug">{currentArticle.title}</h1>

        <div className="mt-3 flex items-center gap-3 text-sm text-gray-500">
          <div className="flex items-center gap-1.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-xs dark:bg-gray-700">
              {currentArticle.author.name[0]}
            </div>
            <span>{currentArticle.author.name}</span>
          </div>
          <span>{formatRelativeTime(currentArticle.publishedAt)}</span>
          <span>{currentArticle.readCount.toLocaleString()} 阅读</span>
          <span>{currentArticle.commentCount} 评论</span>
        </div>

        {currentArticle.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {currentArticle.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-gray-700">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 border-t border-gray-100 pt-4 dark:border-gray-700">
          <div
            className="prose prose-sm dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: currentArticle.content }}
          />
        </div>
      </article>
    </div>
  );
}
