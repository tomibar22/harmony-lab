import type { BeatExample, Example } from "../lesson";
import { SON, SON23, TRESILLO } from "../engine/patterns";

export const BIRTH: BeatExample[] = [
  { label: "שלוש", play: `${TRESILLO} ${TRESILLO}`, bpm: 88, note: "3, 3, 2 משבצות. המחצית הזאת *מתוחה*: ההקשות בורחות מהפעמה. היא קיימת גם לבד, בלטינית ובפופ." },
  { label: "שתיים", play: "..x. x... ..x. x...", bpm: 88, note: "״ו״ של 1, ואז 2. המחצית הזאת *פתורה*: היא נוחתת על הפעמה." },
  { label: "ביחד", play: SON, bpm: 88, note: "שאלה ותשובה, מתח ופתרון. *זו הקלאבה.* מה שנחמד בה הוא שהיא אף פעם לא נגמרת: אחרי השתיים בא שוב השלוש.", is: [{ rule: "gaps", gaps: [3, 3, 4, 2, 4] }] },
];
export const SIDES: BeatExample[] = [
  { label: "3-2", play: SON, bpm: 88, ways: ["grid", "ring", "staff"], note: "מתחילים מהמחצית של השלוש." },
  { label: "2-3", play: SON23, bpm: 88, ways: ["grid", "ring", "staff"], note: "אותו מעגל, מתחילים מהצד השני. *אף הקשה לא זזה*, רק ״אחת״ עברה. בלהקה כולם צריכים להסכים באיזה צד מתחילים." },
];
export const AROUND: BeatExample[] = [
  { label: "איתה", play: ["x.xx .xx. x.x. x.x.", SON], bpm: 80, note: "ימין מוסיפה הקשות סביב הקלאבה, ופוגשת את *כל אחת* מחמש ההקשות שלה.", is: [{ rule: "holds", of: SON }] },
  { label: "מסביבה", play: [".xx. xx.x xx.x .xxx", SON], pulse: false, bpm: 80, note: "ימין מנגנת *רק איפה שהקלאבה שותקת*. שתי הידיים יחד ממלאות את הזמן כמו רוכסן.", is: [{ rule: "apart", from: SON }] },
  { label: "עם רגל", play: [SON, "x... x... x... x..."], bpm: 76, note: "היד השמאלית על הפעמה, והימנית על הקלאבה. *זה הצעד הראשון*, ושווה להישאר בו שבוע." },
];
export const TUNE: Example[] = [
  { label: "מנגינה על קלאבה", meter: [4, 4], s: "e. E5 D5 q C5 e D5 q E5 | e. G5 E5 q D5 e C5 q C5 | e. A4 C5 q D5 e C5 q A4 | e. G4 B4 q D5 e B4 q C5", b: "h C3+E3+G3 C3+E3+G3 | C3+E3+G3 C3+E3+G3 | F2+A2+C3 F2+A2+C3 | G2+B2+F3 C3+E3+G3", bpm: 96, note: "חמישה צלילים בכל תיבה, בדיוק על חמש ההקשות של הסון. *הצלילים פשוטים מאוד*, והקלאבה נותנת להם הליכה." },
];
