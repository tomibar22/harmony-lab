import type { StWorkbook } from "../workbook/tasks";
import { bars } from "./examples";

const BASS = ["עומד", "יורד בצעדים", "קופץ"];
const CREDIT = "י. ס. באך, פרלוד בדו מז׳ור, BWV 846";
/** eight bars of our own: they stop, begin again, and close */
const PIECE = {
  tonic: "F", sig: -1, meter: [3, 4] as [number, number], bpm: 100, cut: [10],
  s: "q A4 Bb4 A4 | G4 C5 Bb4 | A4 G4 F4 | h. G4 | q A4 Bb4 A4 | Bb4 A4 G4 | A4 G4 E4 | h. F4",
  a: "h. F4 | E4 | q F4 E4 C4 | h. E4 | F4 | D4 | q F4 E4 C4 | h. C4",
  b: "h. F3 | C3 | q F3 C3 A2 | h. C3 | F3 | Bb2 | C3 | F2",
  deep: { s: "0 2 1 | 1 3 2 | 1 2 1 | 0 | 0 2 1 | 1 3 2 | 1 0 1 | 0", b: "0 | 1 | 1 2 2 | 0 | 0 | 1 | 0 | 0" },
  roots: "0:I . . | 1:V . 2:V7 | 1:I 2:V 2:I6 | 0:V | 0:I . . | 1:IV . . | 1:I64 0:V . | 0:I",
};

export const ST12: StWorkbook = {
  unit: 12,
  title: "יצירה שלמה",
  lede: "מהתו הראשון עד השלד, ובחזרה.",
  exercises: [
    {
      id: "ear",
      title: "מה עושה הבס?",
      instructions: "ארבע תיבות רצופות מתוך הפרלוד, כאקורדים. הקשיבו רק לצליל הנמוך.",
      items: [
        { kind: "ear", prompt: "מה עושה הבס?", meter: [4, 4], bpm: 84, s: "h D4 E4 | F4 F4", a: "h B3+G3 C4+G3 | C4+G3 B3+G3", t: "h F3 E3 | D3 D3", b: "h G2 G2 | G2 G2", options: BASS, answer: 0, why: "הדומיננטה הארוכה. רק מה שמעליה זז." },
        { kind: "ear", prompt: "מה עושה הבס?", meter: [4, 4], bpm: 84, s: "h B4 C5 | F4 F4", a: "h F4+D4 G4+C4 | C4+A3 C4+A3", t: "h Ab3 G3 | F3 F3", b: "h F3 E3 | E3 D3", options: BASS, answer: 1, why: "פה, מי, מי, רה. חלק מהסולם הגדול שיורד עד דו." },
        { kind: "ear", prompt: "מה עושה הבס?", meter: [4, 4], bpm: 84, s: "h F4 F4 | E4 E4", a: "h C4+A3 B3+G3 | C4+G3 C4+Bb3", t: "h F3 D3 | E3 G3", b: "h D3 G2 | C3 C3", options: BASS, answer: 2, why: "רה, סול, דו. קווינטה אחרי קווינטה, בדרך הביתה." },
      ],
    },
    {
      id: "push",
      title: "לאן זה דוחף?",
      instructions: "תיבות 21–24. הסתכלו על הבס, וענו.",
      items: [
        { kind: "quiz", key: CREDIT, prompt: "איזה צליל מקיפים שני הבסים המסומנים?", music: { ...bars(21, 24), meter: [4, 4], bpm: 100, excerpt: true }, mark: [1, 2], options: ["סול", "פה", "לה"], answer: 0, why: "פה♯ מלמטה, לה♭ מלמעלה. באך מתעכב רגע אחד לפני הדומיננטה של השלד." },
      ],
    },
    {
      id: "piece",
      title: "יצירה קטנה",
      instructions: "שמונה תיבות. אותה מוזיקה בשתי שאלות.",
      items: [
        { kind: "peel", key: "פה מז׳ור", prompt: "השלד של המנגינה: חמישה צלילים, עם קטיעה באמצע.", find: { deep: 0 }, ...PIECE, why: "לה, סול ‖ לה, סול, פה. תיבה 4 שואלת, ותיבה 8 עונה." },
        { kind: "name", key: "פה מז׳ור", prompt: "מה עושים הצלילים המסומנים?", at: [1, 7, 14], ...PIECE, why: "סי♭ הקטן הוא שכן בתוך התיבה, סול עובר בין לה לפה, וגם כאן לה עובר, בין סי♭ לסול." },
      ],
    },
    {
      id: "write",
      title: "לכתוב סולם בבס",
      instructions: "כמו אצל באך, רק קצר יותר.",
      items: [
        { kind: "write", key: "רה מז׳ור", prompt: "הבס יורד צעד אחרי צעד, עשירית מתחת למנגינה.", open: ["b"], hints: { b: [0] }, sig: 2, meter: [4, 4], bpm: 80, s: "q F#5 E5 D5 C#5 | B4 A4 h G4 | w F#4", a: "q A4 A4 F#4 A4 | D4 D4 h C#4 | w D4", b: "q D4 C#4 B3 A3 | G3 F#3 h E3 | w D3", want: [{ rule: "bass", notes: "D C# B A G F# E D" }], why: "אוקטבה שלמה, ובסוף אנחנו באותו אקורד שממנו יצאנו." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "שלד שפותח כמו הפרלוד: צליל, שכן, שכן, וחזרה. בנו עליו משהו משלכם.",
      items: [
        { kind: "grow", key: "סול מז׳ור", prompt: "שתי קפיצות באקורד, שני צלילים עוברים ושני שכנים.", need: { A: 2, P: 2, N: 2 }, seed: { tonic: "G", sig: 1, meter: [4, 4], bpm: 80, s: "h B4 C5 | C5 B4 | B4 A4 | w G4", a: "h D4 E4 | D4 D4 | G4 F#4 | w D4", b: "h G3 G3 | F#3 G3 | D3 D3 | w G2", roots: "0:I 0:IV64 0:V65 0:I 0:I64 0:V 0:I", ends: "free" }, why: "עכשיו לחצו על ״רק השלד״. כל מה שכתבתם יושב עליו." },
      ],
    },
    {
      id: "open",
      title: "היצירה שלכם",
      instructions: "בחרו יצירה קצרה שאתם מנגנים.",
      items: [{ kind: "open", prompt: "ניתוח מלא, במחברת.", steps: ["סמנו את הסוף, ואת הדומיננטה שלפניו.", "מצאו את הצליל הראשון של השלד.", "כתבו מנגינה ובס בלבד, תו או שניים לתיבה.", "כתבו גרסה דקה יותר: לא יותר משמונה צלילים.", "נגנו מהדקה לעבה, ואז את המקור."] }],
    },
  ],
};
