import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const requireAuth = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null; // or a loading skeleton
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: window.location.pathname }} />;
  }

  return null;
};

export const requireRole = (allowedRoles: string[]) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/explore" replace />;
  }

  return null;
};