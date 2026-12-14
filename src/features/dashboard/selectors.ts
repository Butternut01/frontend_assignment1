import { createSelector } from '@reduxjs/toolkit';
import { selectAllTasks, selectProjects } from '@/features/projects';

export interface DashboardStats {
  total: number;
  done: number;
  inProgress: number;
  todo: number;
  completionRate: number;
}

export interface ProjectProgress {
  projectId: string;
  name: string;
  color: string;
  done: number;
  total: number;
}

export const selectStats = createSelector([selectAllTasks], (tasks): DashboardStats => {
  const done = tasks.filter((t) => t.status === 'done').length;
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  return {
    total: tasks.length,
    done,
    inProgress,
    todo: tasks.length - done - inProgress,
    completionRate: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
  };
});

export const selectProjectProgress = createSelector([selectAllTasks, selectProjects], (tasks, projects): ProjectProgress[] =>
  projects.map((p) => {
    const mine = tasks.filter((t) => t.projectId === p.id);
    return { projectId: p.id, name: p.name, color: p.color, total: mine.length, done: mine.filter((t) => t.status === 'done').length };
  }),
);

export const selectPriorityBreakdown = createSelector([selectAllTasks], (tasks) =>
  (['high', 'medium', 'low'] as const).map((p) => ({
    label: p,
    value: tasks.filter((t) => t.priority === p && t.status !== 'done').length,
  })),
);
