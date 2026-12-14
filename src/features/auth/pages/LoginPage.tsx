import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { login } from '../authSlice';
import { LoginForm } from '../components/LoginForm';
import { selectAuthError, selectAuthStatus, selectIsAuthenticated } from '../selectors';

/** Container: connects the presenter to state and navigation. */
export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: { pathname: string } } };
  const status = useAppSelector(selectAuthStatus);
  const error = useAppSelector(selectAuthError);
  const authed = useAppSelector(selectIsAuthenticated);

  if (authed) return <Navigate to={location.state?.from?.pathname ?? '/'} replace />;

  return (
    <div className="login">
      <h1>TaskFlow</h1>
      <p>Sign in to manage your projects</p>
      <LoginForm
        loading={status === 'loading'}
        error={error}
        onSubmit={async (email, password) => {
          const res = await dispatch(login({ email, password }));
          if (login.fulfilled.match(res)) navigate(location.state?.from?.pathname ?? '/', { replace: true });
        }}
      />
    </div>
  );
}
