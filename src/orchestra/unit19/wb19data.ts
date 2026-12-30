import { OrWorkbook, transposeItem } from "../workbook/tasks";
import { KEYS, USES } from "./examples";

export const OR19: OrWorkbook = {
  unit: 19,
  title: "כלי מקלדת, וכלי הקשה בתזמורת",
  lede: "ארבע מקלדות, ומתי להוסיף כלי הקשה.",
  exercises: [
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "איזה כלי מקלדת מנגן?", score: KEYS[0], options: ["צ׳לסטה", "צ׳מבלו", "עוגב"], answer: 0, why: "פעמונים רכים." },
        { kind: "hear", prompt: "איזה כלי מקלדת נשמע בקטע?", score: KEYS[1], options: ["צ׳מבלו", "צ׳לסטה", "עוגב"], answer: 0, why: "מיתרים נפרטים, כסופים וקצרים." },
        { kind: "hear", prompt: "על איזה כלי מקלדת מנוגנים האקורדים?", score: KEYS[2], options: ["עוגב", "צ׳מבלו", "צ׳לסטה"], answer: 0, why: "צליל שלא נגמר." },
        { kind: "hear", prompt: "יש כלי הקשה בטוטי הזה?", score: USES[1], options: ["יש", "אין"], answer: 0, why: "מכות בהתחלה ובסוף, ומשולש בין הפעמות." },
        { kind: "hear", prompt: "מה מוסיף נצנוץ למנגינה?", score: USES[2], options: ["גלוקנשפיל", "משולש", "צ׳לסטה"], answer: 0, why: "פעמונים זעירים, אוקטבה מעל החליל." },
      ],
    },
    {
      id: "choose",
      title: "לבחור",
      instructions: "בחרו את התשובה הנכונה.",
      items: [
        { kind: "quiz", prompt: "קטע בסגנון באך לתזמורת קאמרית. מה ימלא את ההרמוניה מתחת?", options: ["צ׳מבלו", "צ׳לסטה", "תוף סנר"], answer: 0, why: "הבאסו קונטינואו של הבארוק." },
        { kind: "quiz", prompt: "רגע קסום ושקט, מנגינה של פעמונים רכים:", options: ["צ׳לסטה", "עוגב בפורטה", "פעמונים צינוריים בפורטיסימו"], answer: 0, why: "וכמה שפחות כלים סביבה." },
        { kind: "quiz", prompt: "כמה פעמים כדאי להכות במצלתיים בקטע של חמש דקות?", options: ["פעם או פעמיים, במקומות החשובים", "בכל תיבה", "אף פעם"], answer: 0, why: "מה שנדיר, חזק." },
      ],
    },
    {
      id: "transpose",
      title: "כתוב ונשמע",
      instructions: "הצ׳לסטה כתובה אוקטבה מתחת למה שנשמע.",
      items: [transposeItem("cel", "E6", "written", undefined, "E5.")],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "כלי הקשה ושיא.", steps: ["האזינו ל״המרש לגרדום״ מהסימפוניה הפנטסטית של ברליוז.", "רשמו כל רגע שבו נכנס כלי הקשה חדש.", "איפה כלי ההקשה הכי חזקים? מה קורה שם במוזיקה?", "כתבו איך הם עוזרים לבנות את הסוף."] },
      ],
    },
  ],
};
