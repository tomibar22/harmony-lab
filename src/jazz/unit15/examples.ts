import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 84 };
const SW = { meter: [4, 4] as [number, number], bpm: 116, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];

export const CLOSE: Example[] = [
  { label: "אקורד לכל צליל", ...C, s: "q G3+A3+C4+E4 G#3+B3+D4+F4 A3+C4+E4+G4 B3+D4+F4+G#4 | w C4+E4+G4+A4", b: "w C3 | C3", changes: "C6 Bdim7 C6 Bdim7 | C6", is: [{ rule: "drop", how: "close", voices: TOP }, { rule: "slide", tonic: "C", scale: "sixthDim", voices: TOP }], note: "צלילי האקורד במנגינה, מי, סול ולה, מקבלים C6. פה וסול♯ מקבלים מוקטן. בלי יוצאים מן הכלל." },
  { label: "משפט", ...SW, s: "q G3+A3+C4+E4 G#3+B3+D4+F4 A3+C4+E4+G4 C4+E4+G4+A4 | E4+G4+A4+C5 D4+F4+G#4+B4 h C4+E4+G4+A4", b: "w C3 | C3", changes: "C6 | .", is: [{ rule: "drop", how: "close", voices: TOP }, { rule: "scale", tonic: "C", scale: "sixthDim", voices: TOP }], note: "מנגינה פשוטה, וכל צליל שלה מגיע עם ארבעה קולות. היד זזה כמו גוש אחד." },
];

export const DROP: Example[] = [
  { label: "צפוף", ...C, s: "q E4+G4+A4+C5 D4+F4+G#4+B4 C4+E4+G4+A4 D4+F4+G#4+B4 | w E4+G4+A4+C5", b: "w C2 | C2", changes: "C6 Bdim7 C6 Bdim7 | C6", is: [{ rule: "drop", how: "close", voices: TOP }], note: "נקודת המוצא: ארבעה קולות בתוך אוקטבה." },
  { label: "drop 2", ...C, s: "q E4+G4+C5 D4+F4+B4 C4+E4+A4 D4+F4+B4 | w E4+G4+C5", b: "q A3 G#3 G3 G#3 | w A3", changes: "C6 Bdim7 C6 Bdim7 | C6", is: [{ rule: "drop", how: "drop2" }], note: "הקול השני מלמעלה ירד אוקטבה, ליד שמאל. זה כל הסוד. המנגינה זהה, והצליל רחב ושקט יותר." },
];

export const PASS: Example[] = [
  { label: "המוקטן של V", ...C, s: "q A3+C4+E4+G4 G#3+B3+D4+F4 h G3+A3+C4+E4", b: "w C3", changes: "C6", mark: [1], markIn: "s", is: [{ rule: "drop", how: "close", voices: TOP }, { rule: "fits", to: "C6 Bdim7 C6", loose: true, voices: TOP }], note: "פה עובר בין סול למי. הוא מקבל B°7, המוקטן שמוביל לדו." },
  { label: "המוקטן של V של V", ...C, s: "q A3+C4+E4+G4 A3+C4+Eb4+F#4 h A3+C4+E4+G4", b: "w C3", changes: "C6", mark: [1], markIn: "s", is: [{ rule: "drop", how: "close", voices: TOP }, { rule: "fits", to: "C6 F#dim7 C6", loose: true, voices: TOP }], note: "פה♯ לא נמצא בסולם. לצלילים כרומטיים יש מוקטן אחר: F♯°7, זה שמוביל ל־V. כאן שני קולות יורדים בחצי טון, וחוזרים." },
];

export const TUNE: Example[] = [
  { label: "המנגינה", ...SW, s: "q E4 F4 G4 A4 | A4 F4 e B4 A4 G4 F4 | w E4", b: "w C3+G3 | h D3+C4 G2+F3 | w C3+G3", changes: "C6 | Dm7 G7 | C6", is: [{ rule: "inside", voices: TOP }], note: "שלוש תיבות מקוריות, קודם לבד." },
  { label: "אקורדי בלוק", ...SW, s: "q G3+A3+C4+E4 G#3+B3+D4+F4 A3+C4+E4+G4 C4+E4+G4+A4 | C4+D4+F4+A4 A3+C4+D4+F4 e D4+F4+A4+B4 B3+D4+F4+A4 Bb3+C#4+E4+G4 A3+B3+D4+F4 | w G3+A3+C4+E4", b: "w C2 | h D2 G2 | w C2", changes: "C6 | Dm7 G7 | C6", is: [{ rule: "drop", how: "close", voices: TOP }, { rule: "scale", tonic: "F", scale: "sixthDim", voices: TOP, cols: [4, 5] }, { rule: "scale", tonic: "D", scale: "minorSixthDim", voices: TOP, cols: [6, 7, 8, 9] }], note: "כל אקורד משתמש בסקסטה שלו: C6 לבית, F6 ל־Dm7, ו־Dm6 ל־G7. צליל אחד במנגינה, סול בתיבה השנייה, קיבל מוקטן." },
];
