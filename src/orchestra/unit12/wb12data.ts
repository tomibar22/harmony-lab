import { scoreOfWay } from "../labs/VoicingLab";
import { OrWorkbook } from "../workbook/tasks";
import { DOUBLE } from "./examples";

const WAYS = ["זה מעל זה", "שזור", "עטוף", "חופף"];
const PAIRS = ["fl", "fl", "ob", "ob"];
const CHORD = "C5 E5 G5 C6";

export const OR12: OrWorkbook = {
  unit: 12,
  title: "כתיבה לכלי עץ",
  lede: "לשבץ אקורד בארבע דרכים, ולבחור הכפלה.",
  exercises: [
    {
      id: "place",
      title: "לשבץ",
      instructions: "שני חלילים (I ו־II) ושני אבובים (I ו־II), ואקורד של דו מז׳ור. תנו לכל כלי צליל, כך שהאקורד ישובץ בדרך המבוקשת.",
      items: [
        { kind: "assign", prompt: "*שזור*: חליל, אבוב, חליל, אבוב, מלמעלה למטה.", chord: CHORD, insts: PAIRS, want: [{ rule: "cover" }, { rule: "range" }, { rule: "way", way: "inter" }], model: ["C6", "E5", "G5", "C5"], why: "החלילים על C6 ו־E5, האבובים על G5 ו־C5." },
        { kind: "assign", prompt: "*זה מעל זה*: החלילים למעלה, האבובים מתחת.", chord: CHORD, insts: PAIRS, want: [{ rule: "cover" }, { rule: "range" }, { rule: "way", way: "juxta" }], model: ["C6", "G5", "E5", "C5"], why: "כל זוג באזור משלו." },
        { kind: "assign", prompt: "*עטוף*: האבובים בפנים, החלילים מסביב.", chord: CHORD, insts: PAIRS, want: [{ rule: "cover" }, { rule: "range" }, { rule: "way", way: "enclose" }], model: ["C6", "C5", "G5", "E5"], why: "חליל I למעלה, חליל II למטה, והאבובים ביניהם." },
        { kind: "assign", prompt: "*חופף*: חליל II ואבוב I על אותו צליל. כאן מותר לוותר על הדו התחתון.", chord: CHORD, insts: PAIRS, want: [{ rule: "cover" }, { rule: "range" }, { rule: "way", way: "overlap" }], model: ["C6", "G5", "G5", "E5"], why: "האוניסון על G5 מחבר את שני הצבעים." },
      ],
    },
    {
      id: "see",
      title: "לזהות",
      instructions: "הסתכלו והקשיבו. באיזו דרך שובץ האקורד?",
      items: [
        { kind: "hear", shown: true, prompt: "באיזו דרך?", score: scoreOfWay("enclose", "cl"), options: WAYS, answer: 2, why: "הקלרינטים בפנים, החלילים בקצוות." },
        { kind: "hear", shown: true, prompt: "ובאיזו דרך כאן?", score: scoreOfWay("inter", "ob"), options: WAYS, answer: 1, why: "חליל, אבוב, חליל, אבוב." },
        { kind: "hear", shown: true, prompt: "וכאן?", score: scoreOfWay("juxta", "cl"), options: WAYS, answer: 0, why: "החלילים למעלה, הקלרינטים מתחת." },
      ],
    },
    {
      id: "double",
      title: "הכפלות",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "מי מכפיל את הכינורות?", score: DOUBLE[2], options: ["אבוב", "חליל", "אף אחד"], answer: 0, why: "הצבע של כל הקבוצה השתנה." },
        { kind: "hear", prompt: "כלי עץ מכפיל את מנגינת הכינורות. באיזה מרווח?", score: DOUBLE[3], options: ["באוקטבה מעל", "באוניסון"], answer: 0, why: "יש ברק חדש, מעל המנגינה." },
      ],
    },
    {
      id: "choose",
      title: "לבחור",
      instructions: "בחרו את התשובה הנכונה.",
      items: [
        { kind: "quiz", prompt: "חלילים ואבובים באקורד שקט. איזו דרך תיתן את הצליל הכי אחיד?", options: ["שזור", "זה מעל זה", "חופף"], answer: 0, why: "הצבעים מתפזרים על כל האקורד." },
        { kind: "quiz", prompt: "בשיבוץ עטוף, מה כדאי לשים בפנים?", options: ["את הכלי החלש יותר", "את הכלי החזק יותר", "לא משנה"], answer: 0, why: "החזק בחוץ היה מכסה אותו לגמרי." },
        { kind: "quiz", prompt: "רוצים שארבעה קולות של קנון יישמעו כל אחד לחוד. מה עדיף?", options: ["ארבעה כלי עץ שונים", "ארבעה כינורות", "ארבעה חלילים"], answer: 0, why: "צבע שונה לכל קול." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "כורל לכלי עץ.", steps: ["קחו ארבע תיבות של כורל בארבעה קולות.", "כתבו אותן לשני חלילים ושני קלרינטים, פעם שזור ופעם זה מעל זה.", "הוסיפו בסון על הבס.", "השוו את שתי הגרסאות, בסדנת התזמור או בנגינה. מה ההבדל?"] },
      ],
    },
  ],
};
