/** A major triad over any bass: what it is called, and how it feels. */

import { rootIn } from "./voicings";

export type Slash = { /** its own name, when it has one the engine knows */ as?: string; /** what the bass is to the triad */ he: string; feel: "רגוע" | "מרחף" | "מתוח" };
/** by the distance from the root of the triad up to the bass, in semitones */
export const SLASHES: Slash[] = [
  { as: "", he: "משולש על השורש שלו", feel: "רגוע" },
  { he: "הבס חצי טון מעל המשולש. אקורד מז'ורי־מוקטן, חריף מאוד", feel: "מתוח" },
  { as: "7sus", he: "משולש טון מתחת לבס. זו הדרך המהירה לנגן sus", feel: "מרחף" },
  { as: "13b9", he: "הטרצה של הבס, ♭9 ו־13. דומיננטה בלי הספטימה", feel: "מתוח" },
  { as: "/", he: "אותו משולש עם הטרצה בבס", feel: "רגוע" },
  { he: "הבס קוורטה מעל המשולש. 5, ‏7 ו־9 של אקורד מז'ורי, בלי הטרצה", feel: "מרחף" },
  { as: "7alt", he: "הבס במרחק טריטון. ♭9, ‏♯11 ו־7 של דומיננטה, בלי הטרצה", feel: "מתוח" },
  { as: "/", he: "אותו משולש עם הקווינטה בבס", feel: "רגוע" },
  { as: "maj7#5", he: "הבס טרצה גדולה מתחת למשולש. ספטאקורד גדול עם קווינטה מוגדלת", feel: "מתוח" },
  { as: "m7", he: "הבס טרצה קטנה מתחת למשולש. סתם ספטאקורד קטן", feel: "רגוע" },
  { he: "הבס טון מתחת למשולש. 9, ‏♯11 ו־13 של אקורד לידי", feel: "מרחף" },
  { as: "susb9", he: "הבס חצי טון מתחת למשולש. זה האקורד הפריגי", feel: "מרחף" },
];
export const slashOf = (triad: number, bass: number) => SLASHES[(bass - triad + 12) % 12];
export const bassName = (triad: number, bass: number) => {
  const up = (bass - triad + 12) % 12;
  const [degree, flat] = [[1, 0], [2, 1], [2, 0], [3, 1], [3, 0], [4, 0], [5, 1], [5, 0], [6, 1], [6, 0], [7, 1], [7, 0]][up];
  return rootIn(triad, degree, flat);
};
