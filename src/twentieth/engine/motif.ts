/** A small idea and what can be done with it. No UI here. */

import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { noteText } from "../../workbook/notes";
import { spellMidi } from "./rows";

export type Motif = { midi: number; dur: number }[];
export type Turn = "O" | "I" | "R" | "RI";

const stepsOf = (m: Motif) => m.slice(1).map((n, i) => n.midi - m[i].midi);
const rebuild = (m: Motif, steps: number[]): Motif => m.map((n, i) => ({ ...n, midi: m[0].midi + steps.slice(0, i).reduce((a, b) => a + b, 0) }));

export const invertMotif = (m: Motif) => rebuild(m, stepsOf(m).map((d) => -d));
export const retroMotif = (m: Motif): Motif => [...m].reverse();
export const turnMotif = (m: Motif, t: Turn) => (t === "O" ? m : t === "I" ? invertMotif(m) : t === "R" ? retroMotif(m) : retroMotif(invertMotif(m)));
/** every interval larger or smaller by a semitone; a semitone never closes to nothing */
export const widenMotif = (m: Motif, by: number) => rebuild(m, stepsOf(m).map((d) => (d === 0 ? 0 : Math.sign(d) * Math.max(1, Math.abs(d) + by))));
export const stretchMotif = (m: Motif, k: number): Motif => m.map((n) => ({ ...n, dur: n.dur * k }));

const STEPS = [0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6, 7];
/** Sharps or flats for every note, so that neighbours read as plain intervals. */
export function spellLine(midis: number[]): SpelledPitch[] {
  const dia = (p: SpelledPitch) => p.octave * 7 + p.letter;
  const cost = (p: SpelledPitch, q: SpelledPitch) => {
    const d = Math.abs(midiOf(q) - midiOf(p));
    return Math.abs(Math.abs(dia(q) - dia(p)) - STEPS[d % 12] - 7 * Math.floor(d / 12)) * (d === 1 ? 0.6 : 1);
  };
  let paths = [false, true].map((f) => ({ line: [spellMidi(midis[0], f)], sum: 0 }));
  for (const x of midis.slice(1))
    paths = [false, true].map((f) => {
      const p = spellMidi(x, f);
      return paths.map((a) => ({ line: [...a.line, p], sum: a.sum + cost(a.line[a.line.length - 1], p) })).sort((a, b) => a.sum - b.sum)[0];
    });
  return paths.sort((a, b) => a.sum - b.sum)[0].line;
}

const VALUE: Record<number, string> = { 4: "w", 3: "h.", 2: "h", 1.5: "q.", 1: "q", 0.5: "e", 0.25: "s" };
/** The line as text in bars of so many beats. No note may cross a barline; what is left is silence. */
export function motifText(m: Motif, beats = 4, wait = 0, bars = 0): string {
  const line = spellLine(m.map((n) => n.midi)).map((p, i) => ({ text: noteText(p), dur: m[i].dur }));
  const rests = (from: number, to: number) => {
    const out: { text: string; dur: number }[] = [];
    while (to - from > 1e-6) {
      const left = beats - (from % beats);
      const dur = [4, 2, 1, 0.5, 0.25].find((d) => d <= Math.min(left, to - from) + 1e-6 && (d < 1 || from % d < 1e-6))!;
      out.push({ text: "-", dur });
      from += dur;
    }
    return out;
  };
  const sung = m.reduce((a, n) => a + n.dur, wait);
  const end = Math.max(bars, Math.ceil(sung / beats - 1e-6)) * beats;
  let at = 0;
  return [...rests(0, wait), ...line, ...rests(sung, end)].map((n) => {
    const bar = at > 0 && at % beats < 1e-6 ? "| " : "";
    at += n.dur;
    return `${bar}${VALUE[n.dur]} ${n.text}`;
  }).join(" ");
}
