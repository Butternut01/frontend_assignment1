import type { Project, Task, TaskStatus } from '@/core/types';
import { TaskCard } from './TaskCard';

const COLUMNS: Array<{ status: TaskStatus; title: string }> = [
  { status: 'todo', title: 'To do' },
  { status: 'in_progress', title: 'In progress' },
  { status: 'done', title: 'Done' },
];

interface Props {
  groups: Record<TaskStatus, Task[]>;
  projects: Project[];
  onMove: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

/** Presenter: three-column Kanban board. */
export function TaskBoard({ groups, projects, onMove, onDelete }: Props) {
  return (
    <div className="board">
      {COLUMNS.map((col) => (
        <div className="column" key={col.status}>
          <h3>
            {col.title} <span className="count">{groups[col.status].length}</span>
          </h3>
          {groups[col.status].map((t) => (
            <TaskCard key={t.id} task={t} project={projects.find((p) => p.id === t.projectId)} onMove={onMove} onDelete={onDelete} />
          ))}
          {groups[col.status].length === 0 && <p className="empty">Nothing here</p>}
        </div>
      ))}
    </div>
  );
}
