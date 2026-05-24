import { useAuthStore } from '@/stores/authStore';
import { mockTeams } from '@/mock/teams';
import { cn } from '@/utils/cn';

export function FavoriteTeamsManager() {
  const { preferences, toggleFavoriteTeam } = useAuthStore();
  const { favoriteTeamIds } = preferences;

  return (
    <div>
      <h3 className="mb-2 text-sm font-medium">收藏球队</h3>
      <p className="mb-3 text-xs text-gray-400">点击选择你关注的球队，获得个性化内容推荐</p>
      <div className="flex flex-wrap gap-2">
        {mockTeams.map((team) => {
          const isFav = favoriteTeamIds.includes(team.id);
          return (
            <button
              key={team.id}
              onClick={() => toggleFavoriteTeam(team.id)}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                isFav
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300',
              )}
            >
              {team.shortName} {team.name}
              {isFav && ' ✓'}
            </button>
          );
        })}
      </div>
    </div>
  );
}
