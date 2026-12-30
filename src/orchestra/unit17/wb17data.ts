import { OrWorkbook, transposeItem } from "../workbook/tasks";
import { MALLETS, TIMPANI } from "./examples";

const FIVE = ["קסילופון", "מרימבה", "ויברפון", "גלוקנשפיל", "פעמונים"];

export const OR17: OrWorkbook = {
  unit: 17,
  title: "טימפני וכלים מקושים",
  lede: "לכוון, להכות, ולשמוע את ההבדל בין עץ למתכת.",
  exercises: [
    {
      id: "hear",
      title: "איזה כלי?",
      instructions: "אותה מנגינה, חמישה כלים מקושים. הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "איזה כלי מקושים מנגן?", score: MALLETS[0], options: FIVE, answer: 0, why: "יבש וחד: עץ קשה." },
        { kind: "hear", prompt: "איזה כלי מקושים נשמע כאן?", score: MALLETS[2], options: FIVE, answer: 2, why: "מתכת רכה, וצלילים שממשיכים לצלצל." },
        { kind: "hear", prompt: "על איזה כלי מקושים מנוגנת המנגינה?", score: MALLETS[3], options: FIVE, answer: 3, why: "גבוה מאוד, פעמונים קטנים." },
        { kind: "hear", prompt: "איזה כלי מקושים מנגן את הקטע?", score: MALLETS[1], options: FIVE, answer: 1, why: "עץ, אבל רך ועגול." },
        { kind: "hear", prompt: "יש טימפני, או אין?", score: TIMPANI[1], options: ["יש", "אין"], answer: 0, why: "מכות עמוקות על הפעמות." },
      ],
    },
    {
      id: "timp",
      title: "טימפני",
      instructions: "בחרו את התשובה הנכונה.",
      items: [
        { kind: "quiz", prompt: "סימפוניה קלאסית בסול מז׳ור. על אילו צלילים יכוונו שני הטימפני?", options: ["סול ורה", "סול ודו", "סול וסי"], answer: 0, why: "טוניקה ודומיננטה." },
        { kind: "quiz", prompt: "התוף הגדול ביותר מגיע בערך עד:", options: ["D2", "C4", "G1"], answer: 0, why: "כ־32 אינץ׳: בערך D2 עד A2." },
        { kind: "quiz", prompt: "מה כותבים כשהטימפנאי צריך לשנות צליל?", options: ["muta in, והצליל החדש", "arco", "tutti"], answer: 0, why: "ונותנים לו כמה תיבות לכוון." },
      ],
    },
    {
      id: "transpose",
      title: "כתוב ונשמע",
      instructions: "כמה מהכלים המקושים כתובים אוקטבה או שתיים מתחת למה שנשמע.",
      items: [
        transposeItem("xyl", "C6", "written", undefined, "הקסילופון כתוב אוקטבה מתחת: C5."),
        transposeItem("glk", "G6", "written", undefined, "הגלוקנשפיל כתוב שתי אוקטבות מתחת: G4."),
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "טימפני מנגנים מנגינה.", steps: ["האזינו לפרק השני של הסימפוניה ה־9 של בטהובן.", "איך מכוונים כאן הטימפני? מה מיוחד בזה?", "מתי הם מנגנים לבד, ומתי עם כולם?", "כתבו עוד שימוש בטימפני ששמעתם, שאינו טוניקה ודומיננטה."] },
      ],
    },
  ],
};
