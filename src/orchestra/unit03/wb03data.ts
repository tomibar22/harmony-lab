import { OrWorkbook } from "../workbook/tasks";
import { COLOUR, OFF, ON } from "./examples";

const WAYS = ["לגטו", "סטקטו", "פיציקטו", "טרמולו"];

export const OR03: OrWorkbook = {
  unit: 3,
  title: "הקשת",
  lede: "לשמוע איך הקשת נוגעת, ולבחור אותה.",
  exercises: [
    {
      id: "hear",
      title: "איך מנגנים?",
      instructions: "הקשיבו בלי לראות. אחרי תשובה נכונה תופיע הפרטיטורה.",
      items: [
        { kind: "hear", prompt: "איזו קשת?", score: OFF[2], options: WAYS, answer: 2, why: "צלילים קצרים שנעלמים: אצבע במקום קשת." },
        { kind: "hear", prompt: "באיזו קשת מנוגן הקטע?", score: ON[0], options: WAYS, answer: 0, why: "קו אחד רציף, בלי שום תפר בין הצלילים." },
        { kind: "hear", prompt: "איך מנגנים את הקטע הזה?", score: OFF[1], options: WAYS, answer: 3, why: "הצליל רועד, והוא מתחזק." },
        { kind: "hear", prompt: "איך הקשת מנגנת כאן?", score: ON[2], options: WAYS, answer: 1, why: "הקשת נשארת על המיתר, אבל עוצרת אחרי כל צליל." },
      ],
    },
    {
      id: "place",
      title: "איפה הקשת?",
      instructions: "אותו אקורד. הקשיבו לצבע.",
      items: [
        { kind: "hear", prompt: "איפה הקשת נוגעת?", score: COLOUR[1], options: ["קרוב לגשר", "מעל הצוואר", "במקום הרגיל"], answer: 0, why: "צליל דק וזכוכיתי, עם הרבה עליונים." },
        { kind: "hear", prompt: "איפה הקשת נוגעת במיתר?", score: COLOUR[2], options: ["קרוב לגשר", "מעל הצוואר", "במקום הרגיל"], answer: 1, why: "רך ואוורירי, כמעט בלי עוקץ." },
        { kind: "hear", prompt: "מה משנה את צבע כלי הקשת כאן?", score: COLOUR[3], options: ["סורדינה", "פיציקטו", "ספיקטו"], answer: 0, why: "הצליל מכוסה ורחוק, כאילו מאחורי וילון." },
      ],
    },
    {
      id: "signs",
      title: "סימנים",
      instructions: "מה המילה בתווים?",
      items: [
        { kind: "quiz", prompt: "לנגן בעץ של הקשת:", options: ["col legno", "sul tasto", "spicc."], answer: 0, why: "״עם העץ״." },
        { kind: "quiz", prompt: "להוריד את הסורדינה:", options: ["senza sord.", "con sord.", "arco"], answer: 0, why: "״בלי סורדינה״." },
        { kind: "quiz", prompt: "לחזור למקום הרגיל של הקשת:", options: ["ord.", "unis.", "div."], answer: 0, why: "ordinario." },
        { kind: "quiz", prompt: "אחרי pizz., כדי לחזור לקשת:", options: ["arco", "ord.", "tutti"], answer: 0, why: "arco: בקשת." },
      ],
    },
    {
      id: "choose",
      title: "לבחור קשת",
      instructions: "בחרו את הדרך שהכי מתאימה לתיאור.",
      items: [
        { kind: "quiz", prompt: "אקורדים קצרים וחזקים בסוף פרק, כמו מכות:", options: ["מרטלה", "ספיקטו בפיאנו", "סול טסטו"], answer: 0, why: "לחץ חזק, ועצירה חדה." },
        { kind: "quiz", prompt: "מנגינה שרה, ארוכה, בלי נשימה:", options: ["לגטו", "פיציקטו", "קול לנייו"], answer: 0, why: "כמה שיותר צלילים בכל קשת." },
        { kind: "quiz", prompt: "מאה צלילים מהירים מאוד בשקט, כמו טיפות:", options: ["ספיקטו", "מרטלה", "טרמולו"], answer: 0, why: "הקשת קופצת, ונשארת קלה." },
        { kind: "quiz", prompt: "בס שמפעים בשקט מתחת לכלי נשיפה:", options: ["פיציקטו", "טרמולו בפורטה", "סול פונטיצ׳לו"], answer: 0, why: "צליל קצר, ברור, שלא תופס מקום." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "קשתות בהאזנה.", steps: ["בחרו פרק של רביעיית מיתרים.", "מצאו ארבעה אופני קשת שונים, וכתבו את הדקה של כל אחד.", "איפה הם משתנים? מה קורה במוזיקה באותו רגע?", "אם יש לכם את התווים, השוו לסימנים."] },
      ],
    },
  ],
};
