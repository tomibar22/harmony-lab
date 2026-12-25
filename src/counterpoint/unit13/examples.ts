import type { Example, Story } from "../lesson";

const part = { starts: false, ends: false } as const;
const light = { starts: false, ends: false, light: true } as const;
const C = ["דו", "major"] as Example["key"];
const OWN = "קטע מקורי";

export const HIDDEN: Story[] = [
  {
    label: "קטע קצר", credit: OWN, chords: "CEG FAC CEG GBD CEG",
    music: { key: C, voices: ["x E5e D5e E5q G4q E5q | F5e E5e F5q A4q F5q | E5e D5e E5q C5q E5q | D5e C5e D5q B4q D5q | E5h C5h", "x C3h G3h | F3h A3h | C4h G3h | G3h G2h | C3w"] },
    note: "הקו העליון קופץ הלוך ושוב. נסו לשמוע שני קולות: אחד למעלה ואחד למטה.",
    steps: [{ label: "הקולות בנפרד", key: C, ...light, of: [0, 0, 1], voices: ["1 E5 F5 E5 D5 E5", "1 G4 A4 C5 B4 C5", "cf C3 F3 C4 G3 C3"], note: "כל אחד מהם קו פשוט. ביחד עם הבס אלה שלושה קולות." }],
  },
  {
    label: "סוויטה לצ׳לו", credit: "י״ס באך, סוויטה לצ׳לו בסול מז׳ור, פרלוד, תיבות 1–4",
    music: {
      key: ["סול", "major"], bpm: 72,
      voices: ["x G2s D3s B3s A3s B3s D3s B3s D3s G2s D3s B3s A3s B3s D3s B3s D3s | G2s E3s C4s B3s C4s E3s C4s E3s G2s E3s C4s B3s C4s E3s C4s E3s | G2s F#3s C4s B3s C4s F#3s C4s F#3s G2s F#3s C4s B3s C4s F#3s C4s F#3s | G2s G3s B3s A3s B3s G3s B3s G3s G2s G3s B3s A3s B3s G3s B3s F#3s"],
    },
    note: "כלי אחד, תו אחד בכל רגע, ובכל זאת שומעים הרמוניה שלמה.",
    steps: [{ label: "הקולות בנפרד", key: ["סול", "major"], ...light, allow: ["dissonance"], of: [0, 0, 0], voices: ["1 B3 C4 C4 B3", "1 D3 E3 F#3 G3", "cf G2 G2 G2 G2"], note: "למעלה שכן, באמצע עלייה בצעדים, ולמטה סול אחד שנשאר. בתיבות 2 ו־3 הוא לא מתאים לאקורד, וזה בסדר לבס שעומד במקום." }],
  },
];

export const UNFOLD: Example[] = [
  { label: "יחד", key: C, ...part, voices: ["1 E5 D5 C5", "1 G4 G4 E4", "cf C4 B3 C4"], note: "שלושה קולות רגילים." },
  { label: "זה אחר זה", key: C, ...part, voices: ["x E5h G4h | D5h G4h | C5h E4h", "x C4w | B3w | C4w"], note: "אותם שני קולות עליונים, מנוגנים אחד אחרי השני. זאת פריסה." },
  { label: "מלמטה למעלה", key: C, ...part, voices: ["x G4h E5h | G4h D5h | E4h C5h", "x C4w | B3w | C4w"], note: "גם הסדר ההפוך עובד. הקול העליון פשוט מגיע מאוחר יותר." },
  { label: "עם מילוי", key: C, ...part, voices: ["x E5e D5e C5q G4h | D5e C5e B4q G4h | C5e B4e A4e G4e E4h", "x C4w | B3w | C4w"], note: "ממלאים את הקפיצה בצעדים, והאוזן עדיין עוקבת אחרי שני הקולות." },
];

export const OCTAVE: Example[] = [
  { label: "צעד", key: C, ...part, voices: ["x E5h D5h | C5w", "x C4h G3h | C4w"], mark: [[0, 0], [0, 1], [0, 2]], note: "מי–רה–דו, הכול באותה אוקטבה." },
  { label: "נונה", key: C, ...part, voices: ["x E5h D4h | C5w", "x C4h G3h | C4w"], mark: [[0, 1]], note: "רה ירד אוקטבה. הצעד מלמעלה הפך לנונה, והצעד הבא לספטימה." },
  { label: "ספטימה", key: C, ...part, voices: ["x E5h D5h | C6w", "x C4h G3h | C4w"], mark: [[0, 2]], note: "הפעם דו עלה. במקום סקונדה למטה, ספטימה למעלה." },
  { label: "דרך האקורד", key: C, ...part, voices: ["x E5q C5q G4q D4q | C4w", "x C4h G3h | C3w"], mark: [[0, 0], [0, 3], [0, 4]], note: "הדרך למטה עוברת בצלילי האקורד, וכל השאר ממשיך משם." },
];

export const JUMPS: Story[] = [
  {
    label: "ירידה מתחלפת", credit: OWN, chords: "FAC GBD FAC CEGB FAC",
    music: { key: ["פה", "major"], voices: ["x C5q. F4e A4q C5q | Bb5q. A5e G5q D5q | A4q. C5e F4q A4q | G5q. E5e C5q Bb4q | A4w", "x A3h F3h | G3h Bb3h | F3h A3h | C4h C3h | F3w"] },
    note: "הקו נראה פרוע: ספטימות ונונות לכל כיוון.",
    steps: [
      { label: "הצלילים העיקריים", key: ["פה", "major"], ...light, allow: ["melodic", "direct"], voices: ["1 C5 Bb5 A4 G5 A4", "cf A3 G3 F3 C4 F3"], note: "צליל אחד בכל תיבה. חלקם אוקטבה גבוה מדי." },
      { label: "באוקטבה אחת", key: ["פה", "major"], ...light, voices: ["1 C5 Bb4 A4 G4 A4", "cf A3 G3 F3 C4 F3"], note: "אחרי שמחזירים אותם למקום נשארים רק צעדים." },
    ],
  },
];

export const INNER: Story[] = [
  {
    label: "אל הקול הפנימי", credit: OWN, chords: "CEG GBD FAC CEG",
    music: { key: C, voices: ["x G5q F5q E5h | G5q F5e E5e D5h | A5q G5q F5h | G5q F5q E5h", "x C4h G3h | B3h G3h | F3h A3h | C4w"] },
    note: "כל תיבה יורדת. האם המלודיה כולה יורדת?",
    steps: [{ label: "הקולות בנפרד", key: C, ...light, of: [0, 0, 1], voices: ["1 G5 G5 A5 G5", "1 E5 D5 F5 E5", "cf C4 B3 F3 C4"], note: "לא. הקול העליון נשאר סביב סול, ובכל תיבה הקו יורד ממנו אל הקול הפנימי." }],
  },
  {
    label: "הפנימי עולה למעלה", credit: OWN, chords: "DFA ACE DFA",
    music: { key: ["רה", "major"], voices: ["x A4q. D5e F#4q A4q | A4q. C#5e E4q A4q | F#4q. D5e A4q F#4q", "x D3h F#3h | A2h C#3h | D3w"] },
    note: "הצלילים הגבוהים ביותר הם רה, דו♯, רה. מאיפה הם?",
    steps: [{ label: "הקולות בנפרד", key: ["רה", "major"], ...light, of: [0, 0, 1], voices: ["1 A4 A4 F#4", "1 D4 C#4 D4", "cf D3 A2 D3"], note: "מהקול הפנימי, אוקטבה למטה. הם הוקפצו מעל המלודיה כדי לתת לה צבע." }],
  },
];

export const CHAIN: Story[] = [
  {
    label: "השהיות", credit: OWN, chords: "CEG BCDF ABCE GABD",
    music: { key: C, voices: ["x E4q C5q E4q C5q | D4q C5q F4q B4q | C4q B4q E4q A4q | B3q A4q D4q G4q"] },
    note: "רה–דו, דו–סי, סי–לה: ספטימות מלודיות בפעמה החזקה. מה עושה אותן טבעיות?",
    steps: [{ label: "הקולות בנפרד", key: C, ...light, of: [0, 0], voices: ["4 r C5 | C5 B4 | B4 A4 | A4 G4", "cf E4 D4 C4 B3"], note: "הן השהיות. בין שני קולות זאת שרשרת [7–6] רגילה." }],
  },
  {
    label: "קווינטות וסקסטות", credit: OWN, chords: "CEG ACE DFA BDF EGB CEG FAC FAC",
    music: { key: C, voices: ["x C4e E4e G4q C4e E4e A4q | D4e F4e A4q D4e F4e B4q | E4e G4e B4q E4e G4e C5q | F4e A4e C5h."] },
    note: "אותה תבנית עולה צעד בכל פעם.",
    steps: [{ label: "הקולות בנפרד", key: C, ...light, of: [0, 0], voices: ["4 G4 A4 | A4 B4 | B4 C5 | C5", "cf C4 D4 E4 F4"], note: "[5–6] [5–6] [5–6], בקו אחד." }],
  },
];
