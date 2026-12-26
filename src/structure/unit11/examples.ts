import type { Peeled } from "../lesson";

/** Before the skeleton begins. */
export const RISE: Peeled[] = [
  { label: "בצעדים", start: 1, tonic: "G", sig: 1, meter: [4, 4], bpm: 80, s: "q G4 A4 h B4 | q C5 B4 h A4 | w G4", a: "q D4 D4 h D4 | q E4 G4 h F#4 | w D4", b: "q G3 F#3 h G3 | q C3 D3 h D3 | w G2", deep: { s: "1 1 0 | 2 1 0 | 0", b: "0 1 1 | 1 1 0 | 0" }, roots: "0:I 1:V6 1:I | 1:IV 1:I64 0:V | 0:I", note: "סול ולה מטפסים אל סי. רק כשסי מגיע, השלד מתחיל לרדת." },
  { label: "דרך האקורד", start: 1, tonic: "Eb", sig: -3, meter: [4, 4], bpm: 80, s: "q Eb4 G4 h Bb4 | q Ab4 G4 h F4 | w Eb4", a: "q Bb3 Eb4 h Eb4 | q D4 Eb4 h D4 | w Bb3", b: "h Eb3 G3 | q F3 Eb3 h Bb2 | w Eb3", deep: { s: "1 1 0 | 0 0 0 | 0", b: "0 1 | 1 1 0 | 0" }, roots: "0:I . 1:I6 | 1:vii°6 1:I 0:V | 0:I", note: "עלייה בקפיצות: מי♭, סול, סי♭. ואז חמישה צעדים למטה." },
];

/** One figure, small and large. */
export const MOTIF: Peeled[] = [
  {
    label: "ארבעה צלילים", start: 1, tonic: "F", sig: -1, meter: [4, 4], bpm: 96,
    s: "q A4 Bb4 A4 G4 | Bb4 C5 Bb4 A4 | A4 Bb4 A4 G4 | w G4 | F4", a: "w F4 | F4 | F4 | E4 | C4", t: "w C4 | D4 | C4 | Bb3 | A3", b: "w F3 | Bb2 | C3 | C3 | F2",
    deep: { s: "0 3 2 3 | 1 3 2 3 | 1 3 2 3 | 0 | 0", b: "0 | 1 | 1 | 0 | 0" }, roots: "0:I . . . | 1:IV . . . | 1:I64 . . . | 0:V7 | 0:I",
    figures: [{ notes: [0, 1, 2, 3] }, { notes: [0, 4, 8, 12] }],
    note: "לה, סי♭, לה, סול בתיבה הראשונה. ואותם ארבעה צלילים שוב, הפעם אחד בכל תיבה. בשכבה הדקה רואים רק את הגדול.",
  },
  {
    label: "אנחה", start: 1, tonic: "C", sig: -3, meter: [4, 4], bpm: 76,
    s: "q G4 Ab4 G4 Eb4 | h Ab4 F4 | q G4 Ab4 G4 Eb4 | F4 Eb4 h D4 | w C4", a: "w C4 | C4 | C4 | q D4 C4 h B3 | w G3", t: "w Eb3 | F3 | Eb3 | q Ab3 G3 h G3 | w Eb3", b: "w C3 | F2 | C3 | q F2 G2 h G2 | w C3",
    deep: { s: "0 2 1 2 | 1 2 | 1 3 2 3 | 0 0 0 | 0", b: "0 | 1 | 1 | 1 1 0 | 0" }, roots: "0:i . . . | 1:iv . | 1:i . . . | 1:ii°6 1:i64 0:V | 0:i",
    figures: [{ notes: [0, 1, 2] }, { notes: [0, 4, 6] }],
    note: "סול, לה♭, סול. פעם בתוך תיבה אחת, ופעם על פני שלוש.",
  },
];

export const SCHUMANN: Peeled[] = [
  {
    label: "שומאן", credit: "ר. שומאן, סצנות ילדים, אופ. 15 מס' 1, תיבות 1–8. רק המנגינה והבס", start: 2, ends: "free", tonic: "G", sig: 1, meter: [2, 4], bpm: 66, excerpt: true,
    s: "q B4 G5 | e. F#5 s E5 q D5 | q B4 G5 | e. F#5 s E5 q D5 | q B4 G5 | e. E5 s D5 q C5 | A4 D5 | h B4", b: "q G3 C#3 | D3 F#3 | G3 C#3 | D3 F#3 | G3 B2 | C3 E3 | D3 D3 | G2 G3",
    deep: { s: "1a 1 | 2 2 0 | 2a 2 | 3 3 1 | 2a 2 | 1 2 0 | 1a 1 | 0", b: "0 2 | 1 2 | 1 3 | 2 3 | 1 2 | 1 2 | 1 0 | 0 1" },
    roots: "0:I 2:vii°7/V | 1:V . 2:V65 | 1:I 3:vii°7/V | 2:V . 3:V65 | 1:I 2:I6 | 1:IV . 2:IV6 | . 0:V7 | 0:I .",
    figures: [{ notes: [2, 3, 4] }, { notes: [12, 13, 14] }, { notes: [4, 14, 17] }],
    note: "אחרי כל קפיצה למעלה יורדים בשלושה צעדים: פה♯, מי, רה. אחר כך מי, רה, דו. ומתחת לכל זה, לאט מאוד: רה, דו, סי.",
  },
];
