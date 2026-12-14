import type { Project, Task, TaskStatus } from '@/core/types';

const NEXT: Record<TaskStatus, TaskStatus | null> = { todo: 'in_progress', in_progress: 'done', done: null };
const PREV: Record<TaskStatus, TaskStatus | null> = { todo: null, in_progress: 'todo', done: 'in_progress' };

interface Props {
  task: Task;
  project?: Project;
  onMove: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

/** Presenter: renders one task, reports intent through callbacks. */
export function TaskCard({ task, project, onMove, onDelete }: Props) {
  const next = NEXT[task.status];
  const prev = PREV[task.status];
  return (
    <article className="task" data-testid={`task-${task.id}`}>
      <div className="task__top">
        <span className="dot" style={{ background: project?.color }} title={project?.name} />
        <strong>{task.title}</strong>
      </div>
      <div className="task__meta">
        <span className={`tag tag--${task.priority}`}>{task.priority}</span>
        <span>{project?.name}</span>
      </div>
      <div className="task__actions">
        {prev && (
          <button className="btn btn--small" onClick={() => onMove(task.id, prev)} aria-label={`Move ${task.title} back`}>
            ←
          </button>
        )}
        {next && (
          <button className="btn btn--small" onClick={() => onMove(task.id, next)} aria-label={`Move ${task.title} forward`}>
            →
          </button>
        )}
        <button className="btn btn--small btn--danger" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`}>
          ✕
        </button>
      </div>
    </article>
  );
}
