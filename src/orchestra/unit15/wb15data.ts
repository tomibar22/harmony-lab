import { OrWorkbook } from "../workbook/tasks";
import { LOW_BRASS } from "./examples";

export const OR15: OrWorkbook = {
  unit: 15,
  title: "טרומבון וטובה",
  lede: "מצבים, גליסנדי, ויסודות.",
  exercises: [
    {
      id: "slide",
      title: "מצבים",
      instructions: "בטרומבון טנור, מצב 1 נותן את סדרת העליונים של B♭1: B♭2, F3, B♭3, D4, F4. כל מצב מוריד חצי טון.",
      items: [
        { kind: "quiz", prompt: "באיזה מצב נמצא A2 על העליון השני?", options: ["מצב 2", "מצב 1", "מצב 3"], answer: 0, why: "B♭2 במצב 1, וחצי טון למטה: מצב 2." },
        { kind: "quiz", prompt: "באיזה מצב נמצא D3 על העליון השלישי?", options: ["מצב 4", "מצב 3", "מצב 6"], answer: 0, why: "F3 במצב 1, ושלושה חצאי טונים למטה: מצב 4." },
        { kind: "quiz", prompt: "E2 הוא הצליל הנמוך של העליון השני. באיזה מצב?", options: ["מצב 7", "מצב 6", "מצב 1"], answer: 0, why: "שישה חצאי טונים מתחת ל־B♭2." },
      ],
    },
    {
      id: "gliss",
      title: "גליסנדו",
      instructions: "אפשר להחליק רק בין שני צלילים על אותו עליון.",
      items: [
        { kind: "quiz", prompt: "גליסנדו מ־B♭2 עד E2?", options: ["אפשרי", "אי אפשר"], answer: 0, why: "שניהם על העליון השני: ממצב 1 למצב 7." },
        { kind: "quiz", prompt: "גליסנדו מ־F3 עד B♭3?", options: ["אפשרי", "אי אפשר"], answer: 0, why: "F3 במצב 6 על העליון הרביעי, ומשם עד B♭3 במצב 1." },
        { kind: "quiz", prompt: "גליסנדו מ־C3 עד C4?", options: ["אי אפשר", "אפשרי"], answer: 0, why: "אוקטבה: הרבה יותר מטריטון. אין עליון אחד שמכיל את שניהם." },
      ],
    },
    {
      id: "range",
      title: "מנעד",
      instructions: "הקישו על הצלילים שהכלי לא יכול לנגן בבטחה.",
      items: [
        { kind: "reach", prompt: "טרומבון:", inst: "tbn", notes: "E2 B1 F4 D5 A1 C3", edge: true, why: "E2 הוא הצליל הנמוך הרגיל. מתחתיו צלילי פדל, ו־D5 כבר לנגן מעולה." },
        { kind: "reach", prompt: "טובה:", inst: "tba", notes: "E1 C1 G3 F4 D2 A0", edge: true, why: "הטובה נוחה מבערך E1 עד D4." },
      ],
    },
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "איזה כלי מתכת נמוך שר את המנגינה?", score: LOW_BRASS[2], options: ["טובה", "טרומבון", "קרן"], answer: 0, why: "עמוק מאוד, ובכל זאת רך." },
        { kind: "hear", prompt: "כמה טרומבונים מנגנים את האקורד?", score: LOW_BRASS[1], options: ["שלושה", "אחד", "שניים"], answer: 0, why: "שני טרומבונים וטרומבון בס." },
        { kind: "hear", prompt: "טרומבון או טובה?", score: LOW_BRASS[0], options: ["טרומבון", "טובה"], answer: 0, why: "אצילי וממוקד, באזור של טנור." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "הטרומבונים מגיעים.", steps: ["האזינו לפרק הרביעי של הסימפוניה ה־5 של בטהובן.", "כמה זמן הטרומבונים מחכים בשקט לפני שהם מנגנים?", "מה הם מוסיפים כשהם נכנסים?", "כתבו מתי, לדעתכם, כדאי לשמור כלי לרגע מאוחר ביצירה."] },
      ],
    },
  ],
};
