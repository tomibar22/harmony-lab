import type { RhWorkbook } from "../workbook/tasks";

const A = "x... .x.. ..x. ....";
const B = "x... .x.. ...x ....";
const C = "x... ..x. ...x ....";
const WHERE = ["6-5-5", "5-6-5", "5-5-6"];
const seen = [{ play: C, bpm: 80 }, { play: B, bpm: 80 }, { play: A, bpm: 80 }];

export const RH16: RhWorkbook = {
  unit: 16,
  title: "שלוש קבוצות כמעט שוות",
  lede: "ההבדל הוא משבצת אחת. זה מספיק.",
  exercises: [
    {
      id: "ear",
      title: "איפה הארוכה?",
      instructions: "שלוש קבוצות בתיבה. שימו לב לשתי ההקשות האחרונות מול הרגל.",
      items: [
        { kind: "which", prompt: "איזה מהשלושה?", play: A, bpm: 80, options: WHERE, beats: seen, answer: 2, why: "שתי קבוצות של חמש, והאחרונה מתעכבת לפני ״אחת״." },
        { kind: "which", prompt: "איזה מהשלושה?", play: C, bpm: 80, options: WHERE, beats: seen, answer: 0, why: "ההקשה השנייה על ״ו״ של 2. הארוכה פתחה." },
        { kind: "which", prompt: "איזה מהשלושה?", play: B, bpm: 80, options: WHERE, beats: seen, answer: 1, why: "השנייה רגע אחרי 2, והשלישית רגע לפני 4." },
      ],
    },
    {
      id: "build",
      title: "לבנות שלד",
      instructions: "שש־עשרה משבצות.",
      items: [
        { kind: "build", prompt: "כתבו *5-5-6* מתחילת התיבה.", play: A, bpm: 80, start: ".... .... .... ....", want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [5, 5, 6] }], why: "על 1, ב״אי״ של 2, וב״ו״ של 3." },
        { kind: "build", prompt: "אותו שלד, *והכול מתחיל ב״ו״ של 1*.", play: "..x. ...x .... x...", bpm: 80, start: ".... .... .... ....", want: [{ rule: "hit", cells: [2] }, { rule: "gaps", gaps: [5, 5, 6] }], why: "כל הקשה זזה שתי משבצות. האחרונה נחתה על 4." },
        { kind: "build", prompt: "השלד כתוב. הוסיפו הקשה *מיד אחרי* כל אחת מהשלוש.", play: "xx.. .xx. ..xx ....", bpm: 80, start: A, lock: [0, 5, 10], want: [{ rule: "holds", of: A }, { rule: "figures", sizes: [2, 2, 2] }], why: "שלושה צמדים, וכל אחד פוגש את הרגל אחרת." },
        { kind: "build", prompt: "פזרו *שלוש* הקשות על *שמונה* משבצות, הכי שווה שאפשר, כשהראשונה על ״אחת״.", play: "x..x ..x.", bar: 2, bpm: 72, start: ".... ....", want: [{ rule: "hit", cells: [0] }, { rule: "evenly", k: 3 }], why: "3-3-2, 3-2-3 ו־2-3-3 כולם נכונים. המרחקים נבדלים באחת לכל היותר." },
      ],
    },
    {
      id: "spot",
      title: "למצוא את השלד",
      instructions: "הקישו על התשובות.",
      items: [
        { kind: "spot", prompt: "שלושה צמדים. סמנו את *תחילת כל קבוצה*.", play: "xx.. .xx. ..xx ....", bpm: 80, find: { starts: true }, why: "המרחקים ביניהן: 5, 5, 6." },
        { kind: "spot", prompt: "אילו הקשות *פוגשות את הרגל*?", play: "x.x. .x.x ..x. x...", bpm: 80, find: { on: true }, why: "רק הראשונה והאחרונה." },
      ],
    },
    {
      id: "slip",
      title: "קבוצה שהתכווצה",
      instructions: "האוזן אוהבת לעגל לארבע.",
      items: [
        { kind: "slip", prompt: "אמור להיות *5-5-6*.", play: "x... .x.. .x.. ....", bpm: 80, want: [{ rule: "gaps", gaps: [5, 5, 6] }], plant: "gaps", fix: A, why: "הקבוצה השנייה התקצרה לארבע, וכל השאר נמרח על השלישית." },
        { kind: "slip", prompt: "שלושה *צמדים*.", play: "xx.. .xx. ..x. ....", bpm: 80, want: [{ rule: "figures", sizes: [2, 2, 2] }], plant: "figures", fix: "xx.. .xx. ..xx ....", why: "לצמד האחרון חסרה ההקשה השנייה." },
        { kind: "slip", prompt: "אמור להיות *5-6-5*.", play: B, bpm: 80, want: [{ rule: "gaps", gaps: [5, 6, 5] }], plant: null, why: "הארוכה באמצע, והכול במקום." },
      ],
    },
    {
      id: "drum",
      title: "לנגן כמעט שלוש",
      instructions: "הקשיבו לשתי ההקשות שלא על הרגל. הן שונות זו מזו.",
      items: [
        { kind: "drum", prompt: "*השלד*, 5-5-6.", play: A, bpm: 80, session: { bars: 10, lead: 3, silent: [6, 8, 9] }, why: "שלוש הקשות, והרווח האחרון נשמר." },
        { kind: "drum", prompt: "*צמדים*.", play: "xx.. .xx. ..xx ....", bpm: 72, session: { bars: 8, lead: 2, silent: [5, 7] }, why: "אותה תנועה של היד, שלושה מקומות." },
        { kind: "drum", prompt: "*להחליף באמצע*: תיבה של 5-5-6, ותיבה של 6-5-5.", play: `${A} | ${C}`, bpm: 76, session: { bars: 10, lead: 4, silent: [6, 7, 9] }, why: "המשבצת הנוספת עברה מקום, ואתם לא." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "אקורד לכל קבוצה.", steps: ["בחרו שיר שאתם מנגנים, ונגנו את האקורדים על 5-5-6.", "הזיזו את הארוכה לאמצע, ואז להתחלה. איזו גרסה מתאימה למילים?", "הוסיפו בין האקורדים תו אחד בבס, כשהרגל שקטה.", "עברו בין גרסה פשוטה לגרסה הזאת כל שמונה תיבות."] },
      ],
    },
  ],
};
