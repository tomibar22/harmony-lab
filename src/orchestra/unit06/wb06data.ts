import { OrWorkbook, transposeItem } from "../workbook/tasks";
import { FLOOR } from "./examples";

export const OR06: OrWorkbook = {
  unit: 6,
  title: "צ׳לו וקונטרבס",
  lede: "מנעד, מפתח טנור, ובס שכתוב אוקטבה מעל.",
  exercises: [
    {
      id: "range",
      title: "מנעד",
      instructions: "הקישו על הצלילים שהכלי לא יכול לנגן בבטחה.",
      items: [
        { kind: "reach", prompt: "צ׳לו:", inst: "vc", notes: "C2 B1 A4 E6 G2 A1", edge: true, why: "C2 הוא המיתר הפתוח הנמוך. E6 רק לסולן." },
        { kind: "reach", prompt: "קונטרבס, בצליל הנשמע:", inst: "cb", notes: "E1 D1 G2 A3 B1 C1", edge: true, why: "E1 הוא המיתר הפתוח הנמוך. מתחתיו רק עם תוספת, ו־A3 כבר גבוה מאוד." },
      ],
    },
    {
      id: "written",
      title: "הבס הכתוב",
      instructions: "הקונטרבס כתוב אוקטבה מעל מה שנשמע.",
      items: [
        transposeItem("cb", "E1", "written", undefined, "המיתר הנמוך כתוב E2: על קו עזר אחד מתחת למפתח פה."),
        transposeItem("cb", "G2", "written", undefined, "G3, ברווח העליון של מפתח פה."),
        transposeItem("cb", "A2", "sounding", undefined, "כתוב A2, נשמע A1: מיתר לה פתוח."),
      ],
    },
    {
      id: "clef",
      title: "מפתח טנור",
      instructions: "במפתח טנור הקו הרביעי מלמטה הוא C4.",
      items: [
        { kind: "quiz", prompt: "צליל על הקו העליון של מפתח טנור:", options: ["E4", "G4", "C4"], answer: 0, why: "קו אחד מעל C4: D4 ברווח, E4 על הקו." },
        { kind: "quiz", prompt: "צליל על הקו התחתון של מפתח טנור:", options: ["D3", "F3", "E3"], answer: 0, why: "שלושה קווים מתחת ל־C4: A3, F3, D3." },
        { kind: "quiz", prompt: "למה מפתח טנור ולא מפתח סול, בשביל צליל כמו A4 בצ׳לו?", options: ["פחות קווי עזר, וקל לקרוא בשבילו", "כי הוא נשמע אחרת", "אין סיבה"], answer: 0, why: "במפתח פה A4 צריך קווי עזר רבים, ובמפתח סול הצלילים שמתחתיו נופלים מתחת לחמשה." },
      ],
    },
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "יש קונטרבס או אין?", score: FLOOR[0], options: ["אין", "יש"], answer: 0, why: "הבס דק, ואין לו את המשקל של האוקטבה התחתונה." },
        { kind: "hear", prompt: "האם יש קונטרבס בקטע הזה?", score: FLOOR[1], options: ["יש", "אין"], answer: 0, why: "הבס עמוק ורחב, והאקורד יושב על קרקע." },
        { kind: "hear", prompt: "איך מנגן הבס?", score: FLOOR[2], options: ["פיציקטו", "בקשת", "טרמולו"], answer: 0, why: "צלילים קצרים שמסמנים פעמות." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "הבס, מתחת לכל השאר.", steps: ["האזינו לפרק מסימפוניה של מוצרט, ונסו לשמוע רק את הבס.", "האם הצ׳לו והקונטרבס מנגנים את אותו קו? איפה הם נפרדים?", "האזינו לפרק של ברהמס או צ׳ייקובסקי. מה השתנה?", "כתבו רגע אחד שבו הצ׳לו שר, ומה עושה אז הקונטרבס."] },
      ],
    },
  ],
};
