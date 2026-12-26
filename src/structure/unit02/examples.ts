import type { Peeled, Planted } from "../lesson";

const D = { tonic: "D", sig: 2, meter: [3, 4] as [number, number], bpm: 92, ends: "free" as const };

/** Four ways to leave a note. */
export const ORNAMENTS: Peeled[] = [
  { ...D, label: "עובר", s: "q D5 C#5 B4 | h. A4", a: "h. F#4 | F#4", b: "h. D3 | D3", deep: { s: "0 1 1 | 0", b: "0 | 1" }, roots: "0:I . . .", note: "רה ולה שייכים לאקורד. דו♯ וסי הם המדרגות שביניהם." },
  { ...D, label: "שכן", s: "h A4 q B4 | h. A4", a: "h. F#4 | F#4", b: "h. D3 | D3", deep: { s: "0 1 | 0", b: "0 | 1" }, roots: "0:I . .", note: "צעד אחד החוצה, וחזרה לאותו צליל. אפשר למעלה, ואפשר למטה." },
  { ...D, label: "שכן חלקי", s: "h A4 q E5 | h. D5", a: "h. F#4 | F#4", b: "h. D3 | D3", deep: { s: "0 1 | 0", b: "0 | 1" }, roots: "0:I . .", note: "מי קפץ מרחוק, אבל נחת על רה בצעד. מספיק צד אחד של צעד כדי לשמוע שכן." },
  { ...D, label: "קפיצה באקורד", s: "q A4 D5 F#5 | h. A5", a: "h. F#4 | F#4", b: "h. D3 | D3", deep: { s: "0 1 1 | 0", b: "0 | 1" }, roots: "0:I . . .", note: "כל הצלילים מתוך אקורד אחד. המנגינה זזה הרבה, ההרמוניה לא זזה." },
];

/** Tunes and the lines inside them. */
export const TUNES: Peeled[] = [
  {
    label: "שיר ילדים", credit: "Ah! vous dirai-je, maman, מנגינה עממית", start: 0, tonic: "C", meter: [4, 4], bpm: 100,
    s: "q C5 C5 G5 G5 | A5 A5 h G5 | q F5 F5 E5 E5 | D5 D5 h C5", a: "h E4+G4 C5 | C5+F5 C5+E5 | A4+C5 G4+C5 | q A4 B4 h E4+G4", b: "h C3 E3 | F3 C3 | F3 C3 | q F3 G3 h C3",
    deep: { s: "1 2 0 1 | 2 3 1 | 0 1 0 1 | 0 1 0", b: "0 3 | 2 1 | 2 1 | 1 0 0" }, roots: "0:I . 3:I6 . | 2:IV . 1:I | 2:IV . 1:I . | 1:ii6 0:V 0:I",
    note: "המנגינה קופצת לסול, ומשם יורדת הביתה בחמש מדרגות: סול, פה, מי, רה, דו. לה הוא השכן של סול.",
  },
  {
    label: "מנואט", credit: "כריסטיאן פצולד, מנואט בסול מז'ור, שמונה התיבות הראשונות", start: 0, ends: "open", tonic: "G", sig: 1, meter: [3, 4], bpm: 116, excerpt: true,
    s: "q D5 e G4 A4 B4 C5 | q D5 G4 G4 | E5 e C5 D5 E5 F#5 | q G5 G4 G4 | C5 e D5 C5 B4 A4 | q B4 e C5 B4 A4 G4 | q F#4 e G4 A4 B4 G4 | h. A4",
    b: "h G3+B3+D4 q A3 | h. B3 | C4 | B3 | A3 | G3 | q D4 B3 G3 | D4 e D3 C4 B3 A3",
    deep: { s: "0 2 3 3 3 | 1 3 4 | 2 3 4 4 4 | 2 3 4 | 0 2 1 2 2 | 0 2 1 2 2 | 1 2 2 1 2 | 0", b: "0 2 | 1 | 2 | 1 | 2 | 1 | 2 2 2 | 0 1 2 2 2" },
    roots: "0:I . . . . | 1:I6 . . | 2:IV . . . . | 1:I6 . . | 2:vii°6 . . . . | 1:I . . . . | 2:V 2:I6 . 2:I . | 0:V . . . .",
    note: "ארבע תיבות המנגינה רצה סביב רה, ורה נשאר. אחר כך היא יורדת: דו, סי, לה. המשפט נעצר על הדומיננטה.",
  },
];

export const STAYS: Peeled[] = [
  {
    label: "הצליל שלא עזב", start: 1, tonic: "G", sig: 1, meter: [4, 4], bpm: 88,
    s: "q B4 C5 B4 A4 | B4 D5 C5 B4 | A4 C5 B4 A4 | w G4", a: "w D4 | h D4 E4 | w F#4 | D4", b: "w G3 | h G3 C3 | w D3 | G2",
    deep: { s: "0 2 1 2 | 1 2 3 1 | 0 2 2 1 | 0", b: "0 | 1 1 | 0 | 0" }, roots: "0:I . . . | 1:I . 2:IV . | 0:V . . . | 0:I",
    note: "שתי תיבות שלמות, וסי עדיין בתוקף. גם כשהוא לא מתנגן, האוזן מחזיקה אותו עד שלה מחליף אותו.",
  },
];

export const FIVE: Planted[] = [
  { label: "פה מז'ור", tonic: "F", sig: -1, meter: [4, 4], bpm: 84, s: "h C5 Bb4 | A4 G4 | w F4", a: "h A4 F4 | F4 E4 | w C4", b: "h F3 Bb2 | F3 C3 | w F2", roots: "0:I 0:IV 0:I 0:V 0:I", note: "חמש מדרגות יורדות. נסו קודם שכנים בלבד, ואחר כך קפיצה שממלאים בצלילים עוברים." },
  { label: "לה מינור", tonic: "A", mode: "minor", meter: [4, 4], bpm: 76, s: "h E5 D5 | C5 B4 | w A4", a: "h A4 F4 | E4 G#4 | w E4", b: "h A2 D3 | A2 E3 | w A2", roots: "0:i 0:iv 0:i 0:V 0:i", note: "אותו קו במינור." },
];
