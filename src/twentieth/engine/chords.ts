/** Chords built on demand: stacks of one interval, and triads whose roots walk round a cycle. */

import { note, noteText } from "../../workbook/notes";
import { SpelledPitch, diaOf, midiOf, pitchFromDia } from "../../workbook/pitch";
import type { Music } from "./music";
import { spellMidi } from "./rows";
import { mod12 } from "./sonority";

/** A pile of intervals over a root; `letters` is how many letters each one takes. */
export function stackOn(root: SpelledPitch, steps: number[], letters: number): SpelledPitch[] {
  const out = [root];
  let at = midiOf(root);
  steps.forEach((s, i) => {
    at += s;
    const p = pitchFromDia(diaOf(root) + letters * (i + 1), 0);
    const alter = at - midiOf(p);
    out.push(Math.abs(alter) > 1 ? spellMidi(at, alter < 0) : { ...p, alter });
  });
  return out;
}

/** The lowest notes go up an octave, one for each inversion. */
export const invert = (notes: SpelledPitch[], times: number) => {
  const low = [...notes].sort((a, b) => midiOf(a) - midiOf(b));
  return [...low.slice(times), ...low.slice(0, times).map((p) => ({ ...p, octave: p.octave + 1 }))];
};
/** Every second note goes up an octave, so that a pile breathes. */
export const spread = (notes: SpelledPitch[]) =>
  [...notes].sort((a, b) => midiOf(a) - midiOf(b)).map((p, i) => (i % 2 ? { ...p, octave: p.octave + 1 } : p)).sort((a, b) => midiOf(a) - midiOf(b));

const MAJOR = ["C4", "Db4", "D4", "Eb4", "E4", "F4", "F#4", "G4", "Ab4", "A4", "Bb4", "B4"];
const MINOR = ["C4", "C#4", "D4", "Eb4", "E4", "F4", "F#4", "G4", "G#4", "A4", "Bb4", "B4"];
export type Q = "M" | "m";
export const triadAt = (pc: number, q: Q) => stackOn(note((q === "M" ? MAJOR : MINOR)[mod12(pc)]), q === "M" ? [4, 3] : [3, 4], 2);

const octaves = (p: SpelledPitch) => [3, 4, 5].map((octave) => ({ ...p, octave }));
/** Close positions of a chord in the middle of the keyboard. */
const places = (chord: SpelledPitch[]) =>
  chord.flatMap((_, i) =>
    octaves(chord[i]).map((low) => {
      const out = [low];
      for (let k = 1; k < chord.length; k++) out.push(octaves(chord[(i + k) % chord.length]).find((p) => midiOf(p) > midiOf(out[k - 1])) ?? { ...chord[(i + k) % chord.length], octave: 6 });
      return out;
    })
  ).filter((v) => midiOf(v[0]) >= 58 && midiOf(v[v.length - 1]) <= 79);

/** Triads on the given roots, each reached by the smallest movement. Major roots may be named anew for a key. */
export function walkAlong(roots: number[], qs: Q[], named: Record<number, string> = {}): Music {
  const chordOn = (i: number) => { const [r, q] = [mod12(roots[i]), qs[i % qs.length]]; return q === "M" && named[r] ? stackOn(note(named[r]), [4, 3], 2) : triadAt(r, q); };
  let prev: number[] | null = null;
  const upper = roots.map((_, i) => {
    const cost = (v: SpelledPitch[]) => v.reduce((a, p, k) => a + Math.abs(midiOf(p) - (prev ? prev[k] : 64 + k * 4)), 0);
    const best = places(chordOn(i)).reduce((a, b) => (cost(b) < cost(a) ? b : a));
    prev = best.map(midiOf);
    return best;
  });
  const bass = upper.map((_, i) => {
    const p = chordOn(i)[0];
    return [2, 3].map((octave) => ({ ...p, octave })).find((x) => midiOf(x) >= 40)!;
  });
  return { s: `h ${upper.map((v) => v.map(noteText).join("+")).join(" ")}`, b: `h ${bass.map(noteText).join(" ")}`, bpm: 88, tight: true };
}
/** Triads whose roots move by one step again and again. */
export function walkRoots(start: number, step: number, qs: Q[], n: number): { roots: number[]; music: Music } {
  const roots = Array.from({ length: n }, (_, i) => mod12(start + i * step));
  return { roots, music: walkAlong(roots, qs) };
}
/** How many notes two triads share. */
export const shared = (a: SpelledPitch[], b: SpelledPitch[]) => a.filter((p) => b.some((q) => mod12(midiOf(p)) === mod12(midiOf(q)))).length;

/** A chord in close position, the lowest note as near as it can be to a floor and not under it. */
export function closeAbove(chord: SpelledPitch[], floor: number): SpelledPitch[] {
  const at = (p: SpelledPitch, from: number) => [1, 2, 3, 4, 5, 6, 7].map((octave) => ({ ...p, octave })).find((x) => midiOf(x) >= from)!;
  const low = chord.map((p) => at(p, floor)).sort((a, b) => midiOf(a) - midiOf(b))[0];
  return [low, ...chord.map((p) => at(p, midiOf(low) + 1)).filter((p) => mod12(midiOf(p)) !== mod12(midiOf(low)))].sort((a, b) => midiOf(a) - midiOf(b));
}
