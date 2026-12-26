import { BELL, LONG_BELL, SIX_CLAVE } from "../engine/patterns";
import { footEvery } from "../labs/BellLab";
import type { RhWorkbook } from "../workbook/tasks";

const NONE = "... ... ... ...";
const TWELVE = { unit: "q." as const, bpm: 66 };
const FEET = ["4 פעמות", "6 פעמות", "3 פעמות", "2 פעמות"];
const under = [3, 2, 4, 6].map((n) => ({ play: [BELL, footEvery(n)] as [string, string], pulse: false as const, ...TWELVE }));

export const RH09: RhWorkbook = {
  unit: 9,
  title: "בשלוש: הפעמון",
  lede: "דפוס אחד. הרגל מתחלפת.",
  exercises: [
    {
      id: "ear",
      title: "איזו רגל?",
      instructions: "הצליל הנמוך הוא הרגל. כמה פעמים היא מקישה בסיבוב אחד של הפעמון?",
      items: [
        { kind: "which", prompt: "כמה פעמות?", ...under[2], beats: under, options: FEET, answer: 2, why: "כל ארבע משבצות. שלוש פעמות רחבות." },
        { kind: "which", prompt: "כמה פעמות?", ...under[0], beats: under, options: FEET, answer: 0, why: "כל שלוש משבצות, והרגל פוגשת את הפעמון רק פעמיים." },
        { kind: "which", prompt: "כמה פעמות?", ...under[1], beats: under, options: FEET, answer: 1, why: "כל שתי משבצות. בחצי הראשון הן יחד, ובשני הן מתחלפות." },
      ],
    },
    {
      id: "build",
      title: "לבנות צירים",
      instructions: "שתים־עשרה משבצות.",
      items: [
        { kind: "build", prompt: "בנו את הפעמון הקצר לפי סולם מז׳ור: *שלם, שלם, חצי, שלם, שלם, שלם, חצי*. חצי טון הוא משבצת אחת, ומתחילים על 1.", play: BELL, ...TWELVE, start: NONE, want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [2, 2, 1, 2, 2, 2, 1] }], why: "שבע הקשות, ושבעה צלילים בסולם." },
        { kind: "build", prompt: "הנה הפעמון הקצר. *הזיזו הקשה אחת*, ותקבלו את הארוך.", play: LONG_BELL, ...TWELVE, start: BELL, want: [{ rule: "same", as: LONG_BELL }], why: "ההקשה הרביעית איחרה במשבצת. כמו פה שהפך לפה דיאז." },
        { kind: "build", prompt: "כתבו ביד שמאל רגל של *שלוש פעמות* מתחת לפעמון.", play: [BELL, footEvery(4)], hand: 1, pulse: false, ...TWELVE, start: NONE, want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 4 }], why: "כל ארבע משבצות. שלוש הקשות לסיבוב." },
        { kind: "build", prompt: "ועכשיו רגל של *שש פעמות*.", play: [BELL, footEvery(2)], hand: 1, pulse: false, ...TWELVE, start: NONE, want: [{ rule: "hit", cells: [0] }, { rule: "every", n: 2 }], why: "כל שתי משבצות. נסו לשמוע שתי תיבות של ואלס." },
      ],
    },
    {
      id: "spot",
      title: "מפגשים",
      instructions: "ימין מנגנת את הציר, ושמאל את הרגל.",
      items: [
        { kind: "spot", prompt: "הפעמון הארוך, ורגל של ארבע. אילו הקשות של ימין פוגשות אותה?", play: [LONG_BELL, footEvery(3)], pulse: false, ...TWELVE, find: { meets: "left" }, why: "שלושה מפגשים, ואחד יותר מבפעמון הקצר. לכן הוא נשמע יציב יותר." },
        { kind: "spot", prompt: "קלאבה בשש, ורגל של שש. אילו הקשות *לא* פוגשות אותה?", play: [SIX_CLAVE, footEvery(2)], pulse: false, ...TWELVE, find: { misses: "left" }, why: "השלוש האחרונות נופלות כולן בין הפעימות." },
        { kind: "spot", prompt: "איזו הקשה בפעמון הקצר *נעלמת* כשעוברים לארוך?", play: BELL, ...TWELVE, find: { cells: [5] }, why: "ההקשה הרביעית. היא עוברת מהמשבצת השישית לשביעית." },
      ],
    },
    {
      id: "slip",
      title: "הקשה שברחה",
      instructions: "הקישו על המקום ובחרו מה קרה.",
      items: [
        { kind: "slip", prompt: "פעמון קצר.", play: "x.x .xx .x. xx.", ...TWELVE, want: [{ rule: "same", as: BELL }], plant: "same", fix: BELL, why: "ההקשה האחרונה הקדימה במשבצת. היא צריכה לדחוף אל 1." },
        { kind: "slip", prompt: "כל ההקשות של הקלאבה בשש אמורות להיות כאן.", play: "x.x x.. .x. x.x", ...TWELVE, want: [{ rule: "holds", of: SIX_CLAVE }], plant: "holds", fix: "x.x x.x .x. x.x", why: "חסרה ההקשה השלישית, על המשבצת השישית." },
        { kind: "slip", prompt: "רגל של שלוש פעמות.", play: footEvery(4), pulse: false, ...TWELVE, want: [{ rule: "every", n: 4 }], plant: null, why: "כל ארבע משבצות, ובדיוק חוזר להתחלה." },
      ],
    },
    {
      id: "drum",
      title: "לנגן את הפעמון",
      instructions: "קודם את הרגל מול הפעמון, ורק אז את הפעמון עצמו.",
      items: [
        { kind: "drum", prompt: "הציר הוא הפעמון. נגנו *ארבע פעמות*.", play: footEvery(3), time: BELL, pulse: false, unit: "q.", bpm: 72, session: { bars: 8, lead: 2, silent: [4, 6, 7] }, why: "הפעמון רץ מעליכם, ואתם לא רצתם אחריו." },
        { kind: "drum", prompt: "אותו פעמון. עכשיו *שש פעמות*.", play: footEvery(2), time: BELL, pulse: false, unit: "q.", bpm: 66, session: { bars: 8, lead: 2, silent: [4, 6, 7] }, why: "רגל אחרת, ואותו ציר." },
        { kind: "drum", prompt: "הפעמון עצמו.", play: BELL, unit: "q.", bpm: 66, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "שבע הקשות, וההקשה האחרונה דחפה הביתה." },
        { kind: "drum", prompt: "אתגר: *שלוש פעמות* מול הפעמון.", play: footEvery(4), time: BELL, pulse: false, unit: "q.", bpm: 72, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "זו הרגל הקשה מכולן. שלוש פעימות רחבות, בלי להימשך לארבע." },
      ],
    },
    {
      id: "tune",
      title: "סולם ופעמון",
      instructions: "הקשר בין שני עולמות של 12.",
      items: [
        { kind: "quiz", prompt: "הפעמון הקצר הוא מז׳ור (2-2-1-2-2-2-1). אם מתחילים אותו *מההקשה השישית*, איזה סולם מתקבל?", options: ["מינור טבעי", "דורי", "לידי"], answer: 0, why: "2-1-2-2-1-2-2. בדיוק כמו לעבור מדו מז׳ור ללה מינור." },
        { kind: "quiz", prompt: "ומההקשה *הרביעית*?", options: ["לידי", "מיקסולידי", "מינור טבעי"], answer: 0, why: "2-2-2-1-2-2-1. זה הפעמון הארוך: אותו מעגל, התחלה אחרת." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "פעמון בפסנתר.", steps: ["נגנו את הפעמון הקצר על צליל אחד, ואמרו בקול את ארבע הפעמות.", "עכשיו נגנו איתו סולם מז׳ור עולה, צליל לכל הקשה.", "הוסיפו ביד שמאל בס על ארבע פעמות, ואחר כך על שש.", "באיזו רגל המנגינה נשמעת לכם אחרת לגמרי?"] },
      ],
    },
  ],
};
