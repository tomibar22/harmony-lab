/** Two layers against each other: how they are written, and what their clash is called. No UI here. */

import { Beat, Sign, layOut } from "./line";

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

/** So many strokes in the right hand against so many in the left, on the finest grid they share.
 *  The foot goes with one of them. One hand may take both, high and low. */
export function poly(a: number, b: number, { foot = b, one = false, bpm = 60 }: { foot?: number; one?: boolean; /** of the left hand */ bpm?: number } = {}): Beat {
  const n = lcm(a, b);
  const line = (k: number): Sign[] => Array.from({ length: n }, (_, i) => (i % (n / k) ? "." : "x"));
  const both = line(a).map((s, i): Sign => (s === "x" && line(b)[i] === "x" ? "b" : s === "x" ? "x" : line(b)[i] === "x" ? "o" : "."));
  const text = (s: Sign[]) => layOut(s, n / foot, foot);
  return { play: one ? text(both) : [text(line(a)), text(line(b))], bar: foot, bpm: Math.round((bpm * foot) / b) };
}

/** What the ear is given at every place where something is struck, in cells of the shared grid. */
export function polySteps(a: number, b: number): number[] {
  const n = lcm(a, b);
  const at = Array.from({ length: n }, (_, i) => i).filter((i) => i % (n / a) === 0 || i % (n / b) === 0);
  return at.map((x, i) => (at[i + 1] ?? n) - x);
}

/* ---------------- grouping and displacement ---------------- */

export type Clash =
  | { kind: "same" }
  /** one is a slower layer of the other, and they agree */
  | { kind: "nested" }
  | { kind: "grouping"; label: string; meets: number }
  | { kind: "shifted"; label: string }
  /** different lengths that never fall together */
  | { kind: "both" };
/** A layer every `n` cells from cell `k`, against one every `m` cells from the first. */
export function clash(m: number, n: number, k: number): Clash {
  const off = k % n;
  if (m === n) return off ? { kind: "shifted", label: `D${m}+${off}` } : { kind: "same" };
  const meet = Array.from({ length: lcm(m, n) }, (_, i) => i).some((i) => i % m === 0 && (i - off + n * m) % n === 0);
  if (!meet) return { kind: "both" };
  if (m % n === 0 || n % m === 0) return { kind: "nested" };
  return { kind: "grouping", label: `G${Math.max(m, n)}/${Math.min(m, n)}`, meets: lcm(m, n) };
}
export function clashBeat(m: number, n: number, k: number, cells = n === 5 ? lcm(m, 5) * 2 : 24, rate = 264): Beat {
  const text = (f: (i: number) => boolean) => layOut(Array.from({ length: cells }, (_, i) => (f(i) ? "x" : ".")), m, 2);
  return { play: [text((i) => i >= k && (i - k) % n === 0), text((i) => i % m === 0)], pulse: false, bar: 2, unit: m === 3 ? "q." : "q", bpm: Math.round(rate / m) };
}

/* ---------------- tighter and looser ---------------- */

export type Step = "home" | "half" | "quarter" | "three" | "five";
/** One bar of sixteen over a steady foot, and how hard it pulls against it. */
export const STEPS: { id: Step; he: string; line: string; pull: number; say: string }[] = [
  { id: "home", he: "ביחד", line: "x... x... x... x...", pull: 0, say: "אין התנגשות" },
  { id: "half", he: "באמצע", line: "..x. ..x. ..x. ..x.", pull: 1, say: "הזזה, הכי רחוק שאפשר מהרגל" },
  { id: "quarter", he: "צמוד", line: ".x.. .x.. .x.. .x..", pull: 2, say: "הזזה, צמוד לרגל" },
  { id: "three", he: "כל שלוש", line: "x..x ..x. .x.. x..x", pull: 3, say: "קיבוץ, עם מפגש פעם בשלוש פעמות" },
  { id: "five", he: "כל חמש", line: "x... .x.. ..x. ...x", pull: 4, say: "קיבוץ, בלי אף מפגש אחרי ההתחלה" },
];

/* ---------------- figures that do not care about the bar ---------------- */

/** A figure said again and again over so many bars of sixteen, cut where the last bar ends. */
export const crossed = (figure: string, bars: number): string => layOut(Array.from({ length: bars * 16 }, (_, i) => figure[i % figure.length]), 4, 4);
/** Bars until a figure of so many cells begins a bar again. */
export const barsToMeet = (cells: number): number => { let b = 1; while ((b * 16) % cells) b++; return b; };

/** Three groups over sixteen cells, the long one in any place, all of it moved on by some cells. */
export function threeGroups(long: 0 | 1 | 2, by = 0, figure: number[] = [0]): string {
  const signs = Array.from({ length: 16 }, () => ".");
  let t = by;
  for (let i = 0; i < 3; i++) {
    for (const f of figure) signs[(t + f) % 16] = "x";
    t += i === long ? 6 : 5;
  }
  return layOut(signs, 4, 4);
}
