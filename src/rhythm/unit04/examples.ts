import type { BeatExample, Example } from "../lesson";
import { ODE, ODE_HE, TWINKLE, TWINKLE_HE, numbered } from "../tunes";

export const COUNTED: Example[] = [
  { label: "ארבע תיבות", ...numbered(ODE, [1, 2, 3, 4, 1, 2, 3, 4]), credit: ODE_HE, note: "כאן סופרים *תיבות*. שימו לב לתיבות 1 ו־5: אותה מנגינה מתחילה מחדש, וזו הסיבה שהאוזן שומעת שם ״אחת״ גדולה." },
  { label: "שתי תיבות", ...numbered(TWINKLE, [1, 2, 1, 2, 1, 2, 1, 2]), credit: TWINKLE_HE, note: "התיבה עצמה קצרה, ולכן הקיבוץ הראשון הוא *שתי תיבות*. נסו לספור גם 1, 2, 3, 4: שתי הספירות נכונות, וזו מעל זו." },
];
const WALTZ = { s: "h. E5 | D5 | C5 | h D5 q E5 | h. F5 | E5 | D5 | C5", b: "q C3 E3+G3 E3+G3 | G2 F3+B3 F3+B3 | C3 E3+G3 E3+G3 | G2 F3+B3 F3+B3 | D3 F3+A3 F3+A3 | C3 E3+G3 E3+G3 | G2 F3+B3 F3+B3 | h. C3+E3+G3" };
export const FAST: Example[] = [
  { label: "ואלס מהיר", ...numbered({ meter: [3, 4], ...WALTZ, bpm: 192 }, [1, 2, 3, 4, 1, 2, 3, 4]), note: "במהירות כזאת אף אחד לא מקיש רבעים. *כל תיבה היא פעמה אחת*, וארבע תיבות נשמעות כמו תיבה גדולה של 4/4." },
  { label: "אותו ואלס, לאט", ...numbered({ meter: [3, 4], ...WALTZ, bpm: 84 }, [1, 2, 3, 4, 1, 2, 3, 4]), note: "עכשיו הרגל חזרה לרבעים, והארבע הגדולה *עדיין קיימת*, רק רחוקה יותר. ככל שהזמן ארוך, קשה יותר להרגיש אותה בגוף." },
];
export const ELISION: Example[] = [
  { label: "סוף שהוא התחלה", ...numbered({ meter: [4, 4], s: "q C5 D5 E5 C5 | F5 E5 D5 B4 | C5 E5 D5 B4 | C5 D5 E5 C5 | F5 E5 D5 B4 | C5 E5 D5 B4 | w C5", b: "w C3+G3 | F2+C3 | G2+D3 | C3+G3 | F2+C3 | G2+D3 | C3+G3", bpm: 132 }, [1, 2, 3, "4=1", 2, 3, 4]), note: "התיבה הרביעית מסיימת משפט אחד *ובאותו רגע* פותחת את הבא. הספירה קופצת: ״ארבע״ הופכת ל״אחת״. שבע תיבות, ושני משפטים שלמים של ארבע." },
];
export const DROP: BeatExample[] = [
  { label: "ארבע תיבות", play: "x.x. x... x.x. x... | x.x. x... x.x. x... | x.x. x... x.x. x... | x.x. x.x. xx.x x.x.", bpm: 100, session: { bars: 12, lead: 4, silent: [6, 7, 10, 11] }, note: "שלוש תיבות זהות, והרביעית מתמלאת. *זה תו ההיכר של מתופפים*: מילוי קטן שאומר שהקבוצה עומדת להתחיל מחדש." },
  { label: "רק אחת", play: "X . . . | . . . . | . . . . | . . . .", bpm: 100, ways: ["grid"], session: { bars: 16, lead: 4, silent: [6, 7, 9, 10, 11, 13, 14, 15] }, note: "הקשה אחת בארבע תיבות. *קל לקרוא, קשה מאוד לנגן.* ספרו: ״*אחת* שתיים שלוש ארבע, *שתיים* שתיים שלוש ארבע...״" },
];
