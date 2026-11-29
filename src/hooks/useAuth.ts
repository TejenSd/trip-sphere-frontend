import { useAuthStore } from '@/store/useAuthStore';

export const useAuth = () => {
  const store = useAuthStore();

  return {
    user: store.user,
    tokens: store.tokens,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    login: store.login,
    register: store.register,
    logout: store.logout,
    setTokens: store.setTokens,
    clearAuth: store.clearAuth,
  };
};