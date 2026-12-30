import { OrWorkbook, transposeItem } from "../workbook/tasks";
import { COVERED, FAMILY, FLUTE, OBOES } from "./examples";

export const OR10: OrWorkbook = {
  unit: 10,
  title: "חלילים ואבובים",
  lede: "אזורים, צבעים, והעתקה.",
  exercises: [
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "באיזה אזור מנגן החליל?", score: FLUTE[2], options: ["גבוה", "נמוך", "אמצע"], answer: 0, why: "מבריק וחזק." },
        { kind: "hear", prompt: "באיזה אזור נשמע החליל במנגינה הזאת?", score: FLUTE[0], options: ["נמוך", "גבוה", "אמצע"], answer: 0, why: "רך, נושם ומעט אפל." },
        { kind: "hear", prompt: "אבוב או קרן אנגלית?", score: OBOES[1], options: ["קרן אנגלית", "אבוב"], answer: 0, why: "חם ועגול יותר, פחות חד." },
        { kind: "hear", prompt: "איזה כלי מהמשפחה של החליל מנגן?", score: FAMILY[0], options: ["פיקולו", "חליל אלט", "חליל"], answer: 0, why: "גבוה מאוד ונוקב." },
        { kind: "hear", prompt: "האם החליל נשמע מעל הליווי?", score: COVERED[1], options: ["בקושי, הוא נבלע", "כן, בבירור"], answer: 0, why: "האזור הנמוך שלו, וליווי במצו־פורטה באותו אזור." },
      ],
    },
    {
      id: "range",
      title: "מנעד",
      instructions: "הקישו על הצלילים שהכלי לא יכול לנגן בבטחה.",
      items: [
        { kind: "reach", prompt: "חליל:", inst: "fl", notes: "C4 A3 G6 D7 B3 E5", edge: true, why: "הצליל הנמוך הוא C4 (ובחלילים עם רגל B, גם B3). D7 רק לנגן מעולה." },
        { kind: "reach", prompt: "אבוב:", inst: "ob", notes: "Bb3 A3 G4 G6 C4 F6", edge: true, why: "הגבול התחתון הוא B♭3. G6 כבר גבוה מאוד." },
      ],
    },
    {
      id: "transpose",
      title: "העתקה",
      instructions: "השם של הכלי אומר מה נשמע כשכתוב דו.",
      items: [
        transposeItem("eh", "E4", "written", undefined, "קרן אנגלית ב־F: קווינטה מעל, B4."),
        transposeItem("afl", "D4", "written", undefined, "חליל אלט ב־G: קוורטה מעל, G4."),
        transposeItem("picc", "C7", "written", undefined, "הפיקולו כתוב אוקטבה מתחת: C6."),
        transposeItem("eh", "G5", "sounding", undefined, "כתוב G5, נשמע C5."),
      ],
    },
    {
      id: "choose",
      title: "לבחור",
      instructions: "בחרו את הכלי או הפתרון המתאים.",
      items: [
        { kind: "quiz", prompt: "מנגינה עצובה ושקטה, באזור של E4–B4, מעל כלי קשת בפיאנו:", options: ["קרן אנגלית", "פיקולו", "חליל גבוה"], answer: 0, why: "זה האזור הטוב שלה, והצבע מתאים." },
        { kind: "quiz", prompt: "מנגינה בחליל ב־G4–D5, והליווי בכלי קשת במצו־פורטה באותו אזור. מה הבעיה?", options: ["החליל ייבלע", "החליל יהיה חזק מדי", "אין בעיה"], answer: 0, why: "האזור הנמוך של החליל חלש." },
        { kind: "quiz", prompt: "קו של כינורות בפורטה, וצריך לתת לו ברק מעל. מה מוסיפים?", options: ["פיקולו אוקטבה מעל", "חליל אלט", "קרן אנגלית"], answer: 0, why: "הפיקולו מוסיף ברק לכל קו שהוא מכפיל מעליו." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "סולו של כלי עץ.", steps: ["האזינו לפרק השני של הסימפוניה ה־9 של דבוז׳אק.", "מי מלווה את הקרן האנגלית? כמה חזק?", "מצאו סולו של חליל ביצירה אחרת. באיזה אזור הוא, ומה מלווה אותו?", "כתבו מה המלחינים עשו כדי שהסולו יישמע."] },
      ],
    },
  ],
};
