import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import type { NewTask, TaskStatus } from '@/core/types';
import { useAsyncStatus } from '@/shared/hooks/useAsyncStatus';
import { selectProjectFilter, selectProjects, selectTasksByStatus, selectTasksError, selectTasksStatus } from '../selectors';
import { fetchProjects } from '../projectsSlice';
import { createTask, fetchTasks, moveTask, removeTask, setProjectFilter } from '../tasksSlice';

/**
 * Business-logic hook (the "container logic"): loads data, exposes state and
 * intent-level actions. UI components never see dispatch or thunks.
 */
export function useTaskBoard() {
  const dispatch = useAppDispatch();
  const groups = useAppSelector(selectTasksByStatus);
  const projects = useAppSelector(selectProjects);
  const status = useAppSelector(selectTasksStatus);
  const error = useAppSelector(selectTasksError);
  const filter = useAppSelector(selectProjectFilter);
  const flags = useAsyncStatus(status);

  const load = useCallback(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  useEffect(() => {
    if (status === 'idle') load();
  }, [status, load]);

  return {
    groups,
    projects,
    error,
    filter,
    ...flags,
    reload: load,
    add: (t: NewTask) => dispatch(createTask(t)),
    move: (id: string, s: TaskStatus) => dispatch(moveTask({ id, status: s })),
    remove: (id: string) => dispatch(removeTask(id)),
    setFilter: (id: string | null) => dispatch(setProjectFilter(id)),
  };
}
