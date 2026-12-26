import type { Peeled, Planted } from "../lesson";

/** Three phrases that begin the same way. */
export const WAYS: Peeled[] = [
  {
    label: "נשארים בבית", start: 0, ends: "free", tonic: "C", meter: [4, 4], bpm: 76,
    s: "q E5 D5 C5 D5 | w E5", a: "q G4 F4 G4 F4 | w G4", t: "q C4 B3 C4 B3 | w C4", b: "q C3 D3 E3 D3 | w C3",
    deep: { s: "0 2 1 2 | 0", b: "0 2 1 2 | 0" }, roots: "0:I 2:vii°6 1:I6 2:vii°6 0:I",
    note: "חמישה אקורדים, ותנועה אחת: יצאנו מהבית וחזרנו אליו. השכבה הראשונה כמעט ריקה, כי לא הגענו לשום מקום חדש.",
  },
  {
    label: "יוצאים ונעצרים", start: 0, ends: "open", tonic: "C", meter: [4, 4], bpm: 76,
    s: "h E5 q F5 E5 | w D5", a: "h G4 q A4 G4 | w G4", t: "h C4 q C4 C4 | w B3", b: "h C3 q F3 C3 | w G2",
    deep: { s: "0 2 1 | 0", b: "0 2 1 | 0" }, roots: "0:I 2:IV 1:I 0:V",
    note: "הפעם יש כיוון: מהבית אל הדומיננטה. מי יורד לרה, והמשפט מחכה להמשך.",
  },
  {
    label: "יוצאים ומגיעים", start: 0, tonic: "C", meter: [4, 4], bpm: 76,
    s: "q E5 D5 E5 F5 | h D5 C5", a: "q G4 G4 G4 A4 | h B4 G4", t: "q C4 G3 G3 D4 | h D4 E4", b: "q C3 B2 C3 F3 | h G3 C3",
    deep: { s: "0 2 1 2 | 0 0", b: "0 2 1 1 | 0 0" }, roots: "0:I 2:V6 1:I 1:ii6 0:V 0:I",
    note: "מי, רה, דו: המנגינה ירדה הביתה, והבס עשה את הדרך שלו. זה השלד שנפגוש שוב ושוב.",
  },
];

/** One chord of G, and three jobs. */
export const JOBS: Peeled[] = [
  {
    label: "שכן", start: 1, ends: "free", tonic: "C", meter: [3, 4], bpm: 88,
    s: "h E5 q D5 | h. E5", a: "h G4 q G4 | h. G4", t: "h C4 q D4 | h. C4", b: "h C3 q B2 | h. C3",
    deep: { s: "0 1 | 0", b: "0 1 | 0" }, roots: "0:I 1:V6 0:I",
    note: "שני הקולות החיצוניים יוצאים צעד אחד וחוזרים. אקורד סול כאן הוא קישוט של דו.",
  },
  {
    label: "עובר", start: 1, ends: "free", tonic: "C", meter: [3, 4], bpm: 88,
    s: "h C5 q D5 | h. E5", a: "h G4 q F4+G4 | h. G4", t: "h E4 q B3 | h. C4", b: "h E3 q D3 | h. C3",
    deep: { s: "0 1 | 0", b: "0 1 | 0" }, roots: "0:I6 1:V43 0:I",
    note: "עכשיו הוא גשר: הבס הולך מי, רה, דו והמנגינה דו, רה, מי. האקורד ממלא את המקום שביניהם.",
  },
  {
    label: "יעד", start: 1, tonic: "C", meter: [3, 4], bpm: 88,
    s: "q E5 F5 E5 | h D5 q D5 | h. C5", a: "q G4 A4 G4 | h G4 q F4 | h. E4", t: "q C4 C4 C4 | h B3 q B3 | h. C4", b: "q C3 F3 C3 | h. G3 | C3",
    deep: { s: "0 1 1 | 0 1 | 0", b: "0 1 1 | 0 | 0" }, roots: "0:I 1:IV 1:I 0:V . 0:I",
    note: "כאן הוא לא מקשט אף אחד. כל המשפט הלך אליו, ורק ממנו אפשר לחזור הביתה.",
  },
];

/** The same skeleton, twice dressed. */
export const DRESSED: Peeled[] = [
  {
    label: "פשוט", tonic: "G", sig: 1, meter: [3, 4], bpm: 96,
    s: "q B4 C5 B4 | A4 B4 A4 | h. G4", a: "h. D4 | h D4 q C4 | h. B3", b: "h. G3 | h D3 q F#3 | h. G3",
    deep: { s: "0 1 1 | 0 1 1 | 0", b: "0 | 0 1 | 0" }, roots: "0:I . . 0:V . 1:V65 0:I",
    note: "כל תיבה היא צליל אחד ושכן. מה נשאר אחרי שמורידים את השכנים?",
  },
  {
    label: "מקושט", tonic: "G", sig: 1, meter: [3, 4], bpm: 96,
    s: "e B4 D5 C5 B4 A4 B4 | e A4 B4 C5 B4 A4 F#4 | h. G4", a: "h. D4 | h D4 q C4 | h. B3", b: "h. G3 | h D3 q D3 | h. G3",
    deep: { s: "0 1 2 1 2 1 | 0 2 1 2 1 1 | 0", b: "0 | 0 1 | 0" }, roots: "0:I . . . . . 0:V . . . 1:V7 . 0:I",
    note: "הרבה יותר צלילים, אותו שלד. האוזן שומעת סי, לה, סול בשני המקרים.",
  },
];

export const FIRST: Planted[] = [
  { label: "דו מז'ור", tonic: "C", meter: [4, 4], bpm: 84, s: "h E5 E5 | D5 D5 | w C5", a: "w G4 | h A4 B4 | w G4", b: "w C3 | h F3 G3 | w C3", roots: "0:I . 1:ii6 0:V 0:I", ends: "free", note: "שלושה צלילים שיורדים הביתה. הקישו על צליל, ובחרו מה יקרה אחריו." },
  { label: "רה מינור", tonic: "D", sig: -1, mode: "minor", meter: [3, 4], bpm: 84, s: "h. F5 | E5 | D5", a: "h. A4 | A4 | F4", b: "h. D3 | A2 | D3", roots: "0:i 0:V 0:i", note: "אותו רעיון במינור, במשקל של שלוש." },
];
