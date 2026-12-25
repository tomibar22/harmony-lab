import type { Example, Fit } from "../lesson";

const part = { starts: false, ends: false } as const;
const C = ["דו", "major"] as Example["key"];

export const MAIN: Example[] = [
  {
    label: "הסופרן זז", key: C,
    voices: ["3 r E5 D5 C5 | B4 C5 D5 E5 | D5 E5 F5 D5 | C5 B4 A4 G4 | B4 C5 D5 B4 | A4 F4 E4 F4 | G4 A4 B4 A4 | B4 C5 A4 B4 | C5", "1 G4 F4 A4 G4 D4 D4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"],
    note: "הקו המהיר למעלה, והשניים שמתחתיו מחזיקים את ההרמוניה.",
  },
  {
    label: "האמצע זז", key: ["מי♭", "major"],
    voices: ["cf Eb4 F4 G4 F4 Bb4 C5 Ab4 G4 F4 Eb4", "3 r G3 Eb4 D4 | C4 Bb3 Ab3 C4 | D4 G4 F4 Eb4 | C4 D4 Eb4 F4 | G4 F4 Eb4 F4 | G4 Ab4 G4 Eb4 | D4 C4 Bb3 Ab3 | Bb3 Ab3 G3 Ab3 | Bb3 F3 G3 Ab3 | Bb3", "1 Eb3 Ab3 Bb3 Ab3 G3 Eb3 F3 Bb2 D3 Eb3"],
    note: "התנועה בפנים. יש לה פחות מקום, ולכן היא נשארת קרובה לצעדים.",
  },
  {
    label: "הבס זז", key: ["פה", "major"],
    voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "1 F4 E4 C4 D4 G4 A4 A4 F4 E4 F4", "3 r F3 E3 D3 | C3 D3 C3 Bb2 | C3 E3 F3 E3 | D3 Bb2 C3 D3 | C3 Bb2 C3 D3 | F3 E3 D3 E3 | F3 G3 F3 E3 | F3 G3 A3 Bb3 | C4 D4 Bb3 C4 | F3"],
    note: "הצליל הראשון בכל תיבה קובע את האקורד. השאר מחברים אל האקורד הבא.",
  },
];

export const CHORD: Example[] = [
  { label: "משלים צליל", key: C, ...part, voices: ["3 C5 G4 A4 B4 | C5", "1 E4 E4", "cf C3 A3"], mark: [[0, 1]], note: "על הפעמה החזקה חסרה הקווינטה. הרבע השני מוסיף אותה, ומשם עולים בצעדים." },
  { label: "נע בתוך האקורד", key: C, ...part, voices: ["3 G4 E5 D5 C5 | B4", "1 E4 G4", "cf C3 G3"], mark: [[0, 1], [0, 3]], note: "סול, מי ודו שייכים כולם לאקורד. רה עובר ביניהם." },
  { label: "שכן", key: C, ...part, voices: ["3 G4 F4 G4 A4 | B4", "1 E4 D4", "cf C3 G3"], mark: [[0, 1]], note: "פה דיסוננטי מול שני הקולות האחרים, וחוזר מיד לסול." },
  { label: "קמביאטה", key: C, ...part, voices: ["3 C5 B4 G4 A4 | B4", "1 E4 D4", "cf C3 G3"], mark: [[0, 1]], note: "אותה תבנית מהיחידה הקודמת. הקפיצה מגיעה לקווינטה של האקורד ומשלימה אותו." },
];

export const BASS: Example[] = [
  { label: "עובר בבס", key: C, ...part, voices: ["1 C5 B4", "cf E4 G4", "3 A3 B3 C4 A3 | G3"], mark: [[2, 1]], note: "סי דיסוננטי מול שני הקולות שמעליו. הבס ממשיך לדו, ומשם חוזר." },
  { label: "קווינטות עם הבס", key: C, ...part, voices: ["1 C5 B4", "cf E4 D4", "3 A3 C4 B3 A3 | G3"], breaks: "parallel-fifths", note: "לה–מי ואחריהן סול–רה. כשיש שלושה קולות יש שלושה זוגות, וכל אחד מהם נבדק." },
];

export const ENDINGS: Example[] = [
  { label: "{7} בסופרן", key: C, starts: false, voices: ["3 D5 C5 A4 B4 | C5", "1 F4 E4", "cf D3 C3"], note: "קמביאטה שמסתיימת בצליל המוביל. {7} על הרבע הרביעי." },
  { label: "{7} באמצע", key: ["לה", "minor"], starts: false, voices: ["cf B4 A4", "3 G#4 F#4 A4 G#4 | A4", "1 E4 A3"], note: "סול♯ בתחילת התיבה ובסופה, ושני השכנים שלו ביניהם." },
  { label: "{7} בקול מחזיק", key: ["פה", "major"], starts: false, voices: ["cf G4 F4", "1 E4 F4", "3 C4 D4 Bb3 C4 | F3"], note: "הצליל המוביל נמצא בקול של התווים השלמים, והבס מקיף את {5}." },
];

export const THREE: Example[] = [
  {
    label: "שני קולות", key: C,
    voices: ["3t r G5 F5 | E5 D5 C5 | B4 A4 B4 | D5 E5 F5 | D5 C5 B4 | G4 F4 E4 | F4 A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"],
    note: "רוב התיבות הן שלושה צעדים, או צליל והשכן שלו.",
  },
  {
    label: "שלושה קולות", key: ["סול", "major"],
    voices: ["3t r B4 G4 | F#4 E4 D4 | C4 E4 F#4 | G4 A4 G4 | F#4 D4 C4 | B3 C4 B3 | D4 E4 F#4 | G4 A4 G4 | F#4 E4 F#4 | G4", "1 D4 C4 A3 B3 A3 G3 B3 B3 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"],
    note: "אותם כללים מעל שני קולות מחזיקים. {7} על הרבע השלישי, צמוד לטוניקה.",
  },
];

export const FITS: Fit[] = [
  {
    label: "ארבעה רבעים", key: C, ...part, voices: ["3 C5 G4 A4 B4 | C5", "1 E4 E4", "cf C3 A3"], gap: [0, 1], tries: ["G4", "F4", "B4", "D5", "E5"],
    good: { G4: "משלים את האקורד, ומשאיר מקום לעלות בצעדים." },
  },
  {
    label: "שלושה רבעים", key: C, ...part, voices: ["3t E4 F4 G4 | A4", "cf C4 F3"], gap: [0, 1], tries: ["F4", "D4", "A4", "C5", "B4"],
    good: { F4: "עובר דיסוננטי. התיבה הופכת לסולם אחד." },
  },
];
