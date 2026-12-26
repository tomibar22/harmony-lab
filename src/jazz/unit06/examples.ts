import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 100 };
const SW = { meter: [4, 4] as [number, number], bpm: 132, swing: true as const, click: true as const, count: true as const };
const IN = [{ rule: "fits" as const, voices: ["b" as const] }, { rule: "inside" as const, voices: ["s" as const] }];

export const MODES: Example[] = [
  { label: "רה דורי", ...C, s: "e D4 E4 F4 G4 A4 B4 C5 D5 | h E5 F5", b: "w D3+F3+C4 | D3+F3+C4", changes: "Dm7 | .", is: IN, note: "מתחילים ומסיימים על רה. כל הצלילים לבנים, וכל אחד מהם טוב לעצירה." },
  { label: "סול מיקסולידי", ...C, s: "e G4 A4 B4 C5 D5 E5 F5 G5 | h E5 D5", b: "w G2+F3+B3 | G2+F3+B3", changes: "G7 | .", is: IN, note: "אותם צלילים לבנים, מסול לסול. הפעם דו מפריע: הוא חצי טון מעל סי, הטרצה." },
  { label: "דו מז'ור", ...C, s: "e C4 D4 E4 F4 G4 A4 B4 C5 | h D5 E5", b: "w C3+E3+B3 | C3+E3+B3", changes: "Cmaj7 | .", is: IN, note: "ושוב הלבנים. כאן פה הוא זה שמפריע, חצי טון מעל מי." },
  { label: "דו לידי", ...C, s: "e C4 D4 E4 F#4 G4 A4 B4 C5 | h D5 E5", b: "w C3+E3+B3 | C3+E3+B3", changes: "Cmaj7#11 | .", is: [{ rule: "fits", loose: true, voices: ["b"] }, { rule: "inside", voices: ["s"] }], note: "מגביהים את פה לפה♯, והמפריע נעלם. עכשיו כל הסולם טוב לעצירה, והאקורד נשמע רחב יותר." },
];

export const REST: Example[] = [
  { label: "עוברים דרכו", ...SW, s: "e G4 F4 E4 D4 C4 D4 E4 G4 | w B4", b: "w C3+E3+B3 | C3+E3+B3", changes: "Cmaj7 | .", is: IN, note: "פה נמצא בין סול למי, קצר ובלי דגש. ככה אף אחד לא שם לב אליו." },
  { label: "נחים עליו", ...SW, s: "e C5 B4 A4 G4 A4 G4 E4 G4 | w F4", b: "w C3+E3+B3 | C3+E3+B3", changes: "Cmaj7 | .", mark: [8], markIn: "s", is: IN, note: "הקו יפה עד הסוף, ואז הוא נעצר על פה והכול נתקע. הצליל שייך לסולם, אבל זה לא המקום לנוח בו." },
];

export const CELLS: Example[] = [
  { label: "1–2–3–5", ...SW, s: "e D4 E4 F4 A4 G4 A4 B4 D5 | C4 D4 E4 G4 h E4", b: "h D3+F3+C4 G2+F3+B3 | w C3+E3+B3", changes: "Dm7 G7 | Cmaj7", is: [...IN, { rule: "member", at: "high", voices: ["s"], are: ["1", "9", "3", "5", "1", "9", "3", "5", "1", "9", "3", "5", "3"] }], note: "ארבעה צלילים שזזים עם השורש. פשוט מאוד, והאוזן שומעת כל אקורד. ג'ון קולטריין בנה מזה סולו שלם על אקורדים שהתחלפו במהירות עצומה." },
  { label: "בכיוונים מתחלפים", ...SW, s: "e D4 E4 F4 A4 D5 B4 A4 G4 | C4 D4 E4 G4 h B4", b: "h D3+F3+C4 G2+F3+B3 | w C3+E3+B3", changes: "Dm7 G7 | Cmaj7", is: IN, note: "אותו תא: עולה, יורד, עולה. עכשיו הוא כבר לא נשמע כמו תרגיל." },
  { label: "5–3–2–1 בסקוונצה", ...SW, sig: -2, s: "e G4 Eb4 D4 C4 C5 A4 G4 F4 | F4 D4 C4 Bb3 h D4", b: "h C3+Eb3+Bb3 F2+Eb3+A3 | w Bb2+D3+A3", changes: "Cm7 F7 | Bbmaj7", is: IN, note: "אותו תא מהסוף להתחלה, בסי♭ מז'ור." },
];

export const LINES: Example[] = [
  { label: "ארבע תיבות", ...SW, s: "e F4 A4 C5 E5 D5 C5 B4 A4 | B4 D5 F5 E5 D5 C5 B4 A4 | G4 E4 G4 B4 q D5 C5 | h. G4 q -", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3 | C3+E3+B3", changes: "Dm7 | G7 | Cmaj7 | .", is: IN, note: "קו אחד על כל המהלך. הוא מתחיל בארפג' של האקורד, יורד בסולם, ומתחיל שוב. בסוף יש שקט, וגם הוא חלק מהקו." },
  { label: "עם פחות צלילים", ...SW, s: "q - A4 e C5 D5 q E5 | q. D5 e B4 h - | q - e E5 D5 q B4 G4 | w A4", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3 | C3+E3+B3", changes: "Dm7 | G7 | Cmaj7 | .", is: IN, note: "אותו מהלך, אותם סולמות, ובערך שליש מהצלילים. הסולם אומר מה אפשר לנגן, לא כמה." },
];
