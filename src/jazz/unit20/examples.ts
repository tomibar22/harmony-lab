import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 88 };
const TOP = ["s" as const];
const LOOSE = [{ rule: "fits" as const, loose: true as const, voices: ["b" as const] }];

export const ALONE: Example[] = [
  { label: "המנגינה", ...C, s: "q A4 C5 h E5 | h. D5 q B4 | q G4 B4 h D5 | h. C#5 q A4 | q F4 A4 h C5 | q B4 D5 F5 E5 | h D5 C5 | w G4", is: [{ rule: "leap", max: 7 }], note: "רעיון אחד: עולים בשתי טרצות ונחים. בכל פעם מתחילים קצת יותר נמוך, ורק לקראת הסוף מטפסים שוב." },
  { label: "עם בס", ...C, s: "q A4 C5 h E5 | h. D5 q B4 | q G4 B4 h D5 | h. C#5 q A4 | q F4 A4 h C5 | q B4 D5 F5 E5 | h D5 C5 | w G4", b: "w D3 | G2 | C3 | A2 | D3 | G2 | C3 | C3", changes: "Dm7 | G7 | Cmaj7 | A7 | Dm7 | G7 | C6 | .", is: [{ rule: "inside", voices: TOP }], note: "ii–V–I, דומיננטה משנית, ושוב ii–V–I. כל צליל ארוך במנגינה הוא 9, ‏5 או 3 של האקורד שלו. יש הרבה מקום לצבע." },
];

export const MIX: Example[] = [
  { label: "מהדליל למלא", ...C, s: "q A4 C5 h E5 | h. D5 q B4 | q A3+C4+E4+G4 D4+E4+G4+B4 h E4+G4+B4+D5 | h. F#4+A#4+C#5 q A4", b: "w D3+C4 | G2+B3 | C3 | A2+G3+C#4", changes: "Dm7 | G7 | Cmaj7 | A13b9", is: LOOSE, note: "שתי תיבות עם shells, תיבה בבלוק, ותיבה עם מבנה עליון. כל תיבה מוסיפה קצת, והאחרונה מבקשת להמשיך." },
  { label: "מהמלא לדליל", ...C, s: "q A3+C4+D4+F4 C4+D4+F4+A4 h D4+F4+A4+C5 | q B4 D5 F5 E5 | h D5 C5 | w G4", b: "w D3 | G2+F3+B3 | C3+B3 | C3+E3", changes: "Dm7 | G7 | Cmaj7 | C6", is: LOOSE, note: "ובכיוון ההפוך: מתחילים בגוש, ומורידים קול אחרי קול עד שנשארת כמעט רק המנגינה. סיום טוב לבלדה." },
];

export const ENDINGS: Example[] = [
  { label: "רגוע", ...C, bpm: 66, s: "h D5 C5 | w D4+G4", b: "w C3+B3 | C2+E3+A3", changes: "Cmaj7 | C69", is: LOOSE, note: "6 ו־9 במקום 7. האקורד הכי נינוח שיש." },
  { label: "מאיר", ...C, bpm: 66, s: "h D5 C5 | w F#4+B4+G5", b: "w C3+B3 | C2+E3+D4", changes: "Cmaj7 | Cmaj7#11", is: LOOSE, note: "המנגינה עלתה אוקטבה, ומתחתיה ♯11. סיום שמשאיר חלון פתוח." },
  { label: "מפתיע", ...C, bpm: 66, s: "h D5 C5 | w F4+G4 | w D4+G4", b: "w C3+B3 | Db3+C4 | C2+E3+A3", changes: "Cmaj7 | Dbmaj7#11 | C69", is: LOOSE, note: "רגע לפני הסוף, אקורד חצי טון מעל הבית. סול הוא ♯11 שלו. ואז הבס נופל למקום." },
];
