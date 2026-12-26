import { walkAlong } from "../../twentieth/engine/chords";
import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const FN = ["T", "S", "D"];
const say = (t: string) => t.split(" ");

export const BB04: TcWorkbook = {
  unit: 4,
  title: "מרחקים שווים",
  lede: "לשמוע, לבנות ולכתוב חלוקות של האוקטבה.",
  exercises: [
    {
      id: "ear",
      title: "לכמה חלקים?",
      instructions: "הבס יוצא מצליל אחד וחוזר אליו בצעדים שווים. ספרו.",
      items: [
        { kind: "ear", prompt: "לכמה חלקים מחולקת האוקטבה?", ...walkAlong([2, 6, 10, 2], ["M"]), options: ["שלושה", "ארבעה", "שישה"], answer: 0, is: [{ rule: "rootline", notes: "D F# Bb D" }], why: "רה, פה♯, סי♭, רה. טרצות גדולות." },
        { kind: "ear", prompt: "לכמה חלקים מחולקת האוקטבה?", ...walkAlong([7, 10, 1, 4, 7], ["M"]), options: ["שלושה", "ארבעה", "שישה"], answer: 1, is: [{ rule: "rootline", notes: "G Bb C# E G" }], why: "סול, סי♭, דו♯, מי, סול. טרצות קטנות, ציר שלם." },
        { kind: "ear", prompt: "האם הצעדים שווים?", ...walkAlong([5, 9, 2, 5], ["M"]), options: ["כן", "לא"], answer: 1, is: [{ rule: "rootline", notes: "F A D F" }], why: "פה, לה, רה, פה. טרצה גדולה, קוורטה, טרצה קטנה." },
      ],
    },
    {
      id: "label",
      title: "תפקידים על הדרך",
      instructions: "הקישו על אקורד ובחרו את התפקיד לפי הציר.",
      items: [
        { kind: "label", key: "הבית הוא רה", prompt: "שישה חלקים שווים.", ask: { fn: "D" }, palette: FN, fixed: [0], ...walkAlong([2, 0, 10, 8, 6, 4, 2], ["M"]), why: "בירידה בטונים מקבלים T D S T D S T. הסיום הוא סובדומיננטה לטוניקה." },
        { kind: "label", key: "הבית הוא לה", prompt: "שתי חלוקות, זו אחרי זו.", ask: { fn: "A" }, palette: FN, fixed: [0], ...walkAlong([9, 5, 1, 9, 0, 3, 6, 9], ["M"]), why: "קודם טרצות גדולות יורדות, T S D T. אחר כך טרצות קטנות עולות, והכול טוניקה." },
      ],
    },
    {
      id: "keys",
      title: "לחתוך על המקלדת",
      instructions: "הצליל האפור הוא הבית. השלימו את החלוקה.",
      items: [
        { kind: "keys", key: "לשלושה, ממי", prompt: "מצאו את שני הצלילים שמחלקים את האוקטבה ממי לשלושה.", given: "E4", range: ["C4", "E5"], want: [{ rule: "has", notes: "E G# C" }, { rule: "stack", semis: [4, 4] }], model: "E4 G#4 C5", why: "מי, סול♯, דו. יחד זה משולש מוגדל." },
        { kind: "keys", key: "לארבעה, מסול", prompt: "שלושה צלילים, צעדים של טרצה קטנה.", given: "G4", range: ["G4", "B5"], flats: true, want: [{ rule: "has", notes: "G Bb Db E" }, { rule: "stack", semis: [3, 3, 3] }], model: "G4 Bb4 Db5 E5", why: "סול, סי♭, רה♭, מי. ציר הטוניקה של סול." },
        { kind: "keys", key: "לשישה, מרה♭", prompt: "חמישה צלילים, צעדים של טון.", given: "Db4", range: ["C4", "E5"], flats: true, want: [{ rule: "has", notes: "Db Eb F G A B" }, { rule: "stack", semis: [2, 2, 2, 2, 2] }], model: "Db4 Eb4 F4 G4 A4 B4", why: "סולם הטונים השלמים. שניים מכל ציר." },
      ],
    },
    {
      id: "write",
      title: "שלוש טרצות גדולות",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "בס", prompt: "כתבו בס בסדר T S D T, בצעדים של טרצה גדולה או היפוכה בלבד. הבית הוא סול.", open: ["b"], hints: { b: [0] }, meter: [4, 4], s: "h D4+G4+B4 Eb4+G4+Bb4 | D#4+F#4+B4 D4+G4+B4", b: "h G2 Eb3 | B2 G2", words: say("T S D T"), bpm: 60, want: [{ rule: "fn", tonic: "G", are: ["T", "S", "D", "T"], voices: ["b"] }, { rule: "moves", semis: [4, 8], voices: ["b"] }, { rule: "close", notes: "G B D", bass: "G" }], why: "סול, מי♭, סי, סול. לכל שני משולשים שכנים צליל משותף אחד." },
        { kind: "write", key: "מנגינה", prompt: "המנגינה עולה בסולם הטונים השלמים מפה עד הפה הבא. השלימו אותה.", open: ["s"], hints: { s: [0] }, meter: [4, 4], s: "h F4 G4 | A4 B4 | C#5 D#5 | w F5", b: "h F2 C3 | F2 G2 | A2 B2 | w F2", bpm: 80, want: [{ rule: "moves", semis: [2], voices: ["s"] }, { rule: "top", notes: "F G A B C# D# F" }], why: "שישה צעדים של טון, והגענו בדיוק לאוקטבה." },
      ],
    },
    {
      id: "hunt",
      title: "חתך לא שווה",
      instructions: "הקישו על המקום שבו החלוקה נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "טרצות גדולות", prompt: "הבית הוא מי♭. התוכנית: T S D T.", want: [{ rule: "fn", tonic: "Eb", are: ["T", "S", "D", "T"] }], plant: "fn", ...walkAlong([3, 11, 6, 3], ["M"]), words: say("T S D T"), fix: walkAlong([3, 11, 7, 3], ["M"]), why: "אחרי סי בא פה♯, והוא טוניקה. טרצה גדולה מתחת לסי נמצא סול." },
        { kind: "hunt", key: "טונים שלמים", prompt: "הבית הוא פה, ועולים בטונים. T S D T S D T.", want: [{ rule: "fn", tonic: "F", are: ["T", "S", "D", "T", "S", "D", "T"] }], plant: null, ...walkAlong([5, 7, 9, 11, 1, 3, 5], ["M"]), words: say("T S D T S D T"), why: "שישה צעדים שווים, וכל תפקיד הופיע במקומו." },
        { kind: "hunt", key: "טרצות קטנות", prompt: "כולם היו אמורים להיות טוניקה של סי♭.", want: [{ rule: "fn", tonic: "Bb", are: ["T"] }], plant: "fn", ...walkAlong([10, 1, 4, 8, 10], ["M"]), fix: walkAlong([10, 1, 4, 7, 10], ["M"]), why: "ממי קפצנו טרצה גדולה ללה♭. סול היה סוגר ציר." },
      ],
    },
    {
      id: "quiz",
      title: "לקרוא תוכנית",
      instructions: "ענו לפי הצירים.",
      items: [
        { kind: "quiz", key: "איזו חזקה יותר", prompt: "באיזו מהשרשראות הדומיננטה צמודה לסיום?", scores: [walkAlong([10, 6, 2, 10], ["M"]), walkAlong([10, 2, 6, 10], ["M"])], options: ["הראשונה", "השנייה"], answer: 0, is: [{ rule: "fn", tonic: "Bb", are: ["T", "S", "D", "T"] }], why: "סי♭, סול♭, רה, סי♭: ירידה בטרצות גדולות. בשנייה הסובדומיננטה באחרונה." },
        { kind: "quiz", key: "בטהובן", prompt: "בסונטה הפתטית החלקים הם דו מינור, לה♭ מז׳ור ודו מינור. מה התפקיד של החלק האמצעי?", options: ["סובדומיננטה", "דומיננטה", "טוניקה"], answer: 0, why: "לה♭ הוא הקוטב הנגדי של רה, וממלא את התפקיד של פה." },
        { kind: "quiz", key: "דומיננטה ברטוקית", prompt: "רונדו בדו. לפני כל חזרה של הנושא נשמע אקורד על סי♭. מה הוא עושה שם?", options: ["מחזיר הביתה כמו דומיננטה", "מרחיק מהבית", "הוא עוד צבע של הטוניקה"], answer: 0, why: "סי♭ נמצא בציר של סול. הוא טון מתחת לבית." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "קחו נושא של שתי תיבות והעבירו אותו דרך שלושה בתים במרחק טרצה גדולה.",
          steps: [
            "כתבו נושא פשוט, רצוי בחמישה צלילים.",
            "נגנו אותו בבית, טרצה גדולה למטה, ועוד טרצה גדולה למטה.",
            "בין בית לבית חפשו צליל משותף והחזיקו אותו.",
            "נסו את הסדר ההפוך. איזו גרסה חוזרת הביתה בכוח רב יותר?",
          ],
        },
      ],
    },
  ],
};
