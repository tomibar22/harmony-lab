import type { BeatExample } from "../lesson";
import { CASCARA, SON } from "../engine/patterns";

export const UP: BeatExample[] = [
  { label: "רק ״ו״", play: "..x. ..x. ..x. ..x.", bpm: 104, ways: ["grid", "staff"], note: "הגיטרה ברגאיי, האקורדים בפולקה, המצילה בדיסקו. *הרגל למטה, היד למעלה.*", is: [{ rule: "off" }, { rule: "every", n: 4 }] },
  { label: "2 ו־4", play: ".... x... .... x...", bpm: 104, ways: ["grid", "staff"], note: "*הבקביט.* הוא יושב על פעמות, אבל על החלשות שבהן. מחיאות הכפיים של הקהל במופע טוב." },
  { label: "שניהם", play: ["..x. ..x. ..x. ..x.", ".... x... .... x..."], bpm: 100, ways: ["grid", "staff"], note: "ימין בין הפעמות, שמאל על 2 ו־4. *עם הרגל אלה שלוש שכבות*, וזה כבר גרוב." },
];
export const PATHS: BeatExample[] = [
  { label: "כל שלוש", play: "..x. .x.. x..x ..x.", bpm: 84, ways: ["grid", "ring", "staff"], note: "רק בודדים, כל שלוש משבצות. הדפוס דורך על הפעמה *פעם אחת בלבד*, ב־3, וממשיך הלאה.", is: [{ rule: "figures", sizes: [1] }, { rule: "count", n: 5 }] },
  { label: "זוגות", play: "xx.x x.xx .xx. xx..", bpm: 76, ways: ["grid", "ring", "staff"], note: "עדיין צעדים של שלוש משבצות, וכל צעד עבה יותר. *זוג ורווח, זוג ורווח.*", is: [{ rule: "figures", sizes: [2] }] },
  { label: "קסקרה", play: CASCARA, time: SON, bpm: 84, ways: ["grid", "ring", "staff"], note: "בודד, זוג, בודד, זוג, בודד, זוג. *הדפוס שמתופפי טימבלס מנגנים על צד התוף*, כאן מעל קלאבת סון.", is: [{ rule: "gaps", gaps: [2, 1, 2, 2, 1, 2, 2, 1, 3] }] },
];
