/** What a rhythm section plays over a progression: the bass, the drums and a piano that comps.
 *  Everything is a list of strokes in beats, so that a test can listen too. No sound is made here. */

import type { Drum } from "../../engine/band";
import { dice } from "../../ear/pool";
import { Sym, rootPc, sortOf } from "../../twentieth/engine/symbols";
import { midiOf } from "../../workbook/pitch";
import { Bar, Home, mod12 } from "../solo/chart";
import { Place, fieldOf, placesOf, voice } from "../solo/hands";

export type FeelId = "swing" | "two" | "ballad" | "waltz" | "bossa" | "salsa";
export type Feel = { id: FeelId; name: string; say: string; bpm: number; range: [number, number]; meter: 3 | 4; /** the second eighth comes late */ swung: boolean };
export const FEELS: Feel[] = [
  { id: "swing", name: "סווינג", say: "בס הולך, ארבעה צלילים בתיבה, ומצילה שרוכבת.", bpm: 132, range: [60, 280], meter: 4, swung: true },
  { id: "two", name: "בשניים", say: "הבס מנגן חצאים. יש הרבה אוויר, ולכן קל לשמוע איפה אתם.", bpm: 120, range: [60, 240], meter: 4, swung: true },
  { id: "ballad", name: "בלדה", say: "מברשות ובס ארוך. במהירות הזאת כל איחור נשמע.", bpm: 62, range: [44, 90], meter: 4, swung: true },
  { id: "waltz", name: "ואלס", say: "אותו מהלך בשלושה רבעים. תיבה עם שני אקורדים מתחלקת לשניים ואחד.", bpm: 138, range: [70, 240], meter: 3, swung: true },
  { id: "bossa", name: "בוסה נובה", say: "שמיניות ישרות. הבס על אחת ועל שלוש, והמקל מנגן את הקלאבה.", bpm: 126, range: [80, 190], meter: 4, swung: false },
  { id: "salsa", name: "סלסה", say: "קלאבה 2–3. הבס מקדים: הוא מנגן את האקורד הבא כבר על ארבע.", bpm: 172, range: [110, 240], meter: 4, swung: false },
];
export const feelOf = (id: string) => FEELS.find((f) => f.id === id);

/** `t` in beats from the start of the chorus; a swung eighth is written as a half and played late */
export type Stroke = { t: number; dur: number; vel: number } & ({ who: "bass"; midi: number } | { who: "drums"; drum: Drum } | { who: "piano"; midis: number[] });

/** The same chart with three beats in every bar. */
export function inThree(bars: Bar[]): Bar[] {
  const split: Record<number, number[]> = { 1: [3], 2: [2, 1], 3: [1, 1, 1] };
  return bars.map((b) => { const few = b.length > 3 ? [b[0], b[2], b[3]] : b; return few.map((s, i) => ({ sym: s.sym, beats: split[few.length][i] })); });
}

/** A late eighth: two thirds of the beat when there is time for it, and nearer to the middle as the tempo rises. */
export const lateness = (bpm: number) => Math.max(0.55, Math.min(0.667, 0.667 - (bpm - 130) * 0.0009));
export const played = (t: number, swung: boolean, bpm: number) => {
  const beat = Math.floor(t + 1e-6);
  return swung && Math.abs(t - beat - 0.5) < 1e-6 ? beat + lateness(bpm) : t;
};

/* ---------------- the bass ---------------- */

export const BASS: [number, number] = [28, 50];
const lowPc = (s: Sym) => (s.bass ? mod12(midiOf(s.bass)) : rootPc(s));
/** the root, the third, the fifth and the seventh, as the symbol has them */
export function chordPcs(s: Sym): number[] {
  const { must, may } = sortOf(s);
  const has = [0, ...must.map(mod12), ...(may.map(mod12).includes(7) && !must.some((x) => [6, 8].includes(mod12(x))) ? [7] : [])];
  return [...new Set(has.filter((x) => [0, 3, 4, 5, 6, 7, 8, 9, 10, 11].includes(x)))].map((x) => mod12(x + rootPc(s)));
}
const fifthPc = (s: Sym) => { const r = rootPc(s); const c = chordPcs(s); return [7, 6, 8].map((x) => mod12(r + x)).find((x) => c.includes(x)) ?? r; };
const inBass = (pc: number) => { const out: number[] = []; for (let m = BASS[0]; m <= BASS[1]; m++) if (mod12(m) === pc) out.push(m); return out; };
const near = (pc: number, to: number, not?: number) => inBass(pc).filter((m) => m !== not).sort((a, b) => Math.abs(a - to) - Math.abs(b - to))[0] ?? inBass(pc)[0];

/** Where the bass stands when every chord begins. A chord that goes on may begin on another of its notes. */
function starts(places: Place[], rand: () => number, first: number | null): number[] {
  let last = first ?? 38;
  return places.map((p, i) => {
    const same = i > 0 && places[i - 1].sym === p.sym;
    const pcs = same && !p.s.bass && rand() < 0.7 ? [fifthPc(p.s), chordPcs(p.s).find((x) => [3, 4].includes(mod12(x - rootPc(p.s)))) ?? rootPc(p.s)] : [lowPc(p.s)];
    const fresh = (of: number[]) => of.flatMap(inBass).filter((m) => m !== last);
    const all = !same ? pcs.flatMap(inBass) : fresh(pcs).length ? fresh(pcs) : fresh(chordPcs(p.s));
    const cost = (m: number) => Math.abs(m - last) + 0.35 * Math.abs(m - 38) + rand() * 3;
    const priced = all.map((m) => [m, cost(m)] as const);
    return (last = priced.reduce((a, b) => (b[1] < a[1] ? b : a))[0]);
  });
}
const LEAP = [4, 0, 0, 0.5, 0.5, 0.8, 2, 0.9, 1.6, 1.8, 2.6, 4, 1.3];
/** The notes between one chord and the next: they move by steps and by chord notes, and lead to where they go. */
function between(a: number, b: number, n: number, chord: Set<number>, scale: Set<number>, rand: () => number): number[] {
  if (n < 2) return [];
  const all = Array.from({ length: BASS[1] - BASS[0] + 1 }, (_, i) => BASS[0] + i);
  const kind = (m: number) => (chord.has(mod12(m)) ? 0 : scale.has(mod12(m)) ? 0.7 : 9);
  const leap = (x: number, y: number) => LEAP[Math.abs(x - y)] ?? 9;
  const lead = (m: number) => {
    const d = Math.abs(b - m);
    if (d === 1) return 0;
    if (d === 2) return kind(m) > 1 ? 4 : 0.3;
    return mod12(m - b) === 7 && d <= 7 ? 1 : d === 0 ? 5 : 3 + kind(m);
  };
  const noise = new Map<string, number>();
  const dust = (i: number, m: number) => { const k = `${i},${m}`; if (!noise.has(k)) noise.set(k, rand() * 1.5); return noise.get(k)!; };
  let best: { cost: number; line: number[] } = { cost: Infinity, line: [] };
  const go = (line: number[], cost: number) => {
    if (cost >= best.cost) return;
    const i = line.length;
    const last = line[i - 1];
    if (i === n) { best = { cost, line: line.slice(1) }; return; }
    for (const m of all) {
      const end = i === n - 1;
      // the third beat is a strong one
      const c = end ? lead(m) + leap(last, m) + leap(m, b) * 0.6 : kind(m) * (i === 2 ? 2 : 1) + leap(last, m);
      if (c > 8) continue;
      const back = i > 1 && line[i - 2] === m ? 1.4 : 0;
      const turn = i > 1 && Math.sign(m - last) !== Math.sign(last - line[i - 2]) ? 0.35 : 0;
      go([...line, m], cost + c + back + turn + dust(i, m));
    }
  };
  go([a], 0);
  return best.line;
}

type Ctx = { places: Place[]; home: Home; meter: number; length: number; rand: () => number; /** the chord that begins the next chorus */ next: Place; /** where the bass was before */ from: number | null; /** 1 when a two-bar pattern is in its middle as the chorus begins */ turn: number };
const fields = new Map<string, Set<number>>();
const scaleAt = (p: Place, home: Home) => {
  const k = `${p.sym}|${home.sharps}${home.mode}`;
  if (!fields.has(k)) fields.set(k, new Set(fieldOf(p, home).tones.map((x) => mod12(midiOf(x)))));
  return fields.get(k)!;
};
const B = (t: number, dur: number, midi: number, vel: number): Stroke => ({ who: "bass", t, dur, midi, vel });

function walking(c: Ctx): Stroke[] {
  const all = starts([...c.places, c.next], c.rand, c.from);
  return c.places.flatMap((p, i) => {
    const line = [all[i], ...between(all[i], all[i + 1], p.beats, new Set(chordPcs(p.s)), scaleAt(p, c.home), c.rand)];
    return line.flatMap((m, k): Stroke[] => {
      const t = p.at + k;
      const out = [B(t, 0.94, m, 0.72 + (t % 2 === 1 ? 0.05 : 0) + c.rand() * 0.06)];
      // now and then the string is plucked again on the late eighth
      if (c.meter === 4 && p.beats > 2 && k === 1 && c.rand() < 0.14) { out[0].dur = 0.55; out.push(B(t + 0.5, 0.3, m, 0.5)); }
      return out;
    });
  });
}
/** Two long notes in a bar, and a push towards what comes. */
function halves(c: Ctx, push: number): Stroke[] {
  const all = starts([...c.places, c.next], c.rand, c.from);
  return c.places.flatMap((p, i): Stroke[] => {
    const [a, b] = [all[i], all[i + 1]];
    if (p.beats < 3) return [B(p.at, p.beats * 0.94, a, 0.74)];
    const lead = b - Math.sign(b - a || 1);
    const second = near(fifthPc(p.s), a, a);
    if (c.rand() < push) return [B(p.at, 1.9, a, 0.76), B(p.at + 2, 0.95, second, 0.68), B(p.at + 3, 0.95, lead < BASS[0] ? b + 1 : lead, 0.7)];
    return [B(p.at, 1.9, a, 0.76), B(p.at + 2, 1.9, second, 0.68)];
  });
}
function bossaBass(c: Ctx): Stroke[] {
  let last = c.from ?? 38;
  return c.places.flatMap((p): Stroke[] => {
    const a = near(lowPc(p.s), (last + 38) / 2);
    last = a;
    const five = p.s.bass ? a : near(fifthPc(p.s), a - 3, a);
    if (p.beats < 3) return [B(p.at, 1.42, a, 0.74), ...(p.beats === 2 ? [B(p.at + 1.5, 0.45, a, 0.56)] : [])].map((x) => ({ ...x, dur: Math.min(x.dur, p.beats) }));
    return [B(p.at, 1.42, a, 0.76), B(p.at + 1.5, 0.45, five, 0.56), B(p.at + 2, 1.42, five, 0.72), B(p.at + 3.5, 0.45, c.rand() < 0.75 ? five : a, 0.54)];
  });
}
/** The chord that holds at a beat; past the end it is the first chord of the next chorus. */
const chordAt = (c: Ctx, t: number): Place => (t >= c.length - 1e-6 ? c.next : [...c.places].reverse().find((p) => p.at <= t + 1e-6)!);
/** The bass of a salsa: silent on one, and always a little ahead of the harmony. */
function tumbao(c: Ctx): Stroke[] {
  const out: Stroke[] = [];
  let last = c.from ?? 38;
  if (c.from === null) out.push(B(0, 1.4, (last = near(lowPc(c.places[0].s), last)), 0.78));
  for (let bar = 0; bar * 4 < c.length; bar++) {
    const t = bar * 4;
    const [now, mid, then] = [chordAt(c, t), chordAt(c, t + 2), chordAt(c, t + 4)];
    const a = mid.at === t + 2 && mid !== now ? near(lowPc(mid.s), last) : near(now.s.bass ? lowPc(now.s) : fifthPc(now.s), last, last);
    const b = near(lowPc(then.s), (a + 38) / 2);
    out.push(B(t + 1.5, 1.4, a, 0.72), B(t + 3, 2.35, b, 0.8));
    last = b;
  }
  return out;
}

/* ---------------- the drums ---------------- */

const D = (drum: Drum, vel: number, ...ts: number[]): Stroke[] => ts.map((t) => ({ who: "drums", drum, t, dur: 0.1, vel }));
/** One bar of drums; `n` is its place in the chorus. */
function drumBar(feel: FeelId, n: number, bars: number, turn: number, rand: () => number): Stroke[] {
  const side = (n + turn) % 2;
  const eighth = n % 8 === 7 || n === bars - 1;
  const lands = n % 8 === 0;
  switch (feel) {
    case "swing": {
      const late = [1.5, 3.5].filter(() => rand() > 0.12);
      const talk = eighth ? D("snare", 0.36, 2.5).concat(D("snare", 0.46, 3), D("snare", 0.34, 3.5)) : rand() < 0.5 ? D("snare", 0.2 + rand() * 0.12, [1.5, 2.5, 3.5, 0.5][Math.floor(rand() * 4)]) : [];
      return [...D("ride", 0.62, 0, 2), ...D("ride", 0.78, 1, 3), ...D("ride", 0.44, ...late), ...D("foot", 0.7, 1, 3), ...D("kick", 0.17, 0, 1, 2, 3), ...(lands ? D("kick", 0.4, 0) : rand() < 0.2 ? D("kick", 0.34, 3.5) : []), ...talk];
    }
    case "two":
      return [...D("ride", 0.55, 0, 2), ...D("ride", 0.66, 1, 3), ...D("ride", 0.32, ...[3.5].filter(() => rand() > 0.4)), ...D("foot", 0.7, 1, 3), ...D("kick", 0.3, 0), ...D("kick", 0.2, 2), ...(rand() < 0.45 ? D("rim", 0.34, 3) : []), ...(eighth ? D("snare", 0.3, 2.5, 3.5) : [])];
    case "ballad":
      return [...D("swish", 0.42, 0, 2), ...D("swish", 0.34, 1, 3), ...D("tap", 0.24, 1, 3), ...D("foot", 0.4, 1, 3), ...D("kick", 0.2, 0), ...(rand() < 0.4 ? D("tap", 0.14, 3.5) : []), ...(eighth ? D("tap", 0.2, 2.5) : [])];
    case "waltz":
      return [...D("ride", 0.7, 0), ...D("ride", 0.6, 1, 2), ...D("ride", 0.42, ...[1.5].filter(() => rand() > 0.25)), ...D("foot", 0.66, 1), ...(n % 2 ? D("foot", 0.4, 2) : []), ...D("kick", 0.34, 0), ...(rand() < 0.4 ? D("snare", 0.24, [1.5, 2.5][Math.floor(rand() * 2)]) : [])];
    case "bossa": {
      const rim = side ? [1, 2.5] : [0, 1.5, 3];
      return [...D("rim", 0.62, ...rim), ...D("hat", 0.5, 0, 1, 2, 3), ...D("hat", 0.3, 0.5, 1.5, 2.5, 3.5), ...D("kick", 0.46, 0, 2), ...D("kick", 0.26, 1.5, 3.5), ...D("foot", 0.3, 1, 3)];
    }
    case "salsa": {
      const clave = side ? [0, 1.5, 3] : [1, 2];
      const bell = n >= bars / 2 ? [...D("cowbell", 0.7, 0, 2), ...D("cowbell", 0.4, 1, 3)] : [];
      return [...D("clave", 0.7, ...clave), ...D("conga-slap", 0.7, 1), ...D("conga-open", 0.66, 3, 3.5), ...D("conga-slap", 0.16, 0, 0.5, 1.5, 2, 2.5), ...D("shaker", 0.55, 0, 1, 2, 3), ...D("shaker", 0.35, 0.5, 1.5, 2.5, 3.5), ...bell, ...(side ? D("conga-low", 0.5, 1.5) : [])];
    }
  }
}

/* ---------------- a piano that comps ---------------- */

/** [beat, how long], bar by bar; an eighth before a new chord already belongs to it */
type Beats = [number, number][];
const COMP: Record<FeelId, Beats[]> = {
  swing: [[[0, 0.9], [1.5, 0.35]], [[1.5, 0.4]], [[0.5, 0.35], [2.5, 0.4]], [[1, 0.35], [3.5, 0.6]], [[2.5, 1.2]], []],
  two: [[[0, 1.6]], [[1.5, 1.4]], [[1, 0.35], [2.5, 1]], []],
  ballad: [[[0, 3.8]], [[0, 1.9], [2, 1.9]]],
  waltz: [[[0, 1.3]], [[1, 0.4], [2, 0.4]], [[1.5, 1.2]], []],
  bossa: [[[0, 0.8], [1.5, 0.8], [3, 0.8]], [[1, 0.8], [2.5, 1.2]]],
  salsa: [[[0, 0.4], [1, 0.4], [1.5, 0.4], [2.5, 0.4], [3.5, 0.4]], [[0.5, 0.4], [1.5, 0.4], [2.5, 0.4], [3.5, 0.4]]],
};
function comping(c: Ctx, feel: FeelId): Stroke[] {
  const all = voice([...c.places, c.next], c.home);
  const chords = [...c.places, c.next].map((p, i) => ({ p, midis: all[i].ps.map(midiOf) }));
  const strict = feel === "bossa" || feel === "salsa";
  const out: Stroke[] = [];
  for (let bar = 0; bar * c.meter < c.length; bar++) {
    const list = COMP[feel];
    const beats = strict ? list[(bar + c.turn) % 2] : list[Math.floor(c.rand() * list.length)];
    for (const [b, dur] of beats) {
      const t = bar * c.meter + b;
      const early = Math.abs(b % 1 - 0.5) < 1e-6 ? 0.5 : 0;
      const at = chordAt(c, t + early);
      const next = chords.find((x) => x.p.at > at.at + 1e-6)?.p.at ?? c.length;
      out.push({ who: "piano", t, dur: Math.max(0.3, Math.min(dur, next - t)), midis: chords.find((x) => x.p === at)!.midis, vel: feel === "ballad" ? 0.5 : early ? 0.62 : 0.56 });
    }
  }
  // two chords in one bar of a ballad are both heard
  if (feel === "ballad") for (const x of chords.slice(0, -1)) if (!out.some((s) => s.t === x.p.at)) out.push({ who: "piano", t: x.p.at, dur: x.p.beats * 0.95, midis: x.midis, vel: 0.48 });
  return out;
}

/* ---------------- all together ---------------- */

export type Chorus = { strokes: Stroke[]; /** in beats */ length: number; /** the last note of the bass */ last: number };
export type Ask = { bars: Bar[]; home: Home; feel: FeelId; seed: number; /** the bars that come after, when the key changes */ then?: Bar[]; /** where the bass was; nothing before the first chorus */ from: number | null; /** bars that were played before: a clave does not begin anew */ before?: number };
export function chorus({ bars, home, feel, seed, then, from, before = 0 }: Ask): Chorus {
  const f = feelOf(feel)!;
  const cut = f.meter === 3 ? inThree : (b: Bar[]) => b;
  const places = placesOf(cut(bars));
  const length = bars.length * f.meter;
  const next = { ...placesOf(cut(then ?? bars))[0], at: length };
  const c: Ctx = { places, home, meter: f.meter, length, rand: dice(seed * 7919 + 11), next, from, turn: before % 2 };
  const bass = feel === "swing" || feel === "waltz" ? walking(c) : feel === "two" ? halves(c, 0.45) : feel === "ballad" ? halves(c, 0.3) : feel === "bossa" ? bossaBass(c) : tumbao(c);
  const drums = bars.flatMap((_, n) => drumBar(feel, n, bars.length, c.turn, c.rand).map((s) => ({ ...s, t: s.t + n * f.meter })));
  const strokes = [...bass, ...drums, ...comping(c, feel)].sort((a, b) => a.t - b.t);
  const last = bass[bass.length - 1];
  return { strokes, length, last: last.who === "bass" ? last.midi : 38 };
}
/** The chord on which everybody stops. */
export function ending(home: Home, sym: string, from: number): Stroke[] {
  const [p] = placesOf([[{ sym, beats: 4 }]]);
  return [B(0, 3.6, near(lowPc(p.s), from), 0.8), ...D("bell", 0.4, 0), ...D("ride", 0.7, 0), ...D("kick", 0.6, 0), { who: "piano", t: 0, dur: 3.8, midis: voice([p], home)[0].ps.map(midiOf), vel: 0.6 }];
}

/* ---------------- silent bars ---------------- */

export type Hush = "none" | "two" | "four" | "wild";
export const HUSH_HE: Record<Hush, string> = { none: "בלי", two: "2 מכל 8", four: "4 מכל 8", wild: "הפתעות" };
/** Is the band silent in this bar? Bars are counted from the first downbeat; the first four always sound. */
export function silentAt(n: number, hush: Hush, seed: number): boolean {
  if (hush === "none" || n < 4) return false;
  if (hush === "two") return n % 8 >= 6;
  if (hush === "four") return n % 8 >= 4;
  const block = Math.floor(n / 8);
  const rand = dice(seed * 104729 + block);
  const long = 1 + Math.floor(rand() * 4);
  const at = Math.floor(rand() * (8 - long));
  const i = n % 8;
  return i >= Math.max(at, block ? 0 : 4) && i < at + long;
}
