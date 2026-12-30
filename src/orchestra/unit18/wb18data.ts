import { OrWorkbook } from "../workbook/tasks";
import { METAL, WOOD_SKIN } from "./examples";

export const OR18: OrWorkbook = {
  unit: 18,
  title: "כלי הקשה בלי גובה",
  lede: "לשמוע מתכת, עץ ועור, ולבחור.",
  exercises: [
    {
      id: "hear",
      title: "איזה כלי?",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "איזה כלי הקשה מנגן?", score: METAL[3], options: ["משולש", "מצלתיים", "טאם־טאם"], answer: 0, why: "צלצול קטן וגבוה." },
        { kind: "hear", prompt: "איזה כלי מתכת נשמע כאן?", score: METAL[1], options: ["מצלה תלויה", "משולש", "תוף סנר"], answer: 0, why: "רעם של מתכת שמתחזק." },
        { kind: "hear", prompt: "איזה כלי עץ מנגן את הדפוס?", score: WOOD_SKIN[1], options: ["קסטנייטות", "קופסת עץ", "תוף סנר"], answer: 0, why: "נקישה כפולה, של ספרד." },
        { kind: "hear", prompt: "איזה תוף נשמע?", score: WOOD_SKIN[2], options: ["תוף סנר", "תוף גדול", "טימפני"], answer: 0, why: "חד, עם רחש של קפיצים." },
      ],
    },
    {
      id: "choose",
      title: "לבחור",
      instructions: "איזה כלי מתאים?",
      items: [
        { kind: "quiz", prompt: "רגע השיא, אחרי עלייה ארוכה של כל התזמורת:", options: ["מכה של מצלתיים", "משולש בפיאנו", "קופסת עץ"], answer: 0, why: "הבזק של אור." },
        { kind: "quiz", prompt: "צליל אפל ומאיים שמתפשט לאט, בסוף יצירה עצובה:", options: ["טאם־טאם", "קסטנייטות", "טמבורין"], answer: 0, why: "הגונג מחזיק זמן רב, ואפל." },
        { kind: "quiz", prompt: "טיק־טק של שעון בקטע שקט:", options: ["קופסת עץ", "תוף גדול", "מצלה תלויה"], answer: 0, why: "יבש, קצר ומדויק." },
        { kind: "quiz", prompt: "צריך ״רעם״ רחוק ושקט מאוד בבס:", options: ["תוף גדול בפיאניסימו", "תוף סנר", "משולש"], answer: 0, why: "מרגישים אותו יותר משומעים." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "מקום אחר.", steps: ["האזינו ל״קפריצ׳ו ספרדי״ של רימסקי־קורסקוב.", "רשמו את כלי ההקשה שאתם שומעים.", "מה כל אחד מהם מוסיף לצבע?", "דמיינו את אותה מוזיקה בלי כלי ההקשה. מה היה חסר?"] },
      ],
    },
  ],
};
