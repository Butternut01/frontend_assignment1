import { createSlice } from '@reduxjs/toolkit';
import { createAppThunk } from '@/app/hooks';
import type { Project, RequestStatus } from '@/core/types';
import { toErrorMessage } from '@/shared/utils/errors';

export const fetchProjects = createAppThunk('projects/fetch', async (_: void, { extra, rejectWithValue }) => {
  try {
    return await extra.api.getProjects();
  } catch (e) {
    return rejectWithValue(toErrorMessage(e));
  }
});

interface ProjectsState {
  items: Project[];
  status: RequestStatus;
  error: string | null;
}

const slice = createSlice({
  name: 'projects',
  initialState: { items: [], status: 'idle', error: null } as ProjectsState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProjects.pending, (s) => {
      s.status = 'loading';
      s.error = null;
    })
      .addCase(fetchProjects.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.items = a.payload;
      })
      .addCase(fetchProjects.rejected, (s, a) => {
        s.status = 'failed';
        s.error = a.payload ?? 'Failed to load projects';
      });
  },
});

export const projectsReducer = slice.reducer;
