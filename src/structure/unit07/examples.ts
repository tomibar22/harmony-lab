import type { Peeled, Planted } from "../lesson";

/** Dominants that close, and dominants that only seem to. */
export const TWO: Peeled[] = [
  {
    label: "קטנה וגדולה", start: 0, tonic: "F", sig: -1, meter: [4, 4], bpm: 80,
    s: "q A4 G4 F4 A4 | Bb4 A4 h G4 | w F4", a: "q F4 E4 C4 F4 | F4 F4 h E4 | w C4", t: "q C4 C4 A3 A3 | D4 C4 h Bb3 | w A3", b: "q F3 C3 F3 D3 | Bb2 C3 h C3 | w F2",
    deep: { s: "0 2 1 1 | 2 1 0 | 0", b: "0 2 1 1 | 1 0 1 | 0" }, roots: "0:I 2:V 1:I 1:vi | 1:IV 1:I64 0:V7 | 0:I",
    note: "כבר בפעמה השלישית היה לנו לה, סול, פה מעל I, V, I. זו קדנצה קטנה בתוך הבית. הגדולה, עם אותם צלילים בדיוק, תופסת את כל המשפט.",
  },
  {
    label: "הבטחה וקיום", start: 1, tonic: "G", sig: -2, meter: [4, 4], bpm: 76,
    s: "q Bb4 C5 Bb4 A4 | G4 C5 Bb4 A4 | w G4", a: "q G4 G4 G4 F#4 | G4 Eb4 G4 F#4 | w D4", t: "q D4 Eb4 D4 D4 | Bb3 A3 Bb3 D4 | w Bb3", b: "q G3 C3 D3 D3 | Eb3 C3 D3 D3 | w G2",
    deep: { s: "0 2 1 1 | 1 2 1 0 | 0", b: "0 2 1 1 | 1 2 0 1 | 0" }, roots: "0:i 2:iv 1:i64 1:V | 1:VI 2:ii°6 1:i64 0:V | 0:i",
    note: "הדומיננטה הראשונה הבטיחה בית, וקיבלנו VI. השנייה חוזרת על ההבטחה ומקיימת. בשלד נשארת רק השנייה.",
  },
  {
    label: "עצירה באמצע", start: 0, ends: "open", tonic: "C", meter: [4, 4], bpm: 84,
    s: "q E5 G5 F5 E5 | w D5", a: "q C5 E5 D5 C5 | w B4", b: "q C3 C4 F3 G3 | w G3",
    deep: { s: "0 1 2 1 | 0", b: "0 1 1 1 | 0" }, roots: "0:I 1:I 1:ii6 1:I64 | 0:V",
    note: "חצי קדנצה. השלד נעצר על 2 מעל V, ומחכה להמשך.",
  },
];

/** A question by Bach. */
export const BACH: Peeled[] = [
  {
    label: "באך", credit: "י. ס. באך, כורל BWV 139/6, המשפט הראשון", start: 1, ends: "open", tonic: "E", sig: 4, meter: [4, 4], bpm: 72, excerpt: true, fermatas: [10],
    s: "e E4 F#4 | q G#4 A4 B4 B4 | q A4 G#4 F#4", a: "q B3 | q E4 e E4 D#4 q E4 E4 | q B3 e B3 C#4 q D#4", t: "e G#3 A3 | q B3 A3 G#3 G#3 | q F#3 e G#3 A3 q B3", b: "q E2 | q E3 F#3 G#3 C#3 | q D#3 E3 B2",
    deep: { s: "1 1 | 1 1 0 1 | 0 0 0", b: "0 | 1 2 1 1 | 2 1 0" }, roots: "0:I . | 1:I 2:vii°6 . 1:I6 1:vi7 | 2:V65 1:I . 0:V",
    note: "המנגינה מטפסת מ־1 אל 5, ואז יורדת 5, 4, 3, 2 ונעצרת. שני אקורדי V, ורק האחרון הוא תחנה.",
  },
];

export const PLANT: Planted[] = [
  { label: "רה מז'ור", tonic: "D", sig: 2, meter: [4, 4], bpm: 80, s: "h F#5 E5 | D5 F#5 | E5 E5 | w D5", a: "h A4 C#5 | A4 D5 | B4 C#5 | w A4", b: "h D3 A2 | D3 B2 | G2 A2 | w D3", roots: "0:I 0:V 0:I 0:vi 0:ii6 0:V 0:I", ends: "free", note: "שתי קדנצות. נסו לקשט כך שהראשונה תישמע כמו פסיק, והשנייה כמו נקודה." },
];
