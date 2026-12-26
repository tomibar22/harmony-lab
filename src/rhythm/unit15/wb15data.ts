import type { RhWorkbook } from "../workbook/tasks";

const SEVEN = ["2+2+3", "2+3+2", "3+2+2"];

export const RH15: RhWorkbook = {
  unit: 15,
  title: "חמש, ומשקלים לא שווים",
  lede: "שווה לגמרי, או ארוך וקצר.",
  exercises: [
    {
      id: "ear",
      title: "איפה הארוכה?",
      instructions: "ההקשות המודגשות פותחות כל פעמה. הקשיבו איזו פעמה ארוכה יותר.",
      items: [
        { kind: "which", prompt: "איך מתחלקות שבע השמיניות?", play: "X x X x X x x", bar: 7, pulse: false, unit: "e", bpm: 220, options: SEVEN, answer: 0, why: "קצר, קצר, ארוך." },
        { kind: "which", prompt: "איך מתחלקות שבע השמיניות?", play: "X x x X x X x", bar: 7, pulse: false, unit: "e", bpm: 220, options: SEVEN, answer: 2, why: "הארוכה פותחת." },
        { kind: "which", prompt: "איך מתחלקות שבע השמיניות?", play: "X x X x x X x", bar: 7, pulse: false, unit: "e", bpm: 220, options: SEVEN, answer: 1, why: "הארוכה באמצע." },
        { kind: "which", prompt: "איך מתחלקות חמש השמיניות?", play: "X x X x x", bar: 5, pulse: false, unit: "e", bpm: 200, options: ["3+2", "2+3"], answer: 1, why: "קצר ואז ארוך." },
      ],
    },
    {
      id: "build",
      title: "לחלק",
      instructions: "הקישו על המשבצות.",
      items: [
        { kind: "build", prompt: "שבע שמיניות. הקישו *רק בתחילת כל פעמה*, בחלוקה 2+3+2.", play: "x . x . . x .", bar: 7, pulse: false, unit: "e", bpm: 210, start: ". . . . . . .", want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [2, 3, 2] }], why: "על השמינית הראשונה, השלישית והשישית." },
        { kind: "build", prompt: "תשע שמיניות. הקישו בתחילת כל פעמה: *שלוש קצרות, ואז ארוכה*.", play: "x . x . x . x . .", bar: 9, pulse: false, unit: "e", bpm: 220, start: ". . . . . . . . .", want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [2, 2, 2, 3] }], why: "ארבע פעמות. האחרונה מתעכבת בשמינית." },
        { kind: "build", prompt: "שתי פעמות, חמש משבצות בכל אחת. כתבו *חמש הקשות שוות* מתחילת התיבה.", play: "x.x.x .x.x.", bar: 2, bpm: 56, start: "..... .....", want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 2 }], why: "חמש מול שתיים. הפעמה השנייה נופלת בין ההקשה השלישית לרביעית." },
      ],
    },
    {
      id: "read",
      title: "לקרוא משקל",
      instructions: "הסתכלו על הבס ועל קווי התיבה, ואז הקשיבו.",
      items: [
        { kind: "quiz", prompt: "איך מתחלקות כאן שבע השמיניות?", music: { meter: [7, 8], groups: [3, 2, 2], s: "e D4 E4 F4 A4 G4 F4 E4 | q. D4 q A3 D4", b: "q. D3+A3 q D3+A3 C3+G3 | q. Bb2+F3 q A2+E3 D3+A3", sig: -1, bpm: 108 }, options: SEVEN, answer: 2, why: "הבס מתחיל ברבע מנוקד, ואחריו שני רבעים." },
        { kind: "quiz", prompt: "כאן המשקל *מתחלף בכל תיבה*. כמה רבעים יש בשלוש התיבות יחד?", music: { meters: [[3, 4], [5, 4], [3, 4]], s: "q C4 E4 G4 | A4 G4 E4 G4 A4 | h. G4", b: "h. C3+G3 | h. F2+C3 h A2+E3 | h. C3+E3", bpm: 112 }, options: ["10", "11", "12"], answer: 1, why: "3, 5 ו־3. הרבע לא משתנה, רק המשפט באמצע לוקח יותר זמן." },
        { kind: "quiz", prompt: "איך מתחלקים כאן חמשת הרבעים?", music: { meter: [5, 4], groups: [4, 6], s: "h E4 q G4 A4 B4 | h A4 h. E4", b: "h E3+B3 h. C3+G3 | h D3+A3 h. E3+B3", sig: 1, bpm: 120 }, options: ["3+2", "2+3"], answer: 1, why: "הבס מתחלף על הרבע השלישי בכל תיבה." },
      ],
    },
    {
      id: "slip",
      title: "איבדנו שמינית",
      instructions: "הטעות השכיחה בשבע: לעגל לשמונה, או להחליף מקום לארוכה.",
      items: [
        { kind: "slip", prompt: "אמור להיות *2+2+3*.", play: "x . x . . x .", bar: 7, pulse: false, unit: "e", bpm: 210, want: [{ rule: "gaps", gaps: [2, 2, 3] }], plant: "gaps", fix: "x . x . x . .", why: "הארוכה עברה לאמצע. זה כבר 2+3+2." },
        { kind: "slip", prompt: "חמש הקשות *שוות* על שתי פעמות.", play: "x.x.x x..x.", bar: 2, bpm: 56, want: [{ rule: "every", n: 2 }], plant: "every", fix: "x.x.x .x.x.", why: "ההקשה הרביעית נמשכה אל הפעמה השנייה, וחמש הפכו לשלוש ועוד שתיים." },
        { kind: "slip", prompt: "אמור להיות *3+2*.", play: "x . . x .", bar: 5, pulse: false, unit: "e", bpm: 190, want: [{ rule: "gaps", gaps: [3, 2] }], plant: null, why: "ארוך, קצר. בדיוק." },
      ],
    },
    {
      id: "drum",
      title: "לנגן חמש ושבע",
      instructions: "אמרו קודם בקול: ״אוניברסיטה״, ״קצר, קצר, ארוך״.",
      items: [
        { kind: "drum", prompt: "*חמש בפעמה*, ונחיתה.", play: "xxxxx x xxxxx x", bpm: 60, session: { bars: 6, lead: 2, silent: [3, 5] }, why: "חמש הברות שוות, בלי הדגשה באמצע." },
        { kind: "drum", prompt: "*2+2+3*. רק תחילת כל פעמה.", play: "x . x . x . .", feel: [2, 2, 3], unit: "e", bpm: 210, session: { bars: 12, lead: 4, silent: [7, 9, 11] }, why: "רקדתם שלוש פעמות, ולא ספרתם שבע." },
        { kind: "drum", prompt: "*2+2+2+3*, ועכשיו גם השמינית האחרונה של הפעמה הארוכה.", play: "x . x . x . x . x", feel: [2, 2, 2, 3], unit: "e", bpm: 210, session: { bars: 10, lead: 4, silent: [6, 8, 9] }, why: "ההקשה הנוספת מגלגלת אתכם אל התיבה הבאה." },
        { kind: "drum", prompt: "*חמש מול שתיים*, בשתי ידיים.", play: ["xxxxx*2", "x x"], bar: 2, bpm: 48, session: { bars: 8, lead: 4, silent: [6, 7] }, why: "שמאל נפלה בדיוק באמצע, וימין לא נתנה לה להפריע." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "ריקוד משלכם.", steps: ["בחרו חמש, שבע או תשע, והחליטו איפה הפעמה הארוכה.", "כתבו בס של אקורד אחד לכל פעמה.", "כתבו מנגינה של ארבע תיבות, רובה שמיניות.", "הזיזו את הארוכה למקום אחר, ושמעו מה קרה לאופי."] },
      ],
    },
  ],
};
