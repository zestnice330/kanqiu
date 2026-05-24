import type { ApiResponse } from '@/types/api';
import type { User } from '@/types/user';

export const userApi = {
  async login(username: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    // Mock login - handled by authStore directly
    const mockUser: User = {
      id: 'user-1',
      username,
      email: `${username}@example.com`,
      avatar: '',
      createdAt: new Date().toISOString(),
    };
    return { data: { user: mockUser, token: 'mock_token_' + Date.now() } };
  },

  async register(username: string, email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    const mockUser: User = {
      id: 'user-' + Date.now(),
      username,
      email,
      avatar: '',
      createdAt: new Date().toISOString(),
    };
    return { data: { user: mockUser, token: 'mock_token_' + Date.now() } };
  },
};
