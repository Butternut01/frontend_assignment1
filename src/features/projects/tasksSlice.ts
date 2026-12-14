import { createEntityAdapter, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { createAppThunk } from '@/app/hooks';
import type { NewTask, RequestStatus, Task, TaskStatus } from '@/core/types';
import { toErrorMessage } from '@/shared/utils/errors';

export const fetchTasks = createAppThunk('tasks/fetch', async (_: void, { extra, rejectWithValue }) => {
  try {
    return await extra.api.getTasks();
  } catch (e) {
    return rejectWithValue(toErrorMessage(e));
  }
});

export const createTask = createAppThunk('tasks/create', async (input: NewTask, { extra, rejectWithValue }) => {
  try {
    return await extra.api.createTask(input);
  } catch (e) {
    return rejectWithValue(toErrorMessage(e));
  }
});

/** Optimistic update: the reducer moves the card immediately and rolls back on failure. */
export const moveTask = createAppThunk(
  'tasks/move',
  async (arg: { id: string; status: TaskStatus }, { extra, rejectWithValue }) => {
    try {
      return await extra.api.updateTaskStatus(arg.id, arg.status);
    } catch (e) {
      return rejectWithValue(toErrorMessage(e));
    }
  },
);

export const removeTask = createAppThunk('tasks/remove', async (id: string, { extra, rejectWithValue }) => {
  try {
    return await extra.api.deleteTask(id);
  } catch (e) {
    return rejectWithValue(toErrorMessage(e));
  }
});

const adapter = createEntityAdapter<Task>({
  sortComparer: (a, b) => a.createdAt.localeCompare(b.createdAt),
});

interface ExtraState {
  status: RequestStatus;
  error: string | null;
  /** previous status of tasks currently being moved, used for rollback */
  rollback: Record<string, TaskStatus>;
  /** projectId filter shared by board (null = all) */
  projectFilter: string | null;
}

const slice = createSlice({
  name: 'tasks',
  initialState: adapter.getInitialState<ExtraState>({ status: 'idle', error: null, rollback: {}, projectFilter: null }),
  reducers: {
    setProjectFilter(state, action: PayloadAction<string | null>) {
      state.projectFilter = action.payload;
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchTasks.pending, (s) => {
      s.status = 'loading';
      s.error = null;
    })
      .addCase(fetchTasks.fulfilled, (s, a) => {
        s.status = 'succeeded';
        adapter.setAll(s, a.payload);
      })
      .addCase(fetchTasks.rejected, (s, a) => {
        s.status = 'failed';
        s.error = a.payload ?? 'Failed to load tasks';
      })
      .addCase(createTask.fulfilled, (s, a) => {
        adapter.addOne(s, a.payload);
      })
      .addCase(moveTask.pending, (s, a) => {
        const task = s.entities[a.meta.arg.id];
        if (!task) return;
        s.rollback[task.id] = task.status;
        task.status = a.meta.arg.status;
      })
      .addCase(moveTask.fulfilled, (s, a) => {
        delete s.rollback[a.payload.id];
        adapter.upsertOne(s, a.payload);
      })
      .addCase(moveTask.rejected, (s, a) => {
        const prev = s.rollback[a.meta.arg.id];
        if (prev && s.entities[a.meta.arg.id]) s.entities[a.meta.arg.id]!.status = prev;
        delete s.rollback[a.meta.arg.id];
      })
      .addCase(removeTask.fulfilled, (s, a) => {
        adapter.removeOne(s, a.payload);
      });
  },
});

export const { setProjectFilter } = slice.actions;
export const tasksReducer = slice.reducer;
export const taskAdapterSelectors = adapter.getSelectors();
