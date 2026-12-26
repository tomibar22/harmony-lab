/** Layers of evenly spaced points, one under the other. What stands in more layers is heavier. */
export type PulseRow = { he: string; /** beats from one point to the next */ every: number; /** beats before the first point */ from?: number; off?: boolean };

export function Pulses({ rows, total, at, numbers }: { rows: PulseRow[]; total: number; at: number | null; /** what is counted under the points, by beat */ numbers?: (string | null)[] }) {
  const [W, H, L] = [640, 34, 74];
  const x = (t: number) => L + 12 + (t / total) * (W - L - 16);
  return (
    <svg className="rh-pulses" viewBox={`0 0 ${W} ${rows.length * H + (numbers ? 26 : 6)}`} role="img" aria-label="שכבות הפעימה">
      {rows.map((r, i) => {
        const points = Array.from({ length: Math.ceil((total - (r.from ?? 0)) / r.every - 1e-6) }, (_, k) => (r.from ?? 0) + k * r.every);
        const y = i * H + 18;
        const last = points.filter((t) => at !== null && t <= at + 1e-6).pop();
        return (
          <g key={r.he} className={r.off ? "off" : ""}>
            <text x={L - 10} y={y + 4} textAnchor="end">{r.he}</text>
            <line x1={x(0)} x2={W - 4} y1={y} y2={y} />
            {points.map((t) => <circle key={t} cx={x(t)} cy={y} r={3 + i * (6 / Math.max(1, rows.length - 1))} className={last === t && !r.off ? "on" : ""} />)}
          </g>
        );
      })}
      {numbers?.map((n, t) => n && <text key={t} className="num" x={x(t)} y={rows.length * H + 18} textAnchor="middle">{n}</text>)}
    </svg>
  );
}
