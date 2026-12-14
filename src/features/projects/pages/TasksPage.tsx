import { Card, ErrorMessage, Spinner } from '@/shared/components';
import { ProjectFilter } from '../components/ProjectFilter';
import { TaskBoard } from '../components/TaskBoard';
import { TaskForm } from '../components/TaskForm';
import { useTaskBoard } from '../hooks/useTaskBoard';

/** Container page: composes presenters, handles loading / error / success. */
export function TasksPage() {
  const b = useTaskBoard();
  return (
    <>
      <h1>Tasks</h1>
      <Card title="Add task">
        <TaskForm projects={b.projects} disabled={b.isLoading} onSubmit={b.add} />
      </Card>
      <Card title="Board" action={<ProjectFilter projects={b.projects} value={b.filter} onChange={b.setFilter} />}>
        {b.isLoading && <Spinner label="Loading tasks…" />}
        {b.isError && <ErrorMessage message={b.error ?? 'Failed to load'} onRetry={b.reload} />}
        {b.isSuccess && <TaskBoard groups={b.groups} projects={b.projects} onMove={b.move} onDelete={b.remove} />}
      </Card>
    </>
  );
}
