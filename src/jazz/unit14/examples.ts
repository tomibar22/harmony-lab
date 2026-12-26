import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 72 };
const SW = { meter: [4, 4] as [number, number], bpm: 116, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const F6 = { tonic: "F", scale: "sixthDim" as const, voices: TOP };

export const SAME: Example[] = [
  { label: "C6 ו־Am7", ...C, s: "h C4+E4+G4+A4 C4+E4+G4+A4", b: "h C3 A2", changes: "C6 Am7", is: [{ rule: "fits" }], note: "אותם ארבעה צלילים. רק הבס אומר אם זה מז'ור או מינור. לכן Am7 הוא C6, וכל m7 הוא הסקסטה של הטרצה שלו." },
  { label: "Cm6, ארבעה בסים", ...C, s: "h C4+Eb4+G4+A4 C4+Eb4+G4+A4 | C4+Eb4+G4+A4 C4+Eb4+G4+A4", b: "h C3 A2 | F2 B2", changes: "Cm6 Am7b5 | F9 B7alt", is: [{ rule: "fits" }], note: "Cm6 הוא גם Am7♭5, גם F9, וגם B7alt. אקורד אחד ביד, וארבעה שמות על הדף." },
];

export const ROAD: Example[] = [
  { label: "במז'ור", ...C, s: "h F4+A4+C5+D5 F4+Ab4+B4+Eb5 | w E4+G4+B4+D5", b: "h D3 G2 | w C3", changes: "Dm7 G7alt | Cmaj9", is: [{ rule: "fits" }, { rule: "smooth", max: 2, voices: TOP }], note: "F6, אחר כך A♭m6, אחר כך G6. שלוש סקסטות. A♭m6 יושב חצי טון מעל סול, ומביא את כל הצבעים של alt." },
  { label: "במינור", ...C, sig: -3, s: "h F4+Ab4+C5+D5 F4+Ab4+B4+Eb5 | w Eb4+G4+A4+C5", b: "h D3 G2 | w C3", changes: "Dm7b5 G7alt | Cm6", is: [{ rule: "fits" }, { rule: "smooth", max: 3, voices: TOP }], note: "Fm6, ‏A♭m6, ‏Cm6. כל המהלך הוא סוג אחד של אקורד, משלושה שורשים." },
];

export const WALK: Example[] = [
  { label: "אקורד שעומד", ...SW, s: "w A3+C4+D4+F4 | A3+C4+D4+F4", b: "w D2+A2 | D2+A2", changes: "Dm7 | .", is: [{ rule: "fits" }], note: "שתי תיבות של Dm7. זה מה שכתוב, וזה מה שלא חייבים לנגן." },
  { label: "אקורד שזז", ...SW, s: "q. A3+C4+D4+F4 e Bb3+Db4+E4+G4 q C4+D4+F4+A4 Bb3+Db4+E4+G4 | q. A3+C4+D4+F4 e Bb3+Db4+E4+G4 h C4+D4+F4+A4", b: "w D2+A2 | D2+A2", changes: "Dm7 | .", is: [{ rule: "slide", ...F6 }], note: "אותן שתי תיבות בתוך הסולם של F6. האקורדים המוקטנים קצרים, ואקורדי הבית ארוכים. אף אחד לא יגיד שזה לא Dm7." },
];

export const BORROW: Example[] = [
  { label: "מלמעלה", ...C, s: "q C4+D4+F4+Bb4 C4+D4+F4+A4 C4+D4+G4+A4 C4+D4+F4+A4 | C4+E4+F4+A4 C4+D4+F4+A4 h C4+D4+F4+A4", b: "w D2+A2 | D2+A2", changes: "Dm7 | .", mark: [0, 2, 4], markIn: "s", is: [{ rule: "scale", ...F6 }, { rule: "count", n: 4, voices: TOP }], note: "בכל פעם קול אחר מאחר: סי♭ יורד ללה, סול יורד לפה, מי יורד לרה. שלושה קולות של הבית ואחד של המוקטן." },
  { label: "מלמטה", ...C, s: "q C4+D4+E4+A4 C4+D4+F4+A4 C4+D4+F4+G4 C4+D4+F4+A4 | B3+D4+F4+A4 C4+D4+F4+A4 h C4+D4+F4+A4", b: "w D2+A2 | D2+A2", changes: "Dm7 | .", mark: [0, 2, 4], markIn: "s", is: [{ rule: "scale", tonic: "D", scale: "dorian", voices: TOP }], note: "אפשר גם לעלות אל הבית. כאן השכנים באים מהסולם הרגיל, והצבע רך יותר." },
];
