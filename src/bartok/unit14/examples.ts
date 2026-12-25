import type { Example } from "../lesson";

const TEN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const CIRCLE: Example[] = [
  { label: "סביב צליל", meter: [4, 4], s: "e D5 C#5 D5 Eb5 D5 C#5 B4 C#5 | D5 Eb5 F5 Eb5 h D5", b: "w D3+A3 | D3+A3", bpm: 92, is: [{ rule: "leap", max: 2, voices: ["s"] }], note: "המנגינה עוטפת את רה מלמעלה ומלמטה, ולא מתרחקת ממנו ביותר משלושה חצאי טונים." },
  { label: "מניפה נפתחת", meter: [4, 4], s: "q D5 Eb5 C#5 E5 | C5 F5 B4 F#5 | Bb4 G5 h D5", bpm: 116, is: [{ rule: "widen", how: "wider", cols: TEN }], note: "כל צעד גדול מקודמו בחצי טון: 1, 2, 3 ועד 9. המרכז נשאר רה, גם כשלא מנגנים אותו." },
  { label: "מניפה נסגרת", meter: [4, 4], s: "q G5 Bb4 F#5 B4 | F5 C5 E5 C#5 | Eb5 D5 h D5", bpm: 116, is: [{ rule: "widen", how: "narrower", cols: TEN }], note: "אותו דבר לאחור. הקצוות מתקרבים, והאוזן מנחשת את הסוף הרבה לפני שהוא מגיע." },
];

export const LINE: Example[] = [
  { label: "שאלה ותשובה", meter: [2, 4], s: "q C5 D5 | e E5 G5 q E5 | q D5 A4 | h D5 | q C5 D5 | e E5 G5 q A5 | q G5 D5 | h C5", b: "h C3+G3 | C3+G3 | F2+C3 | G2+D3 | C3+G3 | F2+C3 | G2+B2 | C3+G3", bpm: 104, is: [{ rule: "scale", tonic: "C", scale: "ionian" }, { rule: "close", notes: "C G" }], note: "2 תיבות ועוד 2, ואז 4 מול 4. החצי הראשון נעצר באוויר, והשני עונה לו. זו הצורה הנפוצה ביותר בשירים ובריקודים." },
  { label: "קו שעולה", meter: [4, 4], s: "q C4 D4 E4 G4 | F#4 G4 A4 C5 | Bb4 C5 D5 E5 | w G5", b: "w C3+G3 | C3+G3 | C3+G3 | C3+G3", bpm: 104, is: [{ rule: "scale", tonic: "C", scale: "overtone" }, { rule: "peak", voices: ["s"] }], note: "כאן אין מרכז שחוזרים אליו. הקו יוצא מנקודה אחת ומגיע לאחרת." },
];

export const RE: Example[] = [
  { label: "סולם", meter: [4, 4], s: "q D4 E4 F4 G4 | A4 B4 C5 D5", b: "q D4 C4 B3 A3 | G3 F3 E3 D3", bpm: 92, is: [{ rule: "mirror", axis: "D4" }, { rule: "scale", tonic: "C", scale: "ionian" }], note: "רק קלידים לבנים, ומראה מדויקת סביב רה. הביטו במקלדת: רה הוא באמצע, בין שני קלידים שחורים." },
  { label: "אקורדים", meter: [4, 4], s: "h D4 E4+G4 | F4+A4 G4+C5 | w D5", b: "h D4 A3+C4 | G3+B3 E3+A3 | w D3", bpm: 72, is: [{ rule: "mirror", axis: "D4" }, { rule: "scale", tonic: "C", scale: "ionian" }], note: "האקורדים נפתחים לשני הצדדים באותו קצב. אין כאן בס ומנגינה, אלא מרכז ומעגלים סביבו." },
];
