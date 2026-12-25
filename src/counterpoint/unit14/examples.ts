import type { Example, Story } from "../lesson";

const light = { starts: false, ends: false, light: true } as const;
const C = ["דו", "major"] as Example["key"];
const OWN = "קטע מקורי";

export const ONE: Story[] = [
  {
    label: "אקורד אחד", credit: OWN, chords: "CEG BDF CEG GBD CEG", spans: [[0, 20, "דו מז׳ור"]],
    music: { key: C, voices: ["x C5q D5e C5e G4q C5q | D5q E5e D5e B4q D5q | E5q F5e E5e C5q E5q | D5q E5e D5e B4q D5q | C5w", "x G4h E4h | F4h F4h | G4h G4h | G4h F4h | E4w", "x E4h C4q E4q | D4h B3h | C4h E4h | B3h G3h | C4w"] },
    note: "חמש תיבות, הרבה אקורדים. אבל הכול מתחיל בדו מז׳ור, מסתובב, וחוזר אליו.",
    steps: [
      { label: "אקורד לתיבה", key: C, ...light, voices: ["1 C5 D5 E5 D5 C5", "1 G4 F4 G4 G4 E4", "cf E4 D4 C4 B3 C4"], spans: [[0, 20, "דו מז׳ור"]], tags: [[4, "עובר"], [12, "שכן"]], note: "האקורדים בתיבות 2 ו־4 לא מתחילים שום דבר חדש. הם מחברים בין צורות של אותו אקורד." },
    ],
  },
];

export const EXCHANGE: Example[] = [
  { label: "עם צליל עובר", key: C, ...light, voices: ["1 E5 D5 C5", "1 G4 F4 G4", "cf C4 D4 E4"], mark: [[0, 0], [2, 2], [0, 2], [2, 0]], note: "למעלה מי–דו, למטה דו–מי. שני הקולות התחלפו, ורה נשמע באמצע בשניהם." },
  { label: "ישר", key: C, ...light, voices: ["1 E5 C5", "1 G4 G4", "cf C4 E4"], mark: [[0, 0], [2, 1], [0, 1], [2, 0]], note: "אותם חילופים בקפיצה. האקורד לא השתנה." },
  { label: "בכיוון ההפוך", key: C, ...light, voices: ["1 C5 D5 E5", "1 G4 F4 G4", "cf E4 D4 C4"], mark: [[0, 0], [2, 2], [0, 2], [2, 0]], note: "גם לשם וגם חזרה. אפשר לחבר את שני הכיוונים לארבע תיבות על אקורד אחד." },
  { label: "קול פנימי", key: C, ...light, voices: ["1 G5 F5 G5", "1 E5 D5 C5", "cf C4 D4 E4"], mark: [[1, 0], [2, 2], [1, 2], [2, 0]], note: "החילופים בין האמצעי לבס. למעלה רק שכן." },
];

export const TYPES: Example[] = [
  { label: "אקורד עובר", key: C, ...light, voices: ["1 C5 B4 C5", "1 G4 F4 G4", "cf C4 D4 E4"], tags: [[4, "עובר"]], note: "הבס הולך בצעדים מדו למי. האקורד באמצע נבנה מעל הצליל העובר." },
  { label: "אקורד שכן", key: C, ...light, voices: ["1 E5 D5 E5", "1 G4 G4 G4", "cf C4 B3 C4"], tags: [[4, "שכן"]], note: "הבס יורד לצליל שכן וחוזר. האקורד הוא סול מז׳ור, אבל הוא לא מרגיש כמו תחנה." },
  { label: "שכן מעל בס עומד", key: C, ...light, allow: ["dissonance"], voices: ["1 G4 A4 G4", "1 E4 F4 E4", "cf C4 C4 C4"], tags: [[4, "שכן"]], note: "רק הקולות העליונים זזים. נוצר אקורד עם קוורטה, וזה בסדר כי הבס לא זז." },
  { label: "אקורד מקשט", key: C, ...light, voices: ["1 E5 F5 E5", "1 G4 A4 G4", "cf C4 F3 C4"], tags: [[4, "מקשט"]], note: "כאן הבס קופץ, אבל למעלה עדיין יש שכנים. אחרי תיבה אחת חוזרים הביתה." },
];

export const LONG: Story[] = [
  {
    label: "פרזה שלמה", credit: OWN, chords: "GBD DF#A GBD DF#AC GBD ACE DF#A GBD",
    spans: [[0, 20, "סול מז׳ור נמשך"], [20, 32, "המהלך"]],
    music: {
      key: ["סול", "major"],
      voices: [
        "x B4q C5e B4e G4q B4q | A4q B4e A4e F#4q A4q | B4q C5e B4e G4q B4q | C5q D5e C5e A4q C5q | D5q E5e D5e B4q D5q | C5q. E5e C5h | A4q B4e A4e F#4q A4q | G4w",
        "x D4w | D4w | D4w | F#4w | G4w | A4h E4h | F#4h D4h | G4w",
        "x G3h D3h | F#3h D3h | G3h D3h | A3h F#3h | B3h G3h | C4h A3h | D4h D3h | G3w",
      ],
    },
    note: "שמונה תיבות. נסו לשמוע מתי באמת קורה משהו חדש.",
    steps: [
      { label: "אקורד לתיבה", key: ["סול", "major"], ...light, voices: ["1 B4 A4 B4 C5 D5 C5 A4 G4", "1 D4 D4 D4 F#4 G4 A4 F#4 G4", "cf G3 F#3 G3 A3 B3 C4 D4 G3"], spans: [[0, 20, "סול מז׳ור נמשך"], [20, 32, "המהלך"]], tags: [[4, "שכן"], [12, "עובר"]], note: "חמש תיבות הן אקורד אחד: שכן בתיבה 2, עובר בתיבה 4. רק אז מתחיל המהלך אל הסיום." },
      { label: "השלד", key: ["סול", "major"], ...light, loose: true, voices: ["1 B4 C5 A4 G4", "1 G4 A4 F#4 G4", "cf G3 C4 D4 G3"], note: "ארבעה אקורדים. אלה התחנות, וכל השאר מאריך את הראשונה." },
    ],
  },
];

export const TENTHS: Story[] = [
  {
    label: "ירידה בדצימות", credit: OWN, chords: "FAC CEG DFA ACE BDF FAC FAC FAC", spans: [[0, 16, "פה מז׳ור"]],
    music: { key: ["פה", "major"], voices: ["x A5e Bb5e A5q G5e A5e G5q | F5e G5e F5q E5e F5e E5q | D5e E5e D5q C5e D5e C5q | A4h F4h", "x C5h C5h | A4h A4h | F4h F4h | C4h C4h", "x F4q C4q E4q C4q | D4q A3q C4q A3q | Bb3q F3q A3q F3q | F3h F2h"] },
    note: "מוטיב אחד חוזר שש פעמים, כל פעם צעד נמוך יותר.",
    steps: [{ label: "השלד", key: ["פה", "major"], ...light, allow: ["direct"], voices: ["1 A5 G5 F5 E5 D5 C5 A4 F4", "1 C5 C5 A4 A4 F4 F4 C4 C4", "cf F4 E4 D4 C4 Bb3 A3 F3 F2"], spans: [[0, 32, "פה מז׳ור"]], note: "שש דצימות ברצף. בתרגיל זה היה יותר מדי, וכאן זאת דרך אחת ארוכה בתוך אקורד אחד. הקול האמצעי מפריד בין הקווינטות." }],
  },
];

export const FIFTHS: Story[] = [
  {
    label: "רק בקישוט", credit: OWN, chords: "CEG GBD CEG",
    music: { key: C, voices: ["x G5e A5e G5h. | G5e A5e G5h. | G5w", "x C5e D5e C5h. | B4w | C5w", "x C4w | G3w | C4w"] },
    note: "סול–לה–סול מעל דו–רה–דו: קווינטות מקבילות. שומעים אותן כטעות?",
    steps: [{ label: "השלד", key: C, ...light, voices: ["1 G5 G5 G5", "1 C5 B4 C5", "cf C4 G3 C4"], note: "בשלד אין שום קווינטות מקבילות. שני שכנים נפגשו לרגע, וזה הכול." }],
  },
  {
    label: "בשלד עצמו", credit: OWN, chords: "CEG DFA EGB FAC",
    music: { key: C, voices: ["x G4q C5e B4e C5q G4q | A4q D5e C5e D5q A4q | B4q E5e D5e E5q B4q | C5w", "x C4q E4q C4h | D4q F4q D4h | E4q G4q E4h | F4w"] },
    note: "הקו מלא תנועה. ובכל זאת משהו נשמע ריק.",
    steps: [{ label: "השלד", key: C, ...light, allow: ["parallel-fifths"], voices: ["1 G4 A4 B4 C5", "cf C4 D4 E4 F4"], note: "קווינטות מקבילות בין כל שתי תיבות. קישוט לא מסתיר אותן." }],
  },
  {
    label: "עם סקסטה באמצע", credit: OWN, chords: "CEG ACE DFA BDF EGB CEG FAC FAC",
    music: { key: C, voices: ["x G4q C5e G4e A4h | A4q D5e A4e B4h | B4q E5e B4e C5h~ | C5w", "x C4q E4q C4h | D4q F4q D4h | E4q G4q E4h | F4w"] },
    note: "אותה עלייה, עם שינוי קטן בכל תיבה.",
    steps: [{ label: "השלד", key: C, ...light, voices: ["4 G4 A4 | A4 B4 | B4 C5 | C5", "cf C4 D4 E4 F4"], note: "הסקסטה מגיעה לפני הקווינטה הבאה. עכשיו כל קווינטה מגיעה כשהקול העליון עומד." }],
  },
];
