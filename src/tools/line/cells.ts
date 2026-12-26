/** The line as it is written: places that fill the whole progression, each with a note or still empty. No UI here. */

import { note as readNote, noteText } from "../../workbook/notes";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { Home, carry } from "../solo/chart";
import type { Note } from "./roles";

export type Cell = { p: SpelledPitch | null; dur: number };
export const THIRD = 1 / 3;
const EPS = 1e-6;
const same = (a: number, b: number) => Math.abs(a - b) < 1e-4;
export const isThird = (dur: number) => same(dur, THIRD);
const empties = (beats: number): Cell[] => Array.from({ length: Math.round(beats * 2) }, () => ({ p: null, dur: 0.5 }));
export const blank = (total: number) => empties(total);
export const startsOf = (cells: Cell[]): number[] => { let t = 0; return cells.map((c) => { const at = Math.round(t * 12) / 12; t = at + c.dur; return at; }); };
export const totalOf = (cells: Cell[]) => Math.round(cells.reduce((a, c) => a + c.dur, 0) * 12) / 12;

export const toNotes = (cells: Cell[]): Note[] => { const at = startsOf(cells); return cells.flatMap((c, i) => (c.p ? [{ p: c.p, at: at[i], dur: c.dur }] : [])); };
export function fromNotes(notes: Note[], total: number): Cell[] {
  const out: Cell[] = [];
  let t = 0;
  const upTo = (end: number, third: boolean) => {
    while (t < end - EPS) {
      const beat = Math.floor(t + EPS);
      const inside = t - beat;
      const thirds = (inside > EPS && !same(inside, 0.5)) || (third && Math.floor(end + EPS) === beat);
      const d = thirds ? THIRD : 0.5;
      out.push({ p: null, dur: d });
      t = Math.round((t + d) * 12) / 12;
    }
  };
  for (const n of notes) {
    const x = n.at - Math.floor(n.at + EPS);
    upTo(n.at, x > EPS && !same(x, 0.5));
    out.push({ p: n.p, dur: n.dur });
    t = Math.round((n.at + n.dur) * 12) / 12;
  }
  upTo(total, false);
  return out;
}

/** The three places of the beat that this one belongs to, or null when the beat is even. */
function threeOf(cells: Cell[], i: number): number | null {
  if (!isThird(cells[i].dur)) return null;
  const at = startsOf(cells);
  const beat = Math.floor(at[i] + EPS);
  return at.findIndex((t) => same(t, beat));
}
/** A beat of three becomes a beat of two: its first and last notes stay. */
function even(cells: Cell[], first: number): Cell[] {
  const [a, , c] = cells.slice(first, first + 3);
  return [...cells.slice(0, first), { p: a.p, dur: 0.5 }, { p: c.p, dur: 0.5 }, ...cells.slice(first + 3)];
}
export type Made = { cells: Cell[]; /** where the place that was changed stands now */ at: number };
/** Another length for one place. What it covers goes; what it leaves opens. */
export function setDur(cells: Cell[], i: number, dur: number): Made | null {
  const first = threeOf(cells, i);
  if (first !== null) return setDur(even(cells, first), i === first ? first : first + 1, dur);
  const starts = startsOf(cells);
  const end = starts[i] + dur;
  if (end > totalOf(cells) + EPS) return null;
  let j = i;
  let t = starts[i];
  while (t < end - EPS || !same((t * 2) % 1, 0)) {
    t = Math.round((t + cells[j].dur) * 12) / 12;
    j += 1;
  }
  return { cells: [...cells.slice(0, i), { p: cells[i].p, dur }, ...empties(t - end), ...cells.slice(j)], at: i };
}
/** Three in the time of a beat, or back to two. Null when a longer note runs through the beat. */
export function turnThree(cells: Cell[], i: number): Made | null {
  const first = threeOf(cells, i);
  if (first !== null) return { cells: even(cells, first), at: i === first ? first : first + 1 };
  const starts = startsOf(cells);
  const beat = Math.floor(starts[i] + EPS);
  const a = starts.findIndex((t) => same(t, beat));
  if (a < 0) return null;
  const b = same(cells[a].dur, 1) ? a : a + 1;
  if (!cells[b] || !same(starts[b] + cells[b].dur, beat + 1)) return null;
  const kept = cells.slice(a, b + 1).map((c) => c.p);
  return { cells: [...cells.slice(0, a), ...[0, 1, 2].map((k) => ({ p: kept[k] ?? null, dur: THIRD })), ...cells.slice(b + 1)], at: i };
}

/** The same line in another key, in the octave where it sits best. */
export function moveLine(cells: Cell[], from: Home, to: Home): Cell[] {
  const moved = cells.map((c) => ({ ...c, p: c.p && carry(c.p, from, to) }));
  const m = moved.flatMap((c) => (c.p ? [midiOf(c.p)] : []));
  if (!m.length) return moved;
  const off = (by: number) => Math.max(0, Math.max(...m) + by - 84) + Math.max(0, 58 - Math.min(...m) - by) + 0.1 * Math.abs((Math.max(...m) + Math.min(...m)) / 2 + by - 72);
  const by = [-1, 0, 1].sort((x, y) => off(12 * x) - off(12 * y))[0];
  return moved.map((c) => ({ ...c, p: c.p && { ...c.p, octave: c.p.octave + by } }));
}

/* ---------------- kept in the browser ---------------- */

export type Kept = [string | null, number][];
export const keep = (cells: Cell[]): Kept => cells.map((c) => [c.p && noteText(c.p), isThird(c.dur) ? 3 : c.dur * 100]);
/** Read with suspicion: another version may have written it. */
export function unkeep(x: unknown): Cell[] | null {
  if (!Array.isArray(x)) return null;
  try {
    const cells = x.map(([p, d]: [string | null, number]): Cell => ({ p: p ? readNote(p) : null, dur: d === 3 ? THIRD : d / 100 }));
    return cells.length && cells.every((c) => isThird(c.dur) || [0.5, 1, 1.5, 2, 2.5, 3, 4].includes(c.dur)) ? cells : null;
  } catch {
    return null;
  }
}
