/** Lines to start from. The hymn tunes are 16th-17th century melodies in the
 *  public domain, reduced to one note per chord; the rest are ours. */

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
  /** notes that end a phrase, besides the last */
  ends: number[];
  level: Level;
};

export const EXAMPLES: Example[] = [
  { id: "danket", name: "Nun danket, משפט ראשון ושני", given: "s", key: [3, "major"], notes: "E5 E5 E5 F#5 F#5 E5 C#5 D5 C#5 B4 C#5 B4 A4", ends: [5], level: 3 },
  { id: "hundredth", name: "Old Hundredth, השיר כולו", given: "s", key: [1, "major"], notes: "G4 G4 F#4 E4 D4 G4 A4 B4 B4 B4 B4 A4 G4 C5 B4 A4 G4 A4 B4 A4 G4 E4 F#4 G4 D5 B4 G4 A4 C5 B4 A4 G4", ends: [7, 15, 23], level: 3 },
  { id: "passion", name: "כורל הפסיון, משפט ראשון ושני", given: "s", key: [0, "minor"], notes: "E4 A4 G4 F4 E4 D4 E4 B4 C5 C5 B4 B4 A4", ends: [6], level: 3 },
  { id: "short", name: "קו קצר במז'ור", given: "s", key: [0, "major"], notes: "E4 F4 G4 A4 G4 F4 E4 D4 C4", ends: [], level: 2 },
  { id: "chromatic", name: "קו שיורד בכרומטיקה", given: "s", key: [0, "major"], notes: "G4 C5 B4 Bb4 A4 Ab4 G4 F4 E4 D4 C4", ends: [], level: 4 },
  { id: "octave", name: "בס: סולם עולה ויורד", given: "b", key: [0, "major"], notes: "C3 D3 E3 F3 G3 A3 B3 C4 B3 A3 G3 F3 E3 D3 C3", ends: [], level: 2 },
  { id: "lament", name: "בס: הקינה", given: "b", key: [-1, "minor"], notes: "D3 C3 Bb2 A2 D3 C#3 D3 G2 A2 D3", ends: [3], level: 3 },
];
