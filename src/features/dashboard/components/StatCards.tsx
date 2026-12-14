import type { DashboardStats } from '../selectors';

export function StatCards({ stats }: { stats: DashboardStats }) {
  const items = [
    { label: 'Total tasks', value: stats.total },
    { label: 'In progress', value: stats.inProgress },
    { label: 'Completed', value: stats.done },
    { label: 'Completion rate', value: `${stats.completionRate}%` },
  ];
  return (
    <div className="stats">
      {items.map((i) => (
        <div className="stat" key={i.label}>
          <span className="stat__value">{i.value}</span>
          <span className="stat__label">{i.label}</span>
        </div>
      ))}
    </div>
  );
}
