/** Building chords from their symbols: which member goes where. No UI here. */

import { Sym, isMinor, readSymbol } from "../../twentieth/engine/symbols";
import { noteText } from "../../workbook/notes";
import { SpelledPitch, midiOf } from "../../workbook/pitch";

const STEP: Record<string, number> = { "1": 0, "♭9": 1, "9": 1, "♯9": 1, "3": 2, "4": 3, "11": 3, "♯11": 3, "5": 4, "♯5": 4, "♭13": 5, "13": 5, "6": 5, "7": 6 };
const FIXED: Record<string, number> = { "1": 0, "♭9": 1, "9": 2, "♯9": 3, "4": 5, "11": 5, "♯11": 6, "♯5": 8, "♭13": 8, "13": 9, "6": 9 };
const semiOf = (s: Sym, name: string): number => {
  if (name in FIXED) return FIXED[name];
  if (name === "3") return isMinor(s) ? 3 : 4;
  const flat5 = s.sort === "m7b5" || s.sort === "dim7";
  if (name === "5") return flat5 ? 6 : 7;
  return s.sort === "dim7" ? 9 : ["maj7", "maj9", "maj13", "maj7#11", "maj7#5", "mM7"].includes(s.sort) ? 11 : 10;
};

const LETTER = [0, 2, 4, 5, 7, 9, 11];
/** The same key of the piano under a simpler name, when a name needs two signs. */
export function simple(p: SpelledPitch): SpelledPitch {
  if (Math.abs(p.alter) < 2) return p;
  const midi = midiOf(p);
  const letter = (p.letter + Math.sign(p.alter) + 7) % 7;
  const base = midi - LETTER[letter];
  const octave = Math.round(base / 12) - 1;
  return { letter, alter: base - (octave + 1) * 12, octave };
}

/** A member of a chord, at its first place from `low` up. */
export function toneOf(sym: string, name: string, low: number): SpelledPitch {
  const s = readSymbol(sym);
  const want = midiOf(s.root) + semiOf(s, name);
  const letter = (s.root.letter + STEP[name]) % 7;
  const octave = s.root.octave + Math.floor((s.root.letter + STEP[name]) / 7);
  const p = { letter, alter: 0, octave };
  const q = simple({ ...p, alter: want - midiOf(p) });
  return { ...q, octave: q.octave + Math.ceil((low - midiOf(q)) / 12) };
}

/** Members piled up one over the other: pile("Dm7", "3 5 7 9", 52). */
export function pile(sym: string, members: string, low: number): SpelledPitch[] {
  let from = low;
  return members.split(" ").map((x) => {
    const p = toneOf(sym, x, from);
    from = midiOf(p) + 1;
    return p;
  });
}
export const text = (ps: SpelledPitch[]) => ps.map(noteText).join("+");
export const voicing = (sym: string, members: string, low: number) => text(pile(sym, members, low));

/** The twelve keys, by the names they have on a lead sheet. */
export const KEYS = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const LETTERS = "CDEFGAB";
/** A degree of a major key as a root: rootIn(10, 2) is the C of B flat major. */
export function rootIn(pc: number, degree: number, flat = 0): string {
  const t = readSymbol(KEYS[pc]).root;
  const letter = (t.letter + degree - 1) % 7;
  const want = midiOf(t) + LETTER[degree - 1] - flat;
  const p = simple({ letter, alter: 0, octave: 4 + Math.floor((t.letter + degree - 1) / 7) });
  const q = simple({ ...p, alter: want - midiOf(p) });
  return `${LETTERS[q.letter]}${q.alter > 0 ? "#" : q.alter < 0 ? "b" : ""}`;
}
export const twoFiveOne = (pc: number, minor?: boolean): [string, string, string] =>
  minor ? [`${rootIn(pc, 2)}m7b5`, `${rootIn(pc, 5)}7alt`, `${KEYS[pc]}m6`] : [`${rootIn(pc, 2)}m7`, `${rootIn(pc, 5)}7`, `${KEYS[pc]}maj7`];

/** A bass note for a root, in the octave where it speaks clearly. */
export const bassOf = (sym: string, low = 40) => noteText(toneOf(sym, "1", low));
