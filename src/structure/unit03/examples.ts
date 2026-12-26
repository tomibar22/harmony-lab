import type { Peeled, Planted } from "../lesson";

/** Four roads from home and back. */
export const PATHS: Peeled[] = [
  { label: "I–V–I", start: 0, tonic: "F", sig: -1, meter: [4, 4], bpm: 84, s: "q A4 C5 Bb4 A4 | G4 Bb4 A4 G4 | w F4", a: "w F4 | h E4 E4 | w C4", b: "w F3 | h C3 C3 | w F2", deep: { s: "0 1 2 1 | 0 2 2 1 | 0", b: "0 | 0 1 | 0" }, roots: "0:I . . . | 0:V . 1:V . | 0:I", note: "הדרך הקצרה. שלושה צלילים למעלה, ושלושה למטה: בית, דומיננטה, בית." },
  { label: "I–ii6–V–I", start: 0, tonic: "F", sig: -1, meter: [4, 4], bpm: 84, s: "q A4 C5 Bb4 A4 | G4 Bb4 G4 E4 | w F4", a: "w F4 | h D4 C4 | w C4", t: "w C4 | h Bb3 Bb3 | w A3", b: "w F3 | h Bb2 C3 | w F2", deep: { s: "0 1 2 1 | 0 2 1 1 | 0", b: "0 | 0 0 | 0" }, roots: "0:I . . . | 0:ii6 . 0:V7 . | 0:I", note: "הבס עושה צעד לפני הדומיננטה. סול כבר כאן, והבס משלים אותו." },
  { label: "I–IV–V–I", start: 0, tonic: "F", sig: -1, meter: [4, 4], bpm: 84, s: "q C5 D5 C5 A4 | Bb4 D5 C5 Bb4 | A4 F4 G4 E4 | w F4", a: "w F4 | h F4 F4 | q C4 C4 D4 C4 | w A3", b: "w F3 | h Bb2 Bb2 | q F3 A2 Bb2 C3 | w F2", deep: { s: "0 2 1 1 | 0 1 2 1 | 0 1 0 1 | 0", b: "0 | 0 1 | 1 2 1 0 | 0" }, roots: "0:I . . . | 0:IV . . . | 1:I 2:I6 1:ii6 0:V | 0:I", note: "קו של חמש מדרגות. סי♭, הדרגה הרביעית, מקבל תמיכה מ־IV." },
  { label: "i–III–V–i", start: 0, tonic: "D", sig: -1, meter: [4, 4], bpm: 76, s: "q A4 Bb4 A4 G4 | F4 A4 G4 F4 | E4 F4 E4 C#4 | w D4", t: "h. F3 q D3 | w A3 | G3 | F3", b: "h. D3 q Bb2 | w F2 | A2 | D3", deep: { s: "0 2 1 0 | 0 1 2 1 | 0 2 1 1 | 0", b: "0 2 | 0 | 0 | 0" }, roots: "0:i . . 2:iv6 | 0:III . . . | 0:V7 . . . | 0:i", note: "הדרך האהובה על המינור. כשהמנגינה מגיעה לדרגה השלישית, הבס מביא לה הרמוניה משלה: III." },
];

/** Bach goes the same way, in two bars. */
export const BACH: Peeled[] = [
  {
    label: "כורל", credit: "י. ס. באך, כורל BWV 64/8, המשפט הראשון", start: 0, tonic: "E", sig: 1, meter: [4, 4], bpm: 66, excerpt: true, fermatas: [10],
    s: "q B4 B4 A4 G4 | h F#4 E4", a: "q G4 e G4 F#4 q E4 E4 | q E4 D#4 h B3", t: "q E4 D4 C4 B3 | q C4 e B3 A3 h G3", b: "e E3 F#3 q G3 e C3 D3 q E3 | q A2 B2 h E3",
    deep: { s: "0 1 0 0 | 0 0", b: "0 2 1 1 2 1 | 1 0 0" }, roots: "0:i . 1:III . 1:iv6 . 1:i | 1:iiø65 0:V . 0:i",
    note: "במנגינת הכורל אין כמעט קישוט: סי, לה, סול, פה♯, מי. מי שמקשט כאן הוא הבס.",
  },
];

/** The same three notes on top, and another bass each time. */
const TOP = { tonic: "G", sig: 1, meter: [4, 4] as [number, number], bpm: 88 };
export const BASSES: Planted[] = [
  { ...TOP, label: "V", s: "w B4 | A4 | G4", a: "w G4 | F#4 | D4", b: "w G3 | D3 | G2", roots: "0:I 0:V 0:I", note: "הבס הפשוט ביותר. הוסיפו קישוטים למנגינה, ואז עברו לבס הבא ונסו אותם שוב." },
  { ...TOP, label: "ii6–V", s: "w B4 | h A4 A4 | w G4", a: "w G4 | h E4 F#4 | w D4", b: "w G3 | h C3 D3 | w G2", roots: "0:I 0:ii6 0:V 0:I", ends: "free", note: "לה נשמע פעמיים, ובכל פעם הבס מראה אותו אחרת." },
  { ...TOP, label: "I6–ii6–V", s: "h B4 B4 | A4 A4 | w G4", a: "h G4 G4 | E4 F#4 | w D4", b: "h G2 B2 | C3 D3 | w G2", roots: "0:I 0:I6 0:ii6 0:V 0:I", ends: "free", note: "הבס מטפס מהבית עד הדומיננטה." },
];
