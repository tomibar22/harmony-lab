import { mod12 } from "./engine/sonority";

const WHITE = new Set([0, 2, 4, 5, 7, 9, 11]);
export type KeyTone = "on" | "given" | "ok" | "bad" | "soft";

/** Keys to press and to look at. On a phone the row scrolls rather than shrink. */
export function Piano({ from, to, tones, names, onKey, say, label }: { from: number; to: number; tones: Record<number, KeyTone | undefined>; names?: Record<number, string>; onKey: (midi: number) => void; say: (midi: number) => string; label: string }) {
  const all = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const whites = all.filter((m) => WHITE.has(mod12(m)));
  const w = 100 / whites.length;
  const key = (m: number) => {
    const black = !WHITE.has(mod12(m));
    const x = black ? (whites.indexOf(m - 1) + 1) * w - w * 0.33 : whites.indexOf(m) * w;
    return (
      <button
        key={m}
        className={`tc-key-${black ? "b" : "w"}${tones[m] ? ` ${tones[m]}` : ""}`}
        style={{ left: `${x}%`, width: `${black ? w * 0.66 : w}%` }}
        aria-pressed={tones[m] === "on" || tones[m] === "given"}
        aria-label={say(m)}
        data-midi={m}
        onClick={() => onKey(m)}
      >
        {names?.[m] && <span>{names[m]}</span>}
      </button>
    );
  };
  return (
    <div className="tc-piano-room" dir="ltr">
      <div className="tc-piano" style={{ minWidth: `${whites.length * 2.2}rem`, maxWidth: `${whites.length * 2.7}rem` }} role="group" aria-label={label}>
        {whites.map(key)}
        {all.filter((m) => !WHITE.has(mod12(m))).map(key)}
      </div>
    </div>
  );
}
