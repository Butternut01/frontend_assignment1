import { useState, type FormEvent } from 'react';
import type { NewTask, Project, TaskPriority } from '@/core/types';

interface Props {
  projects: Project[];
  disabled?: boolean;
  onSubmit: (task: NewTask) => void;
}

export function TaskForm({ projects, disabled, onSubmit }: Props) {
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');

  const effectiveProject = projectId || projects[0]?.id || '';

  const handle = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !effectiveProject) return;
    onSubmit({ title: title.trim(), projectId: effectiveProject, priority });
    setTitle('');
  };

  return (
    <form className="inline-form" onSubmit={handle}>
      <input placeholder="New task title" aria-label="Task title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <select aria-label="Project" value={effectiveProject} onChange={(e) => setProjectId(e.target.value)}>
        {projects.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
      <select aria-label="Priority" value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button className="btn btn--primary" disabled={disabled || !title.trim()}>
        Add task
      </button>
    </form>
  );
}
