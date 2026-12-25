import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;
const C = ["דו", "major"] as Example["key"];

export const MAIN: Example[] = [
  {
    label: "למעלה", key: C,
    voices: ["5 rh G4h | F4h E4q F4q | A4q B4q C5h | C5q E5e D5e C5q D5q | E5h F5q E5q | E5q F5q D5h | D5h C5h | C5q D5e C5e B4h | C5w", "1 E4 D4 C4 G4 E4 F4 G4 F4 E4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"],
    note: "הקו מטפס עד לפה, ושני הקולות מתחתיו כמעט לא זזים ממקומם.",
  },
  {
    label: "באמצע", key: C,
    voices: ["1 C5 B4 D5 C5 B4 A4 G4 B4 C5", "5 rh G4h | F4q E4q D4h | D4q F4e G4e A4h | A4h G4q F4q | G4q F4e E4e D4q E4q | F4q D4q C4h | C4q D4e E4e F4q G4q | G4h F4h | E4w", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"],
    note: "הקו הפורח סגור בין שני קולות. הוא נע בעיקר בצעדים.",
  },
  {
    label: "בבס", key: C,
    voices: ["cf C5 D5 F5 E5 G5 F5 E5 D5 C5", "1 E4 D4 A4 G4 G4 C5 B4 B4 C5", "5 rh C4h | C4h B3h | A3h B3q A3q | C4q D4q E4h | E4q D4e C4e B3h | B3h A3h | A3q G3e F3e G3h | G3h G4h | C4w"],
    note: "כשהבס פורח, גם האקורדים מתחלפים בקצב שלו.",
  },
];

const cf = "cf E4 D4 C4", low = "1 E3 | G3 | C3";
export const BOTH: Example[] = [
  { label: "שני קולות", key: C, starts: false, voices: ["5 G4h C5h | C5q A4q B4h | C5w", cf], mark: [[0, 3]], note: "לה הוא קווינטה מעל רה. הקישוט תקין." },
  { label: "נוסף בס", key: C, starts: false, voices: ["5 G4h C5h | C5q A4q B4h | C5w", cf, low], mark: [[0, 3], [2, 1]], breaks: "dissonance", note: "אותו לה הוא נונה מעל סול. עכשיו הוא דיסוננס שקופצים אליו." },
  { label: "תיקון", key: C, starts: false, voices: ["5 G4h C5h | C5q B4e A4e B4h | C5w", cf, low], mark: [[0, 3], [0, 4]], note: "אותם צלילים בשמיניות ובצעדים. לה הוא עכשיו שכן של סי." },
];

export const STEPS: Example[] = [
  { label: "1. השהיות פשוטות", key: C, ...part, allow: ["spacing"], voices: ["4 r D5 | D5 C5 | C5 B4 | B4 A4", "cf F3 E3 G3 F3"], note: "שלד: [7–6], [4–3], ושוב [4–3], בתוספת אוקטבה." },
  { label: "2. קול שלישי", key: C, ...part, voices: ["4 r D5 | D5 C5 | C5 B4 | B4 A4", "1 A4 | G4 | D4 | D4", "cf F3 E3 G3 F3"], note: "הקול הנוסף משלים אקורד בכל פתרון." },
  { label: "3. קישוט", key: C, ...part, voices: ["5 rh D5h | D5q B4q C5h | C5q D5e C5e B4h | B4h A4h", "1 A4 | G4 | D4 | D4", "cf F3 E3 G3 F3"], note: "שתי השהיות מעוטרות, כל אחת אחרת. האחרונה נשארה פשוטה, והקו נח." },
];

export const ENDINGS: Example[] = [
  { label: "למעלה, מעל {2}", key: C, starts: false, voices: ["5 E5h C5h | C5q D5e C5e B4h | C5w", "1 G4 | F4 | E4", "cf E3 D3 C3"], mark: [[0, 2], [0, 5]], note: "[7–6] דרך שכן עליון." },
  { label: "למעלה, מעל {5}", key: C, starts: false, voices: ["5 G4h C5h | C5q B4e A4e B4h | C5w", "cf E4 D4 C4", "1 E3 | G3 | C3"], mark: [[0, 2], [0, 5]], note: "[4–3] עם שמיניות." },
  { label: "בבס", key: C, starts: false, voices: ["cf E5 D5 C5", "1 G4 | G4 | C5", "5 E4h C4h | C4q B3e A3e B3h | C4w"], mark: [[2, 2], [2, 5]], note: "הבס מגיע אחרון אל {7}, ועולה ממנו הביתה." },
];

export const FITS: Fit[] = [
  {
    label: "הקישוט", key: C, ...part, voices: ["5 rh C5h | C5q A4q B4h | B4h A4h", "1 G4 | F4 | E4", "cf E3 D3 C3"], gap: [0, 3], tries: ["F4", "G4", "A4", "B4", "D5"],
    good: { A4: "קונסוננטי גם מול פה וגם מול רה.", B4: "הקדמה של הפתרון.", D5: "שכן עליון, אוקטבות מעל הבס." },
  },
  {
    label: "הקול השקט", key: C, ...part, voices: ["5 rh D5h | D5q B4q C5h | C5q D5e C5e B4h | B4h A4h", "1 A4 | G4 | D4 | D4", "cf F3 E3 G3 F3"], gap: [1, 1], tries: ["F4", "G4", "A4", "B4", "C5"],
    good: { G4: "טרצה מעל הבס, וקווינטה מתחת לסופרן." },
  },
];
