/** The music the workshop works on: lines of sounding notes on one time line.
 *  Time is counted in sixteenths, so nothing is ever compared by fractions.
 *  Ties and barlines belong to the page (see `page.ts`), not to the music. */

import type { Bond } from "./modern";
import { Key, SpelledPitch, degreePitch, diaOf, midiOf } from "../../workbook/pitch";

/** sixteenths in a quarter note */
export const Q = 4;

export type Meter = [number, number];
/** length of a bar and of a beat */
export const barOf = ([n, d]: Meter): number => (n * 4 * Q) / d;
export const beatOf = ([n, d]: Meter): number => (d === 8 && n % 3 === 0 ? 1.5 * Q : (4 * Q) / d);

/** A note as it is heard; `p` is null for silence. */
export type Sound = { p: SpelledPitch | null; at: number; dur: number };
export type Line = Sound[];

/** the five species; the last mixes the others */
export type Kind = 1 | 2 | 3 | 4 | 5;
export type Style = "book" | "renaissance" | "baroque" | "classical" | "romantic" | "modern";
/** how much a mixed line moves */
export type Density = 1 | 2 | 3;

export type Frame = {
  key: Key;
  meter: Meter;
  /** before the first barline */
  upbeat: number;
  total: number;
  /** the value the species are measured against: one, two or four notes to each */
  unit: number;
  style: Style;
  /** the melody stands in even long notes, one to a bar, as in the exercises of the book */
  cantus: boolean;
};

export type Score = Frame & {
  /** from the top voice down */
  lines: Line[];
  /** which of them was given */
  given: number;
  kinds: (Kind | null)[];
  /** in the style of the twentieth century: what holds the voices together */
  bond?: Bond;
};

export const placeIn = (t: number, f: Pick<Frame, "meter" | "upbeat">): number => {
  const bar = barOf(f.meter);
  return (((t - f.upbeat) % bar) + bar) % bar;
};

/** How strong a moment is: 4 a downbeat, 3 the middle of the bar, 2 a beat, 1 half a beat, 0 less. */
export function weightAt(t: number, f: Pick<Frame, "meter" | "upbeat">): number {
  const at = placeIn(t, f);
  if (!at) return 4;
  const [n] = f.meter;
  const beat = beatOf(f.meter);
  if (at % beat === 0) return (n === 4 && at === 2 * beat) || f.meter[1] === 8 ? 3 : 2;
  return at % 2 === 0 && beat === 6 ? 1 : at % (beat / 2) === 0 ? 1 : 0;
}

/** Does the moment open a unit? */
export const onUnit = (t: number, f: Pick<Frame, "unit" | "upbeat">): boolean => (((t - f.upbeat) % f.unit) + f.unit) % f.unit === 0;

/** Laid end to end from a list of notes with lengths. */
export function lineOf(notes: { p: SpelledPitch | null; dur: number }[]): Line {
  let t = 0;
  return notes.map(({ p, dur }) => {
    const at = t;
    t += dur;
    return { p, at, dur };
  });
}

export const soundingAt = (line: Line, t: number): number => line.findIndex((n) => n.at <= t && n.at + n.dur > t);

/** Every moment at which some voice begins a note. */
export const momentsOf = (lines: Line[]): number[] => [...new Set(lines.flatMap((l) => l.filter((n) => n.p).map((n) => n.at)))].sort((a, b) => a - b);

export const alike = (p: { letter: number; alter: number }, q: { letter: number; alter: number }) => p.letter === q.letter && p.alter === q.alter;

/** Scale degree by letter, 1..7. */
export const degreeOf = (key: Key, p: { letter: number }): number => ((p.letter - key.tonic.letter + 7) % 7) + 1;
export const leadingTone = (key: Key): SpelledPitch => degreePitch(key, 7, 4, "harmonic");

/* ---------------- intervals between two sounding notes ---------------- */

/** two notes that sound together are consonant as an interval by itself */
export function consonant(a: SpelledPitch, b: SpelledPitch): boolean {
  const [low, high] = midiOf(a) <= midiOf(b) ? [a, b] : [b, a];
  const d = (((diaOf(high) - diaOf(low)) % 7) + 7) % 7;
  const s = (midiOf(high) - midiOf(low)) % 12;
  return d === 0 ? s === 0 : d === 2 ? s === 3 || s === 4 : d === 4 ? s === 7 : d === 5 ? s === 8 || s === 9 : false;
}
/** two upper voices may also stand a fourth or a tritone apart: the bass explains them */
export function agrees(a: SpelledPitch, b: SpelledPitch): boolean {
  if (consonant(a, b)) return true;
  const [low, high] = midiOf(a) <= midiOf(b) ? [a, b] : [b, a];
  const d = (((diaOf(high) - diaOf(low)) % 7) + 7) % 7;
  const s = (midiOf(high) - midiOf(low)) % 12;
  return (d === 3 && (s === 5 || s === 6)) || (d === 4 && s === 6);
}
/** 1 for a unison or an octave, 5 for a perfect fifth, 0 for the rest */
export function perfect(a: SpelledPitch, b: SpelledPitch): 0 | 1 | 5 {
  const s = Math.abs(midiOf(a) - midiOf(b)) % 12;
  const d = Math.abs(diaOf(a) - diaOf(b)) % 7;
  return s === 0 && d === 0 ? 1 : s === 7 && d === 4 ? 5 : 0;
}

/** The first two notes of a chord that clash, as places in the list. `loose`: the lowest note
 *  is only an ornament's neighbour, so the rest are heard as upper voices. */
export function clashIn(set: SpelledPitch[], loose = false): [number, number] | null {
  let low = 0;
  for (let i = 1; i < set.length; i++) if (midiOf(set[i]) < midiOf(set[low])) low = i;
  for (let i = 0; i < set.length; i++) if (i !== low && !(loose ? agrees(set[low], set[i]) : consonant(set[low], set[i]))) return [low, i];
  for (let i = 0; i < set.length; i++) for (let j = i + 1; j < set.length; j++) if (i !== low && j !== low && !agrees(set[i], set[j])) return [i, j];
  return null;
}
