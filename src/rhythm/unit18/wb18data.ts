import { SIX_CLAVE, SON } from "../engine/patterns";
import type { RhWorkbook } from "../workbook/tasks";

const straight = "x.x. x.x. x.x. x.x.";
const triplet = "x.x x.x x.x x.x";
const FEELS = ["ישר", "סווינג"];
const GRIDS = ["ארבע", "שלוש"];

export const RH18: RhWorkbook = {
  unit: 18,
  title: "לכופף את הרשת",
  lede: "לשמוע את הקצוות, ואז לנגן ביניהם.",
  exercises: [
    {
      id: "ear",
      title: "על איזו רשת?",
      instructions: "הקשיבו להקשות שבין הפעמות.",
      items: [
        { kind: "which", prompt: "ישר או סווינג?", play: triplet, bpm: 100, options: FEELS, answer: 1, why: "ארוך־קצר, ארוך־קצר. 2 מול 1." },
        { kind: "which", prompt: "הקלאבה כאן ברשת של:", play: SON, bpm: 84, options: GRIDS, answer: 0, why: "אפשר לשמוע מתחתיה שש־עשריות שוות." },
        { kind: "which", prompt: "הקלאבה כאן ברשת של:", play: SIX_CLAVE, bpm: 84, options: GRIDS, answer: 1, why: "שלוש חלוקות בכל פעמה, והכול מתגלגל." },
        { kind: "which", prompt: "ישר או סווינג? הקשיבו טוב.", play: straight, bend: { to: triplet, by: 0.6 }, bpm: 100, options: FEELS, answer: 1, why: "לא טריולה מלאה, ועדיין השמינית השנייה מתעכבת. זה סווינג עדין." },
      ],
    },
    {
      id: "build",
      title: "לתרגם",
      instructions: "אותו דפוס, רשת אחרת. ההקשות על הפעמות נשארות על הפעמות.",
      items: [
        { kind: "build", prompt: "זו *קלאבת סון* ברשת של ארבע. כתבו אותה ברשת של שלוש, במרחקים 2, 3, 2, 2, 3.", from: { play: SON, bpm: 84 }, play: SIX_CLAVE, bpm: 84, start: "... ... ... ...", want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [2, 3, 2, 2, 3] }], why: "חמש הקשות גם כאן, והראשונה והאחרונה עדיין על הפעמות." },
        { kind: "build", prompt: "שמיניות *ישרות*. כתבו אותן כ*שאפל*.", from: { play: straight, bpm: 104 }, play: triplet, bpm: 104, start: "x.. x.. x.. x..", want: [{ rule: "hit", cells: [0, 2, 3, 5, 6, 8, 9, 11] }, { rule: "count", n: 8 }], why: "השמינית השנייה עברה לשליש האחרון של הפעמה." },
        { kind: "build", prompt: "ועכשיו בכיוון ההפוך. הדפוס כתוב בשלוש. כתבו אותו ברשת של *ארבע*, כשכל הקשה בסוף טריולה עוברת ל״ו״.", from: { play: "x.x x.. x.x x..", bpm: 92 }, play: "x.x. x... x.x. x...", bpm: 92, start: "x... x... x... x...", want: [{ rule: "hit", cells: [0, 2, 4, 8, 10, 12] }, { rule: "count", n: 6 }], why: "אותו משפט, וההליכה שלו התיישרה." },
      ],
    },
    {
      id: "spot",
      title: "מי זז, מי נשאר",
      instructions: "הקישו על ההקשות.",
      items: [
        { kind: "spot", prompt: "אילו הקשות של הסון *לא יזוזו* כשנכופף אותו?", play: SON, bpm: 84, find: { on: true }, why: "אלה שעל הפעמות. הרגל מחזיקה אותן." },
        { kind: "spot", prompt: "השאפל הזה עומד להתיישר. אילו הקשות *יזוזו*?", play: triplet, bpm: 100, find: { off: true }, why: "רק השמינית השנייה בכל פעמה." },
      ],
    },
    {
      id: "slip",
      title: "איבדו את הצורה",
      instructions: "אפשר לכופף. אסור לשכוח את הדפוס.",
      items: [
        { kind: "slip", prompt: "קלאבת *סון ברשת של שלוש*: 2, 3, 2, 2, 3.", play: "x.x ..x x.. x..", bpm: 84, want: [{ rule: "gaps", gaps: [2, 3, 2, 2, 3] }], plant: "gaps", fix: SIX_CLAVE, why: "ההקשה הרביעית נפלה על הפעמה, מיד אחרי השלישית." },
        { kind: "slip", prompt: "*שאפל* לאורך כל התיבה.", play: "x.x x.x xx. x.x", bpm: 100, want: [{ rule: "same", as: triplet }], plant: "same", fix: triplet, why: "בפעמה 3 ההקשה השנייה באה מוקדם מדי, והשאפל התהפך." },
        { kind: "slip", prompt: "קלאבת *סון*, ברשת של ארבע.", play: SON, bpm: 84, want: [{ rule: "same", as: SON }], plant: null, why: "בדיוק סון." },
      ],
    },
    {
      id: "drum",
      title: "קצה, קצה, אמצע",
      instructions: "הרגל לא זזה. רק מה שביניה.",
      items: [
        { kind: "drum", prompt: "*לסירוגין*: תיבה ישרה, תיבה בשאפל.", play: `${straight} | ${triplet}`, bpm: 88, session: { bars: 10, lead: 4, silent: [6, 7, 9] }, why: "המעבר חד, והפעמות שוות בשתי התיבות." },
        { kind: "drum", prompt: "*קלאבה לסירוגין*: ארבע ואז שלוש.", play: `${SON} | ${SIX_CLAVE}`, bpm: 80, session: { bars: 10, lead: 4, silent: [6, 7, 9] }, why: "אתם מחזיקים את שתי הרשתות." },
        { kind: "drum", prompt: "*באמצע*. חצי הדרך מארבע לשלוש. הקשיבו היטב לתיבות הראשונות.", play: SON, bend: { to: SIX_CLAVE, by: 0.5 }, bpm: 80, session: { bars: 10, lead: 4, silent: [7, 9] }, why: "זה כבר לא על שום רשת, וזה יציב." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "אותו ליק, שלוש תחושות.", steps: ["בחרו משפט של שתי תיבות בשמיניות.", "נגנו אותו ישר, אחר כך בשאפל, אחר כך באמצע.", "הקליטו את שלושתם עם אותו מטרונום.", "איזו גרסה מתאימה לאיזה טמפו?"] },
      ],
    },
  ],
};
