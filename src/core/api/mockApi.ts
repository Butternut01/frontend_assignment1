import { ApiError, type ApiClient } from './types';
import type { Project, Task, User } from '@/core/types';

const DEMO_USER: User = { id: 'u1', name: 'Alex Morgan', email: 'demo@taskflow.dev', role: 'Project Manager' };
const DEMO_PASSWORD = 'password123';

const seedProjects = (): Project[] => [
  { id: 'p1', name: 'Website Redesign', color: '#6366f1' },
  { id: 'p2', name: 'Mobile App', color: '#10b981' },
  { id: 'p3', name: 'Analytics Platform', color: '#f59e0b' },
];

const seedTasks = (): Task[] => {
  const now = Date.now();
  const day = 86_400_000;
  const rows: Array<[string, string, Task['status'], Task['priority']]> = [
    ['Create wireframes', 'p1', 'done', 'high'],
    ['Design landing page', 'p1', 'in_progress', 'high'],
    ['Write copy for homepage', 'p1', 'todo', 'medium'],
    ['Set up CI pipeline', 'p2', 'done', 'medium'],
    ['Implement push notifications', 'p2', 'in_progress', 'high'],
    ['App store screenshots', 'p2', 'todo', 'low'],
    ['Define KPI list', 'p3', 'done', 'medium'],
    ['Build ETL job', 'p3', 'in_progress', 'high'],
    ['Create dashboard mock-ups', 'p3', 'todo', 'medium'],
    ['Accessibility audit', 'p1', 'todo', 'high'],
  ];
  return rows.map(([title, projectId, status, priority], i) => ({
    id: `t${i + 1}`,
    title,
    projectId,
    status,
    priority,
    createdAt: new Date(now - (rows.length - i) * day).toISOString(),
  }));
};

export interface MockApiOptions {
  /** Artificial latency in ms (use 0 in tests). */
  latency?: number;
  failureRate?: number;
}

/** In-memory fake backend with latency and optional random failures. */
export function createMockApi({ latency = 500, failureRate = 0 }: MockApiOptions = {}): ApiClient {
  let projects = seedProjects();
  let tasks = seedTasks();
  let failRate = failureRate;
  let nextId = tasks.length + 1;

  const respond = async <T>(produce: () => T): Promise<T> => {
    await new Promise((r) => setTimeout(r, latency));
    if (Math.random() < failRate) throw new ApiError('Network error: the server did not respond', 503);
    return produce();
  };

  return {
    login: (email, password) =>
      respond(() => {
        if (email.trim().toLowerCase() !== DEMO_USER.email || password !== DEMO_PASSWORD) {
          throw new ApiError('Invalid email or password', 401);
        }
        return { user: DEMO_USER, token: 'mock-token-u1' };
      }),
    restoreSession: (token) =>
      respond(() => {
        if (token !== 'mock-token-u1') throw new ApiError('Session expired', 401);
        return DEMO_USER;
      }),
    getProjects: () => respond(() => [...projects]),
    getTasks: () => respond(() => [...tasks]),
    createTask: (input) =>
      respond(() => {
        const task: Task = { ...input, id: `t${nextId++}`, status: 'todo', createdAt: new Date().toISOString() };
        tasks = [...tasks, task];
        return task;
      }),
    updateTaskStatus: (id, status) =>
      respond(() => {
        const existing = tasks.find((t) => t.id === id);
        if (!existing) throw new ApiError('Task not found', 404);
        const updated = { ...existing, status };
        tasks = tasks.map((t) => (t.id === id ? updated : t));
        return updated;
      }),
    deleteTask: (id) =>
      respond(() => {
        if (!tasks.some((t) => t.id === id)) throw new ApiError('Task not found', 404);
        tasks = tasks.filter((t) => t.id !== id);
        return id;
      }),
    setFailureRate: (rate) => {
      failRate = rate;
    },
  };
}
// kept so projects can be extended later without changing the factory signature
export type { Project };
