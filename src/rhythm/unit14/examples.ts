import type { BeatExample, Example } from "../lesson";

export const FAMILY: BeatExample[] = [
  { label: "רחב", play: ["x . x | . x .", "x . . | x . ."], bar: 3, pulse: false, bpm: 126, ways: ["grid", "staff"], note: "שמאל כל שלושה רבעים, ימין כל שניים. *שתי תיבות עד שהן נפגשות.*", is: [{ rule: "every", n: 2 }] },
  { label: "בינוני", play: ["x. x. x.", "x. .x .."], bar: 3, pulse: false, bpm: 80, ways: ["grid", "staff"], note: "אותו דבר בחצי מהזמן: שמאל כל שלוש שמיניות, ימין כל שתיים. *תיבה אחת עד למפגש.*", is: [{ rule: "every", n: 2 }] },
  { label: "צפוף", play: ["x.x. x.x. x.x.", "x..x ..x. .x.."], bar: 3, pulse: false, bpm: 80, ways: ["grid", "staff"], note: "ושוב חצי, בשש־עשריות. *המפגשים תכופים, ואין זמן להתרגל.* זה נשמע הרבה יותר דחוס, והיחס נשאר 3 מול 2.", is: [{ rule: "every", n: 2 }] },
];
export const CLOSER: BeatExample[] = [
  { label: "להתקרב", play: "..x. ..x. ..x. ..x. | .x.. .x.. .x.. .x.. | x... x... x... x...", bpm: 84, ways: ["grid"], note: "תיבה באמצע, תיבה צמודה לרגל, ותיבה על הרגל. *ככל שההזזה קרובה יותר, היא דוחקת יותר*, והנחיתה מתוקה יותר." },
  { label: "להתקצר", play: "x... .... x... .... | x... x... x.x. xxxx", bpm: 84, ways: ["grid", "staff"], note: "הרגל לא זזה, והמרחקים מתקצרים: שמונה, ארבע, שתיים, אחת. *נשמע כמו האצה, בלי להאיץ.* מלחינים עושים את זה לפני קדנצה.", is: [{ rule: "gaps", gaps: [8, 8, 4, 4, 2, 2, 1, 1, 1, 1] }] },
];
const BASS = "h C3+G3 A2+E3 | F2+C3 G2+D3 | q C3+G3 C3+G3 A2+E3 A2+E3 | F2+C3 F2+C3 G2+D3 G2+D3 | w C3+G3";
export const ARC: Example[] = [
  { label: "בלי מתח", meter: [4, 4], s: "q E5 D5 C5 D5 | F5 A5 h G5 | q E5 G5 E5 C5 | h A5 q G5 F5 | w E5", b: BASS, bpm: 92, note: "מנגינה והרמוניה בלבד. *הכול על הפעמות.* יפה, וישר." },
  { label: "עם קו מתח", meter: [4, 4], s: "q E5 D5 C5 D5 | F5 A5 h G5 | e - q E5 G5 E5 e C5 | q. A5 G5 q F5 | w E5", b: BASS, bpm: 92, note: "אותם צלילים. תיבה 3 *מוזזת* בחצי פעמה, תיבה 4 *מקובצת* בשלוש שמיניות, ותיבה 5 נוחתת. עכשיו יש לאן לחכות." },
];
