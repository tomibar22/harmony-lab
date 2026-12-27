import type { Chord, Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 72 };
const SLOW = { meter: [4, 4] as [number, number], bpm: 63 };
const OK = [{ rule: "fits" as const }, { rule: "guide" as const }];

export const SHAPES: Chord[] = [
  { label: "סגור", notes: "C4 E4 G4 B4", note: "ארבעת הצלילים צמודים, בתוך אוקטבה אחת. מכאן מתחילים." },
  { label: "drop 2", notes: "G3 C4 E4 B4", note: "סופרים מלמעלה: סי, סול, מי, דו. *הקול השני*, סול, ירד אוקטבה. בין מי לסי נפתח מרווח של קווינטה, והצליל התחיל לנשום." },
  { label: "drop 3", notes: "E3 C4 G4 B4", note: "הפעם ירד *הקול השלישי*, מי. למטה סקסטה, ולמעלה שלושה קולות ליד ימין." },
  { label: "drop 2 ו־4", notes: "C3 G3 E4 B4", note: "ירדו *השני והרביעי*. שתי קווינטות, אחת בכל יד, וסקסטה ביניהן. אין כאן אף צליל חדש." },
];

export const MOVE: Example[] = [
  { label: "סגור", ...C, s: "h F4+A4+C5+E5 F4+A4+B4+E5 | w E4+G4+B4+D5", b: "h D3 G2 | w C3", changes: "Dm9 G13 | Cmaj9", is: OK, note: "הפריסה של יד שמאל מיחידה 4, אוקטבה גבוה יותר, עם שורש. יד ימין עמוסה, ויד שמאל כמעט ריקה." },
  { label: "drop 2", ...C, s: "h F4+A4+E5 F4+A4+E5 | w E4+G4+D5", b: "h D3+C4 G2+B3 | w C3+B3", changes: "Dm9 G13 | Cmaj9", is: OK, note: "דו ירד ליד שמאל, ונהיה 7 מעל השורש. מכאן הוא יורד לסי ונשאר שם. *חמישה קולות, וכל יד מחזיקה מעט.* כדאי לדעת את זה בכל הסולמות." },
  { label: "במינור", ...C, sig: -3, s: "h F4+Ab4+D5 F4+Ab4+Eb5 | w Eb4+G4+D5", b: "h D3+C4 G2+B3 | w C3+A3", changes: "Dm7b5 G7alt | Cm6", is: OK, note: "אותו רעיון. הקול שירד הולך דו, סי, לה, והקול העליון רה, מי♭, רה." },
];

export const LOW: Example[] = [
  { label: "טרצות נמוכות", ...C, b: "w C3+E3+G3+B3 | A2+C3+E3+G3 | F2+A2+C3+E3 | C2+E2+G2+B2", changes: "Cmaj7 | Am7 | Fmaj7 | Cmaj7", breaks: "low", is: [{ rule: "low", min: 7 }], note: "כל אקורד סגור ונכון. ככל שיורדים, שומעים פחות אקורד ויותר רעש. האחרון כבר לא נשמע כמו דו מז׳ור." },
  { label: "קווינטה או ספטימה", ...C, s: "w E4+B4 | C4+E4 | A3+E4 | E4+B4", b: "w C3+G3 | A2+G3 | F2+C3 | C2+G2", changes: "Cmaj7 | Am7 | Fmaj7 | Cmaj7", is: [{ rule: "low", min: 7 }, { rule: "fits" }], note: "אותם שורשים. למטה יש רק קווינטה או ספטימה, והטרצה תמיד גבוהה. גם האקורד הנמוך ביותר ברור." },
];

const TUNE = "h D5 | h. C5 q A4 | q Bb4 A4 G4 F4 | h A4 q C4 D4 | w F4";
const FOSTER = "סטיבן פוסטר, Jeanie with the Light Brown Hair (1854), תחילת הבית";
export const SONG: Example[] = [
  { label: "סגור", ...SLOW, sig: -1, credit: `${FOSTER}. הליווי שלנו`, s: TUNE, b: "h - | w F3+A3+C4 | F3+Bb3+D4 | h F3+A3+C4 E3+G3+Bb3 | w F3+A3+C4", changes: ". | F | Bb | F C7 | F", is: [{ rule: "fits", loose: true, voices: ["b"] }], note: "שלושה אקורדים פשוטים ביד שמאל. נכון, ונשמע כמו שיעור ראשון." },
  { label: "פתוח", ...SLOW, sig: -1, credit: `${FOSTER}. ההרמוניה והפריסה שלנו`, s: TUNE, a: "h - | w E4+G4 | D4 | h C4+E4 - | w A3+D4", b: "h - | w F2+C3+A3 | Bb2+F3+A3 | h A2+G3 q C2 E3+Bb3 | w F2+C3", changes: ". | Fmaj9 | Bbmaj7 | Am7 C7 | F6", is: [{ rule: "low", min: 7, cols: [1, 3, 7, 10] }], note: "אותה מנגינה, אותו קצב הרמוני. השורש ירד, הקווינטה או הספטימה מעליו, והטרצה באמצע. *המנגינה לא זזה, ופתאום יש סביבה.* אם היד לא מגיעה, מנגנים קודם את הבס ותופסים אותו בפדל." },
];
