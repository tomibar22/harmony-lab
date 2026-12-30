import { OrWorkbook, transposeItem } from "../workbook/tasks";
import { BASSOON, CLARINET, CLARINETS } from "./examples";

export const OR11: OrWorkbook = {
  unit: 11,
  title: "קלרינטים, סקסופונים ובסונים",
  lede: "אזורים, העתקות, וצבע של קנה.",
  exercises: [
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "באיזה אזור מנגן הקלרינט?", score: CLARINET[0], options: ["שלומו", "קלרינו"], answer: 0, why: "כהה ועמוק." },
        { kind: "hear", prompt: "איזה כלי ממשפחת הקלרינט מנגן?", score: CLARINETS[1], options: ["בס קלרינט", "קלרינט ב־E♭", "סקסופון אלט"], answer: 0, why: "נמוך, רך וקטיפתי." },
        { kind: "hear", prompt: "איזה כלי בעל קנה יחיד נשמע כאן?", score: CLARINETS[2], options: ["סקסופון אלט", "קלרינט", "בס קלרינט"], answer: 0, why: "חם וקולי, עם צבע של מתכת." },
        { kind: "hear", prompt: "בסון או קונטרבסון?", score: BASSOON[2], options: ["קונטרבסון", "בסון"], answer: 0, why: "עמוק מאוד, כמעט מתחת לשמיעה." },
      ],
    },
    {
      id: "transpose",
      title: "העתקה",
      instructions: "השם של הכלי אומר מה נשמע כשכתוב דו.",
      items: [
        transposeItem("bcl", "Bb2", "written", undefined, "נונה מעל: C4."),
        transposeItem("ebcl", "Eb5", "written", undefined, "קלרינט ב־E♭ נשמע טרצה קטנה מעל הכתוב, ולכן כותבים לו C5."),
        transposeItem("asax", "F4", "written", undefined, "סקסטה גדולה מעל: D5."),
        transposeItem("tsax", "Bb3", "written", undefined, "סקסופון טנור ב־B♭: נונה מעל, C5."),
        transposeItem("cbn", "C2", "written", undefined, "אוקטבה מעל: C3."),
      ],
    },
    {
      id: "range",
      title: "מנעד",
      instructions: "הקישו על הצלילים שהכלי לא יכול לנגן בבטחה. כאן המנעד בצליל הנשמע.",
      items: [
        { kind: "reach", prompt: "קלרינט ב־B♭:", inst: "cl", notes: "D3 C3 G4 A6 E3 F6", edge: true, why: "הצליל הנמוך הנשמע הוא D3 (כתוב E3). A6 כבר בקצה." },
        { kind: "reach", prompt: "בסון:", inst: "bn", notes: "Bb1 A1 C3 E5 F2 G1", edge: true, why: "הבסון יורד עד B♭1. E5 כבר בקצה העליון." },
      ],
    },
    {
      id: "choose",
      title: "לבחור",
      instructions: "בחרו את הכלי או הפתרון המתאים.",
      items: [
        { kind: "quiz", prompt: "מנגינה חשובה סביב G4–A4 הנשמעים, בפיאנו. איזה כלי עדיף?", options: ["אבוב", "קלרינט ב־B♭", "חליל"], answer: 0, why: "אצל הקלרינט אלה צלילי הגרון, ואצל החליל זה האזור החלש. האבוב באמצע שלו." },
        { kind: "quiz", prompt: "קטע בלה מז׳ור, שלושה דיאזים. איזה קלרינט?", options: ["A", "B♭", "E♭"], answer: 0, why: "קלרינט ב־A יקרא בדו מז׳ור, בלי סימנים." },
        { kind: "quiz", prompt: "בס רך ושקט לכלי עץ, מתחת לחלילים ולקלרינטים:", options: ["בס קלרינט", "קלרינט ב־E♭", "פיקולו"], answer: 0, why: "רך, עמוק, ומתמזג." },
        { kind: "quiz", prompt: "קו מצחיק ומקפץ בסטקטו, באזור הנמוך:", options: ["בסון", "קרן אנגלית", "חליל אלט"], answer: 0, why: "הבסון בסטקטו הוא מהצלילים המשעשעים בתזמורת." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "קלרינט בכל האזורים.", steps: ["האזינו לפרק האיטי של הקונצ׳רטו לקלרינט של מוצרט.", "מצאו קטע נמוך מאוד, וקטע גבוה. מה ההבדל בצבע?", "האם אתם שומעים את המעבר באמצע, ליד צלילי הגרון?", "כתבו מה מלווה את הקלרינט כשהוא נמוך, ומה כשהוא גבוה."] },
      ],
    },
  ],
};
