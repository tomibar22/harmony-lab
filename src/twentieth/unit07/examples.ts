import type { Chord, Example } from "../lesson";

export const ELEVENS: Chord[] = [
  { label: "מתנגש", notes: "C3 G3 Bb3 D4 E4 F4", note: "הטרצה מי ו־11, פה, במרחק חצי טון. אפשר, אבל שני הצלילים נלחמים על אותו מקום." },
  { label: "בלי טרצה", notes: "C3 G3 Bb3 D4 F4", note: "מי ירד, והאקורד נרגע. עכשיו הוא מתנדנד בין דו לסי♭." },
  { label: "11 מוגבהת", notes: "C3 G3 E4 Bb4 D5 F#5", note: "מעל משולש מז'ורי נוח להגביה את 11. פה♯ רחוק ממי, והצליל זוהר." },
  { label: "מינורי", notes: "C3 G3 Eb4 Bb4 D5 F5", note: "כשהטרצה קטנה אין התנגשות: מי♭ ופה במרחק טון." },
];
export const THIRTEENS: Chord[] = [
  { label: "כל השבעה", notes: "C3 G3 E4 B4 D5 F#5 A5", note: "כל צלילי הסולם בבת אחת. שלושה משולשים שלובים: דו, סול ורה." },
  { label: "חמישה", notes: "C3 Bb3 E4 A4 D5", note: "שורש, ספטימה, טרצה, 13 ונונה. זה מספיק כדי לשמוע אקורד 13." },
  { label: "ארבעה", notes: "C3 Bb3 E4 A4", note: "השלד: ספטימה, טרצה ו־13 מעל השורש." },
];

export const MOVES: Example[] = [
  { label: "ממלא לריק", meter: [4, 4], s: "h E4+B4+D5+F#5+A5 E4+Bb4+D5+G5 | F4+A4+D5 E4+G4+C5 | w G4+D5", b: "h C3+G3 C3+G3 | D3 C3 | w G2", bpm: 56, is: [{ rule: "kinds", are: ["thirteenth", "ninth", "m", "M", "fifth"] }, { rule: "curve", shape: "down", cols: [0, 1, 3, 4] }], note: "שבעה צלילים, חמישה, שלושה, ובסוף קווינטה אחת. הצפיפות עצמה יוצרת כיוון." },
  { label: "שניים נשארים", meter: [4, 4], s: "h E4+B4+D5+F#5 C4+G4+B4+D5 | E4+G4+B4+D5 F#4+A4+B4+D5 | w E4+B4+D5", b: "h C3+G3 A2+E3 | F2+C3+A3 E3+G3 | w C3+G3", bpm: 56, is: [{ rule: "hold", notes: "B D" }, { rule: "kinds", are: ["eleventh", "eleventh", "thirteenth", "eleventh", "ninth"] }], note: "סי ורה לא זזים. כל השאר מתחלף סביבם, והבס יורד." },
  { label: "ידיים הפוכות", meter: [4, 4], s: "h B3+D4+G4 C4+E4+A4 | D4+G4+Bb4 E4+A4+C5 | w E4+G4+B4", b: "h C3+G3 Bb2+F3 | Ab2+Eb3 G2+D3 | w C3+G3", bpm: 60, is: [{ rule: "contrary" }], note: "למטה קווינטות, למעלה משולשים פשוטים. יחד אלה אקורדי 9, 11 ו־13 עם השמטות, וקל לנגן אותם." },
];

export const BEYOND: Example[] = [
  { label: "שמונה צלילים", meter: [4, 4], s: "h - e D4 F#4 A4 C#5 | w D4+F#4+A4+C#5", b: "e C3 E3 G3 B3 h B3 | w C3+E3+G3+B3", bpm: 84, is: [{ rule: "count", n: 8, cols: [8] }, { rule: "chords", are: ["thirds"], cols: [8] }], note: "אחרי 13 הטרצה הבאה היא דו♯. חזרנו לשורש, והפעם מוגבה: אקורד 15." },
  { label: "שנים־עשר", meter: [4, 4], s: "h. - e - C#4 | e F4 Ab4 B4 Eb5 h - | w C#4+F4+Ab4+B4+Eb5", b: "e C2 E2 G2 Bb2 D3 F#3 A3 - | w - | w C2+E2+G2+Bb2+D3+F#3+A3", bpm: 84, is: [{ rule: "once", cols: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }, { rule: "count", n: 12, cols: [13] }], note: "כל שנים־עשר הצלילים, רק בטרצות. אף צליל לא חוזר, ואי אפשר להוסיף עוד אחד." },
];

export const PRELUDE: Example[] = [
  { label: "חמש תיבות", meter: [3, 4], s: "q D5 F#5 G5 | h B4 q D5 | B4 D5 E5 | h E5 q C5 | h. D5", a: "h. E4+B4 | C4+G4 | E4+A4 | F4+B4 | E4+G4", b: "h. C3+G3 | A2+E3 | F2+C3 | G2+D3 | C3+G3", bpm: 92, is: [{ rule: "close", notes: "C E G D" }], note: "המנגינה עומדת כמעט תמיד על 9, 11 או 13. היא מסתיימת על הנונה, ולא יורדת לשורש." },
];
