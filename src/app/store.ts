import { combineReducers, configureStore, createListenerMiddleware, type TypedStartListening } from '@reduxjs/toolkit';
import type { ApiClient } from '@/core/api/types';
import { authReducer } from '@/features/auth';
import { tasksReducer, projectsReducer } from '@/features/projects';
import { notificationsReducer, registerNotificationListeners } from '@/features/notifications';
import { settingsReducer, registerSettingsListeners, loadSettings } from '@/features/settings';

const rootReducer = combineReducers({
  auth: authReducer,
  projects: projectsReducer,
  tasks: tasksReducer,
  notifications: notificationsReducer,
  settings: settingsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/** Everything injected into async thunks (a tiny dependency-injection container). */
export interface ThunkExtra {
  api: ApiClient;
}

/**
 * Store factory: the API client is injected, so tests/production can supply
 * different implementations without any feature knowing the difference.
 */
export function createAppStore(api: ApiClient, preloaded?: Partial<RootState>) {
  // One listener middleware per store: cross-feature reactions without direct imports between UI.
  const listener = createListenerMiddleware();
  const startListening = listener.startListening as AppStartListening;
  registerNotificationListeners(startListening);
  registerSettingsListeners(startListening, api);

  return configureStore({
    reducer: rootReducer,
    preloadedState: { settings: loadSettings(), ...preloaded } as Partial<RootState> as RootState,
    middleware: (getDefault) =>
      getDefault({ thunk: { extraArgument: { api } satisfies ThunkExtra } }).prepend(listener.middleware),
  });
}

export type AppStore = ReturnType<typeof createAppStore>;
export type AppDispatch = AppStore['dispatch'];
export type AppStartListening = TypedStartListening<RootState, AppDispatch>;
