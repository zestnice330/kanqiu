import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { SEARCH_DEBOUNCE } from '@/constants/theme';

interface SearchBarProps {
  autoFocus?: boolean;
  onSearch?: (query: string) => void;
  className?: string;
}

export function SearchBar({ autoFocus = false, onSearch, className = '' }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!query.trim()) return;
      if (onSearch) {
        onSearch(query.trim());
      } else {
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      }
    },
    [query, navigate, onSearch],
  );

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索球队、赛事…"
          autoFocus={autoFocus}
          className="w-full rounded-full bg-gray-100 py-2 pl-10 pr-4 text-sm
            placeholder-gray-400 transition-colors focus:bg-white focus:outline-none
            focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-gray-100
            dark:placeholder-gray-400 dark:focus:bg-gray-600"
        />
      </div>
    </form>
  );
}
