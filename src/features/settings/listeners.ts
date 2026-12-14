import { isAnyOf } from '@reduxjs/toolkit';
import type { AppStartListening } from '@/app/hooks';
import type { ApiClient } from '@/core/api/types';
import { saveSettings, setNotificationsEnabled, setSimulateErrors, setTheme } from './settingsSlice';

/** Side effects of settings live here, not in components or reducers. */
export function registerSettingsListeners(startListening: AppStartListening, api: ApiClient) {
  startListening({
    matcher: isAnyOf(setTheme, setNotificationsEnabled),
    effect: (_a, l) => saveSettings(l.getState().settings),
  });
  startListening({
    actionCreator: setSimulateErrors,
    effect: (a) => api.setFailureRate(a.payload ? 0.4 : 0),
  });
}
