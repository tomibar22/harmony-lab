import type { LessonExample } from "../../components/examples";

const C: LessonExample["key"] = ["דו", "major"];
const COMMON = [4, 4] as [number, number];

export const ANATOMY: LessonExample = {
  key: C,
  meter: COMMON,
  s: "h G4 C5~ | C5! B4 | w C5",
  a: "E4 | D4 | E4",
  t: "G3 | G3 | G3",
  b: "C3 | G2 | C3",
  rn: "I . V . I",
  figs: ". . 4 3 .",
  words: [null, "הכנה", "השהיה", "פתרון", null],
  plain: { s: "G4 B4 C5" },
  bpm: 80,
  label: "השהיית 4–3 בסופרן מעל V: הכנה, השהיה ופתרון",
};

export const SUS_43: LessonExample = {
  key: C,
  meter: COMMON,
  s: "h E4 F4 | w D4 | E4",
  a: "h C4 C4~ | C4! B3 | w C4",
  t: "h G3 A3 | w G3 | G3",
  b: "h C3 F2 | w G2 | C3",
  rn: "I IV V . I",
  figs: ". . 4 3 .",
  plain: { a: "C4 C4 B3 C4" },
  bpm: 88,
  label: "השהיית 4–3 באלט, מעל V",
};

export const SUS_76: LessonExample = {
  key: C,
  meter: COMMON,
  s: "C5~ | h C5! B4 | w C5",
  a: "E4 | D4 | C4",
  t: "G3 | F3 | G3",
  b: "C3 | D3 | E3",
  rn: "I vii°6 . I6",
  figs: ". 7 6 .",
  plain: { s: "C5 B4 C5" },
  bpm: 88,
  label: "השהיית 7–6 בסופרן, מעל vii°6",
};

export const SUS_98: LessonExample = {
  key: C,
  meter: COMMON,
  s: "G4~ | h G4! F4 | w E4",
  a: "E4 | C4 | C4",
  t: "G3 | A3 | G3",
  b: "C3 | F2 | C3",
  rn: "I IV . I",
  figs: ". 9 8 .",
  plain: { s: "G4 F4 E4" },
  bpm: 88,
  label: "השהיית 9–8 בסופרן, מעל IV",
};

export const SUS_BASS: LessonExample = {
  key: C,
  meter: COMMON,
  s: "C5 | D5 | C5",
  a: "E4 | G4 | E4",
  t: "G3 | G3 | G3",
  b: "C3~ | h C3! B2 | w C3",
  rn: "I V6 . I",
  figs: ". 2 3 .",
  plain: { b: "C3 B2 C3" },
  bpm: 88,
  label: "השהיית 2–3 בבס, מתחת ל־V",
};

export const CHAIN_76: LessonExample = {
  key: C,
  meter: COMMON,
  s: "C5~ | h C5! B4~ | B4! A4~ | A4! G4~ | G4! F4 | w G4 | E4",
  a: "G4 | F4 | E4 | D4 | C4 | B3 | C4",
  b: "E3 | D3 | C3 | B2 | A2 | G2 | C3",
  rn: "I6 vii°6 . vi6 . V6 . IV6 . V I",
  figs: "6 7 6 7 6 7 6 7 6 . .",
  plain: { s: "C5 B4 A4 G4 F4 G4 E4" },
  sequence: [0, 5],
  bpm: 108,
  label: "שרשרת השהיות 7–6 מעל בס יורד, בשלושה קולות",
};

export const ANTICIPATION: LessonExample = {
  key: C,
  meter: COMMON,
  s: "h E5 q. D5 e C5! | w C5",
  a: "h G4 G4 | w E4",
  t: "h C4 B3 | w C4",
  b: "h C3 G2 | w C3",
  rn: "I V . I",
  words: [null, null, "מקדים", null],
  plain: { s: "E5 D5 C5" },
  bpm: 72,
  label: "אנטיציפציה בסופרן: דו נשמע עוד לפני הטוניקה",
};

export const MINOR_SIGH: LessonExample = {
  key: ["לה", "minor"],
  meter: COMMON,
  s: "h A4 A4~ | A4! G#4 | w A4",
  a: "h E4 F4 | w E4 | E4",
  t: "h C4 D4 | w B3 | C4",
  b: "h A2 D3 | w E3 | A2",
  rn: "i iv V . i",
  figs: ". . 4 ♯ .",
  plain: { s: "A4 A4 G#4 A4" },
  bpm: 72,
  label: "השהיית 4–3 בלה מינור: לה נפתר אל סול♯",
};

/* from the repertoire */
/** Bach, BWV 378, "dieweil der müde Leib"; as in the 389 Choralgesänge, no. 240 (the alto repeats its notes for the text). */
export const BWV378: LessonExample = {
  key: ["סול", "major"],
  meter: [4, 4],
  s: "q D5 | C5 B4 A4 G4 | h A4",
  a: "q G4 | e G4! F#4 q G4 e G4! F#4 G4 G3 | h D4",
  t: "q B3 | C4 D4 q. D4 e C#4 | h F#4",
  b: "q G2 | A2 e B2 C3 q D3 E3 | h D3",
  rn: "I | . vii°6 I6 . . V . vii°6/V | V",
  figs: ". | 7 6 . . 4 3 7 6 | .",
  fermatas: [9],
  excerpt: true,
  tight: true,
  bpm: 72,
  label: "באך, כורל 378, פסוק אחד",
};
