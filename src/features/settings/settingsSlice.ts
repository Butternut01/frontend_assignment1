import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { storage } from '@/core/services/storage';

export type Theme = 'light' | 'dark';

export interface SettingsState {
  theme: Theme;
  notificationsEnabled: boolean;
  /** Dev tool: make the mock API fail 40% of requests to demo error handling. */
  simulateErrors: boolean;
}

const KEY = 'taskflow.settings';
const defaults: SettingsState = { theme: 'light', notificationsEnabled: true, simulateErrors: false };

export function loadSettings(): SettingsState {
  const saved = storage.get<Partial<SettingsState>>(KEY);
  return { ...defaults, ...saved, simulateErrors: false };
}
export function saveSettings(s: SettingsState) {
  storage.set(KEY, s);
}

const slice = createSlice({
  name: 'settings',
  initialState: defaults,
  reducers: {
    setTheme(state, a: PayloadAction<Theme>) {
      state.theme = a.payload;
    },
    setNotificationsEnabled(state, a: PayloadAction<boolean>) {
      state.notificationsEnabled = a.payload;
    },
    setSimulateErrors(state, a: PayloadAction<boolean>) {
      state.simulateErrors = a.payload;
    },
  },
});

export const { setTheme, setNotificationsEnabled, setSimulateErrors } = slice.actions;
export const settingsReducer = slice.reducer;
