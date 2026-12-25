import type { LessonExample } from "../../components/examples";

export const VII_MAJOR: LessonExample = {
  key: ["דו", "major"],
  meter: [4, 4],
  s: "h C5 C5 | D5 C5",
  a: "h G4 A4 | A4! G4",
  t: "h E4 F4 | F4 E4",
  b: "h C3 F3 | B2 C3",
  rn: "I IV viiø7 I",
  bpm: 80,
  label: "viiø7 נפתר אל I בדו מז'ור",
};

export const VII_MINOR: LessonExample = {
  key: ["לה", "minor"],
  meter: [4, 4],
  s: "h A4 A4 | B4 A4",
  a: "h E4 F4 | F4! E4",
  t: "h C4 D4 | D4 C4",
  b: "h A2 D3 | G#2 A2",
  rn: "i iv vii°7 i",
  bpm: 80,
  label: "vii°7 נפתר אל i בלה מינור",
};

/* from the repertoire */
/** Chopin, Prelude op. 28 no. 7, bars 13-16 with their upbeat. */
export const OP28_7: LessonExample = {
  key: ["לה", "major"],
  meter: [3, 4],
  s: "q A#4+C#5 | e. A#4+C#5 s B4+D5 q B4+F#5 A4+F#5 | h G#4+F#5 q D4+G#4 | e. D4+B4 s C#4+A4 q C#5+A5 C#5+A5 | h C#5+A5 q -",
  a: "q _ | h. _ | h. _ | q _ h (A4)A4~ | h A4 q _",
  b: "q - | B1 F#3+D4 F#3+B3+D4 | h E3+B3+D4 q - | A1 E3+A3+E4 A3+E4 | h A3+E4 q -",
  rn: ". | . ii . ii7 | V97 V7 | . I . . | . .",
  excerpt: true,
  tight: true,
  bpm: 72,
  label: "שופן, פרלוד בלה מז'ור, תיבות 13 עד 16",
};
