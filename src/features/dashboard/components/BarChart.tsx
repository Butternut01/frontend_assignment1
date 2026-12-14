export interface BarDatum {
  label: string;
  value: number;
  max?: number;
  color?: string;
}

/** Dependency-free SVG horizontal bar chart (data visualization). */
export function BarChart({ data, title }: { data: BarDatum[]; title: string }) {
  const rowH = 34;
  const labelW = 150;
  const barW = 260;
  const peak = Math.max(1, ...data.map((d) => d.max ?? d.value));
  return (
    <svg role="img" aria-label={title} viewBox={`0 0 ${labelW + barW + 50} ${data.length * rowH + 8}`} className="chart">
      {data.map((d, i) => {
        const y = i * rowH + 4;
        const w = (d.value / peak) * barW;
        return (
          <g key={d.label}>
            <text x={0} y={y + 18} className="chart__label">
              {d.label}
            </text>
            <rect x={labelW} y={y + 4} width={barW} height={18} rx={4} className="chart__track" />
            <rect x={labelW} y={y + 4} width={w} height={18} rx={4} fill={d.color ?? 'var(--accent)'} />
            <text x={labelW + barW + 8} y={y + 18} className="chart__value">
              {d.value}
              {d.max !== undefined ? `/${d.max}` : ''}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
