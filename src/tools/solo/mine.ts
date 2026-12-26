/** Progressions of one's own: changing them chord by chord, keeping them, and sending them. No UI here. */

import { midiOf } from "../../workbook/pitch";
import { TOUR } from "../piano/drills";
import { Bar, Home, MOST_BARS, carryChart, chartText, guessHome, homeKey, readChart, sameHome } from "./chart";

export type Mine = { id: string; name: string; text: string; home: Home; /** the key is guessed from the chords until it is chosen */ auto: boolean };
/** A chord in its place: which bar, and which of its chords. */
export type Spot = { bar: number; k: number };

const LENGTHS = [[4], [2, 2], [2, 1, 1], [1, 1, 1, 1]];
const shared = (syms: string[]): Bar => syms.map((sym, k) => ({ sym, beats: LENGTHS[syms.length - 1][k] }));

export const change = (bars: Bar[], at: Spot, sym: string): Bar[] => bars.map((b, i) => (i === at.bar ? b.map((s, k) => (k === at.k ? { ...s, sym } : s)) : b));
/** A chord, or two, in a bar of their own after this one. */
export function add(bars: Bar[], after: number, syms: string[]): { bars: Bar[]; at: Spot } | null {
  if (bars.length >= MOST_BARS || !syms.length) return null;
  return { bars: [...bars.slice(0, after + 1), shared(syms.slice(0, 4)), ...bars.slice(after + 1)], at: { bar: after + 1, k: Math.min(4, syms.length) - 1 } };
}
/** A chord gives half of its time to a new one after it. */
export function split(bars: Bar[], at: Spot, sym: string): { bars: Bar[]; at: Spot } | null {
  const s = bars[at.bar]?.[at.k];
  if (!s || s.beats < 2) return null;
  const first = Math.ceil(s.beats / 2);
  return { bars: bars.map((b, i) => (i === at.bar ? b.flatMap((x, k) => (k === at.k ? [{ ...x, beats: first }, { sym, beats: x.beats - first }] : [x])) : b)), at: { bar: at.bar, k: at.k + 1 } };
}
/** A chord goes, and its neighbour takes its time; the last chord of a bar takes the bar with it. */
export function drop(bars: Bar[], at: Spot): { bars: Bar[]; at: Spot } {
  const b = bars[at.bar];
  if (b.length === 1) return { bars: bars.filter((_, i) => i !== at.bar), at: { bar: Math.max(0, at.bar - 1), k: 0 } };
  const heir = at.k ? at.k - 1 : 1;
  const now = b.map((s, k) => (k === heir ? { ...s, beats: s.beats + b[at.k].beats } : s)).filter((_, k) => k !== at.k);
  return { bars: bars.map((x, i) => (i === at.bar ? now : x)), at: { bar: at.bar, k: Math.max(0, at.k - 1) } };
}
export const twice = (bars: Bar[], bar: number): Bar[] | null => (bars.length >= MOST_BARS ? null : [...bars.slice(0, bar + 1), bars[bar], ...bars.slice(bar + 1)]);

/** Other chords in the same progression; the key follows them as long as nobody chose one. */
export const withBars = (m: Mine, bars: Bar[]): Mine => ({ ...m, text: chartText(bars), home: m.auto && bars.length ? guessHome(bars) : m.home });
export const barsOf = (m: Pick<Mine, "text" | "home">) => readChart(m.text, m.home).bars;
/** The same progression, written down in another key. */
export const moved = (m: Mine, to: Home): Mine => (sameHome(m.home, to) ? m : { ...m, text: chartText(carryChart(barsOf(m), m.home, to)), home: to });

const isHome = (h: unknown): h is Home => !!h && TOUR.some((k) => k.sharps === (h as Home).sharps && k.mode === (h as Home).mode);
/** What was kept, read with suspicion: another version may have written it. */
export function readMine(x: unknown): Mine[] {
  if (!Array.isArray(x)) return [];
  const seen = new Set<string>();
  return x.filter((m): m is Mine => !!m && typeof m.id === "string" && typeof m.name === "string" && typeof m.text === "string" && isHome(m.home) && !seen.has(m.id) && !!seen.add(m.id)).slice(0, 200).map((m) => ({ id: m.id, name: m.name.slice(0, 60), home: { sharps: m.home.sharps, mode: m.home.mode }, auto: !!m.auto, text: chartText(barsOf(m)) }));
}
export function newId(all: Mine[]): string {
  let n = all.length + 1;
  while (all.some((m) => m.id === `my-${n}`)) n++;
  return `my-${n}`;
}

/* ---------------- a link ---------------- */

const homeCode = (h: Home) => `${h.sharps}${h.mode === "major" ? "M" : "m"}`;
export const linkOf = (m: Pick<Mine, "name" | "text" | "home">): string => `#/tool/solo?${new URLSearchParams({ k: homeCode(m.home), n: m.name, c: m.text.replace(/ \| /g, "|").replace(/ /g, "_") })}`;
export function fromLink(hash: string): Omit<Mine, "id"> | null {
  const q = hash.split("?")[1];
  if (!q) return null;
  const p = new URLSearchParams(q);
  const k = /^(-?\d)([Mm])$/.exec(p.get("k") ?? "");
  const said: Home | null = k && { sharps: Number(k[1]), mode: k[2] === "M" ? "major" : "minor" };
  const known = isHome(said) ? said : null;
  const { bars } = readChart((p.get("c") ?? "").slice(0, 4000).replace(/_/g, " "), known ?? { sharps: 0, mode: "major" });
  if (!bars.length) return null;
  return { name: (p.get("n") ?? "").slice(0, 60).trim() || "מהלך מקישור", text: chartText(bars), home: known ?? guessHome(bars), auto: !known };
}

/** Twelve roots as this key would write them. */
export function rootsIn(home: Home): string[] {
  const flat = homeKey(home).sharps < 0 || (homeKey(home).sharps === 0 && home.mode === "minor") || home.sharps === 0;
  const names = flat ? ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"] : ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  if (home.sharps <= -5) names[6] = "Gb";
  if (home.sharps <= -6) names[11] = "Cb";
  if (home.sharps > 0 && home.sharps < 4) { names[3] = "Eb"; names[10] = "Bb"; }
  const from = midiOf({ ...homeKey(home).tonic, octave: 4 }) % 12;
  return [...names.slice(from), ...names.slice(0, from)];
}
