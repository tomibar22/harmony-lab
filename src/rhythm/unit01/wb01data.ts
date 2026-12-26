import type { RhWorkbook } from "../workbook/tasks";

const SIGS = ["2/4", "3/4", "6/8", "9/8"];

export const RH01: RhWorkbook = {
  unit: 1,
  title: "פעמה, חלוקה וקיבוץ",
  lede: "להקיש, לחלק, לספור. ואז לנגן.",
  exercises: [
    {
      id: "ear",
      title: "מה המשקל?",
      instructions: "הקישו עם הרגל, חלקו בראש, וספרו עד הפעמה החזקה הבאה. התשובות כתובות במשקלים השכיחים.",
      items: [
        { kind: "which", prompt: "איזה משקל אתם שומעים?", play: "X.xx xx x. | X.xx x. xx", bar: 3, bpm: 100, options: SIGS, answer: 1, why: "שלוש פעמות, וכל אחת מתחלקת לשתיים ולארבע." },
        { kind: "which", prompt: "איזה משקל אתם שומעים?", play: "X.x x.. | Xxx x.x", bar: 2, unit: "q.", bpm: 76, options: SIGS, answer: 2, why: "שתי פעמות מתנדנדות, שכל אחת מהן מתחלקת לשלוש." },
        { kind: "which", prompt: "איזה משקל אתם שומעים?", play: "X. xx | X.xx x.", bar: 2, bpm: 104, options: SIGS, answer: 0, why: "הפעמה החזקה חוזרת כל שתי פעמות, והחלוקה ישרה." },
        { kind: "which", prompt: "איזה משקל אתם שומעים?", play: "X.x x.x xxx | X.. x.x x..", bar: 3, unit: "q.", bpm: 80, options: SIGS, answer: 3, why: "שלוש פעמות, וכל אחת מתחלקת לשלוש." },
      ],
    },
    {
      id: "spot",
      title: "על הפעמה",
      instructions: "הקישו על ההקשות שמתאימות, ואז בדקו.",
      items: [
        { kind: "spot", prompt: "אילו הקשות נופלות *בדיוק על פעמה*?", play: "x..x x.x. ..x. xx..", find: { on: true }, why: "ההקשה הראשונה בכל קבוצה של ארבע, אם היא שם. בפעמה השלישית יש שקט." },
        { kind: "spot", prompt: "אילו הקשות נופלות *בין* הפעמות?", play: "x.x .xx x.. .x.", unit: "q.", bpm: 72, find: { off: true }, why: "במשקל מורכב יש בכל פעמה שני מקומות כאלה." },
        { kind: "spot", prompt: "הרגל מקישה כאן רק פעם בשתי פעמות. אילו הקשות *נופלות יחד איתה*?", play: "x.x. xx.. x..x x.x.", pulse: "x . x .", find: { meets: "pulse" }, why: "רק 1 ו־3. זו שכבה איטית יותר, ולכן פחות הקשות פוגשות אותה." },
      ],
    },
    {
      id: "build",
      title: "לבנות שכבה",
      instructions: "הקישו על המשבצות. אפשר לשמוע מה כתבתם לפני הבדיקה.",
      items: [
        { kind: "build", prompt: "סמנו את כל הפעמות, *בלי* אף חלוקה.", play: "x... x... x... x...", start: ".... .... .... ....", want: [{ rule: "every", n: 4 }, { rule: "on" }, { rule: "count", n: 4 }], why: "ארבע פעמות. הכול במרחק שווה." },
        { kind: "build", prompt: "עכשיו שכבה *מהירה פי שניים* מהפעמה.", play: "x.x. x.x. x.x. x.x.", start: ".... .... .... ....", want: [{ rule: "every", n: 2 }, { rule: "count", n: 8 }, { rule: "hit", cells: [0] }], why: "חלוקה פשוטה: שתיים בכל פעמה." },
        { kind: "build", prompt: "שתים־עשרה שמיניות. סמנו פעימה שתגרום להן להישמע כמו *12/8*.", play: "x.. x.. x.. x..", start: "... ... ... ...", unit: "q.", bpm: 70, pulse: false, want: [{ rule: "every", n: 3 }, { rule: "hit", cells: [0] }], why: "ארבע פעמות, אחת לכל שלוש שמיניות." },
        { kind: "build", prompt: "אותן שתים־עשרה, ועכשיו שיישמעו כמו *שתי תיבות של 3/4*: פעימה כל שתי שמיניות.", play: "x.x.x. x.x.x.", bar: 2, start: "...... ......", unit: "q.", bpm: 60, pulse: false, want: [{ rule: "every", n: 2 }, { rule: "hit", cells: [0] }], why: "שש פעמות. אותו זמן, קיבוץ אחר." },
      ],
    },
    {
      id: "tune",
      title: "מנגינה ומשקל",
      instructions: "השמיעו, הקישו, ורק אז ענו.",
      items: [
        { kind: "quiz", prompt: "איך מתחלקת הפעמה כאן?", music: { sig: 0, meter: [6, 8], s: "e E4 F4 G4 q C5 e G4 | A4 B4 C5 q G4 e E4 | F4 E4 D4 q G4 e F4 | q. E4 C4", bpm: 66 }, options: ["לשלוש", "לשתיים", "לחמש"], answer: 0, why: "כל פעמה מכילה שלוש שמיניות." },
        { kind: "quiz", prompt: "כמה פעמות יש כאן בין פעמה חזקה אחת לבאה אחריה?", music: { sig: 1, meter: [3, 4], s: "h G4 q B4 | h D5 q B4 | C5 B4 A4 | h. G4", b: "q G2 B3+D4 B3+D4 | G2 B3+D4 B3+D4 | D3 C4+F#4 C4+F#4 | h. G2+B3+D4", bpm: 116 }, options: ["3", "2", "4"], answer: 0, why: "הבס מנגן את הפעמה הראשונה, ושני אקורדים ממלאים את השאר. ואלס." },
        { kind: "label", prompt: "סמנו את *מספר הפעמה* מתחת לכל צליל. צליל שלא נופל על פעמה מסומן ״ו״.", meter: [3, 4], s: "q D4 e F4 A4 q D5 | e C5 A4 q F4 G4 | h. A4", ask: { given: ["1", "2", "ו", "3", "1", "ו", "2", "3", "1"] }, palette: ["1", "2", "3", "ו"], fixed: [0], bpm: 96, why: "בכל תיבה שלוש פעמות. השמינית השנייה בכל צמד היא ״ו״." },
      ],
    },
    {
      id: "drum",
      title: "לנגן ולהחזיק",
      instructions: "תיבה אחת של ספירה, ואז אתם. בתיבות המקווקוות הכול שותק, ורק אתם ממשיכים.",
      items: [
        { kind: "drum", prompt: "רק פעמות. פשוט? חכו לשקט.", play: "x x x x", bpm: 92, session: { bars: 8, lead: 2, silent: [4, 5, 7] }, why: "הפעמה נשארה גם כשאף אחד לא ניגן אותה." },
        { kind: "drum", prompt: "פעמות וחלוקות, במשקל של שלוש.", play: "x. xx x.", bar: 3, bpm: 96, session: { bars: 8, lead: 2, silent: [5, 7] }, why: "החלוקה היא הדרך הכי טובה להחזיק פעמה ארוכה." },
        { kind: "drum", prompt: "6/8. ספרו ״אחת־ו־ו, שתיים־ו־ו״.", play: "x.x x..", bar: 2, unit: "q.", bpm: 72, session: { bars: 10, lead: 2, silent: [6, 7, 9] }, why: "ארוך־קצר, ארוך. הנדנדה של 6/8." },
      ],
    },
    {
      id: "slip",
      title: "מה לא מסתדר?",
      instructions: "הקישו על המקום, ובחרו מה קרה בו. לפעמים הכול תקין.",
      items: [
        { kind: "slip", prompt: "התלמיד התבקש להקיש פעימה *קבועה*.", play: "x.x. x.x. x..x x.x.", want: [{ rule: "every", n: 2 }], plant: "every", fix: "x.x. x.x. x.x. x.x.", why: "הקשה אחת איחרה בשש־עשרית, והמרחקים כבר לא שווים." },
        { kind: "slip", prompt: "כאן צריך היה להקיש *רק על הפעמות*.", play: "x.. x.. ..x x..", unit: "q.", bpm: 76, want: [{ rule: "on" }], plant: "on", fix: "x.. x.. x.. x..", why: "ההקשה השלישית הקדימה את הפעמה הרביעית." },
        { kind: "slip", prompt: "ארבע הקשות, במרחק שווה.", play: "x... x... x... x...", want: [{ rule: "every", n: 4 }, { rule: "count", n: 4 }], plant: null, why: "ארבע פעמות, ישר והכול במקום." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה. רק אתם והאוזן.",
      items: [
        { kind: "open", prompt: "חמישה שירים מהפלייליסט שלכם.", steps: ["הקישו לכל שיר בלי לחשוב. כתבו את המהירות: כמה הקשות בחמש־עשרה שניות, כפול ארבע.", "חלקו את הפעמה: לשתיים או לשלוש?", "ספרו עד הפעמה החזקה הבאה. כתבו משקל.", "איפה התלבטתם? כתבו מה בלבל אתכם."] },
      ],
    },
  ],
};
