/** Melodies to start from. The tunes are old ones in the public domain; the rest are ours. */

import { Mode } from "../../workbook/pitch";
import type { Meter } from "./score";

export type Example = { id: string; name: string; key: [number, Mode]; meter: Meter; upbeat: number; cantus: boolean; notes: string; /** in quarters; one number = all alike */ rhythm: string };

export const EXAMPLES: Example[] = [
  { id: "major", name: "קאנטוס במז'ור", key: [0, "major"], meter: [4, 4], upbeat: 0, cantus: true, notes: "C4 E4 D4 G4 F4 A4 G4 E4 D4 C4", rhythm: "1" },
  { id: "minor", name: "קאנטוס במינור", key: [-1, "minor"], meter: [4, 4], upbeat: 0, cantus: true, notes: "D4 A4 G4 F4 E4 G4 F4 D4 E4 D4", rhythm: "1" },
  { id: "jacques", name: "אחינו יעקב", key: [0, "major"], meter: [4, 4], upbeat: 0, cantus: false, notes: "C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4 E4 F4 G4 G4 A4 G4 F4 E4 C4 G4 A4 G4 F4 E4 C4 C4 G3 C4 C4 G3 C4", rhythm: "1 1 1 1 1 1 1 1 1 1 2 1 1 2 .5 .5 .5 .5 1 1 .5 .5 .5 .5 1 1 1 1 2 1 1 2" },
  { id: "hundredth", name: "Old Hundredth, חצי ראשון", key: [1, "major"], meter: [4, 4], upbeat: 1, cantus: false, notes: "G4 G4 F#4 E4 D4 G4 A4 B4 B4 B4 B4 A4 G4 C5 B4 A4 G4", rhythm: "1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 3" },
  { id: "danket", name: "Nun danket", key: [3, "major"], meter: [4, 4], upbeat: 1, cantus: false, notes: "E5 E5 E5 F#5 F#5 E5 C#5 D5 C#5 B4 C#5 B4 A4", rhythm: "1 1 1 1 1 3 1 1 1 1 1 2 1" },
  { id: "half", name: "קו בחצאים", key: [1, "major"], meter: [4, 4], upbeat: 0, cantus: false, notes: "G4 B4 D5 C5 B4 A4 G4 A4 B4 G4", rhythm: "2 2 2 2 2 2 2 1 1 4" },
  { id: "triple", name: "קו בשלושה רבעים", key: [-1, "minor"], meter: [3, 4], upbeat: 0, cantus: false, notes: "D4 F4 A4 G4 F4 E4 D4 F4 A4 Bb4 A4 G4 F4 E4 D4 E4 C#4 D4", rhythm: "2 1 2 1 2 1 3 2 1 2 1 2 1 1 1 2 1 3" },
  { id: "jig", name: "קו בשש שמיניות", key: [1, "major"], meter: [6, 8], upbeat: 0, cantus: false, notes: "G4 A4 B4 D5 B4 C5 A4 F#4 A4 G4 A4 B4 C5 D5 B4 A4 F#4 G4", rhythm: "1 .5 1 .5 1.5 1 .5 1.5 1 .5 1 .5 1 .5 1.5 1 .5 3" },
];

export const rhythmsOf = (e: Example): number[] => {
  const d = e.rhythm.split(" ").map(Number);
  return e.notes.split(" ").map((_, i) => d[Math.min(i, d.length - 1)]);
};
