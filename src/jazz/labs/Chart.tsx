import { showSymbol } from "../../twentieth/engine/symbols";

/** The bars of a tune, four in a row. `on` is the bar that sounds now, `fresh` are bars that changed. */
export function Chart({ changes, on, fresh = [], label }: { changes: string; on?: number | null; fresh?: number[]; label: string }) {
  const bars = changes.split("|").map((b) => b.trim().split(/\s+/));
  return (
    <ol className="jz-chart" dir="ltr" aria-label={label}>
      {bars.map((b, i) => (
        <li key={i} className={`${on === i ? "on" : ""}${fresh.includes(i) ? " fresh" : ""}`}>
          {b.map((x, k) => <span key={k}>{x === "." ? "–" : showSymbol(x)}</span>)}
        </li>
      ))}
      {Array.from({ length: (4 - (bars.length % 4)) % 4 }, (_, i) => <li key={`e${i}`} aria-hidden />)}
    </ol>
  );
}
/** Which bars differ between two charts of the same length. */
export const freshBars = (now: string, before?: string): number[] => {
  if (!before) return [];
  const [a, b] = [now, before].map((x) => x.split("|").map((y) => y.trim()));
  return a.length !== b.length ? [] : a.flatMap((x, i) => (x === b[i] ? [] : [i]));
};
