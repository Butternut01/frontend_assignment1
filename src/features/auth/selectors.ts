import type { RootState } from '@/app/store';

export const selectUser = (s: RootState) => s.auth.user;
export const selectIsAuthenticated = (s: RootState) => s.auth.user !== null;
export const selectAuthStatus = (s: RootState) => s.auth.status;
export const selectAuthError = (s: RootState) => s.auth.error;
export const selectAuthInitialized = (s: RootState) => s.auth.initialized;
