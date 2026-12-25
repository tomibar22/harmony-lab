import { Fn, axisOf, fnOf } from "../twentieth/engine/axis";
import { mod12 } from "../twentieth/engine/sonority";
import { pcHe } from "../twentieth/Wheel";

/** The circle of fifths in three colours: every function owns a cross of four notes. */
export function AxisWheel({ tonic, show = ["T", "D", "S"], path = [], at, only, onPick, label }: {
  /** the home, on which the colours depend */
  tonic: number;
  /** the crosses to draw */
  show?: Fn[];
  /** roots in the order they are visited; the crosses make room for them */
  path?: number[];
  /** the root that sounds now */
  at?: number | null;
  /** notes that stay in colour while the others fade; without them, those of the crosses */
  only?: number[];
  onPick?: (pc: number) => void;
  label: string;
}) {
  const xy = (pc: number, r = 92) => {
    const a = (mod12(pc * 7) / 12) * 2 * Math.PI - Math.PI / 2;
    return [120 + r * Math.cos(a), 120 + r * Math.sin(a)] as const;
  };
  const cross = (fn: Fn) => {
    const [a, b, c, d] = axisOf(fn, tonic);
    return [[a, b, "main"], [c, d, "side"]] as const;
  };
  return (
    <svg className="tc-wheel bb-wheel" viewBox="0 0 240 240" role="group" aria-label={label}>
      <circle cx="120" cy="120" r="92" className="rim" />
      {(["T", "D", "S"] as Fn[]).filter((f) => !path.length && show.includes(f)).flatMap((f) =>
        cross(f).map(([a, b, kind]) => {
          const [[x1, y1], [x2, y2]] = [xy(a, 73), xy(b, 73)];
          return <line key={`${f}${kind}`} className={`axis ${f} ${kind}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })
      )}
      {path.slice(1).map((pc, i) => {
        const [[x1, y1], [x2, y2]] = [xy(path[i], 70), xy(pc, 70)];
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={at === pc ? "way on" : "way"} />;
      })}
      {Array.from({ length: 12 }, (_, pc) => {
        const [x, y] = xy(pc);
        const fn = fnOf(pc, tonic);
        const dim = only ? !only.includes(pc) : !show.includes(fn);
        const press = onPick && (() => onPick(pc));
        return (
          <g key={pc} className={`node ${fn}${dim ? " dim" : ""}${pc === tonic ? " home" : ""}${at === pc ? " on" : ""}`} data-pc={pc} {...(press && { role: "button", tabIndex: 0, "aria-label": pcHe(pc), onClick: press, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); press(); } } })}>
            <circle cx={x} cy={y} r="19" />
            <text x={x} y={y + 4.5} textAnchor="middle">{pcHe(pc)}</text>
          </g>
        );
      })}
    </svg>
  );
}
