import type { Example, Story } from "../lesson";

const C = ["דו", "major"] as Example["key"];
const F = ["פה", "major"] as Example["key"];
const G = ["סול", "major"] as Example["key"];
const Am = ["לה", "minor"] as Example["key"];
const OWN = "קטע מקורי";
const up = { pickup: 1, bpm: 72 } as const;
const plain = { ...up, chorale: true } as const;

export const PHRASE: Story[] = [
  {
    label: "פרזה אחת", credit: OWN,
    music: { key: G, ...up, voices: ["x D5q | D5q E5q D5q C5q | B4q A4e G4e G4h", "x G4q | A4q G4e A4e G4q A4q | G4q F#4q G4h", "x B3q~ | B3e A3e B3e C4e D4q E4q | D4q D4e C4e B3h", "x G3q | F#3q E3q B2q C3q | D3q D3q G2h"] },
    note: "אפשר לשיר כל קול לבד. השמיניות מחברות צלילים, מעכבות אותם או מקדימות אותם.",
    steps: [
      { label: "תו מול תו", key: G, ...plain, voices: ["x D5q | D5 E5 D5 C5 | B4 A4 G4h", "x G4q | A4 G4 G4 A4 | G4 F#4 G4h", "x B3q | A3 B3 D4 E4 | D4 D4 B3h", "x G3q | F#3 E3 B2 C3 | D3 D3 G2h"], note: "אקורד אחד לכל פעמה. זה השלד שהשמיניות מקשטות." },
      { label: "סופרן ובס", key: G, ...plain, voices: ["x D5q | D5 E5 D5 C5 | B4 A4 G4h", "x G3q | F#3 E3 B2 C3 | D3 D3 G2h"], of: [0, 3], note: "שני הקווים החיצוניים עומדים בזכות עצמם, כמו תרגיל בשני קולות. אם הם טובים, רוב העבודה כבר מאחוריכם." },
    ],
  },
];

const S = "x E5q D5q C5h", A = "x G4q G4q E4h", T = "x C4q B3q C4h", B = "x E3q G3q C3h";
const bar = { key: C, starts: false, bpm: 60 } as const;
export const FIGURES: Example[] = [
  { label: "בלי קישוט", ...bar, chorale: true, voices: [S, A, T, B], note: "שלושה אקורדים. עכשיו נקשט אותם בכל פעם בצורה אחרת." },
  { label: "עובר", ...bar, voices: [S, "x G4q G4e F4e E4h", T, B], mark: [[1, 2]], tags: [[1.5, "עובר"]], note: "האלט ממלא את הטרצה מסול למי. מעל {5} הוא נשמע כמו ספטימה." },
  { label: "שכן", ...bar, voices: [S, "x G4e A4e G4q E4h", T, B], mark: [[1, 1]], tags: [[0.5, "שכן"]], note: "האלט נשאר במקום, והשכן נותן לו קצת תנועה." },
  { label: "השהיה", ...bar, voices: [S, A, "x C4q~ C4e B3e C4h", B], mark: [[2, 1]], tags: [[1, "השהיה"]], note: "הטנור מאחר לרדת לסי. זאת ההשהיה הנפוצה ביותר בקדנצה: קוורטה מעל הבס שיורדת לטרצה, אל הצליל המוביל." },
  { label: "אנטיציפציה", ...bar, voices: ["x E5q D5e C5e C5h", A, T, B], mark: [[0, 2]], tags: [[1.5, "מקדים"]], note: "הסופרן מגיע לדו שמינית לפני כולם. נפוץ מאוד ממש לפני הסוף." },
  { label: "עובר על הפעמה", ...bar, voices: [S, A, T, "x E3q F3e G3e C3h"], mark: [[3, 1]], tags: [[1, "עובר"]], note: "צליל עובר שזז שמינית קדימה: הוא תפס את הפעמה, והבס האמיתי מאחר." },
  { label: "הכול יחד", ...bar, voices: ["x E5q D5e C5e C5h", "x G4e A4e G4e F4e E4h", "x C4q~ C4e B3e C4h", B], note: "אותם שלושה אקורדים. הקישוטים משתלבים, וכל אחד מהם עדיין ברור." },
];

const TUNE = "x A4q | A4 Bb4 C5 A4 | G4 G4 F4h";
export const BASSES: Example[] = [
  { label: "קופץ", key: F, ...plain, voices: [TUNE, "x F3q | F3 Bb2 F2 F3 | C3 C3 F2h"], note: "כל צליל נכון, אבל זה לא קו. הבס רק מסמן את היסוד של כל אקורד." },
  { label: "עולה איתה", key: F, ...plain, voices: [TUNE, "x F3q | F3 G3 A3 F3 | Bb2 C3 F2h"], note: "הבס הולך עם המלודיה בדצימות. נעים, וקל לשיר. קפיצה באה רק לפני הקדנצה." },
  { label: "יורד מולה", key: F, ...plain, voices: [TUNE, "x F3q | D3 Bb2 A2 F2 | G2 C3 F2h"], note: "המלודיה עולה והבס יורד. שני הקווים נשמעים עצמאיים יותר." },
  { label: "מקיף צליל", key: F, ...plain, voices: [TUNE, "x F3q | F3 D3 E3 F3 | Bb2 C3 F2h"], note: "הבס יוצא מפה, וחוזר אליו בצעדים דרך רה ומי. כל התיבה הראשונה היא בעצם פה אחד ארוך." },
];

export const CADENCES: Example[] = [
  { label: "שלמה", key: C, ...up, voices: ["x D5q | D5h C5h", "x A4q | G4h E4h", "x C4q~ | C4q B3q C4h", "x F3q | G3h C3h"], mark: [[2, 1], [2, 2]], tags: [[1, "4"], [2, "3"]], note: "{5} ואחריו {1} בבס. הטנור מעוכב, ולכן הצליל המוביל מגיע ברגע האחרון." },
  { label: "עם קוורטסקסט", key: C, ...plain, voices: ["x C5q | C5 B4 C5h", "x A4q | G4 G4 G4h", "x F4q | E4 D4 E4h", "x F3q | G3 G2 C3h"], note: "שני קולות מעוכבים יחד מעל {5}: סקסטה וקוורטה, שיורדות לקווינטה וטרצה." },
  { label: "חצי", key: C, ...plain, voices: ["x E5q | C5h B4h", "x G4q | A4h G4h", "x E4q | F4h D4h", "x C3q | F3h G3h"], note: "הפרזה נעצרת על {5}. שומעים פסיק, לא נקודה." },
  { label: "הטעיה", key: C, ...plain, voices: ["x D5q | D5h C5h", "x A4q | G4h E4h", "x A3q | B3h C4h", "x F3q | G3h A3h"], note: "הסופרן הגיע הביתה, והבס עלה אל {6}. המוזיקה חייבת להמשיך." },
];

const OUT = ["x E5q | D5 C5 D5 E5 | F5 D5 C5h", "x C3q | B2 A2 B2 C3 | F3 G3 C3h"];
export const INNER: Example[] = [
  { label: "אקורדים בלבד", key: C, ...plain, allow: ["melodic-leap"], voices: [OUT[0], "x C5q | G4 E4 G4 E4 | A4 G4 E4h", "x G4q | D4 A3 D4 G3 | D4 B3 E4h", OUT[1]], note: "כל אקורד שלם ותקין, אבל נסו לשיר את האלט. הוא מחפש צלילים חסרים במקום ללכת לאנשהו." },
  { label: "קווים", key: C, ...plain, voices: [OUT[0], "x G4q | G4 A4 G4 G4 | A4 B4 C5h", "x C4q | D4 E4 F4 E4 | D4 D4 E4h", OUT[1]], note: "אותו סופרן, אותו בס, אותם אקורדים. עכשיו האלט והטנור נעים בצעדים או נשארים במקום." },
];

export const LEADING: Example[] = [
  { label: "בסופרן: עולה", key: C, starts: false, bpm: 60, chorale: true, voices: ["x B4h C5h", "x G4h G4h", "x D4h E4h", "x G3h C3h"], mark: [[0, 0], [0, 1]], note: "בקול חיצוני כולם שומעים את סי, והוא חייב לעלות לדו." },
  { label: "בקול פנימי: יכול לקפוץ", key: C, starts: false, bpm: 60, chorale: true, voices: ["x D5h C5h", "x B4h G4h", "x D4h E4h", "x G3h C3h"], mark: [[1, 0], [1, 1]], note: "באלט סי יכול לרדת בקפיצה לסול. הדו נשמע בסופרן, והאקורד האחרון יוצא שלם." },
  { label: "אוקטבות", key: C, starts: false, bpm: 60, chorale: true, breaks: "parallel-octaves", voices: ["x E5h F5h", "x G4h A4h", "x C4h C4h", "x E3h F3h"], note: "הסופרן והבס עושים בדיוק אותו דבר. לרגע נשארו רק שלושה קולות." },
  { label: "בלי אוקטבות", key: C, starts: false, bpm: 60, chorale: true, voices: ["x E5h F5h", "x G4h A4h", "x C4h C4h", "x C3h F3h"], note: "מספיק להזיז את הבס. עכשיו הוא קופץ בזמן שהסופרן צועד." },
];

const SOP = "x E5q | C5 D5 C5 B4 | A4 G#4 A4h", LOW = "x A2q | C3 G#2 A2 B2 | C3 E3 A2h";
export const BUILD: Example[] = [
  { label: "1. המלודיה", key: Am, ...up, voices: [SOP], tags: [[0, "{5}"], [1, "{3}"], [7, "{1}"]], note: "קודם מבינים לאן היא הולכת: מ־{5} דרך {3} אל {1}. הסוף יורד אל הצליל המוביל וחוזר, אז צריך שם קדנצה שלמה." },
  { label: "2. הבס", key: Am, ...plain, voices: [SOP, LOW], note: "כותבים קודם את הקדנצה: מי, לה. אחר כך את הדרך אליה. כאן הבס מקיף את לה ואז עולה דרך סי ודו." },
  { label: "3. אלט וטנור", key: Am, ...plain, voices: [SOP, "x E4q | E4 E4 E4 D4 | E4 E4 E4h", "x C4q | C4 B3 A3 G#3 | A3 B3 C4h", LOW], note: "האלט כמעט לא זז, הטנור יורד ועולה בצעדים. אפשר לשיר את שניהם." },
  { label: "4. שמיניות", key: Am, ...up, voices: ["x E5e D5e | C5q D5q C5q B4q | A4q~ A4e G#4e A4h", "x E4q | E4q E4q E4q D4q | E4q E4q E4h", "x C4q | C4q B3q A3q G#3q | A3q B3q C4h", "x A2e B2e | C3q G#2q A2q B2q | C3e D3e E3q A2h"], mark: [[0, 1], [0, 7], [3, 1], [3, 7]], note: "שלושה צלילים עוברים והשהיה אחת. מוסיפים רק במקום שבו הקו מבקש." },
];
