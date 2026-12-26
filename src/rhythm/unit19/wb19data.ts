import { CASCARA, SON } from "../engine/patterns";
import type { RhWorkbook } from "../workbook/tasks";

const PLACE = ["על 1 ו־3", "על 2 ו־4", "על ״ו״"];
const quarters = "x x x x";

export const RH19: RhWorkbook = {
  unit: 19,
  title: "הזמן הפנימי",
  lede: "הרבה נגינה, מעט עזרה.",
  exercises: [
    {
      id: "ear",
      title: "איפה המטרונום?",
      instructions: "הצליל הגבוה הוא כל פעמה, מ״אחת״. הצליל הנמוך הוא המטרונום.",
      items: [
        { kind: "which", prompt: "איפה המטרונום?", play: [quarters.replace("x", "X"), ". x . x"], pulse: false, bpm: 92, options: PLACE, answer: 1, why: "ההדגשה היא ״אחת״, והמטרונום בא מיד אחריה." },
        { kind: "which", prompt: "איפה המטרונום?", play: ["X... x... x... x...", "..x. ..x. ..x. ..x."], pulse: false, bpm: 76, options: PLACE, answer: 2, why: "הוא נשמע בין הפעמות, ואף פעם לא יחד איתן." },
        { kind: "which", prompt: "איפה המטרונום?", play: [quarters.replace("x", "X"), "x . x ."], pulse: false, bpm: 92, options: PLACE, answer: 0, why: "יחד עם ההדגשה, ושוב שתי פעמות אחריה." },
      ],
    },
    {
      id: "build",
      title: "להציב את המטרונום",
      instructions: "ימין היא הדפוס שלכם. כתבו לשמאל איפה המטרונום נוקש.",
      items: [
        { kind: "build", prompt: "המטרונום רק על *4*.", play: ["x... x... x... x...", ".... .... .... x..."], hand: 1, pulse: false, bpm: 88, start: ".... .... .... ....", want: [{ rule: "hit", cells: [12] }, { rule: "count", n: 1 }], why: "נקישה אחת, רגע לפני ש״אחת״ מגיעה." },
        { kind: "build", prompt: "המטרונום על *״ו״ של כל פעמה*.", play: [SON, "..x. ..x. ..x. ..x."], hand: 1, pulse: false, bpm: 80, start: ".... .... .... ....", want: [{ rule: "hit", cells: [2] }, { rule: "every", n: 4 }], why: "הוא פוגש את הסון פעמיים: ב״ו״ של 2 וב״ו״ של 3." },
        { kind: "build", prompt: "קשה יותר: המטרונום *כל שלוש* משבצות, מ״אחת״.", play: ["x... x... x... x...", "x..x ..x. .x.. x..x"], hand: 1, pulse: false, bpm: 76, start: ".... .... .... ....", want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 3 }], why: "מטרונום בקרוס־ריתם. מי שמחזיק מולו רבעים, מחזיק הכול." },
      ],
    },
    {
      id: "ask",
      title: "רץ או נגרר?",
      instructions: "חשבו מה קרה בזמן השקט.",
      items: [
        { kind: "ask", prompt: "ניגנתם ארבע תיבות לבד. הרגל חזרה *חצי פעמה אחרי* ה״אחת״ שלכם. מה קרה?", options: ["רצתם", "נגררתם", "דייקתם"], answer: 0, why: "הגעתם ל״אחת״ לפניה." },
        { kind: "ask", prompt: "בסוף השקט נשמעת רגל, *ומיד אחריה* אתם. מה קרה?", options: ["רצתם", "נגררתם", "דייקתם"], answer: 1, why: "היא הגיעה ל״אחת״ לפניכם." },
        { kind: "ask", prompt: "טמפו 120. סטיתם ב־20 אלפיות השנייה בכל תיבה, תמיד לאותו כיוון. כמה הצטבר אחרי שמונה תיבות?", options: ["160 אלפיות, כמעט שליש פעמה", "20 אלפיות", "שתי פעמות"], answer: 0, why: "20 כפול 8. פעמה בטמפו הזה היא 500 אלפיות, אז זה כבר נשמע." },
      ],
    },
    {
      id: "slip",
      title: "המטרונום גנב את הפעמה",
      instructions: "ימין הייתה אמורה להישאר על הפעמות.",
      items: [
        { kind: "slip", prompt: "רבעים *על הפעמות*, מטרונום על ״ו״.", play: ["x... x... x... ..x.", "..x. ..x. ..x. ..x."], bpm: 76, want: [{ rule: "on" }], plant: "on", fix: ["x... x... x... x...", "..x. ..x. ..x. ..x."], why: "בפעמה האחרונה היד התחברה לנקישה." },
        { kind: "slip", prompt: "הידיים *לא אמורות להיפגש*: ימין על 1 ו־3, מטרונום על 2 ו־4.", play: ["x . . x", ". x . x"], pulse: false, bpm: 88, want: [{ rule: "together", at: [] }], plant: "together", fix: ["x . x .", ". x . x"], why: "ההקשה השנייה איחרה בפעמה שלמה." },
        { kind: "slip", prompt: "*סון*, ומטרונום על 2 ו־4.", play: SON, pulse: ". x . x", bpm: 84, want: [{ rule: "same", as: SON }], plant: null, why: "הקלאבה במקומה. המטרונום רק זז הצידה." },
      ],
    },
    {
      id: "drum",
      title: "להישאר לבד",
      instructions: "ארבע מדרגות. עברו הלאה כשזה מרגיש רגוע, לא רק כשזה מצליח.",
      items: [
        { kind: "drum", prompt: "*רבעים*, מטרונום על 2 ו־4.", play: quarters, pulse: ". x . x", bpm: 96, session: { bars: 12, lead: 2, silent: [6, 7, 10, 11] }, why: "ה״אחת״ נשארה שלכם." },
        { kind: "drum", prompt: "*סון*, מטרונום פעם בתיבה.", play: SON, pulse: "x . . .", bpm: 84, session: { bars: 12, lead: 2, silent: [6, 7, 10, 11] }, why: "ארבע פעמות בין נקישה לנקישה, וקלאבה יציבה." },
        { kind: "drum", prompt: "*רבעים*, מטרונום על ״ו״.", play: quarters, pulse: "..x. ..x. ..x. ..x.", bpm: 76, session: { bars: 10, lead: 2, silent: [6, 8, 9] }, why: "הוא לא הצליח לגנוב לכם את הפעמה." },
        { kind: "drum", prompt: "*קסקרה*, ואחרי ארבע תיבות אתם לבד.", play: CASCARA, bpm: 80, session: { bars: 10, lead: 2, silent: [4, 5, 6, 7] }, why: "ארבע תיבות של שקט, ועדיין נפגשתם. זה זמן פנימי." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "שבוע של פחות.", steps: ["בחרו קטע אחד שאתם מנגנים היטב.", "יום ראשון ושני: מטרונום על כל פעמה. שלישי ורביעי: על 2 ו־4.", "חמישי: פעם בתיבה. שישי: פעם בשתי תיבות.", "שבת: הקליטו בלי מטרונום, ובדקו את הטמפו בהתחלה ובסוף."] },
      ],
    },
  ],
};
