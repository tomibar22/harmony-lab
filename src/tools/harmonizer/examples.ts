/** Lines to start from. The hymn tunes are 16th-17th century melodies in the
 *  public domain, in their even-note form; the rest are ours. */

import { VoiceName } from "../../engine/voiceLeading";
import { Mode } from "../../workbook/pitch";
import type { Level } from "./vocab";

export type Example = {
  id: string;
  name: string;
  given: VoiceName;
  /** signature and mode */
  key: [number, Mode];
  notes: string;
  /** length of every note in quarters; one number = all alike */
  rhythm: string;
  meter?: [number, number];
  /** quarters before the first barline */
  upbeat?: number;
  /** notes that end a phrase, besides the last */
  ends: number[];
  level: Level;
  /** the language it was written for, when it is not the tonal one */
  language?: "jazz";
};

export const EXAMPLES: Example[] = [
  { id: "danket", name: "Nun danket, משפט ראשון ושני", given: "s", key: [3, "major"], notes: "E5 E5 E5 F#5 F#5 E5 C#5 D5 C#5 B4 C#5 B4 A4", rhythm: "1 1 1 1 1 3 1 1 1 1 1 2 1", upbeat: 1, ends: [5], level: 3 },
  { id: "hundredth", name: "Old Hundredth, השיר כולו", given: "s", key: [1, "major"], notes: "G4 G4 F#4 E4 D4 G4 A4 B4 B4 B4 B4 A4 G4 C5 B4 A4 G4 A4 B4 A4 G4 E4 F#4 G4 D5 B4 G4 A4 C5 B4 A4 G4", rhythm: "1", upbeat: 1, ends: [7, 15, 23], level: 3 },
  { id: "passion", name: "כורל הפסיון, משפט ראשון ושני", given: "s", key: [0, "minor"], notes: "E4 A4 G4 F4 E4 D4 E4 B4 C5 C5 B4 B4 A4", rhythm: "1 1 1 1 1 2 1 1 1 1 1 1 3", upbeat: 1, ends: [6], level: 3 },
  { id: "short", name: "קו קצר במז'ור", given: "s", key: [0, "major"], notes: "E4 F4 G4 A4 G4 F4 E4 D4 C4", rhythm: "1 1 1 1 1 1 1 1 4", ends: [], level: 2 },
  { id: "triple", name: "קו בשלושה רבעים, עם שמיניות", given: "s", key: [0, "major"], notes: "G4 C5 B4 A4 G4 A4 B4 C5 B4 C5 G4 A4 G4 F4 E4 E4 D4 C4", rhythm: "2 1 1 1 1 1.5 0.5 1 3 2 1 1 0.5 0.5 1 1 2 3", meter: [3, 4], ends: [8], level: 3 },
  { id: "chromatic", name: "קו שיורד בכרומטיקה", given: "s", key: [0, "major"], notes: "G4 C5 B4 Bb4 A4 Ab4 G4 F4 E4 D4 C4", rhythm: "1 1 1 1 1 1 1 1 1 2 1", upbeat: 1, ends: [], level: 4 },
  { id: "octave", name: "בס: סולם עולה ויורד", given: "b", key: [0, "major"], notes: "C3 D3 E3 F3 G3 A3 B3 C4 B3 A3 G3 F3 E3 D3 C3", rhythm: "1 1 1 1 1 1 1 1 1 1 1 1 1 1 2", ends: [], level: 2 },
  { id: "lament", name: "בס: הקינה", given: "b", key: [-1, "minor"], notes: "D3 C3 Bb2 A2 D3 C#3 D3 G2 A2 D3", rhythm: "1 1 1 1 1 1 1 1 2 2", ends: [3], level: 3 },
  { id: "evening", name: "מנגינה לג'אז", given: "s", key: [0, "major"], notes: "A4 C5 E5 D5 B4 G4 B4 D5 C#5 A4 F4 A4 C5 B4 D5 F5 E5 D5 C5 G4", rhythm: "1 1 2 3 1 1 1 2 3 1 1 1 2 1 1 1 1 2 2 4", ends: [], level: 4, language: "jazz" },
  { id: "waltz", name: "מנגינה לג'אז, במינור ובשלוש", given: "s", key: [-1, "minor"], notes: "A4 D5 F5 E5 C5 D5 E5 C5 A4 Bb4 D5 C5 Bb4 G4 A4 Bb4 A4 F4 E4 G4 Bb4 A4 G4 E4 F4 D4", rhythm: "1.5 0.5 1 2 1 1.5 0.5 1 3 1.5 0.5 1 2 1 1.5 0.5 1 3 1.5 0.5 1 1 1 1 1 2", meter: [3, 4], ends: [8], level: 4, language: "jazz" },
];

/** Note lengths of an example, one per note. */
export const rhythmOf = (e: Example): number[] => {
  const durs = e.rhythm.split(" ").map(Number);
  return e.notes.split(" ").map((_, i) => durs[Math.min(i, durs.length - 1)]);
};
