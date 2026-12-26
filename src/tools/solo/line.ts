/** The right hand: third and seventh over a walking bass, or a line that is made up on the spot. No UI here. */

import { pile } from "../../jazz/engine/voicings";
import { SortId, memberOf, rootPc, sortOf } from "../../twentieth/engine/symbols";
import { noteText } from "../../workbook/notes";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { Home, mod12 } from "./chart";
import { Hands, Place, fieldOf } from "./hands";

/** The two notes that tell which chord this is. */
const GUIDES: Partial<Record<SortId, [string, string]>> = { "": ["3", "5"], m: ["3", "5"], "6": ["3", "6"], "69": ["3", "6"], m6: ["3", "6"], "7sus": ["4", "7"], susb9: ["4", "♭9"], m7b5: ["3", "7"], dim7: ["3", "7"] };
export function guides(places: Place[]): SpelledPitch[][] {
  let last: number | null = null;
  return places.map(({ sym, s }) => {
    const [a, b] = GUIDES[s.sort] ?? ["3", "7"];
    const all = [`${a} ${b}`, `${b} ${a}`].flatMap((x) => [53, 59].map((low) => pile(sym, x, low))).filter((h) => midiOf(h[1]) <= 71);
    const mid = (h: SpelledPitch[]) => (midiOf(h[0]) + midiOf(h[1])) / 2;
    const best = all.sort((x, y) => Math.abs(mid(x) - (last ?? 61)) + 0.3 * Math.abs(mid(x) - 61) - Math.abs(mid(y) - (last ?? 61)) - 0.3 * Math.abs(mid(y) - 61))[0];
    last = mid(best);
    return best;
  });
}
const join = (ps: SpelledPitch[]) => ps.map(noteText).join("+");
const bars = (parts: string[][]) => parts.map((b) => b.join(" ")).join(" | ");
const perBar = (places: Place[], f: (p: Place, i: number) => string): string => {
  const out: string[][] = [];
  places.forEach((p, i) => (out[p.bar] ??= []).push(f(p, i)));
  return bars(out);
};
/** Third and seventh alone, with a little push: long and short, now on the beat and now before it. */
export function comped(places: Place[]): string {
  const g = guides(places);
  return perBar(places, ({ beats, bar }, i) => {
    const h = join(g[i]);
    if (beats === 1) return `q ${h}`;
    if (beats === 2) return bar % 2 ? `q. ${h} e -` : `h ${h}`;
    if (beats === 3) return `q. ${h} e ${h}~ q ${h}`;
    return bar % 2 && i < places.length - 1 ? `q - h. ${h}` : `q. ${h} e ${h}~ h ${h}`;
  });
}
/** The same two notes held under a line. */
export const held = (places: Place[]): string => { const g = guides(places); return perBar(places, ({ beats }, i) => `${{ 1: "q", 2: "h", 3: "h.", 4: "w" }[beats]} ${join(g[i])}`); };

/* ---------------- a line ---------------- */

const seeded = (seed: number) => {
  let a = seed * 2654435761 + 0x6d2b79f5;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
/** Rhythms of one bar; a dash is a rest. A phrase says one twice, answers it, and comes to rest. */
const QUICK = ["e - e e e q q", "e e e e h", "q. e h", "e - e q e e q", "q e e q e e", "q q e e q", "q - e e e e q"];
const SLOW = ["h q q", "q. e h", "h. q", "q q h", "q - q h", "h q. e"];
const REST = ["h. q -", "w", "h h -", "q. e h"];
const LENGTH: Record<string, number> = { w: 4, "h.": 3, h: 2, "q.": 1.5, q: 1, e: 0.5 };
type Beat = { at: number; dur: number; v: string; rest: boolean };
function rhythm(bar: string, from: number): Beat[] {
  const out: Beat[] = [];
  let at = from;
  for (const w of bar.split(" ")) {
    if (w === "-") {
      out[out.length - 1].rest = true;
      continue;
    }
    out.push({ at, dur: LENGTH[w], v: w, rest: false });
    at += LENGTH[w];
  }
  return out;
}

export const LINE: [number, number] = [65, 82];
/** How well a note rests on this chord. */
function rest(p: Place, m: number): number {
  const semis = mod12(m - rootPc(p.s));
  const { must, may } = sortOf(p.s);
  if (!must.includes(semis) && !may.includes(semis) && semis) return 5;
  const name = memberOf(p.s, m);
  return ({ "3": 0, "7": 0.5, "9": 0.4, "4": 0.8, "6": 0.7, "5": 0.6, "13": 0.9, "1": 0.9, "11": 1.4, "♯11": 1.2, "♭9": 0.9, "♯9": 0.9, "♭13": 0.9, "♯5": 0.6 } as Record<string, number>)[name] ?? 1;
}

export type Sung = { text: string; notes: { at: number; dur: number; p: SpelledPitch; place: number; strong: boolean }[] };
/** A line over these chords: chord notes where it leans, steps of the scale between them, one curve to a phrase. */
export function sing(hands: Hands, home: Home, seed: number, calm: boolean): Sung {
  const { places, voiced } = hands;
  const total = places.reduce((a, p) => a + p.beats, 0);
  const n = total / 4;
  const rnd = seeded(seed + 1);
  const pool = calm ? SLOW : QUICK;
  const pick = (xs: string[]) => xs[Math.floor(rnd() * xs.length)];
  const beats: Beat[][] = [];
  for (let from = 0; from < n; from += 4) {
    const a = pick(pool);
    const b = pick(pool.filter((x) => x !== a));
    const size = Math.min(4, n - from);
    const four = size === 4 ? [a, b, a, pick(REST)] : size === 3 ? [a, b, pick(REST)] : size === 2 ? [a, pick(REST)] : [pick(REST)];
    four.forEach((x, k) => beats.push(rhythm(x, (from + k) * 4)));
  }
  const notes = beats.flat().filter((b) => !b.rest);
  const placeAt = (t: number) => { let k = 0; while (k + 1 < places.length && places[k + 1].at <= t + 1e-6) k++; return k; };
  // each phrase climbs to its own height, somewhere past the middle
  const tops = Array.from({ length: Math.ceil(n / 4) }, () => ({ high: 76 + rnd() * 5, low: 68 + rnd() * 3, peak: 0.35 + rnd() * 0.35 }));
  const height = (t: number) => {
    const x = tops[Math.floor(t / 16)];
    const u = (t % 16) / Math.min(16, total - Math.floor(t / 16) * 16);
    return x.low + (x.high - x.low) * (u < x.peak ? u / x.peak : 1 - 0.8 * ((u - x.peak) / (1 - x.peak)));
  };
  type State = { p: SpelledPitch; m: number; chord: boolean; cost: number; from: number };
  const table: State[][] = [];
  notes.forEach((x, i) => {
    const k = placeAt(x.at);
    const over = places.filter((p) => p.at < x.at + x.dur - 1e-6 && p.at + p.beats > x.at + 1e-6);
    const strong = x.dur >= 1 && Math.abs(x.at - Math.round(x.at)) < 1e-6 || over.length > 1;
    const top = voiced.length ? Math.max(...over.map((p) => midiOf(voiced[places.indexOf(p)].ps.slice(-1)[0]))) : 0;
    const row: State[] = fieldOf(places[k], home).tones.flatMap((t) => [4, 5].map((octave) => ({ ...t, octave }))).filter((p) => midiOf(p) >= LINE[0] && midiOf(p) <= LINE[1]).map((p) => {
      const m = midiOf(p);
      const calmness = Math.max(...over.map((o) => rest(o, m)));
      const chord = [0, ...sortOf(places[k].s).must, 7].includes(mod12(m - rootPc(places[k].s)));
      const c = (strong ? 1.6 * calmness : chord ? 0 : 0.25) + 0.13 * Math.abs(m - height(x.at)) + (m <= top ? 8 : m === top + 1 ? 3 : 0) + rnd() * 0.9 + (i === notes.length - 1 && calmness > 1 ? 5 : 0);
      return { p, m, chord, cost: c, from: -1 };
    });
    if (i) {
      const apart = x.at - (notes[i - 1].at + notes[i - 1].dur) > 1e-6;
      for (const s of row) {
        const costs = table[i - 1].map((y) => {
          const d = Math.abs(s.m - y.m);
          const move = d === 0 ? 1.7 : d <= 2 ? 0 : d <= 4 ? 0.45 : d === 5 ? 0.9 : d === 7 ? 1.3 : d <= 9 && d !== 6 ? 2 : 4;
          const loose = apart ? 0 : (!y.chord && d > 2 ? 2.4 : 0) + (!s.chord && d > 4 ? 1.6 : 0);
          return y.cost + move * (apart ? 0.5 : 1) + loose;
        });
        const at = costs.indexOf(Math.min(...costs));
        s.from = at;
        s.cost += costs[at];
      }
    }
    table.push(row);
  });
  const chosen: SpelledPitch[] = [];
  let k = table.length ? table[table.length - 1].reduce((b, x, i, r) => (x.cost < r[b].cost ? i : b), 0) : -1;
  for (let i = table.length - 1; i >= 0; i--) {
    chosen.unshift(table[i][k].p);
    k = table[i][k].from;
  }
  let i = 0;
  const out: Sung["notes"] = [];
  const text = beats.map((bar) => bar.map((b) => {
    if (b.rest) return `${b.v} -`;
    const p = chosen[i++];
    out.push({ at: b.at, dur: b.dur, p, place: placeAt(b.at), strong: b.dur >= 1 && Math.abs(b.at - Math.round(b.at)) < 1e-6 });
    return `${b.v} ${noteText(p)}`;
  }).join(" ")).join(" | ");
  return { text, notes: out };
}
