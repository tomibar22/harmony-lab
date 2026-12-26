/** Chords of the twentieth century around one given note: how they are spelled,
 *  and how they are laid on two staves. Nothing here chooses; see `engine.ts`. */

import type { VoiceName } from "../../../engine/voiceLeading";
import { spellMidi } from "../../../twentieth/engine/rows";
import { mod12 } from "../../../twentieth/engine/sonority";
import { SpelledPitch, diaOf, midiOf, pitchFromDia } from "../../../workbook/pitch";

export type Laid = {
  /** every note, the given one included, from low to high */
  notes: SpelledPitch[];
  /** how many of them, from the bottom, the left hand takes */
  low: number;
  /** which of them is the given one */
  at: number;
};

/** letters above the root for every size in semitones */
const LETTERS = [0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6];
export type Member = number | { semis: number; letters: number };
const semisOf = (m: Member) => (typeof m === "number" ? m : m.semis);
const lettersOf = (m: Member) => (typeof m === "number" ? LETTERS[mod12(m)] + 7 * Math.floor(m / 12) : m.letters);

const step = (from: SpelledPitch, semis: number, letters: number): SpelledPitch => {
  const p = pitchFromDia(diaOf(from) + letters);
  return { ...p, alter: midiOf(from) + semis - midiOf(p) };
};
const odd = (p: SpelledPitch) => Math.abs(p.alter) > 1 || (p.alter === 1 && (p.letter === 2 || p.letter === 6)) || (p.alter === -1 && (p.letter === 0 || p.letter === 3));

/** A chord in which the given note is a certain member. The given note keeps its
 *  name, and the others are named after it, unless that asks for double signs.
 *  With `keep` off the note is only a sound, and may be renamed with the rest. */
export function chordAround(g: SpelledPitch, members: Member[], as: number, flats: boolean, keep = true): SpelledPitch[] {
  const me = members[as];
  const build = (root: SpelledPitch) => members.map((m) => step(root, semisOf(m), lettersOf(m)));
  const root = step(g, -semisOf(me), -lettersOf(me));
  let out = Math.abs(root.alter) <= 2 ? build(root) : [];
  if (!out.length || out.some((p, i) => !(keep && i === as) && odd(p))) {
    out = build(spellMidi(midiOf(g) - semisOf(me), flats));
    if (out.some((p) => Math.abs(p.alter) > 1)) out = build(spellMidi(midiOf(g) - semisOf(me), !flats));
    if (out.some((p) => Math.abs(p.alter) > 1)) out = out.map((p) => spellMidi(midiOf(p), flats));
  }
  return out.map((p, i) => (keep && i === as ? g : p));
}

export const at = (p: SpelledPitch, midi: number): SpelledPitch => ({ ...p, octave: p.octave + (midi - midiOf(p)) / 12 });
export const below = (p: SpelledPitch, limit: number) => at(p, limit - (mod12(limit - midiOf(p)) || 12));
export const above = (p: SpelledPitch, limit: number) => at(p, limit + (mod12(midiOf(p) - limit) || 12));

/** where the given note stands in the right hand, counted from the top */
const FROM_TOP: Record<VoiceName, number> = { s: 0, a: 1, t: 2, b: -1 };

/** The right hand in close position. With the line in the bass it may stand anywhere. */
export function closeHands(g: SpelledPitch, classes: SpelledPitch[], given: VoiceName): SpelledPitch[][] {
  const ring = [...classes].sort((a, b) => mod12(midiOf(a)) - mod12(midiOf(b)));
  const n = ring.length;
  const down = (top: SpelledPitch, i: number) => {
    const out = [top];
    for (let k = 1; k < n; k++) out.unshift(below(ring[(((i - k) % n) + n) % n], midiOf(out[0])));
    return out;
  };
  if (given === "b")
    return ring.flatMap((p, i) => [4, 5].map((octave) => down({ ...p, octave }, i))).filter((h) => midiOf(h[n - 1]) >= 64 && midiOf(h[n - 1]) <= 81 && midiOf(h[0]) > midiOf(g) + 3);
  const i = ring.findIndex((p) => mod12(midiOf(p)) === mod12(midiOf(g)));
  if (i < 0) return [];
  const up = Math.min(FROM_TOP[given], n - 1);
  let top = g;
  for (let k = 1; k <= up; k++) top = above(ring[(i + k) % n], midiOf(top));
  return [down(top, (i + up) % n).map((p) => (midiOf(p) === midiOf(g) ? g : p))];
}

/** The bass under a right hand: every octave that suits it. */
export function basses(p: SpelledPitch, ceiling: number, from = 36, to = 57): SpelledPitch[] {
  return [2, 3].map((octave) => ({ ...p, octave })).filter((x) => midiOf(x) >= from && midiOf(x) <= to && midiOf(x) <= ceiling - 3);
}

/** Left and right hand together, read from low to high. */
export function lay(left: SpelledPitch[], right: SpelledPitch[], g: SpelledPitch): Laid | null {
  const notes = [...left, ...right];
  const m = notes.map(midiOf);
  if (m.some((x, i) => i > 0 && x <= m[i - 1])) return null;
  const i = m.indexOf(midiOf(g));
  return i < 0 ? null : { notes, low: left.length, at: i };
}
