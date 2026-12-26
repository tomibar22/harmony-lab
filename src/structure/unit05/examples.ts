import type { Peeled, Planted } from "../lesson";

/** Ways to stay on one chord. */
export const HELD: Peeled[] = [
  { label: "חילופי קולות", start: 0, ends: "free", tonic: "G", sig: 1, meter: [3, 4], bpm: 80, s: "h B4 q A4 | h. G4", a: "h D4 q F#4 | h. D4", b: "h G3 q A3 | h. B3", deep: { s: "0 1 | 0", b: "0 1 | 0" }, roots: "0:I 1:vii°6 0:I6", cross: [[0, 2]], note: "סי ירד לסול, וסול עלה לסי. אותם שני צלילים, רק החליפו מקום. לכן זה אותו אקורד." },
  { label: "שכנים", start: 0, ends: "free", tonic: "D", sig: -1, meter: [4, 4], bpm: 76, s: "h F5 q G5 E5 | w F5", a: "h A4+D5 q Bb4+D5 G4+C#5 | w A4+D5", b: "w D3 | D3", deep: { s: "0 1 1 | 0", b: "0 | 0" }, roots: "0:i 1:iv64 . 0:i", note: "שכן מלמעלה, שכן מלמטה, והבס לא זז. שני אקורדים חריפים, ובסוף אנחנו באותו מקום." },
  { label: "גם דומיננטה אפשר למתוח", start: 0, tonic: "D", sig: 2, meter: [3, 4], bpm: 84, s: "h. F#5 | h E5 q F#5 | h E5 q E5 | h. D5", a: "h. A4 | h A4 q A4 | h A4 q G4 | h. F#4", t: "h. D4 | h C#4 q D4 | h C#4 q C#4 | h. D4", b: "h. D3 | h A2 q A2 | h A2 q A2 | h. D3", deep: { s: "0 | 0 2 | 1 1 | 0", b: "0 | 0 1 | 1 1 | 0" }, roots: "0:I | 0:V 1:I64 | 1:V 1:V7 | 0:I", note: "באמצע נשמע אקורד הבית, אבל אנחנו לא בבית. כאן I הוא השכן, ו־V הוא המקום." },
];

/** A scale of eight notes under one chord. */
export const BACH: Peeled[] = [
  {
    label: "באך", credit: "י. ס. באך, כורל BWV 294, המשפט הראשון", start: 0, tonic: "G", sig: 1, meter: [4, 4], bpm: 72, excerpt: true,
    s: "q G4 | q G4 G4 A4 B4 | e C5 B4 q A4 h G4", a: "q D4 | q E4 q. E4 e F#4 q G4 | q. G4 e F#4 h D4", t: "q B3 | q B3 C4 C4 e D4 F4 | q E4 e A3 s D4 C4 h B3", b: "e G3 F#3 | e E3 D3 C3 B2 q A2 G2 | q C3 D3 h G2",
    deep: { s: "1 | 1 1 1 0 | 1 2 0 0", b: "0 2 | 2 2 2 2 2 1 | 1 0 0" }, roots: "0:I . | 2:vi . 2:IV . 2:ii . 1:I . | 1:IV . 0:V . . 0:I",
    note: "הבס יורד מסול עד סול, אוקטבה שלמה, וארבעה אקורדים מתחלפים מעליו. בשכבת השלד זה עדיין I אחד ארוך.",
  },
];

export const LONG: Planted[] = [
  { label: "סול מז'ור", tonic: "G", sig: 1, meter: [4, 4], bpm: 84, s: "w B4 | B4 | h A4 A4 | w G4", a: "w G4 | G4 | h E4 F#4 | w D4", b: "w G3 | B2 | h C3 D3 | w G2", roots: "0:I 0:I6 0:ii6 0:V 0:I", ends: "free", note: "שתי תיבות על I: פעם מצב יסוד, ופעם היפוך. מלאו אותן במנגינה שלא עוזבת את סי." },
  { label: "דו מינור", tonic: "C", sig: -3, mode: "minor", meter: [3, 4], bpm: 84, s: "h. Eb5 | Eb5 | D5 | D5 | C5", a: "h. G4 | C5 | B4 | F4 | Eb4", b: "h. C3 | Eb3 | G3 | G2 | C3", roots: "0:i 0:i6 0:V 0:V7 0:i", ends: "free", note: "שתי תיבות על i, ואז שתיים על V. כל הרמוניה מקבלת זמן לחיות." },
];
