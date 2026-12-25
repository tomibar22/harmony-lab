import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;
const C = ["דו", "major"] as Example["key"];

export const MAIN: Example[] = [
  {
    label: "מעל הקאנטוס", key: C,
    voices: ["3 r C5 G4 F4 | G4 A4 B4 C5 | D5 E5 F5 G5 | A5 G5 F5 C5 | B4 D5 E5 D5 | C5 B4 A4 G4 | F4 G4 A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"],
    note: "עלייה ארוכה עד לה, ירידה ארוכה בחזרה. קפיצות בודדות שוברות את הסולם.",
  },
  {
    label: "מתחת לקאנטוס", key: ["סי♭", "major"],
    voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "3 r Bb3 C4 D4 | A3 G3 A3 Bb3 | C4 D4 Eb4 F4 | G4 A4 G4 F4 | A4 Bb4 A4 F4 | Eb4 F4 G4 A4 | G4 Eb4 D4 C4 | Bb3 A3 Bb3 D4 | Eb4 C4 Bb3 A3 | Bb3"],
    note: "הבס זורם כמעט כולו בצעדים, ונוגע בסי♭ הגבוה רק פעם אחת.",
  },
];

export const STEPS: Example[] = [
  { label: "עובר", key: C, ...part, voices: ["3 C5 B4 A4 G4 | F4", "cf A3 D4"], mark: [[0, 1], [0, 3]], note: "שני עוברים דיסוננטיים באותה תיבה, על הרבע השני והרביעי. הקו יורד סולם אחד רצוף." },
  { label: "שניים רצופים", key: C, ...part, voices: ["3 G4 F4 E4 D4 | C4", "cf B3 A3"], mark: [[0, 1], [0, 2]], note: "כאן פה ומי דיסוננטיים שניהם. בקו שיורד או עולה ברצף אפשר לעבור דרך שניים." },
  { label: "שכן", key: C, ...part, voices: ["3 C5 B4 C5 D5 | E5", "cf A3 C4"], mark: [[0, 1]], note: "צעד הצידה וחזרה. במין השני זה היה אסור, וכאן זה מותר: התו קצר, והחזרה מיידית." },
  { label: "קפיצה לדיסוננס", key: C, ...part, voices: ["3 E5 A4 D5 C5 | B4", "cf C4 D4"], breaks: "dissonance", note: "רה הוא נונה, ומגיעים אליו בקפיצה. גם במין השלישי דיסוננס רגיל נכנס ויוצא בצעד." },
];

export const PATTERNS: Example[] = [
  { label: "שכן כפול", key: C, ...part, voices: ["3 C5 D5 B4 C5 | D5", "cf C4 B3"], mark: [[0, 1], [0, 2]], note: "שני השכנים בזה אחר זה: מלמעלה, מלמטה, וחזרה הביתה. ממשיכים בצעד." },
  { label: "מתחיל מלמטה", key: C, ...part, voices: ["3 C5 B4 D5 C5 | D5", "cf C4 B3"], mark: [[0, 1], [0, 2]], note: "אפשר גם להפוך את הסדר. מלמעלה בדרך כלל זורם טוב יותר." },
  { label: "קמביאטה", key: C, ...part, voices: ["3 C5 B4 G4 A4 | B4", "cf C4 G3"], mark: [[0, 1]], note: "סי דיסוננטי, ובמקום להמשיך בצעד הוא קופץ טרצה לאותו כיוון. שני הצעדים שאחריו חוזרים וממלאים את החור." },
  { label: "קמביאטה שבורה", key: C, ...part, voices: ["3 C5 B4 G4 C5 | D5", "cf C4 B3"], breaks: "dissonance", note: "אותה פתיחה, בלי ההשלמה. בלי לה וסי, הקפיצה מהדיסוננס נשארת לא מוסברת." },
];

export const LEAPS: Example[] = [
  { label: "אקורד ואז צעד", key: C, ...part, voices: ["3 G4 E5 C5 B4 | A4", "cf C4 D4"], mark: [[0, 1], [0, 2]], note: "קפיצה למעלה, וחזרה למטה דרך צלילי האקורד. הכיוון מתחלף, והקו נשאר מאוזן." },
  { label: "קפיצה בתחילת ריצה", key: C, ...part, voices: ["3 E5 C5 D5 E5 | F5", "cf C4 D4"], mark: [[0, 1]], note: "טרצה אחת מפנה מקום לעלייה של שלושה צעדים." },
  { label: "פעמיים לאותו כיוון", key: C, ...part, voices: ["3 E5 C5 G4 A4 | B4", "cf C4 G3"], breaks: "leaps", note: "מי–דו–סול נשמע כמו ליווי, לא כמו שירה. אחרי קפיצה מחליפים כיוון או עוברים לצעדים." },
];

export const PERFECTS: Example[] = [
  { label: "מרבע רביעי", key: C, ...part, voices: ["3 C5 B4 A4 G4 | A4", "cf C4 D4"], breaks: "parallel-fifths", note: "קווינטה צמודה לקווינטה. אסור, כמו תמיד." },
  { label: "מרבע שלישי", key: C, ...part, voices: ["3 E4 F4 G4 E4 | A4", "cf C4 D4"], breaks: "parallel-fifths", allow: ["direct"], note: "רק תו אחד מפריד בין הקווינטות. ברבעים הוא חולף מהר מדי." },
  { label: "מפעמה חזקה", key: C, ...part, voices: ["3 G4 E5 C5 B4 | A4", "cf C4 D4"], mark: [[0, 0], [0, 4]], note: "שלושה תווים מפרידים, ולכן זה מותר. גם כאן לא עושים את זה שלוש פעמים ברצף." },
];

export const GROW: Example[] = [
  { label: "מין ראשון", key: C, voices: ["1 C5 B4 D5 C5 B4 A4 G4 B4 C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"], note: "זה השלד. תו אחד לכל תיבה." },
  { label: "מין שני", key: C, voices: ["2 r C5 | B4 C5 | D5 A4 | C5 G4 | B4 G4 | A4 F4 | G4 E4 | A4 B4 | C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"], note: "אותו שלד, ועוד תו בכל תיבה." },
  {
    label: "מין שלישי", key: C, voices: ["3 r C5 D5 C5 | B4 A4 B4 C5 | D5 E5 C5 D5 | C5 G5 E5 D5 | B4 C5 D5 C5 | A4 B4 C5 D5 | G4 A4 B4 A4 | B4 C5 A4 B4 | C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"],
    mark: [[0, 1], [0, 4], [0, 8], [0, 12], [0, 16], [0, 20], [0, 24], [0, 28], [0, 32]],
    note: "הצלילים הירוקים הם אותו שלד בדיוק. מה שביניהם מקיף אותם, עובר ביניהם, ומטפס פעם אחת אל סול.",
  },
];

export const ENDINGS: Example[] = [
  { label: "עלייה", key: C, starts: false, voices: ["3 F4 G4 A4 B4 | C5", "cf D4 C4"], note: "ארבעה צעדים אל הטוניקה. {7} על הרבע הרביעי." },
  { label: "שכן כפול", key: C, starts: false, voices: ["3 B4 C5 A4 B4 | C5", "cf D4 C4"], note: "{7} מופיע פעמיים, ושני השכנים שלו ביניהן." },
  { label: "קול תחתון", key: C, starts: false, voices: ["cf D5 C5", "3 G4 F4 G4 B4 | C5"], note: "מתחת לקאנטוס {5} תופס את הפעמה החזקה, ו־{7} את הרבע האחרון." },
  { label: "מינור", key: ["לה", "minor"], starts: false, voices: ["3 F#4 G#4 A4 G#4 | A4", "cf B3 A3"], note: "{6} ו־{7} מוגבהים, כי הקו עולה אל הטוניקה." },
];

export const FITS: Fit[] = [
  {
    label: "הרבע השלישי", key: C, ...part, voices: ["3 C5 B4 G4 A4 | B4", "cf C4 G3"], gap: [0, 2], tries: ["G4", "F4", "C5", "D5", "E5"],
    good: { G4: "קמביאטה. הקפיצה מטה, ואחריה שני צעדים שחוזרים למעלה." },
  },
  {
    label: "הרבע הרביעי", key: C, ...part, voices: ["3 E5 D5 C5 B4 | A4", "cf C4 F4"], gap: [0, 3], tries: ["B4", "A4", "G4", "D5", "F5"],
    good: { B4: "עובר דיסוננטי, והסולם נמשך עד לה." },
  },
];
