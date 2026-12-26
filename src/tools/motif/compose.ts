/** From a few notes to a whole piece. The form and the harmony come first (`plan.ts`);
 *  then the melody is laid from left to right, and every stone in it is the motif in
 *  one of its forms. Many roads are followed at once, and the cheapest one is kept. */

import { spellLine } from "../../twentieth/engine/motif";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { Meter, barOf } from "../counterpoint/score";
import { Extra, Family, Home, Kind, Motif, Shape, familyOf, isShape, languageOf, midiOfTone, octaveOf, peakOf, pitchOfTone, tonicStep } from "./motif";
import { BLUES, CLIMAX, Chord, Length, Phrase, Role, dice, harmonyOf, pcOf, phrasesOf, signIn } from "./plan";

/** how the melody climbs to its highest note */
export type Climb = "steady" | "waves" | "sudden";
/** what an idea likes to do with the motif */
export type Lean = "chain" | "mirror" | "widen" | "bits" | "song";
export const LEANS: Lean[] = ["chain", "mirror", "widen", "bits", "song"];
const LIKES: Record<Lean, Kind[]> = { chain: ["O", "orn"], mirror: ["I", "R", "RI"], widen: ["wide", "aug"], bits: ["head", "tail", "dim"], song: ["O", "orn", "narrow"] };

export type Ask = { motif: Motif; home: Home; meter: Meter; length: Length; climb: Climb; /** the forms that may be used; the motif itself always may */ kinds: Kind[]; /** in a blues: whether the motif moves with the roots */ follow?: boolean };
/** One stone: a form of the motif, moved so many steps, that fills so much time from a barline or the middle of a bar. */
export type Cell = { at: number; len: number; shape: Shape; shift: number };
export type Piece = { ask: Ask; lean: Lean; phrases: Phrase[]; /** the bar of the highest note */ climax: number; chords: Chord[]; cells: Cell[] };
export type Sung = { p: SpelledPitch; at: number; dur: number; cell: number };

const mod = (x: number, n: number) => ((x % n) + n) % n;
const mainOf = (s: Shape) => s.total - s.pre;
/** the last note may give way a little to an upbeat that follows */
const leastOf = (s: Shape) => {
  const last = s.notes[s.notes.length - 1].dur;
  return Math.max(1, mainOf(s) - last + Math.min(last, last >= 8 ? 4 : 2));
};
export const barsNeeded = (m: Motif, meter: Meter) => Math.ceil((m.notes.reduce((a, n) => a + n.dur, 0) - m.upbeat) / barOf(meter));

/** A tone over its chord: a letter that the chord raises or lowers is raised or lowered here too.
 *  `from` is the chord under which the form began: when that chord has a scale of its own, the whole form is read in it. */
export function soundOf(s: number, a: number, home: Home, c: Chord, from: Chord = c): SpelledPitch | null {
  if (home.scale === "chromatic") return null;
  const p = pitchOfTone({ s, a }, from.frame ?? home);
  // scales with a taste of their own keep it over every chord
  const sign = a === 0 && !home.steps ? signIn(c, p.letter) : null;
  return sign === null ? p : { ...p, alter: sign };
}
const midiIn = (s: number, a: number, h: Home, c: Chord, from: Chord): number => { const p = soundOf(s, a, h, c, from); return p ? midiOf(p) : s; };

/* ================= the melody as it sounds ================= */

const tonicAt = (m: number, h: Home): SpelledPitch => {
  const low = midiOf({ ...h.tonic, octave: 4 });
  return { ...h.tonic, octave: 4 + Math.round((m - low) / 12) };
};

export function sing(p: Pick<Piece, "ask" | "chords" | "cells">): Sung[] {
  const { home, meter, motif } = p.ask;
  const bar = barOf(meter);
  const chordAt = (t: number) => p.chords[Math.max(0, Math.min(p.chords.length - 1, Math.floor(t / bar)))];
  const out: (Sung & { tone: { s: number; a: number } })[] = [];
  p.cells.forEach((c, i) => {
    const next = p.cells[i + 1];
    const stop = next ? next.at - next.shape.pre : c.at + c.len;
    let t = c.at - c.shape.pre;
    c.shape.notes.forEach((n, k) => {
      const end = k === c.shape.notes.length - 1 ? stop : t + n.dur;
      const tone = { s: n.s + c.shift, a: n.a };
      out.push({ p: soundOf(tone.s, tone.a, home, chordAt(t), chordAt(c.at)) ?? { letter: 0, alter: 0, octave: 0 }, at: t, dur: end - t, cell: i, tone });
      t = end;
    });
  });
  if (home.scale === "chromatic") spellLine(out.map((n) => n.tone.s)).forEach((q, i) => (out[i].p = q));
  if (home.scale === "minor") {
    // up to a raised leading tone by a whole tone, not by an augmented second
    const [six, seven] = [mod(home.tonic.letter + 5, 7), mod(home.tonic.letter + 6, 7)];
    out.forEach((n, i) => {
      const beside = [out[i - 1], out[i + 1]].some((q) => q && q.p.letter === seven && q.p.alter > home.alters[seven] && Math.abs(q.tone.s - n.tone.s) === 1);
      if (n.p.letter === six && n.tone.a === 0 && beside && !signIn(chordAt(n.at), six)) n.p = { ...n.p, alter: home.alters[six] + 1 };
    });
  }
  // the motif opens the piece exactly as it was written, and keeps its names in the same place later
  const own = octaveOf(home);
  p.cells.forEach((c, i) => {
    if (c.shape.kind === "home") out.filter((n) => n.cell === i).forEach((n) => (n.p = tonicAt(midiOf(n.p), home)));
    if (c.shape.kind !== "O" || (i > 0 && (home.scale !== "chromatic" || c.shift % own !== 0))) return;
    out.filter((n) => n.cell === i).forEach((n, k) => (n.p = { ...motif.notes[k].p, octave: motif.notes[k].p.octave + c.shift / own }));
  });
  return out.map(({ p: q, at, dur, cell }) => ({ p: q, at, dur, cell }));
}

/* ================= what a stone costs ================= */

type Costs = Record<Kind | Extra, number>;
const NONE = { peak: 9, hold: 3.4, home: 0 };
const ROLE: Record<Role, Costs> = {
  open: { O: 0, I: 1.2, R: 2.2, RI: 2.4, wide: 1.6, narrow: 1.7, aug: 2, dim: 2, head: 1.1, tail: 1.2, orn: 1.2, ...NONE },
  answer: { O: 0.2, I: 0.6, R: 1.4, RI: 1.6, wide: 1, narrow: 1.2, aug: 1.8, dim: 1.6, head: 1, tail: 0.9, orn: 0.5, ...NONE },
  grow: { O: 0.8, I: 0.8, R: 1.1, RI: 1.3, wide: 0.3, narrow: 1.5, aug: 2.6, dim: 0.4, head: 0.3, tail: 0.5, orn: 0.5, ...NONE },
  fall: { O: 1.1, I: 0, R: 0.6, RI: 0.5, wide: 1.4, narrow: 0.5, aug: 1.1, dim: 1.2, head: 0.8, tail: 0.5, orn: 1.1, ...NONE },
  close: { O: 0, I: 0.8, R: 0.8, RI: 1, wide: 1.8, narrow: 0.6, aug: 0.3, dim: 2, head: 0.9, tail: 0.7, orn: 1.3, ...NONE },
};

/** from one stone to the next, in semitones */
const JOIN = [0.6, 0, 0, 0.3, 0.35, 0.6, 2, 0.9, 1.5, 1.5, 3, 3, 1.7];
const joinCost = (from: number, to: number, soft: boolean) => {
  const d = Math.abs(to - from);
  return (JOIN[d] ?? 4 + (d - 12) * 0.3) * (soft ? 0.6 : 1);
};

type Context = {
  ask: Ask;
  fam: Family;
  bar: number;
  half: number | null;
  phrases: Phrase[];
  climax: number;
  chords: Chord[];
  pcs: number[][];
  /** the highest note of the piece, and the top and the bottom of the motif as written */
  peak: number;
  top: number;
  low: number;
  end: number;
};

function contextOf(ask: Ask, phrases: Phrase[], climax: number, chords: Chord[], peak: number): Context {
  const bar = barOf(ask.meter);
  const m = ask.motif.notes.map((n) => midiOf(n.p));
  return {
    ask, fam: familyOf(ask.motif, ask.home, ask.meter), bar, half: ask.meter[0] === 3 ? null : bar / 2, phrases, climax, chords, peak,
    pcs: chords.map((c) => c.tones.map(pcOf)), top: Math.max(...m), low: Math.max(48, Math.min(...m) - 6), end: (chords.length - 1) * bar,
  };
}

/** Where the top of a stone should stand at this moment. */
function heightAt(x: Context, t: number): number {
  const summit = x.climax * x.bar;
  const below = x.peak - 3;
  if (t < summit) {
    const u = t / summit;
    if (x.ask.climb === "sudden") return u < 0.65 ? x.top + 2 * Math.sin(u * 9) : x.top + (below - x.top) * ((u - 0.65) / 0.35);
    if (x.ask.climb === "waves") {
      const rise = x.phrases.filter((p) => p.from < x.climax);
      const i = rise.findIndex((p) => t < (p.from + p.bars) * x.bar);
      const p = rise[i];
      const crest = x.top + ((below - x.top) * (i + 1)) / rise.length;
      const from = Math.max(x.top - 2, crest - 8);
      return from + (crest - from) * ((t / x.bar - p.from) / p.bars) ** 0.8;
    }
    return x.top + (below - x.top) * u ** 1.15;
  }
  const u = (t - summit) / Math.max(x.bar, x.end - summit);
  return x.top - 1 + (below - x.top + 1) * Math.max(0, 1 - u) ** 1.3;
}

/** How the notes sit on the chords: 0 all chord notes, about 1 none of them. */
function fitOf(x: Context, notes: { m: number; at: number; dur: number }[]): number {
  let [bad, all] = [0, 0];
  const strange = languageOf(x.ask.home.scale) === "chromatic" ? 0.55 : 1;
  notes.forEach((n, i) => {
    const b = Math.max(0, Math.min(x.chords.length - 1, Math.floor(n.at / x.bar)));
    const place = mod(n.at, x.bar);
    const w = (place === 0 ? 1.6 : x.half && place === x.half ? 1.2 : place % 4 === 0 ? 1 : 0.5) * (n.dur >= 8 ? 1.6 : n.dur >= 4 ? 1.1 : 0.7);
    all += w;
    const pc = mod(n.m, 12);
    if (x.pcs[b].includes(pc)) return;
    const [before, after] = [notes[i - 1], notes[i + 1]];
    const out = after ? Math.abs(after.m - n.m) : 9;
    const into = before ? Math.abs(n.m - before.m) : 9;
    const by = !after ? 1.7 : out && out <= 2 ? (into && into <= 2 ? 0.4 : 0.6) : 1.25;
    bad += w * by * strange * (x.chords[b].mild?.includes(pc) ? 0.5 : 1);
  });
  return bad / Math.max(all, 1);
}

type Stone = Cell & { cost: number; first: number; last: number; /** sounding on the first downbeat */ down: number; least: number };

/** One form in one place, weighed by itself; null when it does not belong there at all. */
function weigh(x: Context, shape: Shape, at: number, len: number, shift: number, free = false): Stone | null {
  const { home } = x.ask;
  const notes: { m: number; at: number; dur: number }[] = [];
  const from = x.chords[Math.min(x.chords.length - 1, Math.floor(at / x.bar))];
  let t = at - shape.pre;
  shape.notes.forEach((n, i) => {
    const dur = i === shape.notes.length - 1 ? Math.max(1, at + len - t) : n.dur;
    const b = Math.max(0, Math.min(x.chords.length - 1, Math.floor(t / x.bar)));
    notes.push({ m: midiIn(n.s + shift, n.a, home, x.chords[b], from), at: t, dur });
    t += n.dur;
  });
  const ms = notes.map((n) => n.m);
  const high = Math.max(...ms);
  const peak = shape.kind === "peak";
  if (!free && (Math.min(...ms) < x.low || (peak ? ms[0] !== x.peak || ms.slice(1).some((m) => m >= x.peak) : high >= x.peak))) return null;
  const size = len / x.bar;
  const empty = Math.max(0, (len - mainOf(shape)) / len - 0.5) * 2;
  const phrase = x.phrases.find((p) => at < (p.from + p.bars) * x.bar)!;
  const ends = at + len === (phrase.from + phrase.bars) * x.bar || at + len === x.end;
  const role = ROLE[phrase.role][shape.kind];
  const still = Math.max(0, notes[notes.length - 1].dur / x.bar - 1);
  const cost =
    3.2 * fitOf(x, notes) * size + (peak ? (shape.slow ? -0.4 : 0) : 0.17 * Math.abs(high - heightAt(x, at)) * size + role) +
    empty * size * (ends ? 0.2 : 1.1) + (x.half === len && phrase.role !== "grow" ? 0.7 : 0) + (peak ? 0.3 : 1.4) * still;
  return { at, len, shape, shift, cost, first: ms[0], last: ms[ms.length - 1], down: notes.find((n) => n.at >= at)!.m, least: leastOf(shape) };
}

const cutBy = (s: Shape, less: number): Shape => {
  const notes = s.notes.slice(0, s.notes.length - less);
  return less ? { ...s, notes, total: notes.reduce((a, n) => a + n.dur, 0) } : s;
};

/** Every stone that may stand at a moment. */
function stonesAt(x: Context, at: number): Stone[] {
  const { ask, fam, bar, half, climax } = x;
  const phrase = x.phrases.find((p) => at < (p.from + p.bars) * bar)!;
  const stop = Math.min((phrase.from + phrase.bars) * bar, x.end);
  const onBar = at % bar === 0;
  const wide = mainOf(fam.O as Shape) > bar;
  const lens = (s: Shape) => {
    const all = onBar ? [...(half ? [half] : []), bar, 2 * bar, ...(wide ? [3 * bar] : [])] : [half!];
    const fits = all.filter((l) => l >= mainOf(s) || (l >= leastOf(s) && l === all.find((y) => y >= leastOf(s))));
    // as long as it is, or with one long breath after it
    return fits.slice(0, fits[0] === half || wide || s.kind === "peak" ? 2 : 1).filter((l) => at + l <= stop);
  };
  if (at === 0) {
    const O = fam.O as Shape;
    return lens(O).flatMap((l) => weigh(x, O, 0, l, 0, true) ?? []);
  }
  if (at === climax * bar) {
    const climb = (shapes: Shape[]) => shapes.flatMap((s) => {
      const shift = [...Array(61).keys()].map((k) => k - 30).filter((k) => midiIn(s.notes[0].s + k, s.notes[0].a, ask.home, x.chords[climax], x.chords[climax]) === x.peak);
      return lens(s).filter((l) => l >= bar).flatMap((l) => shift.flatMap((k) => weigh(x, s, at, l, k) ?? []));
    });
    const whole = peakOf(fam, ask.home);
    // a long motif may have to stop in the middle; at worst one note is held
    for (let less = 0; less < ask.motif.notes.length; less++) {
      const out = climb(whole.flatMap((s) => (s.notes.length > less ? [cutBy(s, less)] : [])));
      if (out.length) return out;
    }
    return climb([{ ...whole[0], notes: [{ ...whole[0].notes[0], dur: bar }], total: bar }]);
  }
  const kinds: Shape[] = (["O", ...ask.kinds.filter((k) => k !== "O")] as Kind[]).flatMap((k) => { const s = fam[k]; return isShape(s) ? [s] : []; });
  const reach = ask.home.scale === "chromatic" ? 24 : 14;
  const first = (fam.O as Shape).notes[0];
  const hold: Shape = { kind: "hold", notes: [{ ...first, a: 0, dur: bar }], pre: 0, total: bar };
  return [...kinds, ...(onBar ? [hold] : [])].flatMap((s) => lens(s).flatMap((l) => Array.from({ length: 2 * reach + 1 }, (_, k) => weigh(x, s, at, l, k - reach)).filter((c): c is Stone => !!c)));
}

type Road = { cost: number; stone: Stone; before: Road | null; run: number; same: number; /** how often every form was heard */ used: Record<string, number> };

/** Stone after stone. `kept` are stones that must stay where they are. */
function lay(x: Context, lean: Lean, roll: () => number, kept: Cell[] = []): { cells: Cell[]; cost: number } | null {
  const { bar, half } = x;
  const grid = half ?? bar;
  const likes = LIKES[lean];
  const at = new Map<number, Road[]>();
  const rank = (roads: Road[]) => {
    const best = new Map<string, Road>();
    for (const r of roads) {
      const id = `${r.stone.shape.kind}${r.stone.len}:${r.stone.shift}:${r.run}`;
      if (!best.has(id) || best.get(id)!.cost > r.cost) best.set(id, r);
    }
    return [...best.values()].sort((a, b) => a.cost - b.cost).slice(0, 36);
  };
  const near = (s: Stone, bass: number) => mod(s.down, 12) === bass;
  const bassAt = (t: number) => { const c = x.chords[Math.floor(t / bar)]; return pcOf(c.tones[c.bass]); };
  for (let t = 0; t < x.end; t += grid) {
    const roads: (Road | null)[] = t ? rank(at.get(t) ?? []) : [null];
    if (!roads.length) continue;
    const stay = kept.filter((c) => c.at === t);
    const inside = kept.some((c) => c.at < t && c.at + c.len > t);
    if (inside) continue;
    const next = kept.filter((c) => c.at > t).reduce((a, c) => Math.min(a, c.at), Infinity);
    const stones = (stay.length ? stay.flatMap((c) => weigh(x, c.shape, c.at, c.len, c.shift, true) ?? []) : stonesAt(x, t).filter((s) => t + s.len <= next))
      .map((s) => ({ ...s, cost: s.cost + roll() * 0.9 - (likes.includes(s.shape.kind as Kind) ? 1.2 : 0) }));
    const phrase = x.phrases.find((p) => t < (p.from + p.bars) * bar)!;
    const opens = t === phrase.from * bar;
    for (const r of roads) {
      for (const s of stones) {
        const prev = r?.stone;
        if (prev && prev.least + s.shape.pre > prev.len) continue;
        const kind = s.shape.kind;
        let cost = (r?.cost ?? 0) + s.cost;
        let [run, same] = [1, 1];
        const before = r?.used[kind] ?? 0;
        if (prev) {
          cost += joinCost(prev.last, s.first, opens);
          if (opens && phrase.role !== "fall" && (kind === "O" || kind === "aug")) cost -= 0.7;
          if (prev.shape.kind === kind) {
            same = r!.same + 1;
            const d = s.shift - prev.shift;
            const step = Math.abs(d) >= 1 && Math.abs(d) <= (octaveOf(x.ask.home) === 12 ? 4 : 2);
            // in a blues the same thing over another chord is what everybody waits for
            const moves = x.ask.length === BLUES && bassAt(s.at) !== bassAt(prev.at);
            if (d === 0) cost += moves ? -0.7 : 1.4;
            else if (step && s.len === prev.len) {
              // a chain of two or three; the fourth link is one too many
              run = r!.run + 1;
              cost += run <= 3 ? (lean === "chain" ? -1.3 : -0.6) : 1.6;
            }
            if (same > 3) cost += 1.2;
          }
          if (s.at % bar === 0 && prev.at % bar === 0 && near(s, bassAt(s.at)) && near(prev, bassAt(prev.at)) && s.down !== prev.down) cost += 0.9;
        }
        cost += before || kind === "hold" ? (kind === "O" ? 0.07 : 0.14) * before : -0.35;
        const road: Road = { cost, stone: s, before: r, run, same, used: { ...r?.used, [kind]: before + 1 } };
        const to = t + s.len;
        if (!at.has(to)) at.set(to, []);
        at.get(to)!.push(road);
      }
    }
    at.delete(t);
  }
  // home: the tonic nearest to where the line has come, and not above the motif
  const { home } = x.ask;
  const own = octaveOf(home);
  const tonic = tonicStep(home);
  const homes = Array.from({ length: 11 }, (_, o) => tonic + o * own).map((s) => ({ s, m: midiOfTone({ s, a: 0 }, home) })).filter((h) => h.m >= x.low && h.m < x.peak);
  const ends = rank(at.get(x.end) ?? []).flatMap((r) => homes.map((h) => ({ r, h, cost: r.cost + joinCost(r.stone.last, h.m, false) + (h.m > x.top ? 2 : 0) }))).sort((a, b) => a.cost - b.cost);
  if (!ends.length) return null;
  const { r, h, cost } = ends[0];
  const cells: Cell[] = [{ at: x.end, len: bar, shift: 0, shape: { kind: "home", notes: [{ s: h.s, a: 0, dur: bar }], pre: 0, total: bar } }];
  for (let k: Road | null = r; k; k = k.before) cells.unshift({ at: k.stone.at, len: k.stone.len, shape: k.stone.shape, shift: k.stone.shift });
  return { cells, cost };
}

/** Notes of the climax chord that may be the highest of all, the best first. */
function peaksFor(ask: Ask, chord: Chord, roll: () => number): number[] {
  const top = Math.max(...ask.motif.notes.map((n) => midiOf(n.p)));
  const aim = top + { 8: 7, 12: 7, 13: 9, 21: 10, 34: 12 }[ask.length];
  const pcs = chord.tones.map(pcOf);
  // a motif that moves up a fourth in the second line has to stay under the highest note there
  const least = ask.length === BLUES && ask.follow !== false && !["chromatic", "melodic"].includes(ask.home.scale) ? 6 : 4;
  const all = Array.from({ length: 15 - least }, (_, i) => top + least + i);
  // a scale with few notes may not have every note of the chord
  const own = ask.home.steps ? new Set(Array.from({ length: octaveOf(ask.home) }, (_, s) => mod(midiIn(s, 0, ask.home, chord, chord), 12))) : null;
  const shared = all.filter((m) => pcs.includes(mod(m, 12)) && (!own || own.has(mod(m, 12))));
  return (shared.length ? shared : all.filter((m) => own?.has(mod(m, 12)))).map((m) => ({ m, c: Math.abs(m - aim) + roll() * 3 })).sort((a, b) => a.c - b.c).map((x) => x.m);
}

/** The second line of a blues is the first one again, over other chords: all of it, or its beginning. */
function restate(x: Context, lean: Lean, roll: () => number, first: { cells: Cell[]; cost: number }) {
  const four = 4 * x.bar;
  const line = first.cells.filter((c) => c.at < four);
  const own = octaveOf(x.ask.home);
  const said = line.flatMap((c): Cell[] => {
    // an octave lower it may go a little under the line of the rest
    const again = [c.shift, c.shift - own].map((shift) => weigh({ ...x, low: 50 }, c.shape, c.at + four, c.len, shift)).find((s) => !!s);
    return again ? [{ at: again.at, len: again.len, shape: again.shape, shift: again.shift }] : [];
  });
  const short = said.filter((c) => c.at < four + 2 * x.bar);
  for (const kept of lean === "chain" || lean === "bits" ? [said, short, said.slice(0, 1)] : [short, said.slice(0, 1)]) {
    if (!kept.length || kept[0].at !== four) continue;
    const out = lay(x, lean, roll, [...line, ...kept]);
    if (out) return out;
  }
  return first;
}

function one(ask: Ask, lean: Lean, seed: number): { piece: Piece; cost: number } | null {
  const phrases = phrasesOf(ask.length, barsNeeded(ask.motif, ask.meter) > 1);
  const climax = CLIMAX[ask.length];
  const chords = harmonyOf(ask.home, phrases, climax, seed, ask.follow);
  const roll = dice(seed);
  for (const peak of peaksFor(ask, chords[climax], roll).slice(0, 3)) {
    const x = contextOf(ask, phrases, climax, chords, peak);
    const first = lay(x, lean, roll);
    const out = first && ask.length === BLUES ? restate(x, lean, roll, first) : first;
    if (out) return { piece: { ask, lean, phrases, climax, chords, cells: out.cells }, cost: out.cost };
  }
  return null;
}

const looks = (p: Piece) => p.cells.map((c) => `${c.shape.kind}${c.shift}`).join(" ");

/** So many pieces, each with another taste. `from` counts what was already offered. */
export function compose(ask: Ask, many: number, from = 0): Piece[] {
  const fam = familyOf(ask.motif, ask.home, ask.meter);
  const can = (k: Kind) => k === "O" || (ask.kinds.includes(k) && isShape(fam[k]));
  const leans = LEANS.filter((l) => l === "chain" || LIKES[l].filter((k) => k !== "O").some(can));
  const out: Piece[] = [];
  for (let i = from; i < from + many; i++) {
    const lean = leans[i % leans.length];
    const tries = [0, 1, 2, 3].flatMap((k) => one(ask, lean, 1 + i * 31 + k * 7) ?? []).sort((a, b) => a.cost - b.cost);
    const fresh = tries.find((t) => !out.some((p) => looks(p) === looks(t.piece)));
    if (fresh) out.push(fresh.piece);
  }
  return out;
}

/* ================= changing what was written ================= */

const now = (p: Piece): Context => contextOf(p.ask, p.phrases, p.climax, p.chords, topOf(p));
/** the note at the climax, wherever it stands after changes */
export function topOf(p: Piece): number {
  const s = sing(p);
  return midiOf((s.find((n) => n.at === p.climax * barOf(p.ask.meter)) ?? s[0]).p);
}

/** One phrase again, between what stands before it and after it. */
export function again(p: Piece, phrase: number, seed: number): Piece | null {
  const x = now(p);
  const { from, bars } = p.phrases[phrase];
  const [a, b] = [from * x.bar, (from + bars) * x.bar];
  const kept = p.cells.filter((c) => (c.at < a || c.at >= b || c.at === 0) && c.at < x.end);
  const old = looks(p);
  const lean = LEANS[seed % LEANS.length];
  for (let k = 0; k < 6; k++) {
    const out = lay(x, lean, dice(seed * 101 + k), kept);
    if (out && looks({ ...p, cells: out.cells }) !== old) return { ...p, cells: out.cells };
  }
  return null;
}

const swapped = (p: Piece, i: number, cell: Cell): Piece => ({ ...p, cells: p.cells.map((c, k) => (k === i ? cell : c)) });

/** Other forms for one place, each at the height that suits it best; the best first. */
export function others(p: Piece, i: number): Cell[] {
  const x = now(p);
  const cell = p.cells[i];
  if (i === 0 || cell.shape.kind === "home") return [];
  const [prev, next] = [p.cells[i - 1], p.cells[i + 1]].map((c) => c && weigh(x, c.shape, c.at, c.len, c.shift, true));
  const best = new Map<string, Stone>();
  for (const s of cell.shape.kind === "peak" ? stonesAt(x, cell.at) : stonesAt({ ...x, ask: { ...p.ask, kinds: ["I", "R", "RI", "wide", "narrow", "aug", "dim", "head", "tail", "orn"] } }, cell.at)) {
    if (s.len !== cell.len || s.shape.kind === "hold" || (prev && prev.least + s.shape.pre > prev.len) || (next && s.least + next.shape.pre > s.len)) continue;
    const id = `${s.shape.kind}${s.shape.from ?? ""}${s.shape.slow ?? ""}`;
    if (id === `${cell.shape.kind}${cell.shape.from ?? ""}${cell.shape.slow ?? ""}`) continue;
    const cost = s.cost + (prev ? joinCost(prev.last, s.first, false) : 0) + (next ? joinCost(s.last, next.first, false) : 0);
    if (!best.has(id) || best.get(id)!.cost > cost) best.set(id, { ...s, cost });
  }
  return [...best.values()].sort((a, b) => a.cost - b.cost).map(({ at, len, shape, shift }) => ({ at, len, shape, shift }));
}
export const put = (p: Piece, i: number, cell: Cell): Piece => swapped(p, i, cell);

/** One step up or down, by hand: here only the edge of the staff says no. */
export function nudge(p: Piece, i: number, by: 1 | -1): Piece | null {
  const cell = p.cells[i];
  if (i === 0) return null;
  const shift = cell.shift + by * (cell.shape.kind === "home" ? octaveOf(p.ask.home) : 1);
  const next = swapped(p, i, { ...cell, shift });
  const m = sing(next).filter((n) => n.cell === i).map((n) => midiOf(n.p));
  return Math.min(...m) < 48 || Math.max(...m) > 93 ? null : next;
}

/** The second pair of eyes: is the highest note still alone at the top, and in its place? */
export function summit(p: Piece): { at: number; p: SpelledPitch; alone: boolean; inPlace: boolean } {
  const s = sing(p);
  const top = Math.max(...s.map((n) => midiOf(n.p)));
  const all = s.filter((n) => midiOf(n.p) === top);
  const here = p.climax * barOf(p.ask.meter);
  const best = all.find((n) => n.at === here) ?? all[0];
  return { at: best.at, p: best.p, alone: all.length === 1, inPlace: best.at === here };
}
