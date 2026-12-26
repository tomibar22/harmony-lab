import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 100 };
const SW = { meter: [4, 4] as [number, number], bpm: 126, swing: true as const, click: true as const, count: true as const };
const IN = [{ rule: "fits" as const, voices: ["b" as const] }, { rule: "inside" as const, voices: ["s" as const] }];
const SAME = [...IN, { rule: "scale" as const, tonic: "C", scale: "melodicMinor" as const }];

export const SCALE: Example[] = [
  { label: "מז'ור", ...C, s: "e C4 D4 E4 F4 G4 A4 B4 C5 | w G4", b: "w C3+E3+B3 | C3+E3+B3", changes: "Cmaj7 | .", is: IN, note: "נקודת המוצא. שימו לב לצליל השלישי." },
  { label: "מינור מלודי", ...C, s: "e C4 D4 Eb4 F4 G4 A4 B4 C5 | w G4", b: "w C3+Eb3+B3 | C3+Eb3+B3", changes: "CmM7 | .", is: SAME, note: "מנמיכים את הטרצה, וזהו. למעלה הוא נשאר בדיוק כמו מז'ור." },
  { label: "גם בירידה", ...C, s: "e C5 B4 A4 G4 F4 Eb4 D4 C4 | w Eb4", b: "w C3+Eb3+B3 | C3+Eb3+B3", changes: "CmM7 | .", is: SAME, note: "במוזיקה קלאסית יורדים לרוב במינור טבעי. בג'אז הסולם זהה בשני הכיוונים, כי הוא משמש אקורד ולא קדנצה." },
];

export const FAMILY: Example[] = [
  { label: "מהשורש", ...C, s: "e C4 D4 Eb4 F4 G4 A4 B4 C5 | w D5", b: "w C3+Eb3+A3 | C3+Eb3+A3", changes: "Cm6 | .", is: SAME, note: "Cm6 או Cm(maj7). האקורד המינורי של סוף השיר: לא זז לשום מקום, ובכל זאת יש בו מסתורין." },
  { label: "מהטרצה", ...C, s: "e Eb4 F4 G4 A4 B4 C5 D5 Eb5 | w D5", b: "w Eb3+G3+D4 | Eb3+G3+D4", changes: "Ebmaj7#5 | .", is: [{ rule: "inside", voices: ["s"] }, { rule: "scale", tonic: "C", scale: "melodicMinor" }], note: "לידי מוגדל: גם הקוורטה וגם הקווינטה מוגבהות. E♭maj7♯5 נדיר, והצליל שלו כמעט זוהר." },
  { label: "מהרביעית", ...C, s: "e F4 G4 A4 B4 C5 D5 Eb5 F5 | w B4", b: "w F2+Eb3+A3 | F2+Eb3+A3", changes: "F7#11 | .", is: [{ rule: "fits", loose: true, voices: ["b"] }, { rule: "inside", voices: ["s"] }, { rule: "scale", tonic: "C", scale: "melodicMinor" }], note: "לידי דומיננטי: דומיננטה בלי צליל זהירות. ברטוק קרא לסולם הזה אקוסטי, ומצא אותו בטבע." },
  { label: "מהשישית", ...C, s: "e A4 B4 C5 D5 Eb5 F5 G5 A5 | w B4", b: "w A2+Eb3+G3+C4 | A2+Eb3+G3+C4", changes: "Am7b5 | .", is: SAME, note: "m7♭5 עם 9 טבעית, סי. במודוס הלוקרי הרגיל 9 נמוכה וצורמת, וכאן היא יפה." },
  { label: "מהשביעית", ...C, s: "e B3 C4 D4 Eb4 F4 G4 A4 B4 | w D5", b: "w B2+A3+D#4 | B2+A3+D#4", changes: "B7alt | .", is: [{ rule: "fits", loose: true, voices: ["b"] }, { rule: "inside", voices: ["s"] }, { rule: "scale", tonic: "C", scale: "melodicMinor" }], note: "alt. מי♭ הוא כאן רה♯, הטרצה הגדולה של סי. סביבו יש ♭9, ‏♯9, ‏♯11 ו־♭13." },
];

export const THREE: Example[] = [
  { label: "שלושה סולמות", ...SW, sig: -3, s: "e F4 Ab4 C5 E5 D5 C5 Ab4 F4 | B4 Db5 Eb5 F5 Eb5 Db5 B4 Ab4 | w G4", b: "w D3+F3+C4+Ab3 | G2+F3+B3 | C3+Eb3+A3", changes: "Dm7b5 | G7alt | Cm6", is: [{ rule: "inside", voices: ["s"] }, { rule: "scale", tonic: "F", scale: "melodicMinor", cols: [0, 1, 2, 3, 4, 5, 6, 7] }, { rule: "scale", tonic: "Ab", scale: "melodicMinor", cols: [8, 9, 10, 11, 12, 13, 14, 15] }], note: "Dm7♭5 הוא פה מינור מלודי, G7alt הוא לה♭ מינור מלודי, ו־Cm6 הוא דו מינור מלודי. שלושה סולמות מאותו סוג, ושלושה שורשים." },
  { label: "תא שעובר ביניהם", ...SW, sig: -3, s: "e C5 Ab4 F4 E4 F4 Ab4 C5 D5 | Eb5 B4 Ab4 G4 Ab4 B4 Eb5 F5 | w D5", b: "w D3+F3+C4+Ab3 | G2+F3+B3 | C3+Eb3+A3", changes: "Dm7b5 | G7alt | Cm6", is: [{ rule: "inside", voices: ["s"] }], note: "כל מה שניגנו על Dm7♭5 חוזר טרצה קטנה למעלה על G7alt. זה לא מקרה: גם הסולם עלה בטרצה קטנה, מפה ללה♭." },
];
