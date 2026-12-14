import type { AppStartListening } from '@/app/hooks';
import { login } from '@/features/auth';
import { createTask, fetchTasks, moveTask, removeTask } from '@/features/projects';
import { notify } from './notificationsSlice';

/**
 * Cross-feature communication without coupling UI components:
 * the tasks feature never imports notifications. Instead, notifications
 * subscribe to the tasks feature's public actions and react to them.
 */
export function registerNotificationListeners(startListening: AppStartListening) {
  const enabled = (state: { settings: { notificationsEnabled: boolean } }) => state.settings.notificationsEnabled;

  startListening({
    actionCreator: login.fulfilled,
    effect: (a, api) => {
      if (enabled(api.getState())) api.dispatch(notify(`Welcome back, ${a.payload.name}!`, 'info'));
    },
  });
  startListening({
    actionCreator: createTask.fulfilled,
    effect: (a, api) => {
      if (enabled(api.getState())) api.dispatch(notify(`Task "${a.payload.title}" created`, 'success'));
    },
  });
  startListening({
    actionCreator: moveTask.fulfilled,
    effect: (a, api) => {
      if (enabled(api.getState()) && a.payload.status === 'done') api.dispatch(notify(`Task "${a.payload.title}" completed 🎉`, 'success'));
    },
  });
  startListening({
    actionCreator: moveTask.rejected,
    effect: (a, api) => {
      if (enabled(api.getState())) api.dispatch(notify(`Could not move task: ${a.payload ?? 'unknown error'}`, 'error'));
    },
  });
  startListening({
    actionCreator: removeTask.fulfilled,
    effect: (_a, api) => {
      if (enabled(api.getState())) api.dispatch(notify('Task deleted', 'info'));
    },
  });
  startListening({
    actionCreator: fetchTasks.rejected,
    effect: (a, api) => {
      if (enabled(api.getState())) api.dispatch(notify(`Failed to load tasks: ${a.payload ?? 'unknown error'}`, 'error'));
    },
  });
}
