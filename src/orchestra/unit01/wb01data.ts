import { arrange, bars } from "../engine/arrange";
import { ODE } from "../tunes";
import { OrWorkbook, transposeItem } from "../workbook/tasks";

const TWO = bars(ODE, 0, 2);
const FAMILY = ["כלי קשת", "כלי עץ", "כלי מתכת"];
const strings = arrange(TWO, { s: [{ inst: "vn" }], a: [{ inst: "vn" }], t: [{ inst: "va" }], b: [{ inst: "vc" }] });
const winds = arrange(TWO, { s: [{ inst: "fl" }], a: [{ inst: "ob" }], t: [{ inst: "cl" }], b: [{ inst: "bn" }] });
const brass = arrange(TWO, { s: [{ inst: "tpt" }], a: [{ inst: "hn" }], t: [{ inst: "tbn" }], b: [{ inst: "tba" }] });
const solo = (inst: string, oct = 0) => arrange(bars(ODE, 0, 2), { s: [{ inst, oct }] });

export const OR01: OrWorkbook = {
  unit: 1,
  title: "התזמורת, אתמול והיום",
  lede: "לשמוע משפחה, לסדר פרטיטורה, ולפגוש כלי מעתיק ראשון.",
  exercises: [
    {
      id: "family",
      title: "איזו משפחה?",
      instructions: "הקשיבו בלי לראות. כל קטע מנוגן על ידי משפחה אחת.",
      items: [
        { kind: "hear", prompt: "מי מנגן?", score: brass, options: FAMILY, answer: 2, why: "הצליל חגיגי וקצת מלכותי, וההתחלה של כל צליל ברורה." },
        { kind: "hear", prompt: "איזו משפחה מנגנת כאן?", score: strings, options: FAMILY, answer: 0, why: "גוף אחד, רציף ומעט רוטט. אין הבדל בצבע בין הקולות." },
        { kind: "hear", prompt: "איזו משפחה מנגנת בקטע הזה?", score: winds, options: FAMILY, answer: 1, why: "כל קול בצבע אחר: החליל רך, האבוב חד, הבסון מעט מאנפף." },
      ],
    },
    {
      id: "who",
      title: "כלי אחד",
      instructions: "אותה מנגינה, כלי אחד בכל פעם.",
      items: [
        { kind: "hear", prompt: "איזה כלי מנגן?", score: solo("fl"), options: ["חליל", "אבוב", "חצוצרה"], answer: 0, why: "צליל רך ואוורירי, בלי עוקץ." },
        { kind: "hear", prompt: "איזה כלי מנגן את המנגינה?", score: solo("ob"), options: ["חליל", "אבוב", "כינור"], answer: 1, why: "צליל מרוכז ומעט מאנפף, כמו קול דרך האף." },
        { kind: "hear", prompt: "מי מנגן את המנגינה הזאת?", score: solo("vc", -1), options: ["צ׳לו", "בסון", "טרומבון"], answer: 0, why: "קשת על מיתר, באזור של קול בריטון." },
        { kind: "hear", prompt: "איזה כלי מנגן כאן?", score: solo("hn", -1), options: ["קרן", "חצוצרה", "קלרינט"], answer: 0, why: "עגול ורך, ובכל זאת כלי מתכת." },
      ],
    },
    {
      id: "order",
      title: "סדר הפרטיטורה",
      instructions: "בחרו את התשובה הנכונה.",
      items: [
        { kind: "quiz", prompt: "איזו שורה כתובה *הכי גבוה* בפרטיטורה?", options: ["חליל", "חצוצרה", "כינור I"], answer: 0, why: "כלי העץ למעלה, והחליל בראשם (או הפיקולו, כשיש)." },
        { kind: "quiz", prompt: "מה כתוב *מיד מעל* החצוצרות?", options: ["הקרנות", "הבסונים", "הטרומבונים"], answer: 0, why: "הקרנות פותחות את כלי המתכת." },
        { kind: "quiz", prompt: "מה כתוב *מיד מעל* הכינורות הראשונים?", options: ["הנבל", "הטימפני", "הטובה"], answer: 0, why: "הנבל, כלי המקלדת והסולנים יושבים בין כלי ההקשה לכלי הקשת." },
        { kind: "quiz", prompt: "איזה סדר נכון, מלמעלה למטה?", options: ["אבוב, קלרינט, בסון", "קלרינט, אבוב, בסון", "בסון, קלרינט, אבוב"], answer: 0, why: "חליל, אבוב, קלרינט, בסון: בערך מהגבוה לנמוך." },
      ],
    },
    {
      id: "ages",
      title: "תקופות",
      instructions: "על איזו תזמורת מדובר?",
      items: [
        { kind: "quiz", prompt: "כלי קשת, שני אבובים, בסון וצ׳מבלו.", options: ["בארוק", "קלאסית", "סוף המאה ה־19"], answer: 0, why: "הצ׳מבלו מגלה: הוא נעלם מהתזמורת אחרי הבארוק." },
        { kind: "quiz", prompt: "זוגות של חלילים, אבובים, קלרינטים, בסונים, קרנות וחצוצרות, טימפני וכלי קשת.", options: ["קלאסית", "בארוק", "סוף המאה ה־19"], answer: 0, why: "מוצרט המאוחר, היידן המאוחר, בטהובן המוקדם." },
        { kind: "quiz", prompt: "פיקולו, ארבעה חלילים, שמונה קרנות, ארבע חצוצרות, שני נבלים.", options: ["סוף המאה ה־19", "קלאסית", "בארוק"], answer: 0, why: "מאהלר, שטראוס, סטרווינסקי המוקדם." },
      ],
    },
    {
      id: "read",
      title: "כתוב ונשמע",
      instructions: "כלי ב־B♭ נשמע טון אחד *נמוך* ממה שכתוב לו. לכן כותבים לו טון אחד *גבוה* ממה שרוצים לשמוע.",
      items: [
        transposeItem("cl", "C5", "written", undefined, "כדי לשמוע דו, הקלרינט קורא רה."),
        transposeItem("tpt", "Bb4", "written", undefined, "סי במול נשמע כשכתוב דו. לכן לחצוצרה ב־B♭ קל לנגן בסולמות עם במולים."),
        transposeItem("cl", "D5", "sounding", undefined, "כתוב רה, נשמע דו."),
      ],
    },
    {
      id: "open",
      title: "מחברת",
      instructions: "בלי בדיקה. רק אתם והאוזן.",
      items: [
        { kind: "open", prompt: "יצירה לתזמורת שאתם אוהבים.", steps: ["האזינו לדקה הראשונה, ורשמו כל כלי שאתם מזהים.", "איזו משפחה מנגנת את המנגינה? ומי מלווה?", "מצאו רגע שבו משפחה אחת נשארת לבד. איך זה משנה את האווירה?", "אם יש לכם פרטיטורה, בדקו מה פספסתם."] },
      ],
    },
  ],
};
