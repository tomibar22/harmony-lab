/** A rhythm written as text, and what is struck in it. No UI and no sound here.
 *
 *  "x..x ..x. ..x. x..." is one bar of four beats. A space ends a beat, "|" ends a bar.
 *  The number of signs in a beat is its division, so "xxx" is a triplet and "x.xx"
 *  is sixteenths. "xxx*2" is three strokes over two beats, "xxxxx*4" five over four.
 *
 *  x high  o low  X O the same with an accent  g ghost  b both  . nothing */

export type Sign = "x" | "o" | "X" | "O" | "g" | "b" | ".";
export type Group = { /** beat it starts on */ t: number; /** beats it covers */ span: number; cells: Sign[]; /** place of its first cell in the line */ first: number };
export type Stroke = { /** in beats */ t: number; /** length of its cell, in beats */ len: number; sign: Exclude<Sign, ".">; cell: number };
export type Line = { groups: Group[]; strokes: Stroke[]; beats: number; cells: number; bars: number[] };

const LINES = new Map<string, Line>();
export function readLine(text: string): Line {
  const old = LINES.get(text);
  if (old) return old;
  const groups: Group[] = [];
  const bars = [0];
  let [t, first] = [0, 0];
  for (const w of text.trim().split(/\s+/)) {
    if (w === "|") {
      bars.push(0);
      continue;
    }
    const m = /^([xoXOgb.]+)(?:\*(\d))?$/.exec(w);
    if (!m) throw new Error(`unreadable beat: "${w}" in "${text}"`);
    const cells = [...m[1]] as Sign[];
    const span = Number(m[2] ?? 1);
    groups.push({ t, span, cells, first });
    bars[bars.length - 1] += span;
    t += span;
    first += cells.length;
  }
  const strokes = groups.flatMap((g) =>
    g.cells.flatMap((sign, i): Stroke[] => (sign === "." ? [] : [{ t: g.t + (i * g.span) / g.cells.length, len: g.span / g.cells.length, sign, cell: g.first + i }]))
  );
  const line = { groups, strokes, beats: t, cells: first, bars };
  LINES.set(text, line);
  return line;
}

/** The place in time of a cell, in beats. */
export function timeOf(line: Line, cell: number): number {
  const g = groupOf(line, cell);
  return g.t + ((cell - g.first) * g.span) / g.cells.length;
}
export const groupOf = (line: Line, cell: number): Group => line.groups.find((g) => cell >= g.first && cell < g.first + g.cells.length)!;

/** Signs without the spaces between them. */
export const signsOf = (text: string): Sign[] => readLine(text).groups.flatMap((g) => g.cells);

/** The same beats and bars, with other signs in them. */
export function withSigns(text: string, signs: Sign[]): string {
  let k = 0;
  return text.replace(/[xoXOgb.]/g, () => signs[k++] ?? ".");
}

/** Signs laid out in beats of `per` cells and bars of `bar` beats. */
export function layOut(signs: (Sign | string)[] | string, per: number, bar: number): string {
  const all = [...signs];
  const beats: string[] = [];
  for (let i = 0; i < all.length; i += per) beats.push(all.slice(i, i + per).join(""));
  const bars: string[] = [];
  for (let i = 0; i < beats.length; i += bar) bars.push(beats.slice(i, i + bar).join(" "));
  return bars.join(" | ");
}

/** A line said again and again until it fills so many beats. */
export function fill(text: string, beats: number): string {
  const n = Math.round(beats / readLine(text).beats);
  return n <= 1 ? text : Array.from({ length: n }, () => text).join(" | ");
}

/* ---------------- a groove: what is played, and what it is played against ---------------- */

export type Unit = "q" | "q." | "e" | "h";
export type Beat = {
  /** the pattern; two lines are the right hand and the left */
  play: string | [string, string];
  /** a timeline beside it */
  time?: string;
  /** the foot: every beat, unless it is written otherwise or taken away */
  pulse?: string | false;
  /** beats in a bar */
  bar?: number;
  /** what one beat is worth on paper */
  unit?: Unit;
  /** beats felt together, when they are not equal: [2, 2, 3] */
  feel?: number[];
  /** beats in a minute */
  bpm?: number;
  /** the pattern on its way to another of as many strokes, from 0 to 1 */
  bend?: { to: string; by: number };
};
export type Role = "play" | "right" | "left" | "time" | "pulse";
export type Layer = { role: Role; text: string; line: Line };
export const ROLE_HE: Record<Role, string> = { play: "דפוס", right: "ימין", left: "שמאל", time: "ציר", pulse: "פעמה" };

export const barOf = (b: Beat) => b.bar ?? (b.feel ? b.feel.reduce((x, y) => x + y, 0) : 4);
export const bpmOf = (b: Beat) => b.bpm ?? 84;
export const unitOf = (b: Beat): Unit => b.unit ?? "q";
export const linesOf = (b: Beat): string[] => (typeof b.play === "string" ? [b.play] : b.play);

/** Every line over the whole length, from the hands down to the foot. */
export function layersOf(b: Beat): Layer[] {
  const lines = [...linesOf(b), ...(b.time ? [b.time] : []), ...(b.pulse ? [b.pulse] : [])];
  const beats = Math.max(...lines.map((l) => readLine(l).beats));
  const layer = (role: Role, text: string): Layer => {
    const whole = fill(text, beats);
    return { role, text: whole, line: readLine(whole) };
  };
  const bar = barOf(b);
  const foot = b.pulse ?? (b.feel ? b.feel.flatMap((n) => Array.from({ length: n }, (_, i) => (i ? "." : "x"))).join(" ") : Array.from({ length: Math.min(bar, beats) }, () => "x").join(" "));
  return [
    ...(typeof b.play === "string" ? [b.bend ? { ...layer("play", b.play), line: bent(layer("play", b.play).line, readLine(fill(b.bend.to, beats)), b.bend.by) } : layer("play", b.play)] : [layer("right", b.play[0]), layer("left", b.play[1])]),
    ...(b.time ? [layer("time", b.time)] : []),
    ...(foot ? [layer("pulse", foot)] : []),
  ];
}
/** Strokes on their way to where the same strokes stand in another line. */
export function bent(line: Line, to: Line, by: number): Line {
  if (to.strokes.length !== line.strokes.length) throw new Error("a pattern bends only into one of as many strokes");
  const scale = line.beats / to.beats;
  return { ...line, strokes: line.strokes.map((s, i) => ({ ...s, t: s.t + (to.strokes[i].t * scale - s.t) * by })) };
}

export const beatsOf = (b: Beat): number => layersOf(b)[0].line.beats;

/** The first beat of every group that is felt, for numbers and for the count. */
export function countOf(b: Beat): number[] {
  if (!b.feel) return Array.from({ length: barOf(b) }, (_, i) => i);
  let t = 0;
  return b.feel.map((n) => (t += n) - n);
}

/* ---------------- looking at a pattern ---------------- */

const struck = (s: Sign) => s !== "." && s !== "g";
/** Cells that sound, ghost notes left out. */
export const hits = (text: string): number[] => signsOf(text).flatMap((s, i) => (struck(s) ? [i] : []));

/** Distances from every stroke to the next one, going round. */
export function steps(text: string): number[] {
  const h = hits(text);
  const n = signsOf(text).length;
  return h.map((x, i) => (i + 1 < h.length ? h[i + 1] - x : n - x + h[0]));
}

/** The same pattern begun so many cells later. */
export function shift(text: string, by: number): string {
  const s = signsOf(text);
  const n = s.length;
  return withSigns(text, s.map((_, i) => s[(((i - by) % n) + n) % n]));
}
export const reverseImage = (text: string): string => withSigns(text, signsOf(text).map((s) => (struck(s) ? "." : "x")));

/** Where the ear tends to begin: after the largest silence. */
export function startsAt(text: string): number[] {
  const h = hits(text);
  if (!h.length) return [];
  const d = steps(text);
  const top = Math.max(...d);
  return h.filter((_, i) => d[(i + h.length - 1) % h.length] === top);
}

/** k strokes as evenly as n cells allow, the first of them at the start. */
export const spread = (k: number, n: number): Sign[] => Array.from({ length: n }, (_, i) => ((i * k) % n < k ? "x" : "."));

/** Strokes that touch each other are one figure. */
export function figures(text: string): number[][] {
  const h = hits(text);
  const n = signsOf(text).length;
  if (h.length === n) return [h];
  const from = h.filter((x) => !h.includes((x + n - 1) % n));
  return from.map((x) => {
    const f = [x];
    while (h.includes((f[f.length - 1] + 1) % n)) f.push((f[f.length - 1] + 1) % n);
    return f;
  });
}

/** One rhythm out of two hands. */
export function composite(a: string, b: string): number[] {
  return [...new Set([...readLine(a).strokes, ...readLine(b).strokes].map((s) => Math.round(s.t * 1e6) / 1e6))].sort((x, y) => x - y);
}
