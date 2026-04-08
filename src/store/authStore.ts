import { create } from 'zustand';
import { User } from '@/utils/types';
import { tokenStorage } from '@/services/api/tokenStorage';
import { authApi } from '@/services/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User) => void;
  clearError: () => void;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState & AuthActions>((set, get) => ({
  // --- State ---
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // --- Actions ---
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      // TODO: uncomment khi có API thật
      // const response = await authApi.login({ email, password });
      // await tokenStorage.setAccessToken(response.data.accessToken);
      // await tokenStorage.setRefreshToken(response.data.refreshToken);

      // Mock login
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (email === 'demo@phuquoc.vn' && password === 'password') {
        const mockUser: User = { id: '1', email, name: 'Du Khách Demo', avatar: undefined };
        await tokenStorage.setAccessToken('mock-access-token');
        set({ user: mockUser, isAuthenticated: true, isLoading: false });
      } else {
        throw new Error('Email hoặc mật khẩu không đúng');
      }
    } catch (err: any) {
      set({ error: err.message ?? 'Đăng nhập thất bại', isLoading: false });
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await tokenStorage.clearTokens();
    } finally {
      set({ user: null, isAuthenticated: false, isLoading: false, error: null });
    }
  },

  setUser: user => set({ user, isAuthenticated: true }),

  clearError: () => set({ error: null }),

  hydrate: async () => {
    const token = await tokenStorage.getAccessToken();
    if (token) {
      // TODO: gọi authApi.getMe() để lấy user từ server
      set({ isAuthenticated: true });
    }
  },
}));
