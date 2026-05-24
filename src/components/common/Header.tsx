import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { useUIStore } from '@/stores/uiStore';
import { UserProfileDropdown } from '@/components/user/UserProfileDropdown';
import { SearchBar } from './SearchBar';

export function Header() {
  const { isAuthenticated } = useAuthStore();
  const { toggleSidebar } = useUIStore();

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-surface-dark">
      <div className="flex h-14 items-center gap-3 px-4">
        <button
          onClick={toggleSidebar}
          className="mr-1 rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 lg:hidden"
          aria-label="Toggle menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Link to="/" className="flex items-center gap-2 font-bold text-primary-500">
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 2a10 10 0 0110 10H12V2z" fill="currentColor" opacity="0.3" />
          </svg>
          <span className="hidden text-lg sm:inline">看球</span>
        </Link>

        <div className="hidden flex-1 lg:block">
          <SearchBar className="mx-auto max-w-md" />
        </div>

        <div className="ml-auto flex items-center gap-3">
          <Link
            to="/search"
            className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 lg:hidden"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </Link>

          {isAuthenticated ? (
            <UserProfileDropdown />
          ) : (
            <Link to="/login" className="btn-primary text-sm">
              登录
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
