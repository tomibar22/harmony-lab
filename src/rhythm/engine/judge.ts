/** Listening to someone who plays along. All times here are in seconds. */

import { Beat, barOf, layersOf } from "./line";

export type Hand = 0 | 1;
export type Target = { /** in beats from the first downbeat */ t: number; hand: Hand; bar: number };
export type Tap = { /** in seconds from the first downbeat, as it was heard */ s: number; hand?: Hand };
export type Heard = Target & { /** how late, in seconds; missing when it was not played */ late?: number };
export type Verdict = {
  ok: boolean;
  heard: Heard[];
  /** taps that belong to nothing */
  extra: number[];
  missed: number;
  /** how far from its place a stroke falls, on average */
  spread: number;
  /** the same delay in every tap: the hand, or the device */
  offset: number;
  /** how far the strokes slid in the silent bars, late is positive; null when there were none */
  drift: number | null;
};

/** Every stroke that is to be played in so many bars. */
export function targetsOf(beat: Beat, bars: number): Target[] {
  const bar = barOf(beat);
  const hands = layersOf(beat).filter((l) => l.role === "play" || l.role === "right" || l.role === "left");
  const length = hands[0].line.beats;
  return hands
    .flatMap(({ line, role }) =>
      Array.from({ length: Math.ceil((bars * bar) / length) }, (_, r) => line.strokes.filter((s) => s.sign !== "g").map((s) => r * length + s.t)).flat().map((t): Target => ({ t, hand: role === "left" ? 1 : 0, bar: Math.floor(t / bar + 1e-6) }))
    )
    .filter((x) => x.t < bars * bar - 1e-6)
    .sort((a, b) => a.t - b.t || a.hand - b.hand);
}

const median = (l: number[]) => (l.length ? [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)] : 0);
const mean = (l: number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);
/** no hand and no device is later than this as a habit */
const HABIT = 0.13;

export function judge(targets: Target[], taps: Tap[], spb: number, silent: number[] = []): Verdict {
  const at = targets.map((x) => x.t * spb);
  // a tap may be off by a little less than half the way to the next stroke of the same hand
  const near = (i: number) => {
    const others = targets.flatMap((x, k) => (k !== i && x.hand === targets[i].hand ? [Math.abs(at[k] - at[i])] : [])).filter((d) => d > 1e-6);
    return Math.min(0.17, 0.48 * Math.min(...others, 1));
  };
  const reach = targets.map((_, i) => near(i));
  const match = (offset: number) => {
    const pairs = targets.flatMap((x, i) => taps.flatMap((p, k) => {
      const late = p.s - offset - at[i];
      return (p.hand === undefined || p.hand === x.hand) && Math.abs(late) <= reach[i] ? [{ i, k, late }] : [];
    })).sort((a, b) => Math.abs(a.late) - Math.abs(b.late));
    const [byTarget, used] = [new Map<number, number>(), new Set<number>()];
    for (const { i, k, late } of pairs) if (!byTarget.has(i) && !used.has(k)) { byTarget.set(i, late); used.add(k); }
    return { byTarget, used };
  };
  // the delay that lets the most strokes find their place, and leaves them closest to it
  let best = { offset: 0, ...match(0) };
  const worth = (m: { byTarget: Map<number, number> }) => m.byTarget.size - mean([...m.byTarget.values()].map(Math.abs));
  for (let o = -HABIT; o <= HABIT + 1e-9; o += 0.01) {
    const m = match(o);
    if (worth(m) > worth(best) + 1e-9) best = { offset: o, ...m };
  }
  const fine = Math.max(-HABIT, Math.min(HABIT, best.offset + median([...best.byTarget.values()])));
  const { byTarget, used } = match(fine);
  const heard = targets.map((x, i): Heard => ({ ...x, ...(byTarget.has(i) && { late: byTarget.get(i)! }) }));
  const extra = taps.filter((_, k) => !used.has(k)).map((p) => p.s - fine);
  const missed = heard.filter((x) => x.late === undefined).length;
  const lates = heard.flatMap((x) => (x.late === undefined ? [] : [x.late]));
  const alone = heard.filter((x) => silent.includes(x.bar) && x.late !== undefined).map((x) => x.late!);
  const led = heard.filter((x) => !silent.includes(x.bar) && x.late !== undefined).map((x) => x.late!);
  const spread = mean(lates.map(Math.abs));
  return {
    ok: targets.length > 0 && missed <= targets.length * 0.12 && extra.length <= targets.length * 0.12 && spread <= 0.07,
    heard, extra, missed, spread, offset: fine,
    drift: silent.length && alone.length && led.length ? mean(alone) - mean(led) : null,
  };
}

const ms = (s: number) => `${Math.round(Math.abs(s) * 1000)} אלפיות השנייה`;
/** The verdict in words: what was good, and the one thing to work on. */
export function sayVerdict(v: Verdict): string {
  if (!v.heard.some((x) => x.late !== undefined)) return "לא נשמעה הקשה במקום. נסו להקשיב סיבוב אחד, ורק אז להצטרף.";
  const tight = v.spread <= 0.02 ? "הדוק מאוד" : v.spread <= 0.038 ? "הדוק" : v.spread <= 0.07 ? "במקום, ואפשר להדק עוד" : "ההקשות עוד מתפזרות";
  const wrong = [v.missed ? (v.missed === 1 ? "הקשה אחת חסרה" : `${v.missed} הקשות חסרות`) : "", v.extra.length ? (v.extra.length === 1 ? "הקשה אחת מיותרת" : `${v.extra.length} הקשות מיותרות`) : ""].filter(Boolean).join(", ");
  const slid = v.drift !== null && Math.abs(v.drift) > 0.03 ? ` כשנשארתם לבד ${v.drift < 0 ? "הקדמתם" : "איחרתם"} ב־${ms(v.drift)}.` : v.drift !== null ? " גם לבד החזקתם את הזמן." : "";
  return `${tight}: סטייה ממוצעת של ${ms(v.spread)}.${wrong ? ` ${wrong}.` : ""}${slid}`;
}
