/** Motifs to start from. The famous ones are old and belong to everyone; the rest are ours. */

import { Meter } from "../counterpoint/score";
import { ScaleId } from "./motif";

import { BLUES, Length } from "./plan";

/** `rhythm` and `upbeat` in quarters */
export type Example = { id: string; name: string; scale: ScaleId; sharps: number; meter: Meter; upbeat: number; notes: string; rhythm: string; note?: string; /** the length that suits it */ length?: Length };

export const EXAMPLES: Example[] = [
  { id: "question", name: "שאלה", scale: "major", sharps: 0, meter: [4, 4], upbeat: 0, notes: "C5 E5 D5 G4", rhythm: "1.5 .5 1 1" },
  { id: "fifth", name: "בטהובן, החמישית", scale: "minor", sharps: -3, meter: [2, 4], upbeat: 1.5, notes: "G4 G4 G4 Eb4", rhythm: ".5 .5 .5 2" },
  { id: "jupiter", name: "מוצרט, יופיטר", scale: "major", sharps: 0, meter: [4, 4], upbeat: 0, notes: "C5 D5 F5 E5", rhythm: "1", note: "במקור כל צליל נמשך תיבה שלמה. כאן כל צליל הוא רבע." },
  { id: "forty", name: "מוצרט, סימפוניה 40", scale: "minor", sharps: -2, meter: [4, 4], upbeat: 1, notes: "Eb5 D5 D5", rhythm: ".5 .5 1" },
  { id: "bach", name: "השם של באך", scale: "chromatic", sharps: -2, meter: [4, 4], upbeat: 0, notes: "Bb4 A4 C5 B4", rhythm: "1", note: "בשמות הגרמניים B הוא סי♭ ו־H הוא סי. ככה ארבעת הצלילים כותבים BACH." },
  { id: "irae", name: "יום הזעם", scale: "dorian", sharps: 0, meter: [4, 4], upbeat: 0, notes: "F5 E5 F5 D5", rhythm: "1" },
  { id: "riff", name: "ריף בלוז", scale: "blues", sharps: -1, meter: [4, 4], upbeat: 0, notes: "F4 Ab4 Bb4 B4 C5", rhythm: ".5 .5 .5 .5 1.5", length: BLUES },
  { id: "five", name: "חמישה צלילים", scale: "pentatonic", sharps: -2, meter: [4, 4], upbeat: 0.5, notes: "F4 G4 Bb4 D5 C5", rhythm: ".5 1 .5 1.5 .5", length: BLUES },
  { id: "night", name: "לילה", scale: "melodic", sharps: -3, meter: [4, 4], upbeat: 0, notes: "G4 C5 D5 Eb5 B4", rhythm: ".5 .5 .5 1 1.5", length: BLUES },
  { id: "stairs", name: "מדרגות", scale: "diminished", sharps: 0, meter: [4, 4], upbeat: 0, notes: "C5 Eb5 E5 G4", rhythm: ".5 .5 1 1", length: BLUES },
  { id: "dance", name: "ריקוד בשלוש", scale: "mixolydian", sharps: 0, meter: [3, 4], upbeat: 0, notes: "G4 B4 D5 F5 E5", rhythm: ".5 .5 1 .5 .5" },
  { id: "boat", name: "סירה", scale: "lydian", sharps: 0, meter: [6, 8], upbeat: 0, notes: "F4 A4 C5 B4", rhythm: "1 .5 1 .5" },
];
export const rhythmsOf = (e: Example): number[] => {
  const d = e.rhythm.split(" ").map(Number);
  return e.notes.split(" ").map((_, i) => d[i % d.length]);
};
