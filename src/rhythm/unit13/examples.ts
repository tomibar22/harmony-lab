import type { BeatExample, Example } from "../lesson";

const W = "q C3 E3+G3 E3+G3";
export const TWO_KINDS: BeatExample[] = [
  { label: "קיבוץ", play: ["x.x .x. | x.x .x.", "x.. x.. | x.. x.."], bar: 2, unit: "q.", pulse: false, bpm: 88, ways: ["grid", "staff"], note: "שמאל כל שלוש, ימין כל שתיים. *אורכים שונים*, ולכן הן נפגשות מדי פעם. כאן, כל שש משבצות." },
  { label: "הזזה", play: ["..x. ..x. ..x. ..x.", "x... x... x... x..."], pulse: false, bpm: 88, ways: ["grid", "staff"], note: "שתיהן כל ארבע, אבל ימין התחילה מאוחר יותר. *אותו אורך*, ולכן הן לא ייפגשו אף פעם.", is: [{ rule: "together", at: [] }] },
];
export const MUSIC: Example[] = [
  { label: "קיבוץ", meter: [3, 4], s: "q E5 G5 E5 | G5 E5 G5 | F5 A5 F5 | A5 F5 A5 | h. G5", b: `${W} | ${W} | q F2 C3+A3 C3+A3 | F2 C3+A3 C3+A3 | h. C3+E3+G3`, bpm: 138, note: "שמאל מנגנת ואלס. ימין עולה ויורדת *בזוגות*, ולכן היא מתחילה מחדש פעם על 1, פעם על 3 ופעם על 2." },
  { label: "הזזה", meter: [3, 4], s: "q - h E5~ | q E5 h F5~ | q F5 h E5~ | q E5 h D5~ | h. D5", b: `${W} | q G2 F3+B3 F3+B3 | ${W} | q G2 F3+B3 F3+B3 | h. G2+F3+B3`, bpm: 126, excerpt: true, note: "גם ימין חושבת בשלוש, אבל *מתחילה כל פעם על 2*. הקשתות מעל קו התיבה הן הסימן הקלאסי להזזה." },
];
export const AFTER: BeatExample[] = [
  { label: "ביחד", play: ["x.x .x. | x.x .x. | x.x .x. | x.x .x.", "x.. x.. | x.. x.. | x.. x.. | x.. x.."], bar: 2, unit: "q.", pulse: false, bpm: 84, ways: ["grid"], note: "*התנגשות ישירה.* שתי השכבות נשמעות באותו זמן." },
  { label: "בזו אחר זו", play: "x.. x.. | x.. x.. | x.x .x. | x.x .x.", bar: 2, unit: "q.", pulse: false, bpm: 84, ways: ["grid"], note: "*התנגשות עקיפה.* קודם שלוש, ואז שתיים. האוזן עוד זוכרת את השלוש, ולכן זה נשמע כמו מתח ולא כמו משקל חדש." },
];
