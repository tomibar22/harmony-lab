/** When the added voices move. The rhythm is planned before the notes. */

import { Density, Frame, Kind, Line, barOf, beatOf, onUnit, soundingAt, weightAt } from "./score";

export type Beat = { at: number; dur: number; rest?: boolean };
export type Rand = () => number;

/** A small repeatable source of chance (mulberry32). */
export function chance(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fromOnsets = (at: number[], total: number, rest = 0): Beat[] => {
  const l = [...new Set(at)].filter((t) => t >= rest && t < total).sort((a, b) => a - b);
  const notes = l.map((t, i): Beat => ({ at: t, dur: (l[i + 1] ?? total) - t }));
  return l[0] > 0 ? [{ at: 0, dur: l[0], rest: true }, ...notes] : notes;
};

/** The unit in which the melody comes to rest: from here on every voice holds its last note. */
export function lastUnit(f: Frame, melody: Line): number {
  const last = melody.filter((n) => n.p).pop()!;
  for (let t = last.at; t < f.total; t++) if (onUnit(t, f)) return t;
  let t = last.at;
  while (t > 0 && !onUnit(t, f)) t -= 1;
  return t;
}

const unitsOf = (f: Frame, until: number): number[] => {
  const out: number[] = [];
  for (let t = 0; t < until; t++) if (onUnit(t, f)) out.push(t);
  return out;
};

export type Wish = { density: Density; /** how gladly notes are held over the beat, 0..1 */ ties: number; /** come in after the melody */ late: boolean; /** the plain rhythm has failed: move with the melody where that helps */ loose?: boolean; /** further lines to share the movement with */ others: Line[] };

export function rhythmOf(kind: Kind, f: Frame, melody: Line, wish: Wish, rand: Rand): Beat[] {
  const end = lastUnit(f, melody);
  const units = unitsOf(f, end);
  const u = f.unit;
  const first = units[0] ?? 0;
  if (kind === 1) {
    // together with the melody: wherever it moves on a unit, or has moved since the last one
    const moves = units.filter((t) => {
      const i = soundingAt(melody, t);
      return t === first || i < 0 || melody[i].at > t - u;
    });
    const lead = f.upbeat && onUnit(0, f) ? [0] : [];
    const extra = wish.loose && !f.cantus ? melody.filter((n) => n.p && n.at > first && n.at < end && weightAt(n.at, f) > 0 && rand() < 0.6).map((n) => n.at) : [];
    return fromOnsets([...lead, ...moves, ...extra, end], f.total, moves[0] ?? 0);
  }
  if (kind === 2 || kind === 3) {
    const n = kind === 2 ? 2 : u % 4 === 0 ? 4 : 3;
    const step = u / n;
    const open = wish.late || f.cantus ? first + step : first;
    return fromOnsets([...units.flatMap((t) => Array.from({ length: n }, (_, k) => t + k * step)), end], f.total, open);
  }
  if (kind === 4) {
    const half = u % 6 === 0 ? (u * 2) / 3 : u / 2;
    // now and then the chain is broken; the search asks for more breaks when it is stuck
    const broken = units.filter((_, i) => i > 1 && i < units.length - 1 && rand() < 0.3 * (1 - wish.ties));
    return fromOnsets([...units.map((t) => t + half), ...broken, end], f.total, first + half);
  }
  return f.cantus ? florid(f, units, end, rand) : mixed(f, units, end, melody, wish, rand);
}

/* ---- the fifth species of the book: whole bars against a cantus ---- */

/** Bars of the fifth species. "~" ties the last note into the next bar. */
const BARS = ["8 8~", "4 4 8~", "8 4 4", "4 4 4 4", "8 4 2 2", "4 2 2 4 4", "4 4 4 2 2", "4 2 2 8~", "4 4 4 4"];
/** bars that may follow a tie: the first note is what is held over */
const HELD = ["8 8~", "8 4 4", "8 4 4", "4 4 8~", "4 2 2 8~", "4 2 2 4 4", "8 4 2 2"];

function florid(f: Frame, units: number[], end: number, rand: Rand): Beat[] {
  const at: number[] = [];
  const tied = new Set<number>();
  let before = "";
  let tie = false;
  let flat = 0;
  units.forEach((t, b) => {
    const last = b === units.length - 1;
    const pool = (tie ? HELD : BARS).filter((x) => {
      if (x === before) return x === "4 4 4 4" && flat < 2;
      if (units[b + 1] === undefined && x.endsWith("~")) return false;
      return true;
    });
    let bar = b === 0 ? "8 8~" : last ? (tie ? (rand() < 0.5 ? "8 8" : rand() < 0.5 ? "4 4 8" : "4 2 2 8") : "8 8") : pool[Math.floor(rand() * pool.length)];
    // the last cadence likes to begin with a held note
    if (b === units.length - 2 && b > 0 && rand() < 0.8) bar = tie ? (rand() < 0.5 ? "4 4 8~" : "8 8~") : rand() < 0.6 ? "4 4 8~" : "8 8~";
    flat = bar === before ? flat + 1 : 1;
    let x = t;
    bar.replace("~", "").split(" ").forEach((d, i) => {
      if (!(b === 0 && i === 0) && !(tie && i === 0)) at.push(x);
      if (tie && i === 0) tied.add(x);
      x += Number(d);
    });
    before = bar;
    tie = bar.endsWith("~");
  });
  return fromOnsets([...at, end], f.total, units[0] + 8);
}

/* ---- a mixed line against a melody with a rhythm of its own ---- */

/** Figures that fill two beats, three beats, or one beat of three eighths, in sixteenths. */
const FIGURES: Record<number, Record<Density, string[]>> = {
  8: { 1: ["8", "4 4", "4 4", "6 2"], 2: ["4 4", "4 2 2", "2 2 4", "6 2", "2 2 2 2"], 3: ["2 2 2 2", "2 2 2 2", "4 2 2", "2 2 4", "2 1 1 2 2", "2 2 2 1 1"] },
  12: { 1: ["12", "8 4", "4 8", "4 4 4"], 2: ["4 4 4", "4 4 2 2", "8 2 2", "6 2 4", "4 2 2 4"], 3: ["2 2 2 2 2 2", "4 2 2 2 2", "2 2 4 2 2", "2 2 2 2 4", "4 2 2 4"] },
  6: { 1: ["6", "4 2"], 2: ["4 2", "2 2 2", "6"], 3: ["2 2 2", "2 2 2", "4 2"] },
  4: { 1: ["4"], 2: ["4", "2 2"], 3: ["2 2", "2 1 1", "2 2"] },
};

function mixed(f: Frame, units: number[], end: number, melody: Line, wish: Wish, rand: Rand): Beat[] {
  const bar = barOf(f.meter);
  const beat = beatOf(f.meter);
  // a slow melody gets slower figures
  const k = beat === 4 && f.unit >= 8 ? f.unit / 4 : 1;
  const cell = beat === 6 ? 6 : k > 1 ? Math.min(8 * k, bar % (8 * k) ? bar : 8 * k) : bar === 12 ? 12 : 8;
  const base = cell / (cell % 12 === 0 && bar % 12 === 0 && beat === 4 ? 12 : beat === 6 ? 6 : 8);
  const pool = FIGURES[cell / base]?.[wish.density] ?? FIGURES[8][wish.density];
  const start = units[0] ?? 0;
  const others = [melody, ...wish.others];
  // two figures become the motifs of the piece
  const motifs = [pool[Math.floor(rand() * pool.length)], pool[Math.floor(rand() * pool.length)]];
  const at: number[] = [];
  let hold = false;
  let before = "";
  for (let t = start; t < end; t += cell) {
    const len = Math.min(cell, end - t);
    const busy = others.flatMap((l) => l.filter((n) => n.p && n.at > t && n.at < t + len).map((n) => n.at));
    const price = (x: string) => {
      let [y, s] = [t, 0];
      const parts = x.split(" ").map((d) => Number(d) * base);
      for (const d of parts.slice(0, -1)) {
        y += d;
        s += busy.includes(y) ? 0.35 : -0.15;
      }
      // where the others rest this one moves, and the other way round
      s += (parts.length > 1 ? 0 : busy.length ? 0 : 2.5) + (busy.length > 2 ? 0.5 * parts.length : 0);
      return s - (motifs.includes(x) ? 1 : 0) + (x === before && !motifs.includes(x) ? 0.8 : 0) + rand() * 1.6;
    };
    const x = [...pool].sort((a, b) => price(a) - price(b))[0];
    const parts = x.split(" ").map((d) => Number(d) * base);
    let y = t;
    parts.forEach((d, i) => {
      if (y < t + len && !(hold && i === 0)) at.push(y);
      y += d;
    });
    const tail = parts[parts.length - 1];
    const next = t + cell;
    // a tie over the beat: only if something else will move there
    hold = next < end && tail >= 2 * base && tail <= 4 * base && parts.length > 1 && others.some((l) => l.some((n) => n.p && n.at === next)) && weightAt(next, f) > weightAt(next - tail, f) && rand() < (tail >= beat || beat === 6 ? 1 : 0.3) * wish.ties;
    before = x;
  }
  // a short piece has no time to wait
  const long = end - start;
  const late = !wish.late || long < 3 * bar ? start : start + (rand() < 0.5 && long >= 6 * bar ? bar : beat * (rand() < 0.5 ? 1 : 2));
  return shorten(fromOnsets([...at, end], f.total, late), f);
}

/** A held note that has lost its way out: it must leave before the next strong beat. */
const shorten = (l: Beat[], f: Frame): Beat[] => {
  const out: Beat[] = [];
  for (const b of l) {
    const last = b === l[l.length - 1];
    if (!b.rest && !last && b.dur > Math.max(barOf(f.meter), f.unit * 2)) {
      const cut = Math.max(f.unit, barOf(f.meter) / 2);
      for (let t = b.at; t < b.at + b.dur; t += cut) out.push({ at: t, dur: Math.min(cut, b.at + b.dur - t) });
    } else out.push(b);
  }
  return out;
};
