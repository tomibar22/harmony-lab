import { OrWorkbook } from "../workbook/tasks";
import { PLUCKED } from "./examples";

export const OR07: OrWorkbook = {
  unit: 7,
  title: "נבל, גיטרה ומנדולינה",
  lede: "דוושות, גליסנדי, וצבעים של מיתר פרוט.",
  exercises: [
    {
      id: "pedals",
      title: "דוושות",
      instructions: "בחרו את מצב הדוושות הנכון.",
      items: [
        { kind: "quiz", prompt: "סולם רה מז׳ור. אילו דוושות על דיאז?", options: ["פה ודו", "פה בלבד", "סי ומי"], answer: 0, why: "שני דיאזים: פה דיאז ודו דיאז. כל השאר בקר." },
        { kind: "quiz", prompt: "סולם פה מז׳ור. מה משתנה מדו מז׳ור?", options: ["סי במול", "פה דיאז", "מי במול"], answer: 0, why: "במול אחד: סי." },
        { kind: "quiz", prompt: "באיזו רגל מזיזים את דוושת סול?", options: ["ימין", "שמאל"], answer: 0, why: "רגל ימין: מי, פה, סול, לה." },
        { kind: "quiz", prompt: "רוצים להשמיע מי במול. מה עוד אפשר לעשות, חוץ ממי במול?", options: ["רה דיאז", "פה במול", "מי דיאז"], answer: 0, why: "אותו צליל, בשם אחר ובמיתר אחר." },
      ],
    },
    {
      id: "gliss",
      title: "גליסנדו",
      instructions: "אילו צלילים יישמעו בגליסנדו?",
      items: [
        { kind: "quiz", prompt: "C♮ D♮ E♮ F♯ G♯ A♯ B♯. מה נשמע?", options: ["סולם טונים שלמים", "סולם כרומטי", "רה מז׳ור"], answer: 0, why: "B♯ הוא דו, ושש הנותרים הם טונים שלמים." },
        { kind: "quiz", prompt: "C♮ D♯ E♭ F♯ G♭ A♮ B♯. מה נשמע?", options: ["אקורד מוקטן", "דו מז׳ור", "לה מינור"], answer: 0, why: "דו, מי במול, פה דיאז, לה: ארבעה צלילים בטרצות קטנות." },
        { kind: "quiz", prompt: "C♮ D♮ E♮ F♭ G♮ A♮ B♯. מה נשמע?", options: ["סולם פנטטוני", "דו מז׳ור", "סולם טונים שלמים"], answer: 0, why: "פה במול הוא מי, וסי דיאז הוא דו: נשארו דו, רה, מי, סול, לה." },
      ],
    },
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "איזה כלי?", score: PLUCKED[1], options: ["גיטרה", "נבל", "מנדולינה"], answer: 0, why: "אינטימי ורך, עם התחלה של אצבע על מיתר ניילון." },
        { kind: "hear", prompt: "ואיזה כאן?", score: PLUCKED[2], options: ["מנדולינה", "גיטרה", "נבל"], answer: 0, why: "קצר ומתכתי." },
        { kind: "hear", prompt: "ועכשיו?", score: PLUCKED[0], options: ["נבל", "גיטרה", "מנדולינה"], answer: 0, why: "עגול ומצלצל." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "הנבל בתזמורת.", steps: ["האזינו ל״ואלס הפרחים״ של צ׳ייקובסקי.", "מה הנבל עושה בפתיחה? ומה אחר כך, כשהתזמורת כולה מנגנת?", "האם אפשר לשמוע אותו בטוטי? מתי כן?", "כתבו שלושה תפקידים שונים שהנבל מילא."] },
      ],
    },
  ],
};
