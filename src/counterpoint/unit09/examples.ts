import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;
const C = ["דו", "major"] as Example["key"];

export const MAIN: Example[] = [
  {
    label: "הסופרן נקשר", key: C,
    voices: ["4 r E5 | D5 F5 | F5 D5 | D5 C5 | C5 B4 | B4 A4 | A4 G4 | A4 B4 | C5", "1 G4 F4 A4 G4 D4 D4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"],
    note: "ארבע השהיות ברצף בירידה: [7–6], ואחריה שלוש פעמים [4–3].",
  },
  {
    label: "האמצע נקשר", key: ["לה", "minor"],
    voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "4 r C4 | C4 F4 | F4 E4 | D4 E4 | F4 E4 | E4 G4 | G4 B4 | B4 A4 | A4 G#4 | A4", "1 A3 F3 G3 B3 A3 G3 B3 C4 E4 A3"],
    note: "ההשהיות בפנים נשמעות פחות, אבל הן ממלאות את ההרמוניה בתנועה.",
  },
  {
    label: "הבס נקשר", key: C,
    voices: ["cf C5 D5 F5 E5 G5 F5 E5 D5 C5", "1 E4 D4 A4 G4 G4 C5 B4 B4 C5", "4 r C4 | C4 B3 | A3 B3 | C4 E4 | E4 B3 | B3 A3 | A3 G3 | G3 G4 | C4"],
    note: "כשהבס מתעכב, שני הקולות העליונים כבר באקורד הבא, והוא מצטרף אליהם באיחור.",
  },
];

export const ADDED: Example[] = [
  { label: "[7–6] עם טרצה", key: C, ...part, voices: ["4 r C5 | C5 B4 | A4", "1 G4 | F4 | E4", "cf E3 D3 C3"], mark: [[0, 2], [0, 3], [1, 1]], note: "פה הוא טרצה מעל הבס. הוא עומד במקומו, ורק הקול העליון נע אל הפתרון." },
  { label: "[4–3] עם קווינטה", key: C, ...part, voices: ["4 r F4 | F4 E4 | D4", "1 D4 | G3 | B3", "cf D3 C3 G3"], mark: [[0, 2], [0, 3], [1, 1]], note: "הבס והקווינטה מחכים לטרצה. כשהיא מגיעה, האקורד שלם." },
  { label: "[4–3] עם סקסטה", key: C, ...part, voices: ["4 r F4 | F4 E4 | D4", "1 D4 | A3 | B3", "cf D3 C3 G3"], mark: [[0, 2], [0, 3], [1, 1]], note: "אותה השהיה, קול אחר: עכשיו הפתרון הוא לסקסט־אקורד." },
  { label: "[9–8] עם טרצה", key: C, ...part, voices: ["4 r D5 | D5 C5 | B4", "1 D4 | E4 | G4", "cf B3 C4 G3"], mark: [[0, 2], [0, 3], [1, 1]], note: "בשני קולות היא דלילה. כאן הטרצה ממלאת את החלל, והיא נשמעת טוב." },
];

export const DOUBLED: Example[] = [
  { label: "הפתרון כבר נשמע", key: C, ...part, voices: ["4 r A4 | A4 G4 | F4", "1 E4 | G4 | C4", "cf C3 B2 A2"], breaks: "doubled-resolution", note: "סול נמצא באמצע לפני שהסופרן מגיע אליו. הפתרון לא מוסיף שום דבר." },
  { label: "קווינטות", key: C, ...part, voices: ["4 r F5 | F5 E5 | D5", "1 A4 | G4 | G4", "cf D4 C4 B3"], breaks: "parallel-fifths", note: "ההשהיה למעלה בסדר. הקול הנוסף והבס הם שיורדים יחד בקווינטות." },
];

export const INSIDE: Example[] = [
  { label: "[4–3] באמצע", key: C, ...part, voices: ["1 D5 | B4 | C5", "4 r G4 | G4 F4 | E4", "cf B3 D4 C4"], mark: [[1, 2], [1, 3]], note: "סול מתנגש עם רה שבבס, ויורד לטרצה." },
  { label: "[9–8] באמצע", key: C, ...part, voices: ["1 G4 | A4 | C5", "4 r G4 | G4 F4 | E4", "cf E3 F3 C3"], mark: [[1, 2], [1, 3]], note: "סול מתנגש גם עם פה וגם עם לה. צעד אחד למטה פותר את שניהם." },
];

export const BELOW: Example[] = [
  { label: "[2–3] עם סקסטה", key: C, ...part, voices: ["cf A4 B4 C5", "1 F4 | E4 | G4", "4 r A3 | A3 G3 | C3"], mark: [[2, 2], [2, 3], [1, 1]], note: "לה מתנגש עם סי. כשהוא יורד לסול, מי הוא הסקסטה שמעליו." },
  { label: "[2–3] עם קווינטה", key: C, ...part, voices: ["cf A4 B4 C5", "1 C4 | D4 | E4", "4 r A3 | A3 G3 | C3"], mark: [[2, 2], [2, 3], [1, 1]], note: "רה מעל לה הוא קוורטה, ונפתח לקווינטה. יחד עם [2–3] זה נשמע מצוין." },
];

export const CHAINS: Example[] = [
  { label: "שרשרת בדצימות", key: C, ...part, voices: ["4 r C5 | C5 B4 | B4 A4 | A4", "1 G4 | F4 | E4 | D4", "cf E3 D3 C3 D3"], mark: [[0, 2], [0, 4]], note: "שני הקולות הנמוכים יורדים בדצימות, והעליון מתעכב אחריהם ב־[7–6]." },
];

export const ENDINGS: Example[] = [
  { label: "מעל {2}", key: C, starts: false, voices: ["4 E5 C5 | C5 B4 | C5", "1 G4 | F4 | E4", "cf E3 D3 C3"], mark: [[0, 2], [0, 3]], note: "[7–6] מול הבס, והטרצה באמצע." },
  { label: "מעל {5}", key: C, starts: false, voices: ["4 G4 C5 | C5 B4 | C5", "cf E4 D4 C4", "1 E3 | G3 | C3"], mark: [[0, 2], [0, 3]], note: "אותה השהיה, ועכשיו היא [4–3] מול הבס. כך נשמעת קדנצה של ממש." },
  { label: "בבס", key: C, starts: false, voices: ["cf E5 D5 C5", "1 G4 | G4 | C5", "4 E4 C4 | C4 B3 | C4"], mark: [[2, 2], [2, 3]], note: "הטוניקה מתעכבת למטה. הסיום רך יותר, כי הבס חוזר הביתה בצעד." },
];

export const FITS: Fit[] = [
  {
    label: "מתחת ל־[7–6]", key: C, ...part, voices: ["4 r C5 | C5 B4 | A4", "1 G4 | F4 | E4", "cf E3 D3 C3"], gap: [1, 1], tries: ["B4", "A4", "G4", "F4", "E4"],
    good: { F4: "טרצה מעל הבס. קונסוננטית איתו, וגם עם הפתרון." },
  },
  {
    label: "מעל הבס המתעכב", key: C, ...part, voices: ["cf A4 B4 C5", "1 F4 | E4 | G4", "4 r A3 | A3 G3 | C3"], gap: [1, 1], tries: ["G4", "F4", "E4", "D4", "C4"],
    good: { E4: "סקסטה מעל סול. קונסוננטית גם עם סי." },
  },
];
