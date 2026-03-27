import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import { ROUTES } from '@mfe/shared';

interface ProtectedRouteProps {
  children: React.ReactNode;
  /** Required roles — user must have at least one. Omit to only require authentication. */
  requiredRoles?: string[];
}

/**
 * Route guard that checks authentication and (optionally) roles.
 *
 * Usage in App.tsx:
 *   <Route path="/remote-app/*" element={
 *     <ProtectedRoute>
 *       <RemoteAppPage />
 *     </ProtectedRoute>
 *   } />
 *
 *   <Route path="/admin/*" element={
 *     <ProtectedRoute requiredRoles={['admin']}>
 *       <AdminPage />
 *     </ProtectedRoute>
 *   } />
 */
const ProtectedRoute = ({ children, requiredRoles }: ProtectedRouteProps) => {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login, preserve the intended destination
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  if (requiredRoles && requiredRoles.length > 0) {
    const userRoles = user?.roles ?? [];
    const hasRequiredRole = requiredRoles.some((role) => userRoles.includes(role));

    if (!hasRequiredRole) {
      return <Navigate to={ROUTES.HOME} replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
