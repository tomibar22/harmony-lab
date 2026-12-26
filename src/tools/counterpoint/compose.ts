/** From a melody and a wish to finished counterpoint. */

import { SpelledPitch, degreePitch, diaOf, midiOf } from "../../workbook/pitch";
import { byTheBook, read } from "./judge";
import { Beat, chance, lastUnit, rhythmOf } from "./rhythm";
import { Density, Frame, Kind, Line, Score, barOf, lineOf, momentsOf, soundingAt } from "./score";
import { Way, composeModern, turnBond } from "./modern";
import { Task, Voice, search } from "./search";

export type Melody = { p: SpelledPitch | null; dur: number }[];

export type Wish = Pick<Frame, "key" | "meter" | "upbeat" | "style" | "cantus"> & {
  melody: Melody;
  /** the place of the melody among the voices, 0 on top */
  place: number;
  /** the species of every voice, from the top; null for the melody itself */
  kinds: (Kind | null)[];
  density: Density;
  /** the value the species are measured by; 0 = as the melody suggests */
  unit?: number;
  /** a voice that comes in later and repeats the beginning of the melody */
  echo?: boolean;
  /** the two orders of the voices should both work */
  turn?: boolean;
  /** in the style of the twentieth century: what holds the voices together */
  way?: Way;
};

export type Idea = Score & { cost: number; seed: number; /** the voice that imitates, and how */ echo?: { voice: number; by: number; delay: number; notes: number } };

/** How long most of the melody's notes are. */
export function unitOf(w: Pick<Wish, "melody" | "meter" | "cantus">): number {
  if (w.cantus) return 16;
  if (w.meter[1] === 8) return 6;
  const weight = new Map<number, number>();
  for (const { p, dur } of w.melody) if (p) weight.set(dur, (weight.get(dur) ?? 0) + dur);
  const quick = [...weight].filter(([d]) => d <= 4).reduce((a, [, x]) => a + x, 0);
  const all = [...weight.values()].reduce((a, b) => a + b, 0);
  if (quick >= all * 0.3) return 4;
  return barOf(w.meter) === 16 && [...weight].filter(([d]) => d >= 16).reduce((a, [, x]) => a + x, 0) > all * 0.6 ? 16 : barOf(w.meter) === 12 ? 4 : 8;
}

export function frameOf(w: Pick<Wish, "cantus" | "melody" | "key" | "style" | "meter" | "upbeat" | "unit">): Frame & { line: Line } {
  if (w.cantus) {
    const line = lineOf(w.melody.filter((x) => x.p).map(({ p }) => ({ p, dur: 16 })));
    return { key: w.key, meter: [4, 4], upbeat: 0, total: line.length * 16, unit: 16, style: w.style, cantus: true, line };
  }
  const line = lineOf(w.melody);
  const total = line.reduce((a, x) => a + x.dur, 0);
  return { key: w.key, meter: w.meter, upbeat: w.upbeat, total, unit: w.unit || unitOf(w), style: w.style, cantus: false, line };
}

/** Where every voice lives: around the melody, a fifth or a sixth apart. */
export function rangesOf(line: Line, place: number, n: number): [number, number][] {
  const d = line.flatMap((x) => (x.p ? [diaOf(x.p)] : []));
  const mean = d.reduce((a, b) => a + b, 0) / d.length;
  const [top, low] = [Math.max(...d), Math.min(...d)];
  // the outer voices keep to where people sing, and the rest share the room between
  const gap = n === 2 ? 6 : 5;
  const roof = place === 0 ? mean : Math.max(mean + 3, Math.min(37, mean + place * gap));
  const under = n - 1 - place;
  const floor = under === 0 ? mean : Math.min(mean - 3, Math.max(18, mean - under * gap - (n > 2 ? 2 : 0)));
  return Array.from({ length: n }, (_, v): [number, number] => {
    if (v === place) return [low, top];
    const bass = v === n - 1;
    const middle = v < place ? roof - (v * (roof - mean)) / place : mean - ((v - place) * (mean - floor)) / under;
    const half = n === 2 ? 6 : bass ? 7 : 5.5;
    let [a, b] = [Math.round(middle - half), Math.round(middle + half)];
    if (v > place) a = Math.min(Math.max(a, 14), low);
    if (v > place && n === 2) a = Math.max(a, 14);
    if (v < place) b = Math.max(Math.min(b, 42), top);
    return [Math.max(14, a), Math.min(42, b)];
  });
}

/** The two voices in the other order: the lower one goes up by octaves until it stands on top.
 *  `null` if that breaks a law. */
export function turned(s: Score): Score | null {
  if (s.lines.length !== 2) return null;
  const [top, low] = s.lines;
  for (const up of [1, 2]) {
    const lines = [low.map((x) => ({ ...x, p: x.p && { ...x.p, octave: x.p.octave + up } })), top];
    const over = momentsOf(lines).every((t) => {
      const [a, b] = lines.map((l) => l[soundingAt(l, t)]?.p);
      return !a || !b || midiOf(a) >= midiOf(b);
    });
    if (!over) continue;
    // too high to sing: both come down together
    const down = Math.max(...lines[0].map((x) => (x.p ? diaOf(x.p) : 0))) > 41 ? 1 : 0;
    const t: Score = { ...s, lines: lines.map((l) => l.map((x) => ({ ...x, p: x.p && { ...x.p, octave: x.p.octave - down } }))), given: 1 - s.given, kinds: [s.kinds[1], s.kinds[0]], ...(s.bond ? { bond: turnBond(s.bond, up - 2 * down) } : {}) };
    return read(t).remarks.some((r) => r.severity === "error") ? null : t;
  }
  return null;
}

/** A voice that waits too long, or hardly moves, leaves the melody alone. */
const empty = (s: Score, echo?: boolean): number =>
  s.lines.reduce((a, l, v) => {
    if (v === s.given) return a;
    const wait = l[0].p ? 0 : l[0].dur;
    const free = echo ? s.total / 3 : Math.min(barOf(s.meter), s.total / 6);
    return a + Math.max(0, wait - free) / (s.total / 12);
  }, 0);

export const errors = (s: Score): number => {
  const mine = read(s).remarks.filter((r) => r.severity === "error").length;
  if (mine || !s.cantus || s.style !== "book") return mine;
  return byTheBook(s).filter((r) => r.severity === "error").length;
};
const advice = (s: Score): number => (s.cantus && s.style === "book" ? byTheBook(s).length * 1.2 : read(s).remarks.length * 1.5);

/* ---- imitation ---- */

/** The opening of the melody in another voice, as far as it goes. */
type Head = { voice: number; by: number; delay: number; notes: { p: SpelledPitch; at: number; dur: number }[] };

function headsOf(f: Frame & { line: Line }, voice: number, range: [number, number], alters: Map<number, number>): Head[] {
  const sung = f.line.filter((x) => x.p);
  const bar = barOf(f.meter);
  const out: Head[] = [];
  const end = lastUnit(f, f.line);
  const steps = f.cantus ? [16, 32] : [bar / 2, bar, bar * 2].filter((x) => x === Math.round(x) && x % 2 === 0);
  for (const delay of [...new Set(steps)])
    for (const by of [0, 7, -7, 4, -4, 3, -3, 11, -11, 14, -14, 10, -10]) {
      const notes = sung.map((x) => {
        const d = diaOf(x.p!) + by;
        const letter = ((d % 7) + 7) % 7;
        // a bent note stays bent when the answer is an octave away
        const alter = by % 7 === 0 ? x.p!.alter : alters.get(letter)!;
        return { p: { letter, alter, octave: Math.floor(d / 7) }, at: x.at + delay, dur: x.dur };
      });
      const head = notes.filter((x) => x.at + x.dur <= end).slice(0, 14);
      if (head.length < 3) continue;
      const d = head.slice(0, 4).map((x) => diaOf(x.p));
      if (Math.min(...d) < range[0] - 1 || Math.max(...d) > range[1] + 1) continue;
      out.push({ voice, by, delay, notes: head });
    }
  return out;
}

const withHead = (beats: Beat[], head: Head, many: number, total: number): { beats: Beat[]; fixed: (SpelledPitch | null)[] } => {
  const notes = head.notes.slice(0, many);
  const start = notes[0].at;
  const end = notes[notes.length - 1].at + notes[notes.length - 1].dur;
  const rest: Beat[] = beats.filter((b) => b.at >= end && !b.rest);
  const gap = (rest[0]?.at ?? total) - end;
  const mine = notes.map(({ at, dur }, i) => ({ at, dur: dur + (i === notes.length - 1 ? gap : 0) }));
  return {
    beats: [...(start ? [{ at: 0, dur: start, rest: true }] : []), ...mine, ...rest],
    fixed: [...(start ? [null] : []), ...notes.map((x) => x.p), ...rest.map(() => null)],
  };
};

/* ---- making ---- */

export type Outcome = { ideas: Idea[]; stuck: number | null };

/** One line of the plan for a seed: when everybody moves. */
export function plan(w: Wish, f: Frame & { line: Line }, ranges: [number, number][], seed: number, effort: number): Voice[] {
  const rand = chance(seed * 7919 + 13);
  const done: Line[] = [];
  const out: Voice[] = [];
  w.kinds.forEach((kind, v) => {
    if (kind === null) {
      out.push({ given: true, line: f.line });
      return;
    }
    const ties = { book: 0.4, renaissance: 0.5, baroque: 0.4, classical: 0.15, romantic: 0.35, modern: 0.4 }[f.style];
    const late = f.style === "baroque" || f.style === "renaissance" ? rand() < 0.5 : f.cantus ? kind !== 1 && rand() < 0.75 : rand() < 0.15;
    const beats = rhythmOf(kind, f, f.line, { density: w.density, ties: kind === 4 ? 1 - effort * 0.8 : ties, late, loose: effort >= 1, others: done }, rand);
    done.push(beats.map((b) => ({ p: b.rest ? null : f.line.find((x) => x.p)!.p, at: b.at, dur: b.dur })));
    out.push({ given: false, beats, range: ranges[v], kind });
  });
  return out;
}

export const apart = (a: Score, b: Score): number => {
  let [same, all] = [0, 0];
  a.lines.forEach((l, v) => {
    if (v === a.given) return;
    for (const x of l) {
      if (!x.p) continue;
      all += x.dur;
      const k = soundingAt(b.lines[v], x.at);
      const y = k < 0 ? null : b.lines[v][k];
      if (y?.p && midiOf(y.p) === midiOf(x.p)) same += Math.min(x.dur, y.dur);
    }
  });
  return 1 - same / Math.max(1, all);
};

/** `many` different ideas; `seen` are those already on the table. */
export function compose(w: Wish, many = 3, seen: Idea[] = [], from = 1, patience = 5000): Outcome {
  if (w.style === "modern") return composeModern(w, many, seen, from);
  const began = Date.now();
  const tired = () => Date.now() - began > patience;
  const f = frameOf(w);
  const n = w.kinds.length;
  const ranges = rangesOf(f.line, w.place, n);
  const tries = n === 4 ? 14 : 24;
  const width = n === 2 ? 110 : n === 3 ? 90 : 70;
  const pool: Idea[] = [];
  let stuck: number | null = null;
  /** how many times in a row the search died at the same place */
  let wall = 0;
  const base = (lines: Line[]): Score => ({ key: f.key, meter: f.meter, upbeat: f.upbeat, total: f.total, unit: f.unit, style: f.style, cantus: f.cantus, lines, given: w.place, kinds: w.kinds });

  const run = (voices: Voice[], seed: number, wide = width, noise = 0.9, extra: Partial<Idea> = {}): boolean => {
    const task: Task = { ...f, voices, turn: w.turn };
    const { found, stuck: at } = search(task, chance(seed * 104729 + 7), wide, noise);
    wall = at === null ? 0 : at === stuck ? wall + 1 : 1;
    if (at !== null) stuck = Math.max(stuck ?? 0, at);
    let kept = 0;
    let looked = 0;
    for (const x of found) {
      if (kept >= 4 || looked > 60) break;
      looked += 1;
      const s = base(x.lines);
      if (errors(s) || (w.turn && !turned(s))) continue;
      const idea = { ...s, cost: (x.cost + advice(s)) / (f.total / 16) + empty(s, w.echo), seed, ...extra };
      if (pool.some((y) => apart(y, idea) < 0.12)) continue;
      pool.push(idea);
      kept += 1;
    }
    return kept > 0;
  };

  if (w.echo) {
    const alters = new Map(f.line.map((x) => [x.p?.letter ?? -1, 0]));
    for (let letter = 0; letter < 7; letter++) alters.set(letter, scaleAlter(f, letter));
    const heads = w.kinds.flatMap((k, v) => (k === null ? [] : headsOf(f, v, ranges[v], alters)));
    // how long can each of them keep it up?
    const good: { head: Head; notes: number; cost: number }[] = [];
    heads.forEach((head, h) => {
      const voices = plan(w, f, ranges, from + h, 0);
      const mine = voices[head.voice] as Extract<Voice, { given: false }>;
      for (const notes of [...new Set([head.notes.length, 12, 10, 9, 8, 7, 6, 5, 4, 3])].filter((x) => x <= head.notes.length).sort((a, b) => b - a)) {
        const wide: [number, number] = [Math.min(mine.range[0], ...head.notes.slice(0, notes).map((x) => diaOf(x.p))), Math.max(mine.range[1], ...head.notes.slice(0, notes).map((x) => diaOf(x.p)))];
        if (wide[1] - wide[0] > 16) continue;
        const two = voices.map((v, k): Voice => (k === head.voice ? { ...mine, range: wide, ...withHead(mine.beats, head, notes, f.total) } : v));
        const { found } = search({ ...f, voices: two, turn: w.turn }, chance(from + h), 14, 0.4);
        if (found.length) {
          good.push({ head, notes, cost: found[0].cost / (f.total / 16) - notes * 0.35 - (head.by % 7 === 0 ? 0.5 : 0) });
          break;
        }
      }
    });
    good.sort((a, b) => a.cost - b.cost);
    for (const [k, g] of good.slice(0, 6).entries()) {
      if (pool.length >= many + 2) break;
      for (let s = 0; s < 3; s++) {
        const seed = from + k * 5 + s;
        const voices = plan(w, f, ranges, seed, 0).map((v, x): Voice => {
          if (x !== g.head.voice || v.given) return v;
          const d = g.head.notes.slice(0, g.notes).map((y) => diaOf(y.p));
          return { ...v, range: [Math.min(v.range[0], ...d), Math.max(v.range[1], ...d)], ...withHead(v.beats, g.head, g.notes, f.total) };
        });
        if (run(voices, seed, width, 0.7, { echo: { voice: g.head.voice, by: g.head.by, delay: g.head.delay, notes: g.notes } })) break;
      }
    }
    pool.forEach((x) => (x.cost -= (x.echo?.notes ?? 0) * 0.35 + (x.echo && x.echo.by % 7 === 0 ? 1.5 : 0)));
  }
  if (!w.echo || !pool.length) {
    // each round listens a little less to the first thought, until enough of them really differ
    for (let k = 0; k < tries; k++) {
      run(plan(w, f, ranges, from + k, k % 4 === 3 ? 0.6 : 0), from + k, width, 0.6 + Math.min(2, k * 0.2));
      if (tired() || (wall >= 5 && !pool.length)) break;
      if (k >= tries / 4 && different([...seen], pool, many + 1).length > many) break;
    }
    // nothing yet: look wider, with more freedom in the rhythm
    wall = 0;
    for (let k = 0; k < 14 && !pool.length && !tired() && wall < 6; k++) run(plan(w, f, ranges, from + 50 + k, 1 + k / 5), from + 50 + k, width * (k < 5 ? 2 : 4), 0.5 + (k % 5) * 0.5);
  }

  const chosen = different(seen, pool, many);
  return { ideas: chosen, stuck: chosen.length ? null : stuck };
}

/** The cheapest that are still different enough from each other. */
function different(seen: Idea[], pool: Idea[], many: number): Idea[] {
  const chosen: Idea[] = [];
  for (const x of [...pool].sort((a, b) => a.cost - b.cost)) {
    if (chosen.length >= many) break;
    if ([...seen, ...chosen].every((y) => apart(x, y) > 0.3)) chosen.push(x);
  }
  return chosen;
}

const scaleAlter = (f: Frame, letter: number) => [1, 2, 3, 4, 5, 6, 7].map((d) => degreePitch(f.key, d, 4, "natural")).find((p) => p.letter === letter)!.alter;
