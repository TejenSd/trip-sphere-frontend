import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AuthState, AuthUser, LoginCredentials, RegisterData, AuthTokens } from '@/types/auth';

const STORAGE_KEY = 'trip-sphere-auth';

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      tokens: null,
      isAuthenticated: false,
      isLoading: true,

      login: async (credentials: LoginCredentials) => {
        // Mock authentication - replace with real API call
        await new Promise((resolve) => setTimeout(resolve, 800));

        const mockUser: AuthUser = {
          id: 'usr_001',
          email: credentials.email,
          firstName: 'Alex',
          lastName: 'Rivera',
          displayName: 'Alex Rivera',
          role: 'USER',
          profilePhotoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
          isEmailVerified: true,
          createdAt: new Date().toISOString(),
        };

        const mockTokens: AuthTokens = {
          accessToken: 'mock_access_token_' + Date.now(),
          refreshToken: 'mock_refresh_token_' + Date.now(),
          expiresIn: 900,
        };

        set({ user: mockUser, tokens: mockTokens, isAuthenticated: true, isLoading: false });
      },

      register: async (data: RegisterData) => {
        await new Promise((resolve) => setTimeout(resolve, 800));

        const mockUser: AuthUser = {
          id: 'usr_002',
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          displayName: `${data.firstName} ${data.lastName}`,
          role: 'USER',
          profilePhotoUrl: null,
          isEmailVerified: false,
          createdAt: new Date().toISOString(),
        };

        const mockTokens: AuthTokens = {
          accessToken: 'mock_access_token_' + Date.now(),
          refreshToken: 'mock_refresh_token_' + Date.now(),
          expiresIn: 900,
        };

        set({ user: mockUser, tokens: mockTokens, isAuthenticated: true, isLoading: false });
      },

      logout: () => {
        set({ user: null, tokens: null, isAuthenticated: false, isLoading: false });
      },

      setTokens: (tokens: AuthTokens, user: AuthUser) => {
        set({ user, tokens, isAuthenticated: true, isLoading: false });
      },

      clearAuth: () => {
        set({ user: null, tokens: null, isAuthenticated: false, isLoading: false });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);