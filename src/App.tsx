import { useEffect, useState } from 'react';
import { router } from '@/router/routes';
import { RouterProvider } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/useAuthStore';

export default function App() {
  const { isAuthenticated } = useAuth();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Check stored auth on app init
    const storedUser = localStorage.getItem('trip-sphere-auth');
    if (storedUser && !isAuthenticated) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed?.state?.user && parsed?.state?.tokens) {
          const { setTokens } = useAuthStore.getState();
          setTokens(parsed.state.tokens, parsed.state.user);
        }
      } catch {
        localStorage.removeItem('trip-sphere-auth');
      }
    }
    setInitialized(true);
  }, [isAuthenticated]);

  if (!initialized) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <RouterProvider router={router} />
    </div>
  );
}