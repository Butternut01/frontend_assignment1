import type { Project } from '@/core/types';

interface Props {
  projects: Project[];
  value: string | null;
  onChange: (id: string | null) => void;
}

export function ProjectFilter({ projects, value, onChange }: Props) {
  return (
    <label className="filter">
      Project:{' '}
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value || null)}>
        <option value="">All projects</option>
        {projects.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
    </label>
  );
}
