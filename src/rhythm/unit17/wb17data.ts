import { crossed } from "../engine/layers";
import type { RhWorkbook } from "../workbook/tasks";

const LEN = ["שלוש", "חמש", "שבע"];

export const RH17: RhWorkbook = {
  unit: 17,
  title: "קרוס־ריתם",
  lede: "דמות אחת, הרבה תיבות, ורגל שלא זזה.",
  exercises: [
    {
      id: "ear",
      title: "מה אורך הדמות?",
      instructions: "ההדגשה פותחת כל חזרה. ספרו שש־עשריות מהדגשה להדגשה.",
      items: [
        { kind: "which", prompt: "כמה משבצות בדמות?", play: crossed("X.x..", 5), bpm: 84, options: LEN, answer: 1, why: "חמש. ארוך, קצת יותר ארוך, ושוב." },
        { kind: "which", prompt: "כמה משבצות בדמות?", play: crossed("X..", 3), bpm: 84, options: LEN, answer: 0, why: "שלוש. ההדגשות צפופות ואחידות." },
        { kind: "which", prompt: "כמה משבצות בדמות?", play: crossed("X.x.x..", 7), bpm: 88, options: LEN, answer: 2, why: "שבע. שתיים, שתיים, שלוש." },
      ],
    },
    {
      id: "build",
      title: "להמשיך את הדמות",
      instructions: "החזרה הראשונה כתובה. המשיכו אותה עד סוף השורה.",
      items: [
        { kind: "build", prompt: "דמות של *שלוש*: הקשה, ושתי משבצות ריקות. המשיכו לאורך תיבה.", play: crossed("x..", 1), bpm: 80, start: "x... .... .... ....", lock: [0], want: [{ rule: "hit", cells: [0, 3, 6, 9, 12, 15] }, { rule: "count", n: 6 }], why: "ההקשה האחרונה על ה״אה״ של 4. בתיבה הבאה הדמות תתחיל ממקום אחר." },
        { kind: "build", prompt: "דמות של *חמש*: צמד, ושלוש משבצות ריקות. המשיכו לאורך תיבה.", play: crossed("xx...", 1), bpm: 80, start: "xx.. .... .... ....", lock: [0, 1], want: [{ rule: "hit", cells: [0, 1, 5, 6, 10, 11, 15] }, { rule: "count", n: 7 }], why: "בסוף התיבה נכנסת רק חצי דמות. המשך הצמד כבר על ״אחת״ הבאה." },
        { kind: "build", prompt: "דמות של *שש*: הקשה, רווח, הקשה, ושלוש משבצות ריקות. שתי תיבות.", play: crossed("x.x...", 2), bpm: 80, start: "x.x. .... .... .... | .... .... .... ....", lock: [0, 2], want: [{ rule: "hit", cells: [0, 2, 6, 8, 12, 14, 18, 20, 24, 26, 30] }, { rule: "count", n: 11 }], why: "בתיבה השנייה הדמות מתחילה מחדש שתי משבצות אחרי ״אחת״." },
      ],
    },
    {
      id: "spot",
      title: "איפה מתחילה החזרה?",
      instructions: "הקישו על ההקשות.",
      items: [
        { kind: "spot", prompt: "דמות של חמש. סמנו את ההקשה *הראשונה בכל צמד*.", play: crossed("xx...", 1), bpm: 80, find: { starts: true }, why: "על 1, אחרי 2, באמצע 3, ולפני ״אחת״ הבאה. ארבע משמעויות לאותו צמד." },
        { kind: "spot", prompt: "דמות של שלוש, שלוש תיבות. אילו *הדגשות* פוגשות את הרגל?", play: crossed("X..", 3), bpm: 84, find: { on: true }, why: "אחת מכל ארבע הדגשות. ארבע מפגשים בשלוש תיבות." },
      ],
    },
    {
      id: "slip",
      title: "הדמות נשברה",
      instructions: "כשהתיבה מתערבת לדמות, זה הסימן שהראש ספר משבצות.",
      items: [
        { kind: "slip", prompt: "הקשה כל *שלוש*, לאורך שתי תיבות.", play: "x..x ..x. .x.. x..x | x..x ..x. .x.. x..x", bpm: 80, want: [{ rule: "every", n: 3 }], plant: "every", fix: crossed("x..", 2), why: "הדמות התחילה מחדש על ״אחת״, במקום להמשיך כל שלוש." },
        { kind: "slip", prompt: "*צמדים*, כל חמש משבצות.", play: "xx.. .xx. ..xx ..xx", bpm: 80, want: [{ rule: "same", as: crossed("xx...", 1) }], plant: "same", fix: crossed("xx...", 1), why: "הצמד האחרון הקדים. הרווח שלפניו צריך להיות שלוש משבצות." },
        { kind: "slip", prompt: "הקשה כל *חמש*, לאורך שתי תיבות.", play: crossed("x....", 2), bpm: 80, want: [{ rule: "every", n: 5 }], plant: null, why: "שבע הקשות, וכל המרחקים שווים." },
      ],
    },
    {
      id: "drum",
      title: "עד הבית",
      instructions: "הדמות אוטומטית. הראש סופר תיבות.",
      items: [
        { kind: "drum", prompt: "דמות של *שלוש*, עד המפגש.", play: crossed("x.x", 3), bpm: 72, session: { bars: 9, lead: 3, silent: [5, 8] }, why: "שלוש תיבות, ונחיתה על ״אחת״." },
        { kind: "drum", prompt: "דמות של *חמש*, עד המפגש. חמש תיבות.", play: crossed("x.x..", 5), bpm: 76, session: { bars: 10, lead: 5, silent: [7, 9] }, why: "חמש תיבות שונות, ודמות אחת." },
        { kind: "drum", prompt: "דמות של *חמש*, וחותכים אחרי שתי תיבות.", play: crossed("x.x..", 2), bpm: 76, session: { bars: 8, lead: 2, silent: [5, 7] }, why: "קטעתם באמצע הדמות ונחתתם על ״אחת״. זה מה שעושים מול הרכב." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "סולו מדמות אחת.", steps: ["חברו דמות של חמש או שבע משבצות, עם שניים או שלושה צלילים.", "נגנו אותה מעל בלוז של שתים־עשרה תיבות, בלי לשנות את המקצב.", "תנו לצלילים לעקוב אחרי האקורדים.", "החליטו מראש איפה אתם חותכים, ונחתו שם."] },
      ],
    },
  ],
};
