import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;
const C = ["דו", "major"] as Example["key"];

export const MAIN: Example[] = [
  {
    label: "מעל הקאנטוס", key: C,
    voices: ["5 rh C5h | F5q E5q D5h | D5q C5q B4q A4q | G4q A4q B4h | B4h E5q F5e G5e | A5q G5q F5q D5q | C5q B4q C5h | C5q B4e A4e B4h | C5w", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"],
    note: "חצאים, רבעים, קשתות וזוג שמיניות. אין שתי תיבות רצופות עם אותו מקצב.",
  },
  {
    label: "מתחת לקאנטוס", key: ["פה", "major"],
    voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "5 rh F3h | F3h G3q A3q | Bb3h C4q D4e C4e | Bb3h A3q G3q | A3q Bb3e C4e D4q E4q | F4q D4q F4h | F4q E4e D4e C4h | C4h Bb3q A3q | Bb3q C4q E4h | F4w"],
    note: "מתחיל בחצאים, מאיץ עד השיא בתיבה 6, ונרגע לקראת הסוף.",
  },
];

export const MIX: Example[] = [
  { label: "חצי ואז קצרים", key: C, ...part, voices: ["5 C5h F4q G4e A4e | B4h G4h", "cf A3 G3"], note: "הערך הארוך בתחילת התיבה, והקצרים אחריו. השמיניות על הרבע הרביעי." },
  { label: "רבעים ושמיניות", key: C, ...part, voices: ["5 C5q A4e G4e F4q A4q | B4h G4h", "cf A3 G3"], note: "כאן זוג השמיניות על הרבע השני." },
  { label: "שמיניות בראש התיבה", key: C, ...part, voices: ["5 F4e G4e A4q G4q F4q | G4h D5h", "cf A3 G3"], breaks: "rhythm", note: "התנועה הכי מהירה נופלת על הפעמה הכי כבדה. מעבירים אותה לרבע השני או הרביעי." },
  { label: "שני זוגות", key: C, ...part, voices: ["5 C5q A4e G4e A4q G4e A4e | B4h G4h", "cf A3 G3"], breaks: "rhythm", note: "יותר מדי קישוט בתיבה אחת. זוג אחד מספיק." },
  { label: "חצי באמצע התיבה", key: C, ...part, voices: ["5 F4q G4h A4q | B4h G4h", "cf A3 G3"], breaks: "rhythm", note: "החצי מכסה את הפעמה השלישית, והמשקל מתבלבל." },
  { label: "עצירה פתאומית", key: C, ...part, voices: ["5 C5q A4q C5h | B4h G4h", "cf A3 G3"], breaks: "rhythm", note: "שני רבעים ואז חצי: הקו רץ ונתקע. אם קושרים את החצי הלאה, זה בסדר." },
  { label: "אותו מקצב פעמיים", key: C, ...part, voices: ["5 C5h B4q A4q | B4h A4q G4q | E4h G4h", "cf A3 G3 C4"], breaks: "rhythm", note: "נשמע כמו מוטיב. בסוג החמישי המקצב משתנה מתיבה לתיבה." },
];

export const EIGHTHS: Example[] = [
  { label: "בצעדים", key: C, ...part, voices: ["5 C5q A4e G4e F4q A4q | B4h G4h", "cf A3 G3"], mark: [[0, 1], [0, 2]], note: "לה–סול–פה. מהשמיניות ממשיכים תמיד בצעד." },
  { label: "קפיצה", key: C, ...part, voices: ["5 C5q A4e C5e B4q A4q | B4h G4h", "cf A3 G3"], breaks: "eighths", note: "קפיצה משמינית לשמינית נשמעת מקוטעת במהירות הזאת." },
];

const over = ["cf E4 D4 C4"];
export const TURNS: Example[] = [
  { label: "בלי קישוט", key: C, ...part, voices: ["5 rh C5h | C5h B4q A4q | C5h A4h", ...over], mark: [[0, 2], [0, 3]], note: "השהיה כמו בסוג הרביעי: דיסוננס בתחילת התיבה, פתרון באמצע שלה." },
  { label: "דרך שמיניות", key: C, ...part, voices: ["5 rh C5h | C5q B4e A4e B4h | B4h A4h", ...over], mark: [[0, 2], [0, 5]], note: "ההשהיה מתקצרת לרבע. השמיניות נוגעות בפתרון ובשכן שמתחתיו, והפתרון עצמו מגיע בזמן." },
  { label: "שכן עליון", key: C, ...part, voices: ["5 rh C5h | C5q D5e C5e B4h | B4h A4h", ...over], mark: [[0, 2], [0, 5]], note: "הקו עולה לרגע לפני שהוא יורד אל סי." },
  { label: "הקדמה", key: C, ...part, voices: ["5 rh C5h | C5q B4q B4h | B4h A4h", ...over], mark: [[0, 2], [0, 4]], note: "סי נשמע רבע מוקדם מדי, וחוזר בזמן הנכון. זה המקום היחיד שבו מותר לחזור על צליל." },
  { label: "קפיצה למטה", key: C, ...part, voices: ["5 rh C5h | C5q A4q B4h | B4h A4h", ...over], mark: [[0, 2], [0, 4]], note: "קופצים לקונסוננס מתחת לפתרון, ועולים אליו בצעד." },
  { label: "מוקדם מדי", key: C, ...part, voices: ["5 rh C5h | C5q B4q A4q B4q | B4h A4h", ...over], breaks: "resolution", note: "סי מגיע, אבל על הפעמה השלישית כבר נמצא צליל אחר. הפתרון צריך להיות שם." },
];

export const ENDINGS: Example[] = [
  { label: "למעלה", key: C, starts: false, voices: ["5 E5h C5h | C5q B4e A4e B4h | C5w", ...over], mark: [[0, 2], [0, 5]], note: "השהיה של הטוניקה עם פתרון מעוטר אל {7}. זה הסיום הטוב ביותר." },
  { label: "למטה", key: C, starts: false, voices: ["cf E5 D5 C5", "5 E4h C4h | C4q B3e A3e B3h | C4w"], mark: [[1, 2], [1, 5]], note: "אותו דבר בקול התחתון." },
];

export const FITS: Fit[] = [
  {
    label: "הקישוט", key: C, ...part, voices: ["5 rh C5h | C5q A4q B4h | B4h A4h", ...over], gap: [0, 3], tries: ["F4", "G4", "A4", "B4", "D5"],
    good: { A4: "קפיצה לקונסוננס, ומשם צעד אל הפתרון.", B4: "הקדמה של הפתרון.", D5: "שכן עליון של ההשהיה. הקו קופץ ממנו אל הפתרון." },
  },
  {
    label: "על הפעמה השלישית", key: C, ...part, voices: ["5 rh C5h | C5q B4e A4e B4h | B4h A4h", ...over], gap: [0, 5], tries: ["G4", "B4", "C5", "D5"],
    good: { B4: "הפתרון, בזמן." },
  },
];
