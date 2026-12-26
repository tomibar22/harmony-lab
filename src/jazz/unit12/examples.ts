import type { Example } from "../lesson";

const SW = { meter: [4, 4] as [number, number], bpm: 120, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const V = { b: "w G2+F3+B3 | G2+F3+B3", changes: "G7 | ." };
const ON = [{ rule: "lands" as const, tones: "1 3 5 7", voices: TOP }];
const BEATS = [0, 2, 4, 6, 8];

export const PROBLEM: Example[] = [
  { label: "בלי תוספת", ...SW, ...V, s: "e G5 F5 E5 D5 C5 B4 A4 G4 | w F4", mark: [2, 4, 6], markIn: "s", is: ON, breaks: "lands", note: "על הפעמות נופלים סול, מי, דו ולה. שלושה מהם לא שייכים ל־G7, וצלילי האקורד עצמם נופלים בין הפעמות." },
  { label: "עם חצי טון אחד", ...SW, ...V, s: "e G5 F#5 F5 E5 D5 C5 B4 A4 | w G4", mark: BEATS, markIn: "s", is: ON, note: "פה♯ אחד בין סול לפה, ופתאום על הפעמות יש סול, פה, רה, סי ושוב סול. האקורד נשמע מתוך הקו." },
];

export const ODD: Example[] = [
  { label: "מ־3", ...SW, ...V, s: "e B4 A4 G4 F#4 F4 E4 D4 C4 | w B3", mark: BEATS, markIn: "s", is: ON, note: "מתחילים מהטרצה. חצי הטון נשאר באותו מקום, בין השורש לספטימה." },
  { label: "מ־5", ...SW, ...V, s: "e D5 C5 B4 A4 G4 F#4 F4 E4 | w D4", mark: BEATS, markIn: "s", is: ON, note: "ומהקווינטה. שוב פה♯, ושוב הכול במקום." },
  { label: "מ־7", ...SW, ...V, s: "e F5 E5 D5 C5 B4 A4 G4 F#4 | w F4", mark: BEATS, markIn: "s", is: ON, note: "מהספטימה. הפעם חצי הטון מגיע ממש בסוף." },
  { label: "שלושה", ...SW, ...V, s: "e D5 C5 B4 Bb4 A4 Ab4 G4 F#4 | w F4", is: [{ rule: "lands", tones: "1 3 5 7 9", voices: TOP }], note: "אפשר גם שלושה: בין 3 ל־2, בין 2 ל־1, ובין 1 ל־7. הקו יורד לאט יותר ונשמע מתפתל." },
];

export const EVEN: Example[] = [
  { label: "מ־2", ...SW, ...V, s: "e A5 G5 F5 E5 D5 C5 B4 A4 | w G4", is: [{ rule: "lands", tones: "1 3 5 7 9", voices: TOP }, { rule: "inside", voices: TOP }], note: "מתחילים מ־9, ולא מוסיפים כלום. על הפעמות: 9, ‏7, ‏5, ‏3, ובתיבה הבאה השורש." },
  { label: "מ־4", ...SW, ...V, s: "e C5 B4 A4 G4 F4 E4 D4 C4 | w B3", is: [{ rule: "inside", voices: TOP }, { rule: "lands", tones: "1 3 5 7", voices: TOP, cols: [4, 6, 8] }], note: "4 על הפעמה הראשונה, ובכל זאת בלי תוספת. מהפעמה השלישית הכול מסתדר." },
  { label: "מ־4, עם שניים", ...SW, ...V, s: "e C5 B4 A4 Ab4 G4 F#4 F4 E4 | w D4", is: [{ rule: "lands", tones: "1 3 5 7", voices: TOP, cols: [4, 6, 8] }], note: "גם שני חצאי טונים עובדים, בין 2 ל־1 ובין 1 ל־7. מספר זוגי של תוספות לא משנה את הסדר." },
];

export const MAJOR: Example[] = [
  { label: "על דו מז'ור", ...SW, s: "e C5 B4 A4 G#4 G4 F4 E4 D4 | w C4", b: "w C3+E3+A3 | C3+E3+A3", changes: "C6 | .", mark: BEATS, markIn: "s", is: [{ rule: "lands", tones: "1 3 5 6", voices: TOP }], note: "באקורד הבית אין ספטימה קטנה, ולכן חצי הטון עובר למקום אחר: בין 6 ל־5. זכרו את סול♯ הזה, הוא יחזור ביחידה הבאה." },
];

export const ENTRY: Example[] = [
  { label: "ארפג' וירידה", ...SW, s: "e D4 F4 A4 C5 B4 A4 G4 F#4 | F4 E4 D4 C4 B3 D4 F4 A4 | w G4", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+A3", changes: "Dm7 | G7 | C6", is: [{ rule: "lands", tones: "1 3 5 7", voices: TOP, cols: [8, 10, 12, 14, 16] }], note: "עולים בארפג' של Dm7 ויורדים בסולם של G7. חצי הטון מכניס את פה בדיוק לתחילת התיבה השנייה." },
  { label: "טריולה בהתחלה", ...SW, s: "3e G4 B4 D5 e F5 E5 D5 C5 B4 A4 | G4 F#4 F4 E4 D4 C4 B3 A3 | w G3", b: "w G2+F3+B3 | G2+F3+B3 | C3+E3", changes: "G7 | . | C6", is: [{ rule: "lands", tones: "1 3 5 7", voices: TOP }], note: "הארפג' נכנס כולו לפעמה אחת. מכאן ואילך שתי תיבות של ירידה, וכל הפעמות נקיות." },
];
