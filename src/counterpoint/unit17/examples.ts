import type { Example, Story } from "../lesson";
import type { PlanItem } from "../Plan";

const G = ["סול", "major"] as Example["key"];
const Dm = ["רה", "minor"] as Example["key"];
const F = ["פה", "major"] as Example["key"];
const C = ["דו", "major"] as Example["key"];
const OWN = "כורל מקורי";
const four = { pickup: 1, bpm: 76, chorale: true } as const;

/** Phrase after phrase, voice by voice. */
const join = (...phrases: string[][]): string[] => [0, 1, 2, 3].map((v) => `x ${phrases.map((p) => p[v]).join(" ")}`);

const A1 = ["B4q | D5 E5 D5 C5 | B4 B4 A4", "G4q | A4 G4 G4 F#4 | G4 G4 F#4", "B3q | A3 B3 B3 C4 | D4 D4 D4", "G3q | F#3 E3 G3 A3 | B3 G3 D3"];
const A2 = ["A4 | B4 C5 D5 E5 | D5 C#5 D5", "F#4 | G4 F#4 G4 G4 | G4 G4 F#4", "D4 | D4 D4 D4 C4 | B3 A3 A3", "D3 | G2 A2 B2 C3 | G2 A2 D3"];
const A3 = ["D5 | E5 D5 C5 D5 | C5 B4 B4", "G4 | G4 G4 F#4 G4 | A4 A4 G4", "B3 | C4 D4 D4 D4 | E4 D#4 E4", "G3 | C3 B2 A2 B2 | A2 B2 E3"];
const A4 = ["B4 | D5 E5 D5 C5 | B4 A4 G4", "G4 | G4 G4 G4 A4 | G4 F#4 G4", "E4 | D4 C4 D4 E4 | D4 C4 B3", "E3 | B2 C3 B2 C3 | D3 D3 G2"];

export const PLANS: PlanItem[] = [
  {
    label: "במז׳ור", credit: OWN,
    note: "כל פרזה הולכת למקום אחר, והאחרונה חוזרת הביתה. נגנו רק את היעדים: גם הם מהלך.",
    music: { key: G, ...four, halts: [7, 15, 23, 31], voices: join(A1, A2, A3, A4) },
    goals: [
      { d: 5, name: "חצי", note: "עצירה ראשונה על {5}. המלודיה תלויה על {2}, ומבקשת המשך." },
      { d: 5, name: "דומיננטה", note: "שוב {5}, אבל הפעם עם דומיננטה משלו: לה–דו♯ לפני רה. אותו מקום, עצירה חזקה הרבה יותר." },
      { d: 6, name: "סובמדיאנטה", note: "הפרזה מתרחקת אל מי מינור. זה המקום הכי רחוק מהבית." },
      { d: 1, name: "טוניקה", note: "המלודיה מתחילה כמו בפרזה הראשונה, והפעם מגיעה עד {1}." },
    ],
  },
  {
    label: "במינור", credit: OWN,
    note: "ברוב הכורלים במינור אחת הפרזות מגיעה למז׳ור המקביל, על {3}.",
    music: {
      key: Dm, ...four, halts: [7, 15, 23, 31],
      voices: join(
        ["D4q | F4 G4 A4 F4 | G4 F4 E4", "D4q | C4 D4 E4 D4 | C4 D4 C#4", "F3q | A3 Bb3 A3 A3 | G3 A3 A3", "D3q | A2 G2 C3 D3 | E3 D3 A2"],
        ["E4 | F4 G4 A4 Bb4 | A4 G4 F4", "C#4 | D4 C#4 D4 D4 | D4 E4 F4", "A3 | A3 A3 A3 G3 | A3 Bb3 A3", "A3 | D3 E3 F3 G3 | F3 C3 F2"],
        ["A4 | C5 Bb4 A4 G4 | A4 Bb4 A4", "F4 | F4 G4 F4 G4 | F4 G4 E4", "A3 | A3 C4 C4 C4 | C4 D4 C#4", "F2 | F2 E2 F2 E2 | A2 G2 A2"],
        ["A4 | F4 G4 F4 E4 | F4 E4 D4", "E4 | D4 E4 D4 E4 | D4 C#4 D4", "C#4 | D4 C#4 D4 C4 | A3 G3 F3", "A2 | Bb2 A2 Bb2 C3 | D3 A2 D3"]
      ),
    },
    goals: [
      { d: 5, name: "חצי", note: "הפרזה הראשונה יוצאת מהטוניקה ונעצרת על {5}." },
      { d: 3, name: "מז׳ור מקביל", note: "פה מז׳ור. הצליל דו, בלי דיאז, הוא הסימן שהמקום השתנה." },
      { d: 5, name: "חצי", note: "מתחילים בפה, וחוזרים דרך סול אל לה." },
      { d: 1, name: "טוניקה", note: "ירידה אחת ישרה אל הסוף." },
    ],
  },
  {
    label: "במשקל שלושה", credit: OWN,
    note: "חצי ורבע בכל תיבה. הקצב מתנדנד יותר, והתוכנית אותה תוכנית.",
    music: {
      key: F, ...four, bpm: 100, meter: [3, 4], halts: [10, 22, 34, 46],
      voices: join(
        ["C5q | A4h Bb4q | C5h D5q | C5h Bb4q | A4h", "A4q | A4h G4q | F4h F4q | F4h G4q | A4h", "C4q | D4h D4q | C4h Bb3q | C4h C4q | C4h", "F3q | F#2h G2q | A2h Bb2q | A2h E3q | F3h"],
        ["C5q | D5h C5q | Bb4h A4q | A4h G4q | G4h", "A4q | Bb4h A4q | G4h F4q | F4h F4q | E4h", "C4q | Bb3h C4q | C4h C4q | C4h B3q | C4h", "F2q | Bb2h F2q | E2h F2q | F3h G3q | C3h"],
        ["G4q | A4h Bb4q | A4h G4q | F4h E4q | D4h", "E4q | F4h E4q | F4h E4q | D4h C#4q | D4h", "C4q | C4h Bb3q | C4h Bb3q | A3h G3q | F3h", "C4q | F3h G3q | F3h G3q | D3h A2q | D3h"],
        ["A4q | A4h Bb4q | C5h A4q | G4h G4q | F4h", "D4q | C4h D4q | C4h C4q | D4h E4q | F4h", "F3q | F3h F3q | G3h A3q | Bb3h Bb3q | A3h", "D3q | F3h D3q | E3h F3q | Bb2h C3q | F2h"]
      ),
    },
    goals: [
      { d: 1, name: "טוניקה", note: "הפרזה הראשונה נשארת בבית. הסופרן על {3}, ולכן זה עדיין לא סוף." },
      { d: 5, name: "דומיננטה", note: "יציאה אל דו, עם סי בקר בדרך." },
      { d: 6, name: "סובמדיאנטה", note: "רה מינור. דו♯ הוא הצליל המוביל שלו." },
      { d: 1, name: "טוניקה", note: "חזרה, והפעם המלודיה יורדת עד {1}." },
    ],
  },
];

export const SEAMS: Example[] = [
  { label: "הדומיננטה נמשכת", key: G, ...four, halts: [7, 15], ends: false, voices: join(A1, A2), mark: [[3, 7], [3, 8], [3, 9]], tags: [[7, "{5}"], [8, "{5}"], [9, "{1}"]], note: "הפרזה הראשונה נעצרת על {5}, והשנייה מתחילה עליו. הפתרון בא רק בתחילת התיבה הבאה. הנשימה באמצע, האקורד לא." },
  {
    label: "דומיננטה משנית", key: C, ...four, halts: [7, 15],
    voices: ["x G4q | C5 B4 C5 D5 | C5 A4 B4 C5 | D5 C5 B4 C5 | D5 B4 C5", "x G4q | G4 G4 G4 F4 | G4 A4 G#4 A4 | G4 G4 F4 G4 | A4 G4 G4", "x E4q | E4 D4 C4 B3 | C4 C4 E4 E4 | D4 E4 F4 E4 | D4 D4 E4", "x C3q | E3 F3 E3 D3 | E3 F3 E3 A2 | B2 C3 D3 E3 | F3 G3 C3"],
    mark: [[1, 7], [1, 8]], tags: [[7, "סול♯"], [8, "לה"]],
    note: "הפרזה נעצרת על אקורד מי מז׳ור, הדומיננטה של לה מינור. סול♯ חייב להמשיך, ולכן הפרזה הבאה מתחילה מיד בלה.",
  },
];

export const AGAIN: Story[] = [
  {
    label: "עצירה והתחלה מחדש", credit: "פרזה 1 ופרזה 4 מהכורל הראשון",
    note: "שתי הפרזות מתחילות כמעט אותו דבר. הראשונה נעצרת רגע לפני הסוף, השנייה משלימה.",
    music: { key: G, ...four, halts: [7, 15], voices: join(A1, A4) },
    spans: [[0, 8, "נעצרת"], [8, 16, "מגיעה לסוף"]],
    steps: [
      { label: "השלד", key: G, of: [0, 3], starts: false, ends: false, light: true, voices: ["x B4w | A4h. B4q~ | B4w | A4h G4h", "x G3w | D3w | B2w | D3h G2h"], tags: [[1, "עצירה"], [2, "מהתחלה"]], note: "{3-2} ונעצרים. אחר כך {3-2-1}. ההפסקה באמצע היא מה שמחזיק את שתי הפרזות יחד." },
    ],
  },
];

const T = "x A4q | A4 Bb4 C5 A4 | G4 G4 F4h";
export const TWICE: Example[] = [
  { label: "בפעם הראשונה", key: F, ...four, voices: [T, "x C4q | C4 C4 C4 D4 | D4 E4 F4h", "x F3q | F3 E3 F3 F3 | G3 Bb3 A3h", "x F3q | F2 G2 A2 D3 | Bb2 C3 D3h"], note: "אותה מלודיה בדיוק תחזור עוד רגע. לכן בפעם הראשונה הבס לא מסיים, אלא עולה אל {6}." },
  { label: "בפעם השנייה", key: F, ...four, voices: [T, "x C4q | C4 D4 C4 C4 | D4 E4 F4h", "x F3q | E3 F3 G3 A3 | Bb3 Bb3 A3h", "x F2q | A2 D3 E3 F3 | Bb2 C3 F2h"], note: "עכשיו {5-1}. המלודיה לא השתנתה, אבל רק כאן שומעים סוף." },
];
