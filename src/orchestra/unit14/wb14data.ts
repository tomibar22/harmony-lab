import { OrWorkbook, transposeItem } from "../workbook/tasks";
import { HORN, TRUMPET } from "./examples";

export const OR14: OrWorkbook = {
  unit: 14,
  title: "קרן וחצוצרה",
  lede: "קרן ב־F וחצוצרה ב־B♭: לכתוב, לשמוע, לבחור.",
  exercises: [
    {
      id: "horn",
      title: "קרן ב־F",
      instructions: "הקרן כתובה קווינטה מעל מה שנשמע.",
      items: [
        transposeItem("hn", "Bb3", "written", undefined, "קווינטה מעל: F4."),
        transposeItem("hn", "D4", "written", undefined, "A4."),
        transposeItem("hn", "C5", "written", undefined, "G5: כבר גבוה, אבל עדיין במנעד."),
        transposeItem("hn", "E5", "sounding", undefined, "כתוב E5, נשמע A4."),
      ],
    },
    {
      id: "trumpet",
      title: "חצוצרה ב־B♭",
      instructions: "החצוצרה ב־B♭ כתובה טון מעל מה שנשמע.",
      items: [
        transposeItem("tpt", "F4", "written", undefined, "G4."),
        transposeItem("tpt", "Eb5", "written", undefined, "F5."),
        transposeItem("tpt", "A4", "sounding", undefined, "כתוב A4, נשמע G4."),
      ],
    },
    {
      id: "range",
      title: "מנעד",
      instructions: "בצליל הנשמע. הקישו על הצלילים שהכלי לא יכול לנגן בבטחה.",
      items: [
        { kind: "reach", prompt: "קרן ב־F:", inst: "hn", notes: "F2 A1 C4 F5 G5 D3", edge: true, why: "הקרן נוחה בערך מ־F2 עד D5 הנשמעים. F5 כבר לנגנים מעולים, ו־G5 מעבר לכך." },
        { kind: "reach", prompt: "חצוצרה ב־B♭:", inst: "tpt", notes: "E3 C3 G4 C6 E6 F#3", edge: true, why: "הצליל הנמוך הנשמע הוא E3. C6 כבר לנגן מעולה." },
      ],
    },
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "קרן או חצוצרה?", score: TRUMPET[1], options: ["חצוצרה", "קרן"], answer: 0, why: "רכה, אבל עם הליבה הבהירה של החצוצרה." },
        { kind: "hear", prompt: "איזה כלי מתכת שר את המנגינה?", score: HORN[0], options: ["קרן", "חצוצרה", "טרומבון"], answer: 0, why: "עגול וחם." },
        { kind: "hear", prompt: "כמה קרנות מנגנות?", score: HORN[1], options: ["שתיים", "אחת", "ארבע"], answer: 0, why: "שני קולות: חמישיות של קרנות." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "סולו של קרן.", steps: ["האזינו לפרק השני של הסימפוניה ה־5 של צ׳ייקובסקי.", "מה מלווה את הקרן? כמה חזק?", "באיזה אזור היא מנגנת?", "כתבו מה הייתם משנים אם הסולו היה עובר לחצוצרה."] },
      ],
    },
  ],
};
