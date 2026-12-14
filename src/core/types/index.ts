export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Project {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  projectId: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
}

export type NewTask = Pick<Task, 'title' | 'projectId' | 'priority'>;

/** Shared lifecycle for every async slice: predictable and uniform. */
export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
