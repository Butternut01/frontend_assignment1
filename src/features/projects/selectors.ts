import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { Task, TaskStatus } from '@/core/types';
import { taskAdapterSelectors } from './tasksSlice';

export const selectAllTasks = (s: RootState) => taskAdapterSelectors.selectAll(s.tasks);
export const selectTasksStatus = (s: RootState) => s.tasks.status;
export const selectTasksError = (s: RootState) => s.tasks.error;
export const selectProjectFilter = (s: RootState) => s.tasks.projectFilter;
export const selectProjects = (s: RootState) => s.projects.items;

export const selectVisibleTasks = createSelector([selectAllTasks, selectProjectFilter], (tasks, filter) =>
  filter ? tasks.filter((t) => t.projectId === filter) : tasks,
);

export const selectTasksByStatus = createSelector([selectVisibleTasks], (tasks) => {
  const groups: Record<TaskStatus, Task[]> = { todo: [], in_progress: [], done: [] };
  for (const t of tasks) groups[t.status].push(t);
  return groups;
});
