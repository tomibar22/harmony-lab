/** Compact text notation for exercise data: "G4 F#4 Bb3" → spelled pitches. */

import { SatbChord } from "../engine/voiceLeading";
import { SpelledPitch } from "./pitch";

const LETTERS = "CDEFGAB";
const NOTE = /^([A-G])(##|#|bb|b)?(-?\d)$/;
const ALTER: Record<string, number> = { "": 0, "#": 1, "##": 2, b: -1, bb: -2 };

/** "F#4" → {letter:3, alter:1, octave:4}. Throws on typos so data fails loudly. */
export function note(text: string): SpelledPitch {
  const m = NOTE.exec(text);
  if (!m) throw new Error(`unreadable note: "${text}"`);
  return { letter: LETTERS.indexOf(m[1]), alter: ALTER[m[2] ?? ""], octave: Number(m[3]) };
}

export const noteText = (p: SpelledPitch): string =>
  `${LETTERS[p.letter]}${p.alter > 0 ? "#".repeat(p.alter) : "b".repeat(-p.alter)}${p.octave}`;

/** Space-separated notes; "|" is a visual barline and is ignored. */
export const line = (text: string): SpelledPitch[] =>
  text.split(/\s+/).filter((t) => t && t !== "|").map(note);

export type Lines = { s: string; a: string; t: string; b: string };

/** Four lines, as they stand in the score, into chords. */
export function chordsOf(lines: Lines): SatbChord[] {
  const [s, a, t, b] = [line(lines.s), line(lines.a), line(lines.t), line(lines.b)];
  if (new Set([s.length, a.length, t.length, b.length]).size !== 1)
    throw new Error(`uneven voices: s${s.length} a${a.length} t${t.length} b${b.length} (${lines.s})`);
  return s.map((_, i) => ({ s: s[i], a: a[i], t: t[i], b: b[i] }));
}

export const words = (text: string): string[] => text.split(/\s+/).filter((t) => t && t !== "|");
