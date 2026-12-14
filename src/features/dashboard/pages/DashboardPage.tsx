import { Card, ErrorMessage, Spinner } from '@/shared/components';
import { BarChart } from '../components/BarChart';
import { StatCards } from '../components/StatCards';
import { useDashboard } from '../hooks/useDashboard';

export function DashboardPage() {
  const d = useDashboard();
  return (
    <>
      <h1>Dashboard</h1>
      {d.isLoading && <Spinner label="Loading analytics…" />}
      {d.isError && <ErrorMessage message={d.error ?? 'Failed to load'} onRetry={d.reload} />}
      {d.isSuccess && (
        <>
          <StatCards stats={d.stats} />
          <div className="grid-2">
            <Card title="Progress by project">
              <BarChart
                title="Completed tasks per project"
                data={d.progress.map((p) => ({ label: p.name, value: p.done, max: p.total, color: p.color }))}
              />
            </Card>
            <Card title="Open tasks by priority">
              <BarChart title="Open tasks by priority" data={d.priorities} />
            </Card>
          </div>
        </>
      )}
    </>
  );
}
