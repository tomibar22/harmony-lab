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
