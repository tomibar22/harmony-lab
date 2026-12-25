import { mod12 } from "./engine/sonority";

const NAMES = ["דו", "רה♭", "רה", "מי♭", "מי", "פה", "פה♯", "סול", "לה♭", "לה", "סי♭", "סי"];
export const pcHe = (pc: number) => NAMES[mod12(pc)];

/** The twelve notes round a circle, and a path that goes between them. */
export function Wheel({ order = "fifths", path = [], at, marks = [], also = [], onPick, label }: { order?: "fifths" | "chromatic"; /** notes in the order they are visited */ path?: number[]; /** the note that sounds now */ at?: number | null; marks?: number[]; /** a second colour */ also?: number[]; onPick?: (pc: number) => void; label: string }) {
  const place = (pc: number) => (order === "fifths" ? mod12(pc * 7) : mod12(pc));
  const xy = (pc: number, r = 92) => {
    const a = (place(pc) / 12) * 2 * Math.PI - Math.PI / 2;
    return [120 + r * Math.cos(a), 120 + r * Math.sin(a)] as const;
  };
  return (
    <svg className="tc-wheel" viewBox="0 0 240 240" role="group" aria-label={label}>
      <circle cx="120" cy="120" r="92" className="rim" />
      {path.slice(1).map((pc, i) => {
        const [x1, y1] = xy(path[i], 74);
        const [x2, y2] = xy(pc, 74);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={at !== null && at !== undefined && at === pc ? "way on" : "way"} />;
      })}
      {NAMES.map((n, pc) => {
        const [x, y] = xy(pc);
        const cls = ["node", marks.includes(pc) || path.includes(pc) ? "in" : "", also.includes(pc) ? "also" : "", at === pc ? "on" : ""].join(" ");
        const press = onPick && (() => onPick(pc));
        return (
          <g key={pc} className={cls} data-pc={pc} {...(press && { role: "button", tabIndex: 0, "aria-label": n, onClick: press, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); press(); } } })}>
            <circle cx={x} cy={y} r="19" />
            <text x={x} y={y + 4.5} textAnchor="middle">{n}</text>
          </g>
        );
      })}
    </svg>
  );
}
