import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { Spinner } from '@/shared/components';
import { selectAuthInitialized, selectIsAuthenticated } from '../selectors';

export function ProtectedRoute() {
  const initialized = useAppSelector(selectAuthInitialized);
  const authed = useAppSelector(selectIsAuthenticated);
  const location = useLocation();
  if (!initialized) return <Spinner label="Checking session…" />;
  return authed ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}
