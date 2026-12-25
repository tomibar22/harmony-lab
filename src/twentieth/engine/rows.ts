/** Twelve notes in an order, and the four ways to read it. */

import { mod12 } from "./sonority";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { note } from "../../workbook/notes";

export type Form = "O" | "R" | "I" | "RI";
export const FORM_HE: Record<Form, string> = { O: "המקור", R: "מהסוף להתחלה", I: "היפוך", RI: "היפוך מהסוף" };

/** "E F G Db" → pitch classes */
export const rowPcs = (text: string) => text.split(/\s+/).map((t) => mod12(midiOf(note(`${t}4`))));

/** A form of the row that begins from the given pitch class (R and RI: that ends on it). */
export function formOf(row: number[], form: Form, from = row[0]): number[] {
  const up = row.map((x) => mod12(x - row[0] + from));
  const down = row.map((x) => mod12(from - (x - row[0])));
  return form === "O" ? up : form === "I" ? down : form === "R" ? [...up].reverse() : [...down].reverse();
}

export const isRow = (row: number[]) => row.length === 12 && new Set(row).size === 12;

/** The other side of a note, when the axis stands still. */
export const reflect = (midi: number, axis: number) => 2 * axis - midi;

const SHARP: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0]];
const FLAT: [number, number][] = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [4, -1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];

/** A spelling for a key of the piano, when nothing else decides. */
export function spellMidi(midi: number, flats = false): SpelledPitch {
  const [letter, alter] = (flats ? FLAT : SHARP)[mod12(midi)];
  return { letter, alter, octave: Math.floor(midi / 12) - 1 };
}

/** The mirror of a spelled note: letters are mirrored as well, so that thirds stay thirds. */
export function reflectSpelled(p: SpelledPitch, axis: SpelledPitch): SpelledPitch {
  const dia = 2 * (axis.octave * 7 + axis.letter) - (p.octave * 7 + p.letter);
  const plain: SpelledPitch = { letter: ((dia % 7) + 7) % 7, alter: 0, octave: Math.floor(dia / 7) };
  return { ...plain, alter: reflect(midiOf(p), midiOf(axis)) - midiOf(plain) };
}

/** What a group of notes looks like when it may move and turn over: two groups of one shape come from one cell. */
export function shapeOf(pcs: number[]): string {
  const set = [...new Set(pcs.map(mod12))];
  const seen = (xs: number[]) => xs.map((from) => xs.map((x) => mod12(x - from)).sort((a, b) => a - b).map((x) => String(x).padStart(2, "0")).join("-"));
  return [...seen(set), ...seen(set.map((x) => mod12(-x)))].sort()[0];
}
