import { useEffect, useState, useCallback, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSearchStore } from '@/stores/searchStore';
import { MatchCard } from '@/components/match/MatchCard';
import { NewsCard } from '@/components/news/NewsCard';
import { Loading } from '@/components/common/Loading';
import { SEARCH_DEBOUNCE } from '@/constants/theme';
import { matchDetailRoute, newsDetailRoute } from '@/constants/routes';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { results, isLoading, searchHistory, performSearch, loadHistory } = useSearchStore();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    loadHistory();
    const q = searchParams.get('q');
    if (q) {
      setQuery(q);
      performSearch(q);
    }
  }, []);

  const handleInput = useCallback(
    (value: string) => {
      setQuery(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        if (value.trim()) performSearch(value.trim());
      }, SEARCH_DEBOUNCE);
    },
    [performSearch],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) performSearch(query.trim());
  };

  const handleHistoryClick = (item: string) => {
    setQuery(item);
    performSearch(item);
  };

  const hasResults = results.matches.length > 0 || results.teams.length > 0 || results.news.length > 0;
  const showEmpty = !isLoading && query && !hasResults;

  return (
    <div>
      {/* Search input */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => handleInput(e.target.value)}
            placeholder="搜索球队、赛事、新闻…"
            autoFocus
            className="w-full rounded-full bg-gray-100 py-3 pl-10 pr-4 text-sm
              placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2
              focus:ring-primary-500 dark:bg-gray-700 dark:text-gray-100 dark:focus:bg-gray-600"
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-primary-500" />
            </div>
          )}
        </div>
      </form>

      {/* Search history */}
      {!query && searchHistory.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-500">搜索历史</h3>
          <div className="flex flex-wrap gap-2">
            {searchHistory.map((item) => (
              <button
                key={item}
                onClick={() => handleHistoryClick(item)}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {isLoading && !hasResults && <Loading />}

      {showEmpty && (
        <div className="py-12 text-center text-sm text-gray-400">
          未找到与 "{query}" 相关的结果
        </div>
      )}

      {hasResults && (
        <div className="space-y-4">
          {results.teams.length > 0 && (
            <section>
              <h3 className="mb-2 text-sm font-bold">球队</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {results.teams.map((team) => (
                  <div key={team.id} className="card flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xs font-bold dark:bg-gray-700">
                      {team.shortName}
                    </div>
                    <div>
                      <p className="font-medium">{team.name}</p>
                      <p className="text-xs text-gray-400">FIFA排名: {team.fifaRanking}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {results.matches.length > 0 && (
            <section>
              <h3 className="mb-2 text-sm font-bold">比赛</h3>
              <div className="space-y-2">
                {results.matches.slice(0, 10).map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          )}

          {results.news.length > 0 && (
            <section>
              <h3 className="mb-2 text-sm font-bold">新闻</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {results.news.slice(0, 6).map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    onClick={() => navigate(newsDetailRoute(article.id))}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
