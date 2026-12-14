import { createSlice } from '@reduxjs/toolkit';
import { createAppThunk } from '@/app/hooks';
import type { RequestStatus, User } from '@/core/types';
import { storage } from '@/core/services/storage';
import { toErrorMessage } from '@/shared/utils/errors';

const TOKEN_KEY = 'taskflow.token';

export const login = createAppThunk('auth/login', async (creds: { email: string; password: string }, { extra, rejectWithValue }) => {
  try {
    const { user, token } = await extra.api.login(creds.email, creds.password);
    storage.set(TOKEN_KEY, token);
    return user;
  } catch (e) {
    return rejectWithValue(toErrorMessage(e));
  }
});

export const restoreSession = createAppThunk('auth/restore', async (_: void, { extra, rejectWithValue }) => {
  const token = storage.get<string>(TOKEN_KEY);
  if (!token) return rejectWithValue('No session');
  try {
    return await extra.api.restoreSession(token);
  } catch (e) {
    storage.remove(TOKEN_KEY);
    return rejectWithValue(toErrorMessage(e));
  }
});

interface AuthState {
  user: User | null;
  status: RequestStatus;
  error: string | null;
  /** true once the initial session check has finished (prevents login-page flicker) */
  initialized: boolean;
}

const initialState: AuthState = { user: null, status: 'idle', error: null, initialized: false };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      storage.remove(TOKEN_KEY);
      state.user = null;
      state.status = 'idle';
      state.error = null;
    },
    updateProfile(state, action: { payload: Pick<User, 'name' | 'role'> }) {
      if (state.user) Object.assign(state.user, action.payload);
    },
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => {
      s.status = 'loading';
      s.error = null;
    })
      .addCase(login.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.user = a.payload;
      })
      .addCase(login.rejected, (s, a) => {
        s.status = 'failed';
        s.error = a.payload ?? 'Login failed';
      })
      .addCase(restoreSession.fulfilled, (s, a) => {
        s.user = a.payload;
        s.initialized = true;
      })
      .addCase(restoreSession.rejected, (s) => {
        s.initialized = true;
      });
  },
});

export const { logout, updateProfile } = authSlice.actions;
export const authReducer = authSlice.reducer;
