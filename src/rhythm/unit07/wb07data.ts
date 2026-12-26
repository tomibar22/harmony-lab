import { BOSSA, GAHU, RUMBA, SON, SON23 } from "../engine/patterns";
import type { RhWorkbook } from "../workbook/tasks";

const NAMES = ["סון", "רומבה", "בוסה נובה", "גאהו"];
const FOUR = [SON, RUMBA, BOSSA, GAHU].map((play) => ({ play, bpm: 84 }));
const NONE = ".... .... .... ....";

export const RH07: RhWorkbook = {
  unit: 7,
  title: "קלאבה",
  lede: "חמש הקשות. כל אחת במקום שלה.",
  exercises: [
    {
      id: "ear",
      title: "מי מהן?",
      instructions: "אפשר לשמוע כל אחת מהאפשרויות אחרי שעניתם. קודם נסו לבד.",
      items: [
        { kind: "which", prompt: "איזו קלאבה זו?", play: RUMBA, bpm: 84, beats: FOUR, options: NAMES, answer: 1, why: "ההקשה השלישית מאחרת, והרווח שאחריה מתקצר." },
        { kind: "which", prompt: "איזו קלאבה זו?", play: SON, bpm: 84, beats: FOUR, options: NAMES, answer: 0, why: "הסוף נוחת על 4, והשלוש הראשונות במרחקים שווים." },
        { kind: "which", prompt: "איזו קלאבה זו?", play: GAHU, bpm: 84, beats: FOUR, options: NAMES, answer: 3, why: "ההקשה האחרונה על ה״ו״ של 4. היא כבר מביטה אל הסיבוב הבא." },
        { kind: "which", prompt: "איזו קלאבה זו?", play: BOSSA, bpm: 84, beats: FOUR, options: NAMES, answer: 2, why: "ההקשה האחרונה על ה״אי״ של 4. קרובה לסון, ורכה יותר." },
      ],
    },
    {
      id: "build",
      title: "לבנות ולהמיר",
      instructions: "הזיזו כמה שפחות.",
      items: [
        { kind: "build", prompt: "בנו קלאבת סון לפי המרחקים: *3, 3, 4, 2, 4*. מתחילים על 1.", play: SON, start: NONE, want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [3, 3, 4, 2, 4] }], why: "סופרים מכל הקשה אל הבאה, ומגיעים בדיוק הביתה." },
        { kind: "build", prompt: "הנה סון. *הפכו אותה לרומבה.*", play: RUMBA, start: SON, want: [{ rule: "same", as: RUMBA }], why: "מחקתם את השלישית וכתבתם אותה משבצת אחת מאוחר יותר." },
        { kind: "build", prompt: "הנה סון ב־3-2. כתבו אותה ב־*2-3*.", play: SON23, start: SON, want: [{ rule: "same", as: SON23 }], why: "שתי המחציות התחלפו, והצורה נשארה." },
        { kind: "build", prompt: "קלאבה שאף אחד לא נתן לה שם: המרחקים הם *2, 3, 4, 3, 4*, והיא מתחילה על 1.", play: "x.x. .x.. .x.. x...", start: NONE, want: [{ rule: "hit", cells: [0] }, { rule: "gaps", gaps: [2, 3, 4, 3, 4] }], why: "גם היא חמש הקשות על שש־עשרה. עכשיו היא שלכם." },
      ],
    },
    {
      id: "spot",
      title: "נקודות מפגש",
      instructions: "ציר הוא דבר שפוגשים או מתחמקים ממנו.",
      items: [
        { kind: "spot", prompt: "שמאל מנגנת סון. אילו הקשות של *ימין* נופלות יחד איתה?", play: ["x.x. x.xx .xx. x...", SON], bpm: 80, find: { meets: "left" }, why: "ארבע מתוך חמש. את ההקשה השנייה של הקלאבה ימין פספסה." },
        { kind: "spot", prompt: "אילו הקשות של *ימין* נופלות בשקט של הקלאבה?", play: ["xx.x x.x. .xx. x.x.", RUMBA], bpm: 80, find: { misses: "left" }, why: "כל השאר נשענות על הרומבה, ואלה עונות לה." },
        { kind: "spot", prompt: "רומבה. אילו הקשות נופלות *על פעמה*?", play: RUMBA, bpm: 80, find: { on: true }, why: "רק הראשונה והאחרונה, בדיוק כמו בסון." },
      ],
    },
    {
      id: "slip",
      title: "להישאר בקלאבה",
      instructions: "מתופפים קוראים לזה ״קרוסד קלאבה״: מישהו יצא מהציר.",
      items: [
        { kind: "slip", prompt: "הדפוס אמור לכלול את *כל ההקשות של הסון*.", play: "x.xx ..x. .x.. x.x.", want: [{ rule: "holds", of: SON }], plant: "holds", fix: "x.xx ..x. ..x. x.x.", why: "ההקשה הרביעית של הקלאבה הקדימה, ובמקומה נשאר חור." },
        { kind: "slip", prompt: "כאן מתבקשת *סון* מדויקת.", play: "x..x ..x. ..x. .x..", want: [{ rule: "same", as: SON }], plant: "same", fix: SON, why: "הסוף איחר, ויצאה בוסה נובה." },
        { kind: "slip", prompt: "הדפוס אמור לכלול את *כל ההקשות של הסון*.", play: "x.xx ..xx ..x. xxx.", want: [{ rule: "holds", of: SON }], plant: null, why: "כל חמש ההקשות כאן, עם קישוטים סביבן." },
      ],
    },
    {
      id: "side",
      title: "איזה צד?",
      instructions: "הקשיבו מאיפה מתחילים.",
      items: [
        { kind: "which", prompt: "3-2 או 2-3?", play: SON23, bpm: 88, options: ["3-2", "2-3"], answer: 1, why: "קודם שתי הקשות, ואז שלוש." },
        { kind: "which", prompt: "זו רומבה. 3-2 או 2-3?", play: RUMBA, bpm: 88, options: ["3-2", "2-3"], answer: 0, why: "ההקשה הראשונה על 1, ואחריה עוד שתיים באותה מחצית." },
      ],
    },
    {
      id: "drum",
      title: "להחזיק את הציר",
      instructions: "קלאבה מחזיקים. לא מקשטים ולא מאיצים.",
      items: [
        { kind: "drum", prompt: "סון, 3-2.", play: SON, bpm: 80, session: { bars: 8, lead: 2, silent: [4, 6, 7] }, why: "הציר נשאר במקום גם כשהיה לבד." },
        { kind: "drum", prompt: "רומבה. *השלישית מאחרת.*", play: RUMBA, bpm: 76, session: { bars: 8, lead: 2, silent: [4, 6, 7] }, why: "ההקשה השלישית לא נמשכה למקום של הסון." },
        { kind: "drum", prompt: "שתי ידיים: שמאל על הפעמות, ימין סון.", play: [SON, "x... x... x... x..."], bpm: 72, session: { bars: 8, lead: 3, silent: [5, 7] }, why: "כל יד במקום שלה, והקלאבה לא נגררה אחרי הרגל." },
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "מנגינה על ציר.", steps: ["בחרו קלאבה אחת, והשאירו אותה מתנגנת בלולאה במעבדה.", "אלתרו מעליה בפסנתר, *רק* על חמש ההקשות שלה.", "עכשיו רק בשקטים שלה.", "ואז חופשי. האם הקלאבה עדיין נשמעת גם כשעוצרים את הלולאה?"] },
      ],
    },
  ],
};
