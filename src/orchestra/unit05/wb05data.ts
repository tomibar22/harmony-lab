import { OrWorkbook } from "../workbook/tasks";
import { ALTO, VIOLIN_HIGHS } from "./examples";

export const OR05: OrWorkbook = {
  unit: 5,
  title: "כינור וויולה",
  lede: "מנעד, מפתח וצבע.",
  exercises: [
    {
      id: "range",
      title: "מנעד",
      instructions: "הקישו על הצלילים שהכלי *לא* יכול לנגן בבטחה בתזמורת: גם מתחת למנעד וגם גבוה מדי.",
      items: [
        { kind: "reach", prompt: "כינורות:", inst: "vn", notes: "G3 F3 C6 E7 A6 D3", edge: true, why: "מתחת ל־G3 אין כלום. E7 קיים, אבל רק לנגן מעולה." },
        { kind: "reach", prompt: "ויולות:", inst: "va", notes: "C3 A2 G5 D6 B2 E4", edge: true, why: "C3 הוא הגבול התחתון, ומעל C6 בערך כבר אזור של סולן." },
      ],
    },
    {
      id: "hear",
      title: "באוזן",
      instructions: "הקשיבו בלי לראות.",
      items: [
        { kind: "hear", prompt: "כינור או ויולה?", score: ALTO[1], options: ["ויולה", "כינור"], answer: 0, why: "אותם צלילים, וצבע מכוסה ומאנפף יותר." },
        { kind: "hear", prompt: "איזה כלי קשת מנגן את המנגינה?", score: ALTO[0], options: ["כינור", "ויולה"], answer: 0, why: "הצליל בהיר יותר, אף שהוא באזור הנמוך של הכלי." },
        { kind: "hear", prompt: "על איזה מיתר של הכינור?", score: VIOLIN_HIGHS[2], options: ["מי", "סול", "לה"], answer: 0, why: "מבריק ודק, הרבה מעל כל השאר." },
      ],
    },
    {
      id: "clef",
      title: "מפתח אלט",
      instructions: "במפתח אלט הקו השלישי מלמטה הוא C4.",
      items: [
        { kind: "quiz", prompt: "צליל על הקו העליון של מפתח אלט:", options: ["G4", "F5", "E4"], answer: 0, why: "C4, ואז D4, E4, F4, G4: שני קווים מעל האמצע." },
        { kind: "quiz", prompt: "צליל על הקו התחתון של מפתח אלט:", options: ["F3", "E4", "G2"], answer: 0, why: "שני קווים מתחת ל־C4: B3, A3, G3, F3." },
        { kind: "quiz", prompt: "צליל ברווח שמעל הקו האמצעי:", options: ["D4", "B3", "E4"], answer: 0, why: "מיד מעל C4." },
      ],
    },
    {
      id: "roles",
      title: "תפקידים",
      instructions: "בחרו את התשובה הנכונה.",
      items: [
        { kind: "quiz", prompt: "מנגינה רכה בוויולות, באזור של C4–G4. מה מתאים מעליה?", options: ["כינורות בשקט, רחוק ממנה", "כינורות בפורטה באותו אזור", "חצוצרות"], answer: 0, why: "הוויולה לא חזקה. צריך לפנות לה את האזור שלה." },
        { kind: "quiz", prompt: "שני קולות עליונים של אקורד בכלי קשת. מי לוקח את השני?", options: ["כינורות II", "ויולות", "צ׳לו"], answer: 0, why: "זה התפקיד הטבעי שלהם." },
        { kind: "quiz", prompt: "מנגינה בגובה F#6–A6. איזה מיתר?", options: ["מי", "רה", "סול"], answer: 0, why: "רק מיתר מי מגיע לשם בנוחות." },
      ],
    },
    {
      id: "notebook",
      title: "מחברת",
      instructions: "בלי בדיקה.",
      items: [
        { kind: "open", prompt: "ויולה בתזמורת.", steps: ["האזינו לפרק איטי מסימפוניה של ברהמס או של דבוז׳אק.", "נסו לעקוב רק אחרי הוויולות. מה הן עושות רוב הזמן?", "מצאו רגע שבו הן מנגנות מנגינה. מי מלווה אותן?", "כתבו במה הצבע שלהן שונה מצבע הכינורות."] },
      ],
    },
  ],
};
