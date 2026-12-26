import type { BeatExample, Example } from "../lesson";

export const BUILD: BeatExample[] = [
  { label: "שלוש", play: ["x x x", "x x x"], bar: 3, bpm: 66, ways: ["grid", "staff"], note: "שתי הידיים על הפעמות. *שלוש פעמות, תיבה אחת.*" },
  { label: "ארבע מול שלוש", play: ["xxxx*3", "x x x"], bar: 3, bpm: 60, ways: ["grid", "ring", "staff"], note: "ימין מחלקת את אותה תיבה לארבע. *ההקשות שלה מתרחקות מהרגל, ואז חוזרות אליה.*", is: [{ rule: "together", at: [0] }] },
  { label: "שלוש מול ארבע", play: ["xxx*4", "x x x x"], bar: 4, bpm: 76, ways: ["grid", "ring", "staff"], note: "עכשיו הרגל על הארבע. ימין נופלת *יחד, אחרי, לפני*: על 1, קצת אחרי 2, וקצת לפני 4.", is: [{ rule: "together", at: [0] }] },
];
export const ONE: BeatExample[] = [
  { label: "רגל על שלוש", play: "x..x x.x. xx..", bar: 3, bpm: 54, ways: ["grid", "ring"], note: "שש הקשות: 3, 1, 2, 2, 1, 3. *״מה, אתה כבר הולך?״* אמרו את זה עד שזה נשמע כמו משפט, ולא כמו חשבון.", is: [{ rule: "gaps", gaps: [3, 1, 2, 2, 1, 3] }] },
  { label: "רגל על ארבע", play: "x.. xx. x.x x..", bar: 4, bpm: 72, ways: ["grid", "ring"], note: "אותו משפט בדיוק, אותם מרחקים. *רק הרגל עברה*, ולכן הוא נשמע זר.", is: [{ rule: "gaps", gaps: [3, 1, 2, 2, 1, 3] }] },
];
export const LONG: BeatExample[] = [
  { label: "שלוש על שש־עשריות", play: "x..x ..x. .x.. | x..x ..x. .x..", bar: 3, bpm: 72, ways: ["grid", "staff"], note: "בתיבה של שלושה רבעים, הקשה כל שלוש שש־עשריות נותנת בדיוק ארבע הקשות. *זה ארבע מול שלוש*, והגעתם אליו בלי לחלק שום דבר.", is: [{ rule: "every", n: 3 }] },
  { label: "רבע מנוקד על ארבעה", play: "x. .x .. x. | .x .. x. .x | .. x. .x ..", bpm: 104, ways: ["grid", "staff"], note: "הקשה כל שלוש שמיניות ב־4/4. *רק אחרי שלוש תיבות* היא חוזרת ל״אחת״, אחרי שמונה הקשות. זה מתח ארוך, ומאלתרים אוהבים אותו.", is: [{ rule: "every", n: 3 }] },
];
export const TUNE: Example[] = [
  { label: "מנגינה של ארבע", meter: [3, 4], s: "e. C5 E5 G5 E5 | D5 F5 A5 F5 | E5 D5 C5 B4 | h. C5", b: "q C3 E3+G3 E3+G3 | D3 F3+A3 F3+A3 | G2 F3+B3 F3+B3 | h. C3+E3+G3", bpm: 88, note: "שמאל מנגנת ואלס. ימין מנגנת ארבעה צלילים שווים בכל תיבה. *כל תיבה נגמרת בבת אחת עבור שתי הידיים*, ולכן זה נשמע מרחף ולא מבולבל." },
];
