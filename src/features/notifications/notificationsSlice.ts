import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';

export type NotificationLevel = 'info' | 'success' | 'error';

export interface AppNotification {
  id: string;
  message: string;
  level: NotificationLevel;
  createdAt: string;
  read: boolean;
}

const slice = createSlice({
  name: 'notifications',
  initialState: { items: [] as AppNotification[] },
  reducers: {
    notify: {
      reducer(state, action: PayloadAction<AppNotification>) {
        state.items.unshift(action.payload);
        state.items = state.items.slice(0, 50);
      },
      prepare(message: string, level: NotificationLevel = 'info') {
        return { payload: { id: nanoid(), message, level, createdAt: new Date().toISOString(), read: false } };
      },
    },
    markAllRead(state) {
      state.items.forEach((n) => (n.read = true));
    },
    clearAll(state) {
      state.items = [];
    },
  },
});

export const { notify, markAllRead, clearAll } = slice.actions;
export const notificationsReducer = slice.reducer;
