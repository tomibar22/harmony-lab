import type { TcWorkbook } from "../../twentieth/workbook/tasks";

export const BB13: TcWorkbook = {
  unit: 13,
  title: "עולם ומראה",
  lede: "להשלים, ולהפוך.",
  exercises: [
    {
      id: "ear",
      title: "תא או משלים?",
      instructions: "שני קולות זזים במרחק קבוע.",
      items: [
        { kind: "ear", prompt: "מה המרחק בין הקולות?", meter: [4, 4], s: "q D4+B4 F4+D5 G4+E5 F4+D5 | E4+C#5 D4+B4 h D4+B4", bpm: 88, options: ["3", "9"], answer: 1, is: [{ rule: "apart", semis: 9 }], why: "סקסטה גדולה. רחב ובהיר." },
        { kind: "ear", prompt: "מה המרחק בין הקולות?", meter: [4, 4], s: "q E4+A4 F#4+B4 G4+C5 A4+D5 | G4+C5 F#4+B4 h E4+A4", bpm: 88, options: ["5", "7"], answer: 0, is: [{ rule: "apart", semis: 5 }], why: "קוורטות. קווינטות היו נשמעות רחבות וחלולות יותר." },
        { kind: "ear", prompt: "משפט, ואחריו תשובה. מה עושה התשובה?", meter: [4, 4], s: "q E4 G4 A4 B4 | h A4 E4 | q E4 C#4 B3 A3 | h B3 E4", bpm: 100, options: ["מראה סביב מי", "חזרה מדויקת", "אותו דבר, קווינטה למטה"], answer: 0, why: "3, 2 ו־2 למעלה, ואחריהם 3, 2 ו־2 למטה." },
      ],
    },
    {
      id: "label",
      title: "להשלים לשתים־עשרה",
      instructions: "לכל זוג צלילים בחרו את המרווח שמשלים אותו לאוקטבה.",
      items: [
        { kind: "label", key: "משלימים", prompt: "ספרו את חצאי הטונים, וחסרו מ־12.", ask: { given: ["9", "7", "4", "10", "6", "9"] }, palette: ["4", "6", "7", "9", "10"], s: "h E4+G4 G4+C5 F#4+D5 A4+B4 F4+B4 C5+Eb5", bpm: 60, why: "3, 5, 8, 2, 6 ו־3. הטריטון משלים את עצמו." },
      ],
    },
    {
      id: "tap",
      title: "מי מהעולם השני?",
      instructions: "הקישו על צלילים שהגיעו אליהם בצעד המבוקש, למעלה או למטה.",
      items: [
        { kind: "tap", key: "4 ו־7", prompt: "חפשו צעדים של 4 או של 7. הם המשלימים של 8 ושל 5.", find: { step: [4, 7] }, meter: [4, 4], s: "q G4 B4 D5 G4 | C5 F5 E5 G#4 | A4 C#5 h E5", bpm: 92, why: "סול–סי, רה–סול בירידה, ולה–דו♯. ממי לסול♯ בירידה יש 8, ולכן הצעד הזה לא נספר." },
        { kind: "tap", key: "כהה מול בהיר", prompt: "הקישו על צלילים שלא שייכים לסולם הכהה: מי, פה♯, סול, לה, סי♭, דו, רה.", find: { out: ["C", "overtone"] }, meter: [4, 4], s: "q E4 G4 A4 B4 | C5 D5 Bb4 G#4 | A4 F#4 h E4", bpm: 92, why: "סי וסול♯. הסולם הוא האקוסטי על דו, כשמתחילים אותו ממי." },
      ],
    },
    {
      id: "keys",
      title: "אקורד מול המראה",
      instructions: "הצלילים האפורים נתונים. השלימו להם מראה, כך שהאקורד כולו יהיה סימטרי.",
      items: [
        { kind: "keys", key: "סביב רה", prompt: "הציר הוא רה. לכל צליל אפור מעליו חסר בן זוג מתחתיו.", given: "D4 F4 A4", range: ["F3", "C5"], want: [{ rule: "mirror", axis: "D4" }, { rule: "count", n: 5 }], model: "G3 B3 D4 F4 A4", why: "3 למעלה מול 3 למטה, 7 מול 7. יצא סול, סי, רה, פה, לה." },
        { kind: "keys", key: "סביב לה", prompt: "הציר הוא לה.", given: "A4 C#5 E5", range: ["C4", "F5"], flats: true, want: [{ rule: "mirror", axis: "A4" }, { rule: "count", n: 5 }], model: "D4 F4 A4 C#5 E5", why: "לה מז׳ור למעלה, רה מינור למטה. מז׳ור במראה הוא מינור." },
      ],
    },
    {
      id: "write",
      title: "לכתוב מראה",
      instructions: "הקול העליון נתון. כתבו את התחתון, תמיד באותו מרחק מהציר ובכיוון ההפוך.",
      items: [
        { kind: "write", key: "סביב מי", prompt: "הציר הוא מי, מעל דו האמצעי.", open: ["b"], hints: { b: [0] }, clefs: ["treble", "treble"], meter: [4, 4], s: "q E4 G4 A4 B4 | A4 G4 h E4", b: "q E4 C#4 B3 A3 | B3 C#4 h E4", bpm: 88, want: [{ rule: "mirror", axis: "E4" }], why: "הפנטטוני על מי הפך ללה, סי, דו♯, מי." },
        { kind: "write", key: "סביב דו", prompt: "הציר הוא דו האמצעי. למעלה הסולם האקוסטי. מה יוצא למטה?", open: ["b"], hints: { b: [0] }, meter: [4, 4], s: "q C4 E4 F#4 G4 | Bb4 A4 h G4", b: "q C4 Ab3 F#3 F3 | D3 Eb3 h F3", bpm: 80, want: [{ rule: "mirror", axis: "C4" }], why: "לה♭, פה♯, פה, רה, מי♭. מלבד דו עצמו, רק פה♯ שייך לשני הצדדים. הוא הטריטון." },
      ],
    },
    {
      id: "hunt",
      title: "סדק במראה",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "סביב סול", prompt: "התוכנית: שני הקולות במראה סביב סול.", want: [{ rule: "mirror", axis: "G4" }], plant: "mirror", clefs: ["treble", "treble"], meter: [4, 4], s: "q G4 B4 D5 C5 | A4 B4 h G4", b: "q G4 Eb4 C4 D4 | F4 E4 h G4", bpm: 88, fix: { s: "q G4 B4 D5 C5 | A4 B4 h G4", b: "q G4 Eb4 C4 D4 | F4 Eb4 h G4" }, why: "סי הוא 4 מעל סול. במראה צריך 4 מתחתיו: מי♭." },
        { kind: "hunt", key: "הכפלה", prompt: "התוכנית: הכל במרחק 7.", want: [{ rule: "apart", semis: 7 }], plant: "apart", meter: [4, 4], s: "q D4+A4 E4+B4 F#4+C#5 G4+D5 | A4+E5 F4+C#5 h D4+A4", bpm: 88, fix: { s: "q D4+A4 E4+B4 F#4+C#5 G4+D5 | A4+E5 F#4+C#5 h D4+A4" }, why: "מפה עד דו♯ יש 8. עם פה♯ חוזרת הקווינטה." },
        { kind: "hunt", key: "סביב פה♯", prompt: "התוכנית: מראה סביב פה♯.", want: [{ rule: "mirror", axis: "F#4" }], plant: null, clefs: ["treble", "treble"], meter: [4, 4], s: "h F#4 A4 | B4 C#5 | w F#4", b: "h F#4 D#4 | C#4 B3 | w F#4", bpm: 88, why: "3, 5 ו־7 למעלה, מול 3, 5 ו־7 למטה." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "ענו, ואחר כך בדקו בפסנתר.",
      items: [
        { kind: "quiz", key: "איזו פעולה", prompt: "לקחתם רה–פה, והפכתם לרה–סי שמעליו. מה עשיתם?", options: ["החלפתם 3 ב־9", "מראה סביב רה", "העברתם באוקטבה"], answer: 0, why: "רה עד סי הם 9. מראה הייתה נותנת סי שמתחת לרה, במרחק 3." },
        { kind: "quiz", key: "משולשים", prompt: "משולש מז׳ורי במראה סביב השורש שלו. מה יוצא?", options: ["משולש מינורי", "משולש מז׳ורי", "משולש מוגדל"], answer: 0, why: "דו, מי, סול הופכים לדו, לה♭, פה. זה פה מינור." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "ספרו סיפור קצר בעזרת מראה.",
          steps: [
            "כתבו ארבע תיבות בסולם הכהה: רה, מי, פה, סול, לה♭, סי♭, דו.",
            "הפכו אותן סביב רה, ובדקו שיצא הסולם האקוסטי.",
            "כתבו שתי תיבות מעבר, שבהן שני הקולות נעים יחד בכיוונים הפוכים.",
            "החליטו מה קרה בסיפור ברגע המעבר, והוסיפו לו דינמיקה.",
          ],
        },
      ],
    },
  ],
};
