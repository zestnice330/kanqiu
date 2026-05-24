import type { NewsArticle } from '@/types/news';
import { NewsCategoryLabel } from '@/types/news';
import { formatRelativeTime } from '@/utils/formatDate';

interface FeaturedNewsProps {
  article: NewsArticle;
  onClick?: () => void;
}

export function FeaturedNews({ article, onClick }: FeaturedNewsProps) {
  return (
    <div
      onClick={onClick}
      className="relative cursor-pointer overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-700"
    >
      {article.coverImage ? (
        <img src={article.coverImage} alt={article.title} className="h-48 w-full object-cover sm:h-64" />
      ) : (
        <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-primary-500 to-primary-700 sm:h-64">
          <svg className="h-16 w-16 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="mb-2 inline-block rounded bg-primary-500 px-2 py-0.5 text-xs text-white">
          {NewsCategoryLabel[article.category]}
        </span>
        <h2 className="text-lg font-bold text-white line-clamp-2">{article.title}</h2>
        <p className="mt-1 text-xs text-gray-300">
          {article.author.name} · {formatRelativeTime(article.publishedAt)} · {article.readCount.toLocaleString()} 阅读
        </p>
      </div>
    </div>
  );
}
