import type { LessonExample } from "../../components/examples";

export const DIM_MAJOR: LessonExample = {
  key: ["דו", "major"],
  meter: [4, 4],
  s: "h C5 B4 | A4 A4 | C5 B4 | w C5",
  a: "h E4 F4! | E4 F4 | A4 G4 | w G4",
  t: "h C4 D4 | C4 C4 | Eb4! D4 | w E4",
  b: "h C3 G#2 | A2 F3 | F#3 G3 | w C3",
  rn: "I vii°7/vi vi IV vii°7/V V I",
  bpm: 84,
  label: "ספטאקורדים מוקטנים משניים אל vi ואל V בדו מז'ור",
};

export const DIM_MINOR: LessonExample = {
  key: ["לה", "minor"],
  meter: [4, 4],
  s: "h E4 F4 | F#4 E4 | w E4",
  a: "h C4 D4 | C4! B3 | w C4",
  t: "h A3 A3 | A3 G#3 | w A3",
  b: "h A2 D3 | D#3 E3 | w A2",
  rn: "i iv vii°7/V V i",
  bpm: 84,
  label: "ספטאקורד מוקטן משני אל V בלה מינור",
};

/* from the repertoire */
/** Bach, BWV 153/9, last phrase; as in the 389 Choralgesänge, no. 9. */
export const BWV153: LessonExample = {
  key: ["דו", "major"],
  meter: [3, 4],
  s: "q C5 D5 E5 | h D5 q C5 | C5 h B4 | h. C5",
  a: "q G4 B4 C5 | C5 B4 E4 | A4 h G4 | h. G4",
  t: "q C4 F3 G3 | A3 B3 C4 | D4 h D4 | h. E4",
  b: "q E3 D3 C3 | F3 G3 A3 | F#3 G3 G2 | h. C3",
  rn: "I6 vii°6 I | ii65 V vi | V65/V V . | I",
  fermatas: [9],
  excerpt: true,
  tight: true,
  bpm: 92,
  label: "באך, הכורל מקנטטה 153, הפסוק האחרון",
};
