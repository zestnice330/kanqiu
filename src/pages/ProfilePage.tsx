import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { FavoriteTeamsManager } from '@/components/user/FavoriteTeamsManager';

export default function ProfilePage() {
  const { isAuthenticated, user, logout, loadFromStorage } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) return null;

  return (
    <div className="mx-auto max-w-2xl animate-fade-in">
      <h1 className="mb-4 text-xl font-bold">个人中心</h1>

      {/* User info */}
      <div className="card mb-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-500 text-2xl font-bold text-white">
            {user.username[0]?.toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-bold">{user.username}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-xs text-gray-400">
              {new Date(user.createdAt).toLocaleDateString('zh-CN')} 加入
            </p>
          </div>
        </div>
      </div>

      {/* Favorite teams */}
      <div className="card mb-4">
        <FavoriteTeamsManager />
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="w-full rounded-lg border border-red-200 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
        >
          退出登录
        </button>
      </div>
    </div>
  );
}
