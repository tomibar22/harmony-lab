import type { LessonExample } from "../../components/examples";

/* two voices on one staff: how a perfect interval is approached */
export const INTO_SIMILAR: LessonExample = {
  key: ["דו", "major"],
  s: "E4 A4!",
  a: "C4 D4!",
  words: ["3", "5"],
  bpm: 132,
  label: "שני הקולות עולים יחד אל קווינטה",
};
export const INTO_CONTRARY: LessonExample = {
  key: ["דו", "major"],
  s: "G4 A4",
  a: "E4 D4",
  words: ["3", "5"],
  bpm: 132,
  label: "הקולות נפתחים בתנועה נגדית אל קווינטה",
};

/* species 2 to 4, against a bass in whole notes */
export const SPECIES_2: LessonExample = {
  key: ["דו", "major"],
  meter: [4, 4],
  s: "h E4 F4! | w G4",
  b: "C3 | E3",
  words: ["3", "P", "3"],
  bpm: 92,
  label: "מין שני: שני חצאים מול תו שלם",
};
export const SPECIES_3: LessonExample = {
  key: ["דו", "major"],
  meter: [4, 4],
  s: "q E4 F4! G4 A4 | w G4",
  b: "C3 | E3",
  words: ["3", "P", "5", "6", "3"],
  bpm: 92,
  label: "מין שלישי: ארבעה רבעים מול תו שלם",
};
export const SPECIES_4: LessonExample = {
  key: ["דו", "major"],
  meter: [4, 4],
  s: "h - C5~ | C5! B4 | w C5",
  b: "C3 | G3 | C3",
  words: [null, "8", "4", "3", "8"],
  brackets: [
    { from: 1, to: 1, text: "הכנה" },
    { from: 2, to: 2, text: "השהיה" },
    { from: 3, to: 3, text: "פתרון" },
  ],
  bpm: 92,
  label: "מין רביעי: דו מוכן, מושהה מעל סול ונפתר אל סי",
};
