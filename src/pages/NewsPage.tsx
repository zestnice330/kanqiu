import { useEffect } from 'react';
import { useNewsStore } from '@/stores/newsStore';
import { NewsCategoryTabs } from '@/components/news/NewsCategoryTabs';
import { NewsList } from '@/components/news/NewsList';
import { ErrorState } from '@/components/common/ErrorState';

export default function NewsPage() {
  const {
    articles,
    selectedCategory,
    isLoading,
    error,
    hasMore,
    fetchNewsList,
    setCategory,
    loadMore,
  } = useNewsStore();

  useEffect(() => {
    fetchNewsList(selectedCategory);
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">新闻</h1>
      <NewsCategoryTabs selected={selectedCategory} onChange={setCategory} />

      {error ? (
        <ErrorState message={error} onRetry={() => fetchNewsList(selectedCategory)} />
      ) : (
        <NewsList
          articles={articles}
          isLoading={isLoading}
          hasMore={hasMore}
          onLoadMore={loadMore}
        />
      )}
    </div>
  );
}
