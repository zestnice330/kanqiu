import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMatchStore } from '@/stores/matchStore';
import { useNewsStore } from '@/stores/newsStore';
import { MatchCard } from '@/components/match/MatchCard';
import { MatchCardSkeleton } from '@/components/match/MatchCardSkeleton';
import { NewsCard } from '@/components/news/NewsCard';
import { NewsCardSkeleton } from '@/components/news/NewsCardSkeleton';
import { FeaturedNews } from '@/components/news/FeaturedNews';
import { Badge } from '@/components/common/Badge';
import { isLive } from '@/utils/statusMapper';
import { matchDetailRoute, newsDetailRoute } from '@/constants/routes';

export default function HomePage() {
  const navigate = useNavigate();
  const { matches, liveMatches, isLoading: matchesLoading, fetchMatches, fetchLiveMatches } = useMatchStore();
  const { articles, featuredArticle, isLoading: newsLoading, fetchNewsList, fetchFeaturedNews } = useNewsStore();

  useEffect(() => {
    fetchMatches();
    fetchLiveMatches();
    fetchFeaturedNews();
    fetchNewsList('ALL', 1);
  }, [fetchMatches, fetchLiveMatches, fetchFeaturedNews, fetchNewsList]);

  const live = matches.filter((m) => isLive(m.status));
  const upcoming = matches.filter((m) => m.status === 'SCHEDULED').slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Live matches section */}
      {live.length > 0 && (
        <section>
          <div className="section-title">
            <span className="live-pulse inline-block h-2 w-2 rounded-full bg-accent-red" />
            <span>直播中</span>
          </div>
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {live.map((m) => (
              <MatchCard key={m.id} match={m} variant="compact" />
            ))}
          </div>
        </section>
      )}

      {/* Featured news */}
      {featuredArticle && <FeaturedNews article={featuredArticle} onClick={() => navigate(newsDetailRoute(featuredArticle.id))} />}

      {/* Upcoming matches */}
      {upcoming.length > 0 && (
        <section>
          <div className="section-title">
            <svg className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>即将开始</span>
          </div>
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {matchesLoading
              ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="min-w-[180px]"><MatchCardSkeleton /></div>)
              : upcoming.map((m) => (
                  <MatchCard key={m.id} match={m} variant="compact" />
                ))}
          </div>
        </section>
      )}

      {/* Latest news */}
      <section>
        <div className="section-title">
          <svg className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
          <span>最新新闻</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {newsLoading
            ? Array.from({ length: 3 }).map((_, i) => <NewsCardSkeleton key={i} />)
            : articles.slice(0, 6).map((article) => (
                <NewsCard key={article.id} article={article} onClick={() => navigate(newsDetailRoute(article.id))} />
              ))}
        </div>
        {articles.length > 0 && (
          <button
            onClick={() => navigate('/news')}
            className="mt-3 w-full rounded-lg py-2 text-center text-sm text-primary-500 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            查看更多新闻 →
          </button>
        )}
      </section>
    </div>
  );
}
