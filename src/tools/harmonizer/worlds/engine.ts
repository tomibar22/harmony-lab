/** One line, other languages. Beside the tonal workshop: the same given line,
 *  harmonized with the chords of the third and the fourth book.
 *
 *  Every language is a small set of chords that may stand around a note, and a
 *  taste: what it likes in one chord and in the step from chord to chord. A
 *  search over the whole line then finds the cheapest road, so every chord is
 *  chosen for its neighbours and for the end, and not note by note. */

import type { VoiceName } from "../../../engine/voiceLeading";
import { FN_HE, Fn, fnOf, tieOf } from "../../../twentieth/engine/axis";
import { ModeId, primaries, scaleOf, spell, triadsOn } from "../../../twentieth/engine/scales";
import { fourthsOf, mod12, tensionLevel, triadOf } from "../../../twentieth/engine/sonority";
import { Key, SpelledPitch, midiOf, nameHeOf, nameOf, spellScale } from "../../../workbook/pitch";
import type { Timed } from "../time";
import { Laid, Member, above, basses, below, chordAround, closeHands, lay } from "./build";

export type World = "modal" | "fourths" | "planing" | "poly" | "axis";
export const WORLDS: World[] = ["modal", "fourths", "planing", "poly", "axis"];
/** soft, mild, sharp */
export type Bite = 1 | 2 | 3;

export type Chord = Laid & {
  /** what it is, whatever its position: the same id sounds the same */
  id: string;
  /** what is written under the staff */
  label: string;
  /** pitch classes of the root and of the bass */
  root: number;
  bass: number;
  /** one word for its sort: "M", "m7", "9", "PP", … */
  kind: string;
  /** a polychord: the upper triad beside the lower one */
  upper?: { root: number; q: "M" | "m" };
  lower?: { root: number; q: "M" | "m" };
  /** in a mode: its degree, and the mode it was taken from */
  degree?: number;
  mode?: ModeId;
  tension: number;
};

export type Ask = {
  key: Key;
  given: VoiceName;
  time: Timed;
  world: World;
  bite: Bite;
  /** chords that have to stay, by id */
  locks?: (string | null)[];
};

export type Home = { tonic: SpelledPitch; mode: ModeId };
export type Offer = { world: World; idea: string; title: string; chords: Chord[]; home?: Home; shape?: Shape; round: number };

type Slot = { g: SpelledPitch; i: number; first: boolean; last: boolean; /** the last chord of a phrase */ close: boolean; strong: boolean; same: boolean };
type Idea = {
  id: string;
  title: string;
  home?: Home;
  shape?: Shape;
  chords: (s: Slot) => Chord[];
  one: (c: Chord, s: Slot) => number;
  two: (a: Chord, b: Chord, s: Slot) => number;
};

const pc = (p: SpelledPitch) => mod12(midiOf(p));
const letterName = (p: SpelledPitch) => nameOf(p);
const flatsOf = (key: Key, g: SpelledPitch) => g.alter < 0 || (key.sharps < 0 && g.alter <= 0);
const near = (a: number, b: number) => Math.min(mod12(a - b), mod12(b - a));

/* ================= what every language shares ================= */

function finish(x: Laid | null, rest: Omit<Chord, keyof Laid | "bass" | "tension">): Chord[] {
  return x ? [{ ...x, ...rest, bass: pc(x.notes[0]), tension: tensionLevel(x.notes.map(midiOf)) }] : [];
}

/** One chord on its own: is it well laid out, and is it as sharp as was asked? */
function sound(c: Chord): number {
  const m = c.notes.map(midiOf);
  let cost = 0;
  const gap = m[c.low] - m[c.low - 1];
  if (gap > 19) cost += (gap - 19) * 0.12;
  if (m[0] < 40) cost += (40 - m[0]) * 0.12;
  if (m[0] > 53) cost += (m[0] - 53) * 0.08;
  // close intervals low down are mud
  for (let i = 1; i < m.length; i++) if (m[i - 1] < 48 && m[i] - m[i - 1] < 7) cost += (48 - m[i - 1]) * 0.12;
  return cost;
}

/** From one chord to the next: how the hands travel. */
function travel(a: Chord, b: Chord, given: VoiceName): number {
  const [x, y] = [a.notes.map(midiOf), b.notes.map(midiOf)];
  const [ra, rb] = [x.slice(a.low), y.slice(b.low)];
  let cost = 0;
  const n = Math.min(ra.length, rb.length);
  for (let k = 1; k <= n; k++) cost += Math.min(Math.abs(rb[rb.length - k] - ra[ra.length - k]), 9) * 0.05;
  const [bass, top] = [y[0] - x[0], y[y.length - 1] - x[x.length - 1]];
  const leap = Math.abs(bass);
  cost += leap === 0 ? 0.35 : leap <= 2 ? 0 : leap <= 5 ? 0.2 : leap === 7 ? 0.25 : leap === 6 ? 0.6 : leap === 12 ? 0.7 : 0.6 + (leap - 7) * 0.12;
  if (given !== "b" && bass * top < 0) cost -= 0.25;
  // both hands glide together, all by one distance
  const glide = bass !== 0 && x.length === y.length && x.every((v, i) => y[i] - v === bass);
  if (glide) cost += 0.7;
  else if (bass !== 0 && bass === top && [0, 7].includes(mod12(x[x.length - 1] - x[0]))) cost += 0.6;
  return cost;
}

/* ================= modes ================= */

const MODE_IDS: ModeId[] = ["dorian", "phrygian", "lydian", "mixolydian", "aeolian", "ionian"];
const QS: Record<string, string> = { M: "", m: "", d: "°", A: "⁺" };
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
const FIGS = { 3: ["", "6"], 4: ["7", "65"] } as const;

export const homeName = (h: Home) => `${nameHeOf(h.tonic)} ${scaleOf(h.mode).he}`;

/** The homes in which the line can live, the best first. */
export function homesFor(key: Key, line: SpelledPitch[], given: VoiceName = "s"): Home[] {
  const scale = spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural").slice(0, 7);
  const [first, last] = [pc(line[0]), pc(line[line.length - 1])];
  const all = scale.flatMap((tonic) => MODE_IDS.map((mode) => ({ tonic, mode })));
  const seen = new Set<number>();
  const ranked = all
    .map((h) => {
      const notes = spell(h.tonic, h.mode);
      if (notes.some((p) => Math.abs(p.alter) > 1)) return null;
      const pcs = notes.map(pc);
      const chord = [0, 2, 4].map((k) => pcs[k]);
      const miss = line.filter((p) => !pcs.includes(pc(p))).length;
      const end = chord.indexOf(last);
      // how much of the mode is really heard: its tell-tale note in the line
      const tell = line.some((p) => pc(p) === pcs[scaleOf(h.mode).tell! - 1]);
      const cost =
        miss * 4 + (end < 0 ? 5 : [0, 1, 0.6][end]) + (chord.includes(first) ? 0 : 1) + (h.mode === "ionian" ? 3 : 0) + (tell ? 0 : 0.5) + (h.tonic === scale[0] ? 0 : 0.7);
      return { h, miss, cost };
    })
    .filter((x) => x !== null)
    .sort((a, b) => a!.cost - b!.cost)
    // a bass line comes to rest on its root, so only the colour of the mode is open
    .filter((x) => (given === "b" ? pc(x!.h.tonic) === last : !seen.has(pc(x!.h.tonic)) && seen.add(pc(x!.h.tonic))));
  const fit = ranked.filter((x) => x!.miss <= line.length * 0.15);
  // a line too chromatic for any mode still gets the nearest ones
  return (given === "b" ? ranked.slice(0, 3) : fit.length ? fit : ranked.slice(0, 3)).map((x) => x!.h);
}

function modeChords(h: Home, g: SpelledPitch, given: VoiceName, bite: Bite): Chord[] {
  const low = spell(h.tonic, h.mode);
  const ring = [0, 1, 2, 3, 4, 5, 6].map((i) => low[i]);
  const sorts = triadsOn(low);
  const me = ring.findIndex((p) => pc(p) === pc(g));
  if (me < 0) return [];
  const out: Chord[] = [];
  for (let d = 0; d < 7; d++) {
    const q = sorts[d].q ?? "d";
    const on = (k: number) => ring[(d + k) % 7];
    const base = q === "m" || q === "d" ? ROMAN[d].toLowerCase() : ROMAN[d];
    const rows: { kind: string; right: SpelledPitch[]; inv: 0 | 1; tag: string }[] = [
      { kind: "3", right: [on(0), on(2), on(4)], inv: 0, tag: FIGS[3][0] },
      { kind: "3", right: [on(0), on(2), on(4)], inv: 1, tag: FIGS[3][1] },
    ];
    if (bite > 1)
      rows.push(
        { kind: "7", right: [on(2), on(4), on(6)], inv: 0, tag: FIGS[4][0] },
        { kind: "7", right: [on(0), on(2), on(6)], inv: 0, tag: FIGS[4][0] },
        { kind: "7", right: [on(0), on(4), on(6)], inv: 1, tag: FIGS[4][1] }
      );
    if (bite > 2) rows.push({ kind: "9", right: [on(1), on(2), on(6)], inv: 0, tag: "9" }, { kind: "9", right: [on(1), on(4), on(6)], inv: 0, tag: "9" });
    for (const r of rows) {
      const right = r.right.map((p) => (pc(p) === pc(g) ? g : p));
      const label = `${base}${QS[q]}${r.tag}`;
      const rest = { id: `${homeName(h)}:${label}`, label, root: pc(on(0)), kind: r.kind === "3" ? q : r.kind, degree: d + 1, mode: h.mode };
      const low1 = r.inv ? on(2) : on(0);
      if (given === "b") {
        if (pc(low1) === pc(g)) for (const hand of closeHands(g, r.right, given)) out.push(...finish(lay([g], hand, g), rest));
      } else for (const hand of closeHands(g, right, given)) for (const b of basses(low1, midiOf(hand[0]))) out.push(...finish(lay([b], hand, g), rest));
    }
  }
  return out;
}

function modeIdea(ask: Ask, h: Home): Idea {
  const { main } = primaries(h.mode);
  const mixed = MODE_IDS.map((mode) => ({ tonic: h.tonic, mode })).filter((x) => x.mode !== h.mode && spell(x.tonic, x.mode).every((p) => Math.abs(p.alter) <= 1));
  const want = { 1: 0.56, 2: 1.4, 3: 2.6 }[ask.bite];
  const tonic = pc(h.tonic);
  return {
    id: `mode:${homeName(h)}`,
    title: homeName(h),
    home: h,
    chords: ({ g }) => {
      const own = modeChords(h, g, ask.given, ask.bite);
      // a note from outside is met by another mode on the same tonic
      return own.length ? own : mixed.flatMap((x) => modeChords(x, g, ask.given, ask.bite));
    },
    one: (c, s) => {
      let cost = Math.abs(c.tension - want) * 0.35;
      if (c.kind === "d" || c.label.includes("°")) cost += 1.6;
      if (main.includes(c.degree!)) cost -= 0.35;
      if (c.label.endsWith("6") || c.label.endsWith("65")) cost += 0.25;
      if (s.first) cost += c.root === tonic ? 0 : 1;
      if (s.last) cost += (c.root === tonic ? 0 : 5) + (c.bass === c.root ? 0 : 2.5);
      else if (s.close) cost += (c.root === tonic || c.degree === 5 || main.includes(c.degree!) ? 0 : 0.8) + (c.bass === c.root ? 0 : 0.8);
      return cost;
    },
    two: (a, b, s) => {
      const d = near(a.root, b.root);
      let cost = d === 0 ? (s.same ? 0.7 : 1) : d === 6 ? 0.8 : 0;
      // home is reached through a chord that holds the tell-tale note
      if (s.last) cost += main.includes(a.degree!) ? -0.9 : a.root === b.root ? 1.5 : 0.4;
      return cost;
    },
  };
}

/* ================= fourths ================= */

const PILES: { form: string; steps: [number, number] }[] = [
  { form: "PP", steps: [5, 5] },
  { form: "PA", steps: [5, 6] },
  { form: "AP", steps: [6, 5] },
];
const IN_PILE: Record<VoiceName, number[]> = { s: [2], a: [1], t: [0], b: [0, 1, 2] };

function pileChords(ask: Ask, g: SpelledPitch, scale: number[] | null): Chord[] {
  const flats = flatsOf(ask.key, g);
  const out: Chord[] = [];
  for (const { form, steps } of PILES) {
    if (!scale && form !== "PP") continue;
    const members: Member[] = [0, { semis: steps[0], letters: 3 }, { semis: steps[0] + steps[1], letters: 6 }];
    for (const as of IN_PILE[ask.given]) {
      const pile = chordAround(g, members, as, flats);
      const root = pile[0];
      // the pile goes on downwards, or its lowest note is doubled
      const under = [5, 6].flatMap((d) => {
        const p = chordAround(root, [0, { semis: d, letters: 3 }], 1, flats)[0];
        return d === 6 && (!scale || form !== "PP") ? [] : [p];
      });
      const further = under.map((p) => chordAround(p, [0, { semis: 5, letters: 3 }], 1, flats)[0]);
      const lefts: SpelledPitch[][] = [[root], [pile[1]], [pile[2]], ...under.map((p) => [p]), ...(ask.bite > 1 ? under.flatMap((p, i) => [[further[i], p], [p, further[i]]]) : [])];
      for (const left of lefts) {
        if (scale && [...pile, ...left].some((p) => p !== g && !scale.includes(pc(p)))) continue;
        const hands = ask.given === "b"
          ? [4, 5].map((octave) => pile.map((p) => ({ ...p, octave: p.octave - root.octave + octave }))).filter((h) => midiOf(h[2]) >= 65 && midiOf(h[2]) <= 82)
          : [pile];
        for (const right of hands) {
          const lows = ask.given === "b" ? (pc(left[0]) === pc(g) ? [g] : []) : basses(left[0], midiOf(right[0]) - (left.length > 1 ? 4 : 0));
          for (const b of lows) {
            const second = left[1] && [2, 3, 4].map((octave) => ({ ...left[1], octave })).find((p) => midiOf(p) > midiOf(b));
            const laid = lay(second ? [b, second] : [b], right, g);
            const f = laid && fourthsOf(laid.notes.map(midiOf));
            if (!laid || !f) continue;
            const lowest = laid.notes.find((p) => pc(p) === f.root)!;
            const label = `${letterName(lowest)}⁴`;
            out.push(...finish(laid, { id: `${f.root}:${f.form}`, label, root: f.root, kind: f.form }));
          }
        }
      }
    }
  }
  return out;
}

function pileIdea(ask: Ask, id: "own" | "pure" | "steps"): Idea {
  const tonic = pc({ ...ask.key.tonic, octave: 4 });
  const scale = id === "pure" ? null : spellScale({ ...ask.key.tonic, octave: 4 }, ask.key.mode, "natural").slice(0, 7).map(pc);
  const size = { 1: 3, 2: 4, 3: 5 }[ask.bite];
  return {
    id: `pile:${id}`,
    title: { own: "ערימות מתוך הסולם", pure: "רק קוורטות זכות", steps: "בס שהולך בצעדים" }[id],
    chords: ({ g }) => {
      const own = pileChords(ask, g, scale);
      return own.length ? own : pileChords(ask, g, null);
    },
    one: (c, s) => {
      let cost = Math.abs(c.kind.length + 1 - size) * 0.5;
      const trit = c.kind.includes("A");
      cost += trit ? (ask.bite === 3 ? 0 : 0.6) : ask.bite === 3 ? 0.4 : 0;
      const has = c.notes.some((p) => pc(p) === tonic);
      if (s.last) cost += (c.bass === tonic ? 0 : has ? 0.9 : 3) + (trit ? 1.5 : 0);
      else if (s.first || s.close) cost += (has ? 0 : 0.4) + (trit ? 0.5 : 0);
      return cost;
    },
    two: (a, b, s) => {
      let cost = a.id === b.id ? (s.same ? 0.7 : 1.3) : 0;
      if (id === "steps") cost += near(a.bass, b.bass) <= 2 && a.bass !== b.bass ? -0.6 : 0.4;
      return cost;
    },
  };
}

/* ================= one shape that slides ================= */

export type Shape = { id: string; he: string; members: Member[]; /** the member the line sings */ as: number; suffix: string; diatonic?: boolean; bass: "with" | "pedal" | "free"; bite: Bite };

const SHAPES: Omit<Shape, "bass" | "as">[] = [
  { id: "scale", he: "משולשים מתוך הסולם", members: [0, 4, 7], suffix: "", diatonic: true, bite: 1 },
  { id: "M", he: "משולשים מז'וריים", members: [0, 4, 7], suffix: "", bite: 1 },
  { id: "m", he: "משולשים מינוריים", members: [0, 3, 7], suffix: "m", bite: 1 },
  { id: "scale7", he: "ספטאקורדים מתוך הסולם", members: [0, 4, 7, 11], suffix: "", diatonic: true, bite: 2 },
  { id: "7", he: "ספטאקורדים דומיננטיים", members: [0, 4, 7, 10], suffix: "7", bite: 2 },
  { id: "M7", he: "ספטאקורדים גדולים", members: [0, 4, 7, 11], suffix: "maj7", bite: 2 },
  { id: "9", he: "נונאקורדים", members: [0, 4, 7, 10, 14], suffix: "9", bite: 3 },
  { id: "PP", he: "קוורטות זכות", members: [0, { semis: 5, letters: 3 }, { semis: 10, letters: 6 }], suffix: "⁴", bite: 3 },
  { id: "γ", he: "מז'ור ומינור יחד", members: [0, 4, 7, 3], suffix: "±", bite: 3 },
];
/** the members that sing well on top */
const TOPS: Record<string, number[]> = { scale: [2, 0], M: [2, 1], m: [2, 0], scale7: [3, 1], "7": [3, 1], M7: [2, 1], "9": [4, 1], PP: [2], γ: [3, 1] };
export const BASS_HE = { with: "הבס זז יחד", pedal: "מעל נקודת עוגב", free: "הבס הולך נגד" } as const;

function slideChords(ask: Ask, g: SpelledPitch, sh: Shape): Chord[] {
  const flats = flatsOf(ask.key, g);
  const scale = spellScale({ ...ask.key.tonic, octave: 4 }, ask.key.mode, "natural").slice(0, 7);
  const degree = scale.findIndex((p) => pc(p) === pc(g));
  let notes: SpelledPitch[];
  let suffix = sh.suffix;
  let kind = sh.id;
  if (sh.diatonic && degree >= 0) {
    notes = sh.members.map((_, k) => scale[(((degree + 2 * (k - sh.as)) % 7) + 7) % 7]).map((p, k) => (k === sh.as ? g : p));
    const semis = notes.map((p) => mod12(pc(p) - pc(notes[0]))).join();
    [kind, suffix] = ({ "0,4,7": ["M", ""], "0,3,7": ["m", "m"], "0,3,6": ["d", "°"], "0,4,7,11": ["M7", "maj7"], "0,4,7,10": ["7", "7"], "0,3,7,10": ["m7", "m7"], "0,3,6,10": ["ø7", "ø"] } as Record<string, [string, string]>)[semis] ?? ["", ""];
  } else {
    notes = chordAround(g, sh.members, sh.as, flats);
    if (sh.diatonic) [kind, suffix] = sh.members.length > 3 ? ["M7", "maj7"] : ["M", ""];
  }
  const root = notes[0];
  const tonic = { ...ask.key.tonic, octave: 3 };
  const pile = sh.id === "PP";
  const rights: SpelledPitch[][] = pile
    ? (ask.given === "b" ? [0, 12] : [0]).map((up) => notes.map((p) => ({ ...p, octave: p.octave + up / 12 })))
    : closeHands(g, notes.length > 4 ? notes.filter((_, k) => k !== 0) : notes, ask.given);
  const label = `${letterName(root)}${suffix}`;
  const out: Chord[] = [];
  const rest = (bass: SpelledPitch) => ({ id: `${pc(root)}:${kind}`, label: pc(bass) === pc(root) || sh.bass === "free" ? label : `${label}/${letterName(bass)}`, root: pc(root), kind });
  for (const right of rights) {
    if (ask.given === "b") {
      out.push(...finish(lay([g], right, g), rest(root)));
      continue;
    }
    const lows = sh.bass === "pedal" ? [tonic] : sh.bass === "with" ? [root] : notes;
    for (const low of lows)
      for (const b of basses(low, midiOf(right[0]), 34)) out.push(...finish(lay([b], right, g), { ...rest(low), id: `${pc(root)}:${kind}${pc(low) === pc(root) ? "" : `/${pc(low)}`}`, label: pc(low) === pc(root) ? label : `${label}/${letterName(low)}` }));
  }
  return out;
}

function slideIdeas(ask: Ask): Idea[] {
  const styles: Shape["bass"][] = ask.given === "b" ? ["with"] : ["with", "pedal", "free"];
  const sorted = [...SHAPES].sort((a, b) => Math.abs(a.bite - ask.bite) - Math.abs(b.bite - ask.bite)).filter((s) => Math.abs(s.bite - ask.bite) < 2);
  const all = sorted.flatMap((s, k) => TOPS[s.id].map((as, j) => ({ ...s, as: ask.given === "b" ? 0 : as, bass: styles[(k + j) % styles.length], order: j * 10 + k })));
  const seen = new Set<string>();
  return all
    .sort((a, b) => a.order - b.order)
    .filter((s) => !seen.has(`${s.id}${s.as}${s.bass}`) && seen.add(`${s.id}${s.as}${s.bass}`))
    .map((shape): Idea => ({
      id: `slide:${shape.id}:${shape.as}:${shape.bass}`,
      title: shape.he,
      shape,
      chords: ({ g }) => slideChords(ask, g, shape),
      one: () => 0,
      // the hand keeps its shape; only the bass has a choice
      two: (a, b) => {
        const d = midiOf(b.notes[0]) - midiOf(a.notes[0]);
        const t = midiOf(b.notes[b.at]) - midiOf(a.notes[a.at]);
        return shape.bass === "with" ? Math.abs(d - t) * 0.3 : shape.bass === "free" ? (d * t < 0 ? -1 : 0) + (d === 0 ? 0.8 : 0) + (a.root !== b.root && mod12(b.bass - b.root) === mod12(a.bass - a.root) && Math.sign(d) === Math.sign(t) ? 0.6 : 0) : 0;
      },
    }));
}

/* ================= two triads at once ================= */

type Q = "M" | "m";
const MEMBERS: Record<Q, Member[]> = { M: [0, 4, 7], m: [0, 3, 7] };
const named = (p: SpelledPitch, q: string) => `${letterName(p)}${q === "m" ? "m" : ""}`;

function lefts(root: SpelledPitch, q: Q, flats: boolean, ceiling: number): SpelledPitch[][] {
  const out: SpelledPitch[][] = [];
  for (const octave of [2, 3]) {
    const [r, t, f] = chordAround({ ...root, octave }, MEMBERS[q], 0, flats, false);
    const up = (p: SpelledPitch) => ({ ...p, octave: p.octave + 1 });
    for (const h of [[r, t, f], [r, f, up(t)], [t, f, up(r)], [f, up(r), up(t)]]) {
      const [lo, hi] = [midiOf(h[0]), midiOf(h[2])];
      if (lo >= 36 && lo <= 55 && hi < ceiling && (hi - lo > 9 || lo >= 43)) out.push(h);
    }
  }
  return out;
}

function polyChords(ask: Ask, g: SpelledPitch, only?: { root: SpelledPitch; q: Q }): Chord[] {
  const flats = flatsOf(ask.key, g);
  const out: Chord[] = [];
  const roots = Array.from({ length: 12 }, (_, k) => chordAround({ ...g, octave: 4 }, [0, k === 6 ? { semis: 6, letters: 3 } : k], 0, flats, false)[1]);
  const add = (hand: SpelledPitch[], up: SpelledPitch, uq: Q, left: SpelledPitch[], lo: SpelledPitch, lq: Q) => {
    if (pc(up) === pc(lo)) return;
    out.push(...finish(lay(left, hand, g), {
      id: `${pc(up)}${uq}/${pc(lo)}${lq}`, label: `${named(up, uq)}/${named(lo, lq)}`, root: pc(lo), kind: "poly", upper: { root: pc(up), q: uq }, lower: { root: pc(lo), q: lq },
    }));
  };
  // a line in the low voices belongs to the left hand: at its bottom, or on its top
  if (ask.given === "b" || ask.given === "t") {
    const bottom = ask.given === "b";
    for (const lq of ["M", "m"] as Q[])
      for (const as of [0, 1, 2]) {
        const low = chordAround(g, MEMBERS[lq], as, flats);
        const r = low[0];
        if (only && (pc(r) !== pc(only.root) || lq !== only.q)) continue;
        const [x, y] = [1, 2].map((k) => low[(as + (bottom ? k : 3 - k)) % 3]).map((p) => (bottom ? above(p, midiOf(g)) : below(p, midiOf(g))));
        const close = bottom ? [g, x, y] : [y, x, g];
        // low down the middle note moves an octave away, and leaves the bass clear
        const wide = bottom ? [g, y, { ...x, octave: x.octave + 1 }] : [{ ...x, octave: x.octave - 1 }, y, g];
        const left = (midiOf(close[0]) >= 45 && (bottom || midiOf(g) < 62)) || midiOf(wide[2]) - midiOf(wide[0]) > 16 ? close : wide;
        const free = left[2];
        for (const root of roots)
          for (const uq of ["M", "m"] as Q[]) {
            const tri = chordAround(root, MEMBERS[uq], 0, flats, false);
            for (const hand of closeHands(free, tri, "b")) add(hand, tri[0], uq, left, r, lq);
          }
      }
    return out;
  }
  for (const uq of ["M", "m"] as Q[])
    for (const as of [0, 1, 2]) {
      const tri = chordAround(g, MEMBERS[uq], as, flats);
      for (const hand of closeHands(g, tri, ask.given))
        for (const lo of only ? [only.root] : roots)
          for (const lq of only ? [only.q] : (["M", "m"] as Q[]))
            for (const left of lefts(lo, lq, flats, midiOf(hand[0]))) add(hand, tri[0], uq, left, chordAround({ ...lo, octave: 3 }, MEMBERS[lq], 0, flats, false)[0], lq);
    }
  return out;
}

/** How far apart the two triads stand, on the circle of fifths. */
export const apart = (c: Chord) => {
  const maj = (t: { root: number; q: Q }) => mod12(t.root + (t.q === "m" ? 3 : 0));
  const d = mod12(7 * (maj(c.upper!) - maj(c.lower!)));
  return Math.min(d, 12 - d);
};

function polyIdea(ask: Ask, id: "walk" | "still" | "against", all: (g: SpelledPitch) => Chord[]): Idea {
  const home: { root: SpelledPitch; q: Q } = { root: { ...ask.key.tonic, octave: 3 }, q: ask.key.mode === "major" ? "M" : "m" };
  const tonic = pc(home.root);
  const want = { 1: 1.5, 2: 3, 3: 5.2 }[ask.bite];
  return {
    id: `poly:${id}`,
    title: { walk: "שתי ידיים, שני אקורדים", still: "יד שמאל נשארת בבית", against: "הידיים בכיוונים הפוכים" }[id],
    chords: ({ g }) => {
      const some = id === "still" ? polyChords(ask, g, home) : [];
      return some.length ? some : all(g);
    },
    one: (c, s) => {
      const target = s.last || s.close ? Math.min(want, 2) : want;
      let cost = Math.abs(apart(c) - target) * 0.35 + (c.upper!.q === "m" ? 0.15 : 0) + (c.lower!.q === "m" ? 0.2 : 0);
      if (s.last) cost += (c.lower!.root === tonic ? 0 : 4) + (c.lower!.q === home.q ? 0 : 1) + (c.bass === tonic ? 0 : 0.8);
      if (s.first) cost += c.lower!.root === tonic ? 0 : 0.5;
      return cost;
    },
    two: (a, b, s) => {
      let cost = a.id === b.id ? (s.same ? 0.8 : 1.6) : 0;
      if (id !== "still" && a.lower!.root === b.lower!.root) cost += 0.7;
      if (a.upper!.root === b.upper!.root && a.upper!.q === b.upper!.q && !s.same) cost += 0.3;
      const [bass, top] = [midiOf(b.notes[0]) - midiOf(a.notes[0]), midiOf(b.notes[b.at]) - midiOf(a.notes[a.at])];
      if (id === "against" && (ask.given === "s" || ask.given === "a")) cost += bass * top < 0 ? -0.8 : top === 0 ? 0 : 0.8;
      if (id === "still") cost += bass === 0 ? -0.6 : 0.2;
      return cost;
    },
  };
}

/* ================= the axes ================= */

const AXIS: { kind: string; suffix: string; right: Member[]; bite: Bite }[] = [
  { kind: "M", suffix: "", right: [0, 4, 7], bite: 1 },
  { kind: "m", suffix: "m", right: [0, 3, 7], bite: 1 },
  { kind: "7", suffix: "7", right: [4, 7, 10], bite: 2 },
  { kind: "7", suffix: "7", right: [0, 4, 10], bite: 2 },
  { kind: "γ", suffix: "±", right: [4, 7, 0, 3], bite: 3 },
];

function axisChords(ask: Ask, g: SpelledPitch): Chord[] {
  const flats = flatsOf(ask.key, g);
  const out: Chord[] = [];
  for (const t of AXIS) {
    if (t.bite > ask.bite) continue;
    const all = t.right.includes(0) ? t.right : [...t.right, 0];
    const singing = ask.given === "b" ? [0] : all.map((m) => m as number).filter((m) => t.right.includes(m));
    for (const m of singing) {
      const set = [...all].sort((a, b) => (a as number) - (b as number));
      const notes = chordAround(g, set, set.indexOf(m), flats);
      const root = notes[set.indexOf(0)];
      const right = notes.filter((_, k) => t.right.includes(set[k]));
      // major and minor together: the minor third stands on top, as it is always written
      const hands = t.kind === "γ" && ask.given !== "b" ? (m === 3 || ask.given !== "s" ? closeHands(g, right, ask.given) : []) : closeHands(g, right, ask.given);
      for (const hand of hands) {
        const rest = { id: `${pc(root)}:${t.kind}`, label: `${letterName(root)}${t.suffix}`, root: pc(root), kind: t.kind };
        if (ask.given === "b") out.push(...finish(lay([g], hand, g), rest));
        else for (const b of basses(root, midiOf(hand[0]))) out.push(...finish(lay([b], hand, g), rest));
      }
    }
  }
  return out;
}

/** from one function to the next: tonic, subdominant, dominant, tonic is the strong direction */
const ROAD: Record<Fn, Record<Fn, number>> = {
  T: { T: 0.7, S: -0.3, D: 0 },
  S: { S: 0.7, D: -0.3, T: 0.2 },
  D: { D: 0.7, T: -0.4, S: 0.6 },
};

function axisIdea(ask: Ask, id: "round" | "poles" | "branches"): Idea {
  const tonic = pc({ ...ask.key.tonic, octave: 4 });
  const third = ask.key.mode === "major" ? "M" : "m";
  return {
    id: `axis:${id}`,
    title: { round: "סיבוב בשלושה צירים", poles: "קוטב וקוטב נגדי", branches: "הליכה על הענפים" }[id],
    chords: ({ g }) => axisChords(ask, g),
    one: (c, s) => {
      const fn = fnOf(c.root, tonic);
      const size = { M: 1, m: 1, "7": 2, γ: 3 }[c.kind as "M"] ?? 1;
      let cost = Math.abs(size - (s.last && ask.bite < 3 ? 1 : ask.bite)) * 0.3 + (c.kind === "m" ? 0.2 : 0);
      // with both thirds in one chord, the minor one belongs on top
      if (c.kind === "γ" && mod12(midiOf(c.notes[c.notes.length - 1]) - c.root) !== 3) cost += 0.6;
      if (s.last) cost += (c.root === tonic ? 0 : fn === "T" ? 1.6 : 6) + (c.kind === third ? 0 : 0.5);
      else if (s.close) cost += fn === "S" ? 0.8 : 0;
      if (s.first) cost += fn === "T" ? (c.root === tonic ? 0 : 0.4) : 1.2;
      return cost;
    },
    two: (a, b, s) => {
      const [f, t] = [fnOf(a.root, tonic), fnOf(b.root, tonic)];
      const tie = tieOf(a.root, b.root);
      let cost = tie === "same" ? (a.kind === b.kind ? (s.same ? 0.8 : 1.4) : 0.8) : ROAD[f][t];
      if (id === "poles") cost += tie === "counter" ? -1.7 : 0;
      if (id === "branches") cost += tie === "branch" ? -1.4 : 0;
      if (id === "round" && tie !== "other") cost += 0.4;
      if (s.last) cost += f === "D" ? -0.8 : f === "S" ? 0 : 0.9;
      return cost;
    },
  };
}

/* ================= the search ================= */

export function ideasOf(ask: Ask): Idea[] {
  switch (ask.world) {
    case "modal": return homesFor(ask.key, ask.time.slots.map((s) => s.p), ask.given).map((h) => modeIdea(ask, h));
    case "fourths": return (["own", "pure", "steps"] as const).map((id) => pileIdea(ask, id));
    case "planing": return slideIdeas(ask);
    case "poly": {
      const known = new Map<number, Chord[]>();
      const all = (g: SpelledPitch) => known.get(midiOf(g) * 10 + g.alter) ?? known.set(midiOf(g) * 10 + g.alter, polyChords(ask, g)).get(midiOf(g) * 10 + g.alter)!;
      return (["walk", "still", "against"] as const).map((id) => polyIdea(ask, id, all));
    }
    case "axis": return (["round", "poles", "branches"] as const).map((id) => axisIdea(ask, id));
  }
}

const slotsOf = (ask: Ask): Slot[] => {
  const { slots, ends } = ask.time;
  return slots.map((s, i) => ({
    g: s.p, i, first: i === 0, last: i === slots.length - 1, close: i === slots.length - 1 || ends.includes(i), strong: s.weight >= 2,
    same: i > 0 && midiOf(slots[i - 1].p) === midiOf(s.p),
  }));
};

const LIMIT = 90;

function search(ask: Ask, idea: Idea, before: Offer[]): Chord[] | null {
  const slots = slotsOf(ask);
  const layers = slots.map((s) => {
    let all = idea.chords(s);
    const lock = ask.locks?.[s.i];
    if (lock) {
      const kept = all.filter((c) => c.id === lock);
      all = kept.length ? kept : ideasOf(ask).flatMap((x) => x.chords(s)).filter((c) => c.id === lock);
    }
    return all
      .map((c) => ({ c, cost: sound(c) + idea.one(c, s) + (lock || s.last ? 0 : before.filter((o) => o.chords[s.i]?.id === c.id).length * 0.55) }))
      .sort((a, b) => a.cost - b.cost)
      .slice(0, LIMIT);
  });
  if (layers.some((l) => !l.length)) return null;
  const best: { cost: number; from: number }[][] = [layers[0].map((x) => ({ cost: x.cost, from: -1 }))];
  for (let i = 1; i < layers.length; i++)
    best.push(
      layers[i].map((x) => {
        let [cost, from] = [Infinity, -1];
        layers[i - 1].forEach((y, k) => {
          const now = best[i - 1][k].cost + travel(y.c, x.c, ask.given) * (ask.world === "planing" ? 0.2 : 1) + idea.two(y.c, x.c, slots[i]);
          if (now < cost) [cost, from] = [now, k];
        });
        return { cost: cost + x.cost, from };
      })
    );
  const end = best[best.length - 1];
  let k = end.reduce((at, x, i) => (x.cost < end[at].cost ? i : at), 0);
  const out: Chord[] = [];
  for (let i = layers.length - 1; i >= 0; i--) {
    out.unshift(layers[i][k].c);
    k = best[i][k].from;
  }
  return out;
}

const unlike = (a: Chord[], b: Chord[]) => a.filter((c, i) => c.id !== b[i].id).length / a.length;

/** Up to `most` settings in one language. Asked again with what was already
 *  offered, it turns to the ideas that are left, and then to other roads. */
export function offer(ask: Ask, most = 3, before: Offer[] = []): Offer[] {
  const ideas = ideasOf(ask);
  const out: Offer[] = [];
  const own = before.filter((o) => o.world === ask.world);
  for (let round = 0; round < 3 && out.length < most; round++)
    for (const idea of ideas) {
      if (out.length >= most) break;
      const all = [...own, ...out];
      if (all.some((o) => o.idea === idea.id && o.round >= round)) continue;
      const chords = search(ask, idea, all);
      if (!chords || all.some((o) => unlike(chords, o.chords) < (o.idea === idea.id ? 0.3 : 0.2) && o.chords.every((c, i) => c.bass === chords[i].bass))) continue;
      if (round > 0 && all.some((o) => unlike(chords, o.chords) < 0.25)) continue;
      out.push({ world: ask.world, idea: idea.id, title: round ? `${idea.title}, דרך אחרת` : idea.title, chords, home: idea.home, shape: idea.shape, round });
    }
  return out;
}

/** The same line once in every language. */
export const tour = (ask: Omit<Ask, "world">): Offer[] => WORLDS.flatMap((world) => offer({ ...ask, world }, 1));

/** What else could stand in one place, while everything around it stays. */
export function others(ask: Ask, o: Offer, at: number, most = 8): Chord[] {
  const s = slotsOf(ask)[at];
  const ideas = ideasOf(ask);
  const mine = ideas.find((x) => x.id === o.idea) ?? ideas[0];
  const pool = ask.world === "planing" || ask.world === "modal" ? ideas.flatMap((x) => (ask.world === "modal" && x.home && pc(x.home.tonic) !== pc(o.home!.tonic) ? [] : x.chords(s))) : ideas.flatMap((x) => x.chords(s));
  const found = new Map<string, { c: Chord; cost: number }>();
  for (const c of pool) {
    if (c.id === o.chords[at].id) continue;
    let cost = sound(c) + mine.one(c, s) * 0.5;
    if (at > 0) cost += travel(o.chords[at - 1], c, ask.given) + mine.two(o.chords[at - 1], c, s);
    const next = o.chords[at + 1];
    if (next) cost += travel(c, next, ask.given) + mine.two(c, next, slotsOf(ask)[at + 1]);
    const old = found.get(c.id);
    if (!old || cost < old.cost) found.set(c.id, { c, cost });
  }
  return [...found.values()].sort((a, b) => a.cost - b.cost).slice(0, most).map((x) => x.c);
}

export const FUNCTION_HE = (c: Chord, key: Key) => FN_HE[fnOf(c.root, pc({ ...key.tonic, octave: 4 }))];
export const rootTriad = (c: Chord) => triadOf(c.notes.map(midiOf));
