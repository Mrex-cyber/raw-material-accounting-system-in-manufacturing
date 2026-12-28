import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../../features/auth/utils';
import { FullScreenCenter } from '../styled-components/layout';
import { getHomePath, hasRole } from '../utils/roles';

export function ProtectedRoute({ roles, children }) {
  const { user, isReady } = useAuth();
  const location = useLocation();

  if (!isReady) {
    return <FullScreenCenter>RMAS</FullScreenCenter>;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles && !hasRole(user, roles)) {
    return <Navigate to={getHomePath(user)} replace />;
  }

  return children ?? <Outlet />;
}
