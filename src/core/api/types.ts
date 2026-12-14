import type { NewTask, Project, Task, TaskStatus, User } from '@/core/types';

/**
 * The only thing the rest of the app knows about the backend.
 * Swap the mock for a real fetch-based client without touching features.
 */
export interface ApiClient {
  login(email: string, password: string): Promise<{ user: User; token: string }>;
  restoreSession(token: string): Promise<User>;
  getProjects(): Promise<Project[]>;
  getTasks(): Promise<Task[]>;
  createTask(input: NewTask): Promise<Task>;
  updateTaskStatus(id: string, status: TaskStatus): Promise<Task>;
  deleteTask(id: string): Promise<string>;
  /** Dev tool: 0..1 chance that any request fails (used by the Settings page). */
  setFailureRate(rate: number): void;
}

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
    this.name = 'ApiError';
  }
}
