import { walkAlong } from "../../twentieth/engine/chords";
import type { Example } from "../lesson";

const fns = (tonic: string, text: string) => ({ words: text.split(" "), is: [{ rule: "fn" as const, tonic, are: text.split(" ") as ("T" | "D" | "S")[] }] });

export const PARTS: Example[] = [
  { label: "לשניים", ...walkAlong([0, 6, 0], ["M"]), ...fns("C", "T T T"), note: "שני חלקים של שישה חצאי טונים. הכול טוניקה, רק הצבע מתחלף." },
  { label: "לשלושה", ...walkAlong([0, 4, 8, 0], ["M"]), ...fns("C", "T D S T"), note: "שלושה חלקים של ארבעה חצאי טונים. שלושה צלילים, ולכל אחד תפקיד אחר." },
  { label: "לארבעה", ...walkAlong([0, 3, 6, 9, 0], ["M"]), ...fns("C", "T T T T T"), note: "ארבעה חלקים של שלושה חצאי טונים. זה ציר שלם, ושוב הכול טוניקה." },
  { label: "לשישה", ...walkAlong([0, 2, 4, 6, 8, 10, 0], ["M"]), ...fns("C", "T S D T S D T"), note: "שישה טונים. כל תפקיד מופיע פעמיים, ובכל צעד הוא מתחלף." },
];

export const CIRCLES: Example[] = [
  { label: "שני כיוונים", ...walkAlong([0, 8, 4, 0], ["M"]), ...fns("C", "T S D T"), note: "דו, לה♭, מי, דו. יורדים בטרצות גדולות: טוניקה, סובדומיננטה, דומיננטה, טוניקה. ללנדוואי זו הקדנצה החזקה ביותר שיש." },
  { label: "חזרה בעלייה", ...walkAlong([0, 4, 8, 0], ["M"]), ...fns("C", "T D S T"), note: "ובכיוון השני, דו, מי, לה♭: הסובדומיננטה באה אחרי הדומיננטה. הסיום רך יותר, כמו קדנצה פלגלית." },
  { label: "עם צליל קבוע", meter: [4, 4], s: "h E4+G4+C5 Eb4+Ab4+C5 | E4+G#4+B4 E4+G4+C5", b: "h C3 Ab2 | E3 C3", bpm: 60, ...fns("C", "T S D T"), note: "לכל שני אקורדים שכנים יש צליל אחד משותף. דו נשאר מעל לה♭, מי נשאר מהדומיננטה לטוניקה, וכל השאר זזים חצי טון." },
  { label: "מהלך ארוך", meter: [4, 4], s: "h E4+G4+C5 Eb4+Ab4+C5 | E4+G#4+B4 E4+G4+B4 | D#4+F#4+B4 D4+G4+B4 | D4+G4+B4 E4+G4+C5", b: "h C3 Ab2 | E3 E3 | B2 G2 | G2 C3", bpm: 76, words: ["T", "S", "D", "D", "S", "D", "D", "T"], is: [{ rule: "fn", tonic: "C", are: ["T", "S", "D", "D", "S", "D", "D", "T"] }], note: "אפשר להכניס למהלך גם אקורדים אחרים. הטרצות הגדולות מחלקות אותו, והקווינטה הרגילה סוגרת." },
];

export const SCENE: Example[] = [
  { label: "נושא בשלושה בתים", meter: [3, 4], s: "q E5 D5 C5 | G4 A4 C5 | G#5 F#5 E5 | B4 C#5 E5 | C5 Bb4 Ab4 | Eb4 F4 Ab4 | E5 D5 B4 | h. C5", b: "h. C3+G3 | C3+G3 | E3+B3 | E3+B3 | Ab2+Eb3 | Ab2+Eb3 | G2+F3 | C3+E3", bpm: 108, is: [{ rule: "close", notes: "C E", bass: "C" }], note: "אותו משפט קצר שלוש פעמים, בדו, במי ובלה♭. בסוף דומיננטה רגילה מחזירה הביתה. ככה תוכנית של סימפוניה נכנסת לשמונה תיבות." },
  { label: "רק עם קטבים", meter: [3, 4], s: "q E5 D5 C5 | G4 A4 C5 | A#4 G#4 F#4 | C#4 D#4 F#4 | E5 D5 C5 | G4 A4 C5 | A#4 B4 C#5 | h. C5", b: "h. C3+G3 | C3+G3 | F#2+C#3 | F#2+C#3 | C3+G3 | C3+G3 | F#2+C#3 | C3+E3", bpm: 108, is: [{ rule: "close", notes: "C E", bass: "C" }], note: "ולהשוואה, אותו נושא בין דו לפה♯. יש ניגוד של צבע ואין מתח שמושך קדימה: זו טוניקה מול טוניקה." },
];
