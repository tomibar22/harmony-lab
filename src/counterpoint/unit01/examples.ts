/** The lines of lesson 1, all written for this lesson. `breaks` names what a
 *  weaker version shows; the tests hold every line to its claim. */

import { Violation } from "../../engine/voiceLeading";
import { Line } from "../workbook/lineLogic";

export type Example = Line & { label: string; note: string; breaks?: Violation["rule"]; mark?: number[] };

export const MAIN: Line = { key: ["סול", "major"], line: "G4 A4 C5 B4 D5 E5 C5 D5 B4 A4 G4" };

export const CLIMAX: Example[] = [
  { label: "בלי יעד", key: ["דו", "major"], line: "C4 D4 C4 E4 D4 E4 C4 D4 C4", breaks: "climax", mark: [3, 5], note: "הקו מסתובב סביב דו. מי נשמע פעמיים, ולא מרגיש כמו יעד." },
  { label: "שיא שחוזר", key: ["דו", "major"], line: "C4 E4 D4 G4 F4 G4 E4 D4 C4", breaks: "climax", mark: [3, 5], note: "הקו מטפס יפה, אבל סול מופיע פעמיים והתנועה נעצרת באמצע." },
  { label: "שיא אחד", key: ["דו", "major"], line: "C4 E4 D4 F4 G4 A4 F4 G4 E4 D4 C4", mark: [5], note: "לה מופיע פעם אחת. כל מה שלפניו מוביל אליו, וכל מה שאחריו יורד ממנו." },
];

export const FLOW: Example[] = [
  { label: "רק צעדים", key: ["פה", "major"], line: "F4 G4 A4 Bb4 C5 Bb4 A4 G4 F4", breaks: "variety", note: "רציף מאוד, וגם צפוי מאוד: סולם שעולה ויורד." },
  { label: "יותר מדי קפיצות", key: ["פה", "major"], line: "F4 A4 G4 C5 A4 D5 Bb4 C5 A4 G4 F4", breaks: "variety", mark: [1, 3, 4, 5, 6, 8], note: "כמעט כל צליל עומד לבדו, והאוזן מתקשה לחבר אותם לתנועה אחת." },
  { label: "איזון", key: ["פה", "major"], line: "F4 G4 A4 F4 Bb4 A4 C5 D5 C5 A4 G4 F4", mark: [3, 4, 6, 9], note: "רוב התנועה בצעדים. הקפיצות המסומנות מרעננות, והצעדים שסביבן שומרים על הרצף." },
];

export const LEAPS: Example[] = [
  { label: "ממשיכה הלאה", key: ["רה", "major"], line: "D4 E4 D4 A4 B4 G4 A4 F#4 E4 D4", breaks: "leap", mark: [2, 3, 4], note: "אחרי קווינטה למעלה הקו ממשיך לעלות. החלל נשאר פתוח, והקו נקרע לשניים." },
  { label: "חוזרת בצעד", key: ["רה", "major"], line: "D4 E4 D4 A4 G4 B4 A4 F#4 E4 D4", mark: [2, 3, 4], note: "אותה קווינטה, ואחריה צעד חזרה. הוא מתחיל למלא את החלל שהקפיצה פתחה." },
  { label: "שתיים ברצף", key: ["לה", "major"], line: "A3 C#4 E4 D4 F#4 E4 C#4 B3 A3", breaks: "leaps", mark: [0, 1, 2], note: "שתי קפיצות באותו כיוון נשמעות כמו אקורד מפורק, לא כמו קו." },
];

export const BALANCE: Example[] = [
  { label: "דיסוננס בקצוות", key: ["רה", "minor"], line: "D4 F4 E4 G4 A4 Bb4 G4 A4 F4 E4 D4", breaks: "outline", mark: [2, 5], note: "התנועה עולה ממי עד סי♭. הקצוות בולטים יותר ממה שביניהם, ונשמעת קווינטה מוקטנת." },
  { label: "סולם ארוך", key: ["דו", "major"], line: "C4 E4 D4 G4 E4 F4 A4 G4 F4 E4 D4 C4", breaks: "run", mark: [6, 7, 8, 9, 10, 11], note: "שישה צלילים באותו כיוון. הירידה נעשית אוטומטית, והסוף נופל פתאום." },
  { label: "תבנית שחוזרת", key: ["לה", "minor"], line: "A4 C5 B4 D5 C5 E5 D5 C5 A4 G#4 A4", breaks: "pattern", mark: [0, 1, 2, 3, 4, 5], note: "טרצה למעלה וצעד למטה, שוב ושוב. הקו נשמע כמו סקוונצה, ומפסיק להתקדם." },
];

export const ENDINGS: Example[] = [
  { label: "יורדים", key: ["רה", "minor"], line: "D4 E4 F4 D4 A4 G4 Bb4 A4 F4 E4 D4", mark: [9, 10], note: "הסיום הרגוע ביותר: צעד למטה, והמתח נעלם." },
  { label: "עולים", key: ["סול", "minor"], line: "G4 F4 G4 A4 D5 C5 Bb4 A4 F#4 G4", mark: [8, 9], note: "פה♯ עולה חצי טון אל סול. לפני כן, בצליל השני, פה נשאר טבעי." },
  { label: "בלי הגבהה", key: ["לה", "minor"], line: "A4 G4 E5 D5 C5 B4 A4 B4 G4 A4", breaks: "frame", mark: [8, 9], note: "סול טבעי עולה טון שלם. חסרה המשיכה, והקו לא באמת נסגר." },
];

/** One line growing, from its three pillars to the whole. "r" waits for a note. */
export const STAGES: { label: string; note: string; line: string }[] = [
  { label: "עמודים", line: "F4 r r r r r D5 r r r F4", note: "ההתחלה, השיא והסוף. כבר עכשיו ברור לאן הקו הולך ומאיפה הוא חוזר." },
  { label: "סיום", line: "F4 r r r r r D5 r r G4 F4", note: "מוסיפים את הצליל שלפני האחרון, שנכנס לטוניקה בצעד." },
  { label: "דרך", line: "F4 A4 G4 r Bb4 C5 D5 r A4 G4 F4", note: "ממלאים בעיקר בצעדים, ומשאירים מקום לשתיים או שלוש קפיצות." },
  { label: "קו שלם", line: "F4 A4 G4 A4 Bb4 C5 D5 Bb4 A4 G4 F4", note: "שרים, ומשנים צליל אחד בכל פעם עד שהכול זורם." },
];
