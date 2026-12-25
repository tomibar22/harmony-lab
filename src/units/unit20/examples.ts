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
