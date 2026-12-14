import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchProjects, fetchTasks, selectTasksError, selectTasksStatus } from '@/features/projects';
import { useAsyncStatus } from '@/shared/hooks/useAsyncStatus';
import { selectPriorityBreakdown, selectProjectProgress, selectStats } from '../selectors';

export function useDashboard() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectTasksStatus);
  const error = useAppSelector(selectTasksError);
  const flags = useAsyncStatus(status);

  const load = () => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  };

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProjects());
      dispatch(fetchTasks());
    }
  }, [status, dispatch]);

  return {
    ...flags,
    error,
    reload: load,
    stats: useAppSelector(selectStats),
    progress: useAppSelector(selectProjectProgress),
    priorities: useAppSelector(selectPriorityBreakdown),
  };
}
