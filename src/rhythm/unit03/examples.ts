import type { BeatExample, Example } from "../lesson";
import { MOZART40, MOZART40_HE } from "../tunes";

export const LATE_FOOT: BeatExample[] = [
  { label: "בלי רגל", play: "..x. ..x. ..x. ..xx", pulse: false, bpm: 96, ways: ["grid"], note: "הקישו לפני שאתם מסתכלים על המספרים. *האוזן מתיישבת על ההקשות*, ושומעת אותן כפעמה." },
  { label: "הרגל נכנסת", play: "..x. ..x. ..x. ..xx | ..x. ..x. ..x. ..xx | ..x. ..x. ..x. ..xx | ..x. ..x. ..x. ..xx", pulse: ". . . . | . . . . | x x x x | x x x x", bpm: 96, ways: ["grid"], note: "שתי תיבות בלי רגל, ואז היא נכנסת במקום אחר משציפיתם. *פתאום מתברר שהכול היה בין הפעמות.* הפעם נסו להחזיק את הרגל בראש כבר מההתחלה." },
];
export const MOZART: Example[] = [
  { label: "קדמה ארוכה", ...MOZART40, credit: MOZART40_HE, note: "כל אנחה של שתי שמיניות מובילה אל הרבע שאחריה. שימו לב איפה קו התיבה: *הסיום הארוך של כל דמות נופל אחריו*, והדמות עצמה מתחילה לפניו." },
];
export const TWO_WAYS: Example[] = [
  { label: "כתוב כך", meter: [3, 4], sig: 1, s: "h D5 q B4~ | B4 G4 A4~ | A4 F#4 G4 | h. G4", b: "h. G2+D3 | G2+D3 | D3+C4 | G2+B3", bpm: 104, note: "שלוש פעמות, ושתי קשתות שחוצות את קו התיבה. *המנגינה לבדה לא מגלה את המשקל.* רק הבס אומר איפה אחת." },
  { label: "נשמע כך", meter: [2, 4], sig: 1, s: "h D5 | B4 | q G4 A4~ | A4 F#4 | h G4~ | G4", bpm: 104, note: "אותה מנגינה בלי הבס. הארוכים מושכים אליהם את ״אחת״, ומקבלים *זוגות* במקום שלישיות. זה לא טעות שלכם: בלי הבס, זו הקריאה הסבירה." },
];
