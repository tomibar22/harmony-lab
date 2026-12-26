/** Counterpoint of the twentieth century. The laws of the other styles explain a
 *  dissonance; here it needs no excuse, so something else has to hold the voices
 *  together. There are four ways to do it: a line of tension, a scale of its own
 *  for every voice, a mirror, and a row of twelve notes.
 *
 *  Voices are added one at a time, each against all that is already there. */

import { Key, SpelledPitch, degreePitch, diaOf, intervalBetween, keyOf, midiOf, nameHeOf as he } from "../../workbook/pitch";
import { FORM_HE, Form, formOf, spellMidi } from "../../twentieth/engine/rows";
import { mod12, triadOf } from "../../twentieth/engine/sonority";
import { Idea, Outcome, Wish, apart, frameOf, plan, rangesOf } from "./compose";
import type { Reading, Remark, Spot } from "./judge";
import { Beat, Rand, chance, lastUnit } from "./rhythm";
import { Frame, Kind, Line, Score, barOf, beatOf, momentsOf, onUnit, soundingAt } from "./score";
import type { Role, Voice } from "./search";

export type Way = "free" | "keys" | "mirror" | "row";
export const WAYS: Way[] = ["free", "keys", "mirror", "row"];
export const WAY_HE: Record<Way, string> = { free: "דיסוננס חופשי", keys: "סולם לכל קול", mirror: "מראה", row: "סדרה" };

/** What holds the voices together; one entry for every voice, null where there is nothing to say. */
export type Bond = {
  way: Way;
  /** the scale of each voice */
  homes?: (Key | null)[];
  row?: number[];
  /** the forms of the row a voice goes through, one after the other */
  forms?: ({ form: Form; from: number }[] | null)[];
  /** the sums that turn a note of the melody into its mirror, by letters and by semitones */
  mirror?: { voice: number; dia: number; semis: number; delay: number };
};

const pc = (p: SpelledPitch) => mod12(midiOf(p));
/** How sharp two notes are together, by the distance on the keyboard: 0 open, 3 a semitone. */
const SHARP = [0.2, 3, 2, 1, 1, 0.6, 2.3];
export const sharpness = (a: SpelledPitch, b: SpelledPitch): number => {
  const d = mod12(midiOf(a) - midiOf(b));
  return SHARP[Math.min(d, 12 - d)];
};

/** The tension the music looks for: it grows to a peak past the middle, and lets go. */
export function aimAt(way: Way, t: number, f: Pick<Frame, "total">): number {
  const x = t / f.total;
  const [low, high] = way === "keys" ? [1.2, 1.8] : way === "row" ? [1.4, 2.3] : [1, 2.5];
  return x < 0.65 ? low + ((high - low) * x) / 0.65 : high - ((high - low) * (x - 0.65)) / 0.35;
}

/** The name that is easiest to sing after the note before. */
export function spellAfter(before: SpelledPitch | null, midi: number, flats: boolean): SpelledPitch {
  const [a, b] = [spellMidi(midi, flats), spellMidi(midi, !flats)];
  if (!before || a.alter === 0) return a;
  const hard = (p: SpelledPitch) => {
    const iv = midiOf(p) === midiOf(before) ? { quality: p.letter === before.letter ? "perfect" : "aug" } : intervalBetween(...((midiOf(p) > midiOf(before) ? [before, p] : [p, before]) as [SpelledPitch, SpelledPitch]));
    return !iv || iv.quality === "aug" || iv.quality === "dim" ? 1 : 0;
  };
  return hard(b) < hard(a) ? b : a;
}

/* ================= one voice against the others ================= */

type Link = { p: SpelledPitch; m: number; up: Link | null };
type State = { cost: number; last: Link | null; hi: number; lo: number };
type Search = {
  frame: Frame;
  way: Way;
  /** the voices that are already there, by their place */
  others: { place: number; line: Line }[];
  place: number;
  beats: Beat[];
  /** which notes may stand at a beat; the search chooses among them */
  pool: (sung: number, before: SpelledPitch | null, end: number) => SpelledPitch[];
  range: [number, number];
  /** notes that stay, beat by beat */
  fixed?: (SpelledPitch | null)[];
};

const leapPrice = (s: number) => [1.6, 0, 0, 0.25, 0.3, 0.5, 0.7, 0.8, 1.2, 1.3, 1.8, 1.8, 1.7][s] ?? 9;

function write({ frame: f, way, others, place, beats, pool, range, fixed }: Search, rand: Rand, width: number, noise: number): { line: Line; cost: number } | null {
  const notes = beats.filter((b) => !b.rest);
  const moments = momentsOf(others.map((o) => o.line));
  const heard = (t: number) => others.flatMap((o) => { const i = soundingAt(o.line, t); return i >= 0 && o.line[i].p ? [{ place: o.place, n: o.line[i], prev: o.line[i - 1]?.p ?? null }] : []; });
  const flavour = Array.from({ length: notes.length }, () => new Map<number, number>());
  const middle = (range[0] + range[1]) / 2;
  let beam: State[] = [{ cost: 0, last: null, hi: -99, lo: 199 }];

  for (let k = 0; k < notes.length; k++) {
    const b = notes[k];
    const last = k === notes.length - 1;
    const at = [b.at, ...moments.filter((t) => t > b.at && t < b.at + b.dur)];
    const around = at.map((t) => ({ t, on: heard(t) }));
    const hold = fixed?.[beats.indexOf(b)] ?? null;
    const grown: State[] = [];
    const seenHere = new Map<string, SpelledPitch[]>();
    for (const s of beam) {
      const q = s.last;
      const key = q ? `${q.m}:${q.p.letter}` : "";
      const choices = hold ? [hold] : seenHere.get(key) ?? seenHere.set(key, pool(k, q?.p ?? null, notes.length)).get(key)!;
      for (const p of choices) {
        const [m, d] = [midiOf(p), diaOf(p)];
        if (!hold && (d < range[0] || d > range[1])) continue;
        let cost = s.cost + (hold ? 0 : 0.04 * Math.abs(d - middle));
        /* ---- the line by itself ---- */
        if (q) {
          const step = m - q.m;
          const size = Math.abs(step);
          if (size > 14 && !hold) continue;
          cost += leapPrice(size) + (b.dur <= 2 && size > 4 ? 0.8 : 0);
          if (q.up) {
            const was = q.m - q.up.m;
            if (Math.sign(was) === Math.sign(step) && size) {
              if (Math.abs(was) > 2 && size > 2) cost += 0.8;
              else if (Math.abs(was) >= 7 || size >= 7) cost += 0.6;
              if (way !== "row" && size === 1 && Math.abs(was) === 1) cost += 0.4;
            }
            if (q.up.m === m) cost += 0.7;
            if (way === "free" && triadOf([m, q.m, q.up.m])) cost += 0.7;
            let l: Link | null = q;
            for (let i = 0; i < 5 && l; i++, l = l.up) if (way !== "row" && mod12(l.m) === mod12(m)) cost += way === "free" ? 0.5 : 0.25;
          }
        }
        const [hi, lo] = [Math.max(s.hi, d), Math.min(s.lo, d)];
        if (hi - lo > 12) cost += 1.5 * (hi - lo - 12);
        /* ---- with the others ---- */
        let bad = false;
        for (const { t, on } of around) {
          if (!on.length) continue;
          let sum = 0;
          for (const o of on) {
            const x = midiOf(o.n.p!);
            const over = place < o.place ? m - x : x - m;
            if (over < 0 || (over === 0 && !last && t > 0)) { bad = true; break; }
            sum += sharpness(p, o.n.p!);
            const eight = over % 12 === 0;
            if (eight && !last) cost += onUnit(t, f) ? 1.6 : 0.9;
            if (over > 0 && over < 3) cost += 0.5;
            if (Math.abs(place - o.place) === 1 && over > 19) cost += 0.15 * (over - 19);
            // how the two came here
            const before = t === b.at ? q?.m : m;
            const theirs = o.n.at === t ? o.prev && midiOf(o.prev) : x;
            if (before === undefined || theirs === null || theirs === undefined) continue;
            const [mine, yours] = [m - before, x - theirs];
            if (!mine || !yours) continue;
            if (eight && (theirs - before) % 12 === 0) { bad = true; break; }
            if (Math.sign(mine) !== Math.sign(yours)) cost -= 0.35;
            else if (Math.abs(theirs - before) === Math.abs(x - m)) {
              cost += 1.1;
            } else cost += eight ? 1.4 : 0.25;
          }
          if (bad) break;
          const strong = t === b.at ? (onUnit(t, f) ? 1 : 0.6) : 0.4;
          cost += Math.abs(sum / on.length - (last ? 0.5 : aimAt(way, t, f))) * 0.6 * strong * (last ? 2.5 : 1);
          if (way !== "keys" && on.length > 1 && !last && triadOf([m, ...on.map((o) => midiOf(o.n.p!))])) cost += 0.6;
        }
        if (bad) continue;
        const taste = flavour[k].get(m) ?? flavour[k].set(m, rand() * noise).get(m)!;
        grown.push({ cost: cost + taste, last: { p, m, up: q }, hi, lo });
      }
    }
    if (!grown.length) return null;
    grown.sort((x, y) => x.cost - y.cost);
    const ids = new Set<string>();
    beam = grown.filter((s) => { const id = `${s.last!.m}.${s.last!.up?.m}`; return !ids.has(id) && ids.add(id); }).slice(0, width);
  }
  const sung: SpelledPitch[] = [];
  for (let l = beam[0].last; l; l = l.up) sung.unshift(l.p);
  let i = 0;
  return { line: beats.map((b) => ({ p: b.rest ? null : sung[i++], at: b.at, dur: b.dur })), cost: beam[0].cost / notes.length };
}

/* ================= what each way may use ================= */

const between = (range: [number, number]) => {
  const low = midiOf({ letter: range[0] % 7, alter: 0, octave: Math.floor(range[0] / 7) });
  const high = midiOf({ letter: range[1] % 7, alter: 0, octave: Math.floor(range[1] / 7) });
  return Array.from({ length: high - low + 1 }, (_, i) => low + i);
};

const chromatic = (key: Key, range: [number, number]): Search["pool"] => (_, before) => between(range).map((m) => spellAfter(before, m, key.sharps < 0));

const scaleIn = (home: Key, range: [number, number], leading = false): SpelledPitch[] =>
  Array.from({ length: range[1] - range[0] + 1 }, (_, i) => range[0] + i).flatMap((d) => {
    const letter = d % 7;
    const deg = ((letter - home.tonic.letter + 7) % 7) + 1;
    const p = { letter, alter: degreePitch(home, deg, 4, "natural").alter, octave: Math.floor(d / 7) };
    return leading && deg === 7 && home.mode === "minor" ? [{ ...p, alter: degreePitch(home, 7, 4, "harmonic").alter }] : [p];
  });
/** The voice keeps to its own scale, and comes to rest on its own tonic. */
const inScale = (home: Key, range: [number, number]): Search["pool"] => (k, _, end) => {
  if (k < end - 1) return scaleIn(home, range, k === end - 2);
  return scaleIn(home, range).filter((p) => p.letter === home.tonic.letter);
};

const orderOf = (row: number[], forms: { form: Form; from: number }[]) => forms.flatMap((x) => formOf(row, x.form, x.from));
const inRow = (key: Key, order: number[], range: [number, number]): Search["pool"] => (k, before) =>
  between(range).filter((m) => mod12(m) === order[k % order.length]).map((m) => spellAfter(before, m, key.sharps < 0));

/** The twelve notes in an order of their own: those of the melody as they first come, then the missing
 *  ones, by turns of intervals that have not been heard yet. */
export function rowOf(line: Line): number[] {
  const row: number[] = [];
  for (const x of line) if (x.p && !row.includes(pc(x.p))) row.push(pc(x.p));
  while (row.length < 12) {
    const steps = row.slice(1).map((x, i) => mod12(x - row[i]));
    const last = row[row.length - 1];
    const price = (x: number) => {
      const step = mod12(x - last);
      const [a, b] = [row[row.length - 2], last];
      return steps.filter((s) => s === step).length * 2 + (step === 1 || step === 11 ? 0.5 : 0) + (a !== undefined && triadOf([a, b, x]) ? 2 : 0) + (step === 6 ? 0.3 : 0);
    };
    row.push(Array.from({ length: 12 }, (_, x) => x).filter((x) => !row.includes(x)).sort((x, y) => price(x) - price(y) || x - y)[0]);
  }
  return row;
}

/** Scales far from the melody's, the most telling first: how many sharps to add. */
const FAR = [3, -3, 4, -4, 6, -6, 2, -2, 5, -5];
const homesFrom = (key: Key): Key[] => {
  const seen = new Set<number>();
  return FAR.map((k) => key.sharps + k).filter((s) => Math.abs(s) <= 6).map((s) => keyOf(s, key.mode)).filter((k) => {
    const id = pc({ ...k.tonic, octave: 4 });
    return !seen.has(id) && seen.add(id);
  });
};

/* ================= the mirror ================= */

export const mirrored = (p: SpelledPitch, m: { dia: number; semis: number }): SpelledPitch => {
  const d = m.dia - diaOf(p);
  const plain = { letter: ((d % 7) + 7) % 7, alter: 0, octave: Math.floor(d / 7) };
  return { ...plain, alter: m.semis - midiOf(p) - midiOf(plain) };
};

/** The melody turned over, `delay` later, as long as there is room for it. */
function reflection(f: Frame & { line: Line }, m: { dia: number; semis: number; delay: number }): Line {
  const end = lastUnit(f, f.line);
  const notes = f.line.map((x) => ({ p: x.p && mirrored(x.p, m), at: x.at + m.delay, dur: x.dur })).filter((x, i) => (m.delay ? x.at <= end : true) && (i || !m.delay || x.p));
  while (notes.length && !notes[notes.length - 1].p) notes.pop();
  const last = notes[notes.length - 1];
  last.dur = f.total - last.at;
  return [...(notes[0].at > 0 ? [{ p: null, at: 0, dur: notes[0].at }] : []), ...notes];
}

/** How a finished line gets on with the melody; the lower the better. */
function rate(f: Frame, melody: Line, line: Line, above: boolean): number | null {
  const times = momentsOf([melody, line]);
  let [cost, count, before] = [0, 0, false];
  for (const t of times) {
    const [a, b] = [melody[soundingAt(melody, t)]?.p, line[soundingAt(line, t)]?.p];
    if (!a || !b) continue;
    const over = above ? midiOf(b) - midiOf(a) : midiOf(a) - midiOf(b);
    if (over < 0) return null;
    const last = t === times[times.length - 1];
    const eight = over % 12 === 0;
    if (eight && before && !last) return null;
    before = eight;
    cost += Math.abs(sharpness(a, b) - (last ? 0.4 : aimAt("mirror", t, f))) * (last ? 4 : onUnit(t, f) ? 1 : 0.5) + (eight && !last ? 1.2 : 0) + Math.max(0, over - 24) * 0.1;
    count += 1;
  }
  return count ? cost / count : null;
}

function mirrors(f: Frame & { line: Line }, voice: number, given: number, range: [number, number]): { line: Line; m: NonNullable<Bond["mirror"]>; cost: number }[] {
  const sung = f.line.flatMap((x) => (x.p ? [x.p] : []));
  const [low, high] = [Math.min(...sung.map(diaOf)), Math.max(...sung.map(diaOf))];
  const bar = barOf(f.meter);
  const delays = f.cantus ? [0, bar] : [...new Set([0, beatOf(f.meter), bar / 2, bar])].filter((d) => Number.isInteger(d) && d % 2 === 0);
  const out: { line: Line; m: NonNullable<Bond["mirror"]>; cost: number }[] = [];
  // the mirror may lean a little out of the usual room, but not much
  for (let dia = range[0] - 2 + high; dia <= range[1] + 2 + low; dia++) {
    const base = midiOf(sung[0]);
    const first = dia - diaOf(sung[0]);
    const plain = midiOf({ letter: ((first % 7) + 7) % 7, alter: 0, octave: Math.floor(first / 7) });
    for (const semis of [plain + base - 1, plain + base, plain + base + 1]) {
      if (sung.some((p) => Math.abs(mirrored(p, { dia, semis }).alter) > 1)) continue;
      for (const delay of delays) {
        const m = { voice, dia, semis, delay };
        const line = reflection(f, m);
        if (line.filter((x) => x.p).length < Math.min(sung.length, 3)) continue;
        const cost = rate(f, f.line, line, voice < given);
        if (cost !== null) out.push({ line, m, cost: cost + (delay ? 0 : 0.15) });
      }
    }
  }
  return out.sort((a, b) => a.cost - b.cost);
}

/* ================= making ================= */

const added = (kinds: (Kind | null)[]) => kinds.flatMap((k, v) => (k === null ? [] : [v]));
/** The outer voices first, then those between them. A row cannot squeeze between two finished lines:
 *  there the voices go outwards from the melody. */
const orderly = (vs: number[], n: number, way: Way, given: number) => way === "row" ? [...vs].sort((a, b) => Math.abs(a - given) - Math.abs(b - given) || b - a) : [...vs].sort((a, b) => Number(a !== n - 1 && a !== 0) - Number(b !== n - 1 && b !== 0) || b - a);

type Made = { lines: Line[]; bond: Bond; cost: number };

function build(w: Wish, f: Frame & { line: Line }, seed: number, bond: Bond, ready: Map<number, Line>, width: number, noise: number, /** other bonds worth trying for a voice: the one that sounds best is taken */ options?: (v: number, now: Bond) => Bond[]): Made | null {
  const n = w.kinds.length;
  const ranges = rangesOf(f.line, w.place, n);
  const rand = chance(seed * 7717 + 5);
  const voices = plan(w, f, ranges, seed, 0);
  const lines: (Line | null)[] = w.kinds.map((k, v) => (k === null ? f.line : ready.get(v) ?? null));
  let cost = 0;
  for (const v of orderly(added(w.kinds), n, bond.way, w.place)) {
    if (lines[v]) continue;
    const others = lines.flatMap((line, place) => (line ? [{ place, line }] : []));
    const { beats } = voices[v] as Extract<Voice, { given: false }>;
    const range = roomFor(v, ranges[v], others);
    let out: ReturnType<typeof write> = null;
    let best = bond;
    for (const b of options?.(v, bond) ?? [bond]) {
      const x = write({ frame: f, way: b.way, others, place: v, beats, range, pool: poolOf(w.key, b, v, range) }, rand, width, noise);
      if (x && (!out || x.cost < out.cost)) [out, best] = [x, b];
    }
    if (!out) return null;
    bond = best;
    lines[v] = out.line;
    cost += out.cost;
  }
  return { lines: lines as Line[], bond, cost: cost / Math.max(1, n - 1) };
}

/** Between voices that are already there the room is what they leave. */
function roomFor(v: number, range: [number, number], others: Search["others"]): [number, number] {
  const mean = (l: Line) => { const d = l.flatMap((x) => (x.p ? [diaOf(x.p)] : [])); return d.reduce((a, b) => a + b, 0) / d.length; };
  const above = others.filter((o) => o.place < v).map((o) => mean(o.line));
  const below = others.filter((o) => o.place > v).map((o) => mean(o.line));
  if (!above.length || !below.length) return range;
  const [top, low] = [Math.min(...above), Math.max(...below)];
  return [Math.max(14, Math.min(range[0], Math.round(low) - 1)), Math.min(42, Math.max(range[1], Math.round(top) + 1))];
}

function poolOf(key: Key, bond: Bond, v: number, range: [number, number]): Search["pool"] {
  if (bond.homes?.[v]) return inScale(bond.homes[v]!, range);
  if (bond.row && bond.forms?.[v]) return inRow(key, orderOf(bond.row, bond.forms[v]!), range);
  return chromatic(key, range);
}

const FORMS: Form[] = ["O", "I", "R", "RI"];

export function composeModern(w: Wish, many = 3, seen: Idea[] = [], from = 1): Outcome {
  const f = frameOf(w);
  const n = w.kinds.length;
  const way = w.way ?? "free";
  const mine = added(w.kinds);
  const empty = w.kinds.map(() => null);
  const made: (Made & { seed: number })[] = [];
  const keep = (x: Made | null, seed: number) => { if (x) made.push({ ...x, seed }); };

  if (way === "free") for (let k = 0; k < 10; k++) keep(build(w, f, from + k, { way }, new Map(), 40, 0.6 + k * 0.12), from + k);
  if (way === "keys") {
    const far = homesFrom(w.key);
    far.forEach((_, k) => {
      // every voice in a scale of its own, and no two alike
      const homes: (Key | null)[] = [...empty];
      mine.forEach((v, i) => (homes[v] = far[(k + i * 3) % far.length]));
      homes[w.place] = w.key;
      for (let s = 0; s < 2; s++) keep(build(w, f, from + k * 2 + s, { way, homes }, new Map(), 40, 0.8), from + k * 2 + s);
    });
  }
  if (way === "row") {
    const row = rowOf(f.line);
    const rand = chance(from * 31 + 7);
    const all = FORMS.flatMap((form) => Array.from({ length: 12 }, (_, x) => ({ form, from: x })));
    const any = () => all[Math.floor(rand() * 48)];
    const withForms = (now: Bond, v: number, first: (typeof all)[number]): Bond => ({ ...now, forms: now.forms!.map((l, k) => (k === v ? [first, ...Array.from({ length: 5 }, any)] : l)) });
    const bond: Bond = { way, row, forms: empty };
    // two voices: every form is tried; more voices: each one listens to several and takes the best
    if (n === 2) all.forEach((x, k) => keep(build(w, f, from + (k % 6), withForms(bond, mine[0], x), new Map(), 14, 0.3), from + (k % 6)));
    else for (let k = 0; k < 24; k++) keep(build(w, f, from + k, bond, new Map(), 14, 0.3, (v, now) => Array.from({ length: 10 }, () => withForms(now, v, any()))), from + k);
  }
  if (way === "mirror") {
    const ranges = rangesOf(f.line, w.place, n);
    const found = mine.flatMap((v) => mirrors(f, v, w.place, ranges[v]).slice(0, 30)).sort((a, b) => a.cost - b.cost);
    for (const [k, x] of found.slice(0, n === 2 ? 60 : 24).entries()) {
      const out = build(w, f, from + (k % 5), { way, mirror: x.m }, new Map([[x.m.voice, x.line]]), 30, 0.5);
      if (out) keep({ ...out, cost: n === 2 ? x.cost : out.cost + x.cost * 0.5 }, from + (k % 5));
    }
  }

  const ideas = made
    .map((x): Idea => ({ key: f.key, meter: f.meter, upbeat: f.upbeat, total: f.total, unit: f.unit, style: f.style, cantus: f.cantus, lines: x.lines, given: w.place, kinds: w.kinds, bond: tidy(x), cost: x.cost, seed: x.seed }))
    .filter((s) => !readModern(s).remarks.some((r) => r.severity === "error"))
    .sort((a, b) => a.cost - b.cost);
  const chosen: Idea[] = [];
  /** two ideas with the same bond differ only in details */
  const same = (a: Idea, b: Idea) => nameOf(a) !== null && nameOf(a) === nameOf(b);
  for (const strict of [true, false])
    for (const x of ideas) {
      if (chosen.length >= many) break;
      if ([...seen, ...chosen].every((y) => apart(x, y) > 0.3 && !(strict && same(x, y)))) chosen.push(x);
    }
  return { ideas: chosen, stuck: null };
}

/** Only the forms that are really heard. */
const tidy = (x: Made): Bond => (x.bond.forms ? { ...x.bond, forms: x.bond.forms.map((l, v) => l && l.slice(0, Math.ceil(x.lines[v].filter((y) => y.p).length / 12))) } : x.bond);

const nameOf = (s: Idea): string | null => {
  const b = s.bond!;
  if (b.homes) return b.homes.map((k) => k && k.sharps).join();
  if (b.mirror) return `${b.mirror.voice}:${b.mirror.delay}:${mod12(b.mirror.semis)}`;
  if (b.forms) return b.forms.map((l) => l && `${l[0].form}${l[0].from}`).join();
  return null;
};

/** The number of every note in its row, from 1; null outside a row. */
export function numbersOf(s: Score, v: number): (number | null)[] {
  if (!s.bond?.forms?.[v]) return s.lines[v].map(() => null);
  let k = 0;
  return s.lines[v].map((x) => (x.p ? (k++ % 12) + 1 : null));
}
const wanted = (s: Score, v: number): (number | null)[] => {
  const forms = s.bond?.forms?.[v];
  if (!forms) return s.lines[v].map(() => null);
  const order = orderOf(s.bond!.row!, forms);
  let k = 0;
  return s.lines[v].map((x) => (x.p ? order[k++ % order.length] : null));
};

/* ================= the second pair of eyes ================= */

export function readModern(s: Score): Reading {
  const { lines } = s;
  const n = lines.length;
  const roles: (Role | null)[][] = lines.map((l) => l.map((x) => (x.p ? "free" : null)));
  const remarks: Remark[] = [];
  const say = (severity: Remark["severity"], rule: string, at: Spot[], text: string) => remarks.push({ severity, rule, at, text });
  const times = momentsOf(lines);
  const now = times.map((t) => lines.map((l) => { const i = soundingAt(l, t); return i >= 0 && l[i].p ? i : null; }));
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      let crossed = false;
      times.forEach((t, k) => {
        const [ia, ib] = [now[k][i], now[k][j]];
        if (ia === null || ib === null) return;
        const [a, b] = [lines[i][ia], lines[j][ib]];
        const spots: Spot[] = [{ voice: i, note: ia }, { voice: j, note: ib }];
        const over = midiOf(a.p!) - midiOf(b.p!);
        if (over < 0) {
          if (!crossed) say("error", "crossing", spots, "הקולות מצטלבים: הגבוה ירד מתחת לנמוך");
          crossed = true;
          return;
        }
        crossed = false;
        if (a.at !== t && b.at !== t) return;
        // the later of the two is the one that cuts
        if (sharpness(a.p!, b.p!) === 3) roles[a.at >= b.at && i !== s.given ? i : j === s.given ? i : j][a.at >= b.at && i !== s.given ? ia : j === s.given ? ia : ib] = "sharp";
        if (over % 12 || a.at !== t || b.at !== t || !k) return;
        const [oa, ob] = [now[k - 1][i], now[k - 1][j]];
        if (oa === null || ob === null || oa === ia || ob === ib) return;
        const was = midiOf(lines[i][oa].p!) - midiOf(lines[j][ob].p!);
        if (was % 12 === 0 && midiOf(lines[i][oa].p!) !== midiOf(a.p!)) say("error", "parallel-octaves", [...spots, { voice: i, note: oa }, { voice: j, note: ob }], "שתי אוקטבות רצופות: שני הקולות נשמעים כאחד");
      });
    }
  // what was changed by hand may leave its bond; it is allowed, and it is said
  lines.forEach((l, v) => {
    if (v === s.given) return;
    const want = wanted(s, v);
    const home = s.bond?.homes?.[v];
    const own = home && new Set([...scaleIn(home, [28, 34]), ...scaleIn(home, [28, 34], true)].map(pc));
    const m = s.bond?.mirror?.voice === v ? s.bond.mirror : null;
    l.forEach((x, i) => {
      if (!x.p) return;
      if (want[i] !== null && pc(x.p) !== want[i]) say("warning", "row", [{ voice: v, note: i }], `כאן הסדרה מחכה ל${he(spellMidi(60 + want[i]!, s.key.sharps < 0))}, ולא ל${he(x.p)}`);
      if (own && !own.has(pc(x.p))) say("warning", "scale", [{ voice: v, note: i }], `${he(x.p)} לא שייך ל${home!.nameHe}, הסולם של הקול הזה`);
      const source = m && s.lines[s.given].find((y) => y.p && y.at + m.delay === x.at)?.p;
      if (m && source && midiOf(mirrored(source, m)) !== midiOf(x.p)) say("warning", "mirror", [{ voice: v, note: i }], `המראה של ${he(source)} היא ${he(mirrored(source, m))}`);
    });
  });
  return { roles, remarks: remarks.sort((a, b) => Number(a.severity === "warning") - Number(b.severity === "warning")) };
}

/* ================= working on it ================= */

const errorsOf = (s: Score) => readModern(s).remarks.filter((r) => r.severity === "error").length;
const swapped = (s: Score, v: number, i: number, p: SpelledPitch): Score => ({ ...s, lines: s.lines.map((l, k) => (k === v ? l.map((x, j) => (j === i ? { ...x, p } : x)) : l)) });

/** Other notes that keep the bond: of the same scale, or the same number of the row in another octave. */
export function otherNotes(s: Score, voice: number, note: number, many: number): SpelledPitch[] {
  const now = s.lines[voice][note].p;
  if (!now || voice === s.given || s.bond?.mirror?.voice === voice) return [];
  const range: [number, number] = [Math.max(7, diaOf(now) - 7), diaOf(now) + 7];
  const want = wanted(s, voice)[note];
  const home = s.bond?.homes?.[voice];
  const before = s.lines[voice][note - 1]?.p ?? null;
  const pool = home ? scaleIn(home, range) : chromatic(s.key, range)(0, before, 9).filter((p) => want === null || pc(p) === want);
  const t = s.lines[voice][note].at;
  const old = errorsOf(s);
  return pool
    .filter((p) => midiOf(p) !== midiOf(now) && errorsOf(swapped(s, voice, note, p)) <= old)
    .map((p) => {
      const on = s.lines.flatMap((l, v) => (v === voice ? [] : [l[soundingAt(l, t)]?.p ?? null])).filter((x): x is SpelledPitch => !!x);
      const step = [before, s.lines[voice][note + 1]?.p].reduce((a, q) => a + (q ? leapPrice(Math.abs(midiOf(q) - midiOf(p))) : 0), 0);
      return { p, cost: step + (on.length ? Math.abs(on.reduce((a, x) => a + sharpness(p, x), 0) / on.length - aimAt(s.bond?.way ?? "free", t, s)) : 0) };
    })
    .sort((a, b) => a.cost - b.cost)
    .slice(0, many)
    .map((x) => x.p)
    .sort((a, b) => midiOf(b) - midiOf(a));
}

/** A stretch or a whole voice again. A row changes its form only as a whole; a mirror only turns around another axis. */
export function again(w: Wish, s: Score, { voices, from, to, seed }: { voices: number[]; from: number; to: number; seed: number }): Score | null {
  const f = frameOf(w);
  const n = s.lines.length;
  const whole = from <= 0 && to >= s.total;
  const ranges = rangesOf(f.line, s.given, n);
  const bond = s.bond!;
  if (bond.mirror && voices.includes(bond.mirror.voice)) {
    if (!whole) return null;
    const { voice } = bond.mirror;
    const next = mirrors(f, voice, s.given, ranges[voice]).filter((x) => x.m.semis !== bond.mirror!.semis || x.m.delay !== bond.mirror!.delay)
      .map((x) => ({ ...s, lines: s.lines.map((l, v) => (v === voice ? x.line : l)), bond: { ...bond, mirror: x.m } })).filter((x) => !errorsOf(x)).slice(0, 12);
    return next.length ? next[seed % next.length] : null;
  }
  const rand = chance(seed * 131 + 3);
  const before = errorsOf(s);
  for (let k = 0; k < 12; k++) {
    const forms = bond.forms && whole ? bond.forms.map((l, v) => (l && voices.includes(v) ? Array.from({ length: 6 }, () => ({ form: FORMS[Math.floor(rand() * 4)], from: Math.floor(rand() * 12) })) : l)) : bond.forms;
    const next: Bond = { ...bond, forms };
    const fresh = plan({ ...w, place: s.given, kinds: s.kinds }, f, ranges, seed * 31 + k, 0);
    const lines = [...s.lines];
    const left = new Set(voices);
    let ok = true;
    for (const v of orderly(voices, n, bond.way, s.given)) {
      left.delete(v);
      const others = lines.flatMap((line, place) => (place === v || left.has(place) ? [] : [{ place, line }]));
      const range = roomFor(v, ranges[v], others);
      const inside = (x: { at: number }) => x.at >= from && x.at < to;
      // inside a stretch the rhythm stays, so that the row keeps its count
      const beats: Beat[] = whole ? (fresh[v] as Extract<Voice, { given: false }>).beats : s.lines[v].map((x) => ({ at: x.at, dur: x.dur, rest: !x.p }));
      const out = write({ frame: f, way: bond.way, others, place: v, beats, range, pool: poolOf(w.key, next, v, range), fixed: whole ? undefined : s.lines[v].map((x) => (inside(x) ? null : x.p)) }, rand, 40, 2 + k * 0.3);
      if (!out) { ok = false; break; }
      lines[v] = out.line;
    }
    const t: Score = { ...s, lines, bond: next };
    if (ok && errorsOf(t) <= before && apart(s, t) > 0.01) return { ...t, bond: tidy({ lines, bond: next, cost: 0 }) };
  }
  return null;
}

/* ================= in words ================= */

export function bondText(s: Score, names: string[]): { title: string; text: string } | null {
  const b = s.bond;
  if (!b) return null;
  const who = (v: number) => (s.lines.length > 2 ? `${names[v]}: ` : "");
  if (b.homes) {
    const mine = b.homes.flatMap((k, v) => (k && v !== s.given ? [{ k, v }] : []));
    return { title: mine.map((x) => x.k.nameHe).join(" ו"), text: `המנגינה ב${s.key.nameHe}. ${mine.map((x) => `${who(x.v) || "הקול השני ב"}${x.k.nameHe}`).join(", ")}` };
  }
  if (b.mirror) {
    const { semis, delay, voice } = b.mirror;
    const axis = semis % 2 ? `בין ${he(spellMidi((semis - 1) / 2, s.key.sharps < 0))} ל${he(spellMidi((semis + 1) / 2, s.key.sharps < 0))}` : `סביב ${he(spellMidi(semis / 2, s.key.sharps < 0))}`;
    const [bar, beat] = [barOf(s.meter), beatOf(s.meter)];
    const beats = delay / beat;
    const when = !delay ? "בו־זמנית עם המנגינה" : delay === bar ? "תיבה אחת אחרי המנגינה" : beats === 1 ? "פעמה אחת אחרי המנגינה" : beats === 2 ? "שתי פעמות אחרי המנגינה" : `${beats} פעמות אחרי המנגינה`;
    return { title: `מראה ${axis}`, text: `${who(voice)}${when}. כל עלייה הופכת לירידה באותו גודל` };
  }
  if (b.forms) {
    const mine = b.forms.flatMap((l, v) => (l ? [{ l, v }] : []));
    const first = mine[0].l[0];
    const start = (x: { form: Form; from: number }) => he(spellMidi(60 + formOf(b.row!, x.form, x.from)[0], s.key.sharps < 0));
    return { title: `${FORM_HE[first.form]}, מ${start(first)}`, text: mine.length === 1 && mine[0].l.length === 1 ? `צלילים 1 עד ${s.lines[mine[0].v].filter((x) => x.p).length} של הסדרה` : mine.map(({ l, v }) => `${who(v)}${l.map((x) => FORM_HE[x.form]).join(", ואז ")}`).join(". ") };
  }
  return null;
}

/** What one note does under its bond, and the unit that tells more. */
export function bondStory(s: Score, voice: number, note: number): { role: string; line: string; unit: string } {
  const b = s.bond!;
  const p = s.lines[voice][note].p!;
  const mine = voice === s.given ? "המנגינה" : null;
  if (b.homes) {
    const home = b.homes[voice] ?? s.key;
    const deg = ((p.letter - home.tonic.letter + 7) % 7) + 1;
    return { role: `${mine ? "המנגינה · " : ""}${home.nameHe} · דרגה {${deg}}`, line: mine ? "" : "הקול הזה שומע בית משלו, ולא את הבית של המנגינה.", unit: "18" };
  }
  if (b.mirror && (voice === b.mirror.voice || mine)) {
    const source = voice === b.mirror.voice ? s.lines[s.given].find((x) => x.p && x.at + b.mirror!.delay === s.lines[voice][note].at)?.p : null;
    return { role: mine ?? "צליל מהמראה", line: source ? `הוא המראה של ${he(source)}.` : "", unit: "16" };
  }
  if (b.forms?.[voice]) {
    const k = numbersOf(s, voice)[note]!;
    const at = s.lines[voice].slice(0, note).filter((x) => x.p).length;
    const f = b.forms[voice]![Math.floor(at / 12)] ?? b.forms[voice]![0];
    return { role: `צליל ${k} בסדרה · ${FORM_HE[f.form]}`, line: "הסדר קבוע. רק האוקטבה, המקצב והכיוון פתוחים.", unit: "19" };
  }
  return { role: mine ?? "קו חופשי", line: "", unit: b.way === "row" ? "19" : b.way === "mirror" ? "16" : "01" };
}

/** The row in letters, for the page. */
export const rowText = (s: Score): string | null => s.bond?.row?.map((x) => he(spellMidi(60 + x, s.key.sharps < 0))).join(" · ") ?? null;

/** The next note by hand: in the voice's own scale, or by a semitone where there is none. */
export function stepIn(s: Score, voice: number, p: SpelledPitch, dir: 1 | -1): SpelledPitch {
  const home = s.bond?.homes?.[voice];
  if (home) return scaleIn(home, [diaOf(p) + dir, diaOf(p) + dir])[0];
  return spellAfter(null, midiOf(p) + dir, dir < 0);
}

/** The same bond when the lower of two voices has gone up; `octaves` = how far the two have moved together. */
export const turnBond = (b: Bond, octaves: number): Bond => ({
  ...b,
  ...(b.homes ? { homes: [...b.homes].reverse() } : {}),
  ...(b.forms ? { forms: [...b.forms].reverse() } : {}),
  ...(b.mirror ? { mirror: { ...b.mirror, voice: 1 - b.mirror.voice, dia: b.mirror.dia + 7 * octaves, semis: b.mirror.semis + 12 * octaves } } : {}),
});
