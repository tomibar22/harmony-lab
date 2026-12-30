import { OrWorkbook, transposeItem } from "../workbook/tasks";
import { REEDS, TONGUE } from "./examples";

const FOUR = ["חליל", "אבוב", "קלרינט", "בסון"];

export const OR09: OrWorkbook = {
  unit: 9,
  title: "איך עובד כלי עץ",
  lede: "קנים, הנשפה, והעתקה.",
  exercises: [
    {
      id: "reeds",
      title: "איזה כלי?",
      instructions: "אותם צלילים, ארבעה כלים. הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "איזה כלי עץ מנגן?", score: REEDS[1], options: FOUR, answer: 1, why: "מרוכז ומאנפף: קנה כפול." },
        { kind: "hear", prompt: "איזה כלי עץ מנגן את המנגינה?", score: REEDS[0], options: FOUR, answer: 0, why: "נושם ורך, בלי עוקץ." },
        { kind: "hear", prompt: "איזה כלי עץ נשמע בקטע?", score: REEDS[3], options: FOUR, answer: 3, why: "כלי נמוך שמנגן גבוה בשבילו: מתוח." },
        { kind: "hear", prompt: "איזה מכלי העץ מנגן כאן?", score: REEDS[2], options: FOUR, answer: 2, why: "עגול וחלק: קנה יחיד." },
      ],
    },
    {
      id: "tongue",
      title: "לשון",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "איך מנגן החליל?", score: TONGUE[3], options: ["פלטרצונגה", "לגטו", "לשון כפולה"], answer: 0, why: "הצליל מרעיד, כאילו מתגלגל." },
        { kind: "hear", prompt: "באיזו לשון מנגן החליל את הקטע הזה?", score: TONGUE[2], options: ["לשון כפולה", "לגטו", "פלטרצונגה"], answer: 0, why: "צלילים חוזרים, מהר מאוד." },
      ],
    },
    {
      id: "transpose",
      title: "העתקה",
      instructions: "השם של הכלי אומר מה נשמע כשכתוב דו.",
      items: [
        transposeItem("cl", "G4", "written", undefined, "טון מעל: A4."),
        transposeItem("eh", "C4", "written", undefined, "קרן ב־F: קווינטה מעל, G4."),
        transposeItem("asax", "C4", "written", undefined, "סקסופון אלט ב־E♭: סקסטה גדולה מעל, A4."),
        transposeItem("hn", "F3", "written", undefined, "קרן ב־F: כתוב C4, נשמע F3."),
        transposeItem("picc", "D6", "written", undefined, "הפיקולו נשמע אוקטבה מעל הכתוב, ולכן כותבים לו D5."),
        transposeItem("cl", "C5", "sounding", undefined, "כתוב C5, נשמע B♭4."),
      ],
    },
    {
      id: "pipes",
      title: "הנשפה",
      instructions: "בחרו את התשובה הנכונה.",
      items: [
        { kind: "quiz", prompt: "חליל מנגן C4, והנגן נושף חזק יותר באותה אצבוע. מה הצליל הבא שיישמע?", options: ["C5", "G5", "C6"], answer: 0, why: "צינור פתוח: אוקטבה." },
        { kind: "quiz", prompt: "קלרינט מנגן (כתוב) E3, והנגן לוחץ על מפתח ההנשפה. מה כתוב עכשיו?", options: ["B4", "E4", "A4"], answer: 0, why: "צינור סגור: דואודצימה, אוקטבה וקווינטה." },
        { kind: "quiz", prompt: "איזה כלי מתנהג כמו צינור פתוח, אף שיש לו קנה?", options: ["אבוב", "קלרינט", "אף אחד"], answer: 0, why: "הצינור החרוטי של האבוב (והבסון והסקסופון) מתנהג כמו צינור פתוח, וקופץ אוקטבה." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "כלי עץ בהאזנה.", steps: ["האזינו לחמישיית כלי נשיפה (חליל, אבוב, קלרינט, קרן, בסון), למשל של רייכה או של היינדמית.", "נסו לזהות כל כלי לפי הצבע בלבד.", "מצאו מקום שבו שני כלים מנגנים יחד אותו קו. איזה צבע חדש נוצר?", "כתבו איפה נגנים נושמים. האם המלחין השאיר להם מקום?"] },
      ],
    },
  ],
};
