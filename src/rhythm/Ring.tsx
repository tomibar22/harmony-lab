import { Beat, barOf, countOf, layersOf, timeOf } from "./engine/line";
import type { CellAt, Tones } from "./Grid";

const C = 130;
/** The groove as a circle: it has no beginning, only a place where one starts to count. */
export function Ring({ beat, at, onCell, tones, label = "הדפוס כמעגל" }: { beat: Beat; at?: number | null; onCell?: (x: CellAt) => void; tones?: Tones; label?: string }) {
  const layers = layersOf(beat);
  const beats = layers[0].line.beats;
  const bar = barOf(beat);
  const count = countOf(beat);
  const feet = layers.find((l) => l.role === "pulse")?.line.strokes.map((s) => s.t) ?? [];
  const rows = layers.filter((l) => l.role !== "pulse");
  const xy = (t: number, r: number) => { const a = (t / beats) * 2 * Math.PI - Math.PI / 2; return [C + r * Math.cos(a), C + r * Math.sin(a)] as const; };
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
  const [hx, hy] = xy(at ?? 0, 98);
  return (
    <svg className="rh-ring" viewBox="0 0 260 260" role="group" aria-label={label}>
      {Array.from({ length: Math.round(beats) }, (_, t) => t).map((t) => {
        const [x, y] = xy(t, 118);
        const n = count.indexOf(t % bar);
        return n < 0 ? null : <text key={t} x={x} y={y + 4} textAnchor="middle" className={feet.some((f) => near(f, t)) ? "foot" : ""}>{n + 1}</text>;
      })}
      {at !== null && at !== undefined && <line className="hand" x1={C} y1={C} x2={hx} y2={hy} />}
      {rows.map(({ role, line }, li) => {
        const r = 98 - li * 34;
        const corners = line.strokes.filter((s) => s.sign !== "g").map((s) => xy(s.t, r).join(","));
        return (
          <g key={role} className={role}>
            <circle className="track" cx={C} cy={C} r={r} />
            {corners.length > 1 && <polygon points={corners.join(" ")} />}
            {Array.from({ length: line.cells }, (_, cell) => {
              const s = line.strokes.find((x) => x.cell === cell);
              const t = s?.t ?? timeOf(line, cell);
              const [x, y] = xy(t, r);
              const g = line.groups.find((z) => cell >= z.first && cell < z.first + z.cells.length)!;
              const len = g.span / g.cells.length;
              const on = at !== null && at !== undefined && at >= t - 1e-6 && at < t + len - 1e-6;
              const tone = tones?.({ role, cell });
              const big = s ? (s.sign === "g" ? 4 : s.sign === "X" || s.sign === "O" ? 10 : 8) : 2.6;
              const can = !!onCell && role !== "time";
              const go = () => onCell!({ role, cell });
              return (
                <g key={cell} data-role={role} data-cell={cell} className={`dot${s ? ` s-${s.sign.toLowerCase()}` : ""}${on ? " on" : ""}${tone ? ` t-${tone}` : ""}`}
                  {...(can && { role: "button", tabIndex: 0, "aria-pressed": !!s, "aria-label": `מקום ${cell + 1} מתוך ${line.cells}`, onClick: go, onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } } })}>
                  {can && <circle className="hit" cx={x} cy={y} r="12" />}
                  <circle cx={x} cy={y} r={big} />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
