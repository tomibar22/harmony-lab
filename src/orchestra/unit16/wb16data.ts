import { OrWorkbook } from "../workbook/tasks";
import { CHORALE, MELODY } from "./examples";

export const OR16: OrWorkbook = {
  unit: 16,
  title: "כתיבה לכלי מתכת",
  lede: "כורל, מנגינה ושיא.",
  exercises: [
    {
      id: "place",
      title: "לשבץ",
      instructions: "חצוצרה, קרן, טרומבון וטובה. תנו לכל כלי צליל: כל צליל במנעד הבטוח, כל צלילי האקורד נשמעים, ולא יותר מאוקטבה בין הקולות העליונים.",
      items: [
        { kind: "assign", prompt: "סי במול מז׳ור, והחצוצרה למעלה.", chord: "Bb1 F2 Bb2 D3 F3 Bb3 D4 F4 Bb4", insts: ["tpt", "hn", "tbn", "tba"], want: [{ rule: "cover" }, { rule: "range" }, { rule: "spacing" }, { rule: "top", inst: "tpt" }, { rule: "bottom", inst: "tba" }], model: ["Bb4", "F4", "D4", "Bb1"], why: "הטובה בבס, ושלושה קולות קרובים מעליה." },
        { kind: "assign", prompt: "דו מינור, והטובה בבס.", chord: "C2 G2 C3 Eb3 G3 C4 Eb4 G4", insts: ["tpt", "hn", "tbn", "tba"], want: [{ rule: "cover" }, { rule: "range" }, { rule: "spacing" }, { rule: "bottom", inst: "tba" }], model: ["G4", "Eb4", "C4", "C2"], why: "אקורד מלא, והרווח הגדול למטה." },
      ],
    },
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "מי שר את המנגינה מעל כלי הקשת?", score: MELODY[0], options: ["קרנות", "חצוצרה", "טרומבונים"], answer: 0, why: "חם ועגול, וכמה כלים יחד." },
        { kind: "hear", prompt: "אילו כלי מתכת מנגנים את המנגינה באוקטבות?", score: MELODY[1], options: ["טרומבונים", "קרנות", "חצוצרות"], answer: 0, why: "נמוך, כבד וחגיגי." },
        { kind: "hear", prompt: "כמה כלים מנגנים כל קול בכורל הזה?", score: CHORALE[1], options: ["שניים, בצבעים שונים", "אחד"], answer: 0, why: "הצליל עשיר יותר מחמישייה." },
      ],
    },
    {
      id: "choose",
      title: "לבחור",
      instructions: "בחרו את התשובה הנכונה.",
      items: [
        { kind: "quiz", prompt: "יצירה של עשר דקות, והשיא בסוף. מה לעשות עם כלי המתכת בהתחלה?", options: ["לנגן מעט ובשקט", "לנגן בפורטה כל הזמן", "לא לכתוב להם בכלל"], answer: 0, why: "כך יש להם לאן לעלות." },
        { kind: "quiz", prompt: "אקורד ארוך ושקט שצריך עומק מתחת לכלי הקשת:", options: ["קרנות בפיאנו", "חצוצרות בפורטה", "טובה בפורטיסימו"], answer: 0, why: "חם ורך, ולא מושך תשומת לב." },
        { kind: "quiz", prompt: "קנון של ארבעה קולות בכלי מתכת. מה עוזר לשמוע כל כניסה?", options: ["כל כניסה באזור אחר", "כולם באותה אוקטבה", "כולם בפורטיסימו"], answer: 0, why: "הצבע דומה, ולכן הגובה מבדיל." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "השער הגדול.", steps: ["האזינו ל״השער הגדול של קייב״ מ״תמונות בתערוכה״ (בתזמור של רוול).", "מתי נכנסים כלי המתכת? מה הם מנגנים?", "איפה הם שקטים? למה, לדעתכם?", "כתבו איך נבנה השיא בסוף."] },
      ],
    },
  ],
};
