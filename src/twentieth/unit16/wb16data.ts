import type { TcWorkbook } from "../workbook/tasks";

const N = null;
const X = "chord" as const;

export const TC16: TcWorkbook = {
  unit: 16,
  title: "קישוט והתמרה",
  lede: "לקשט, להפוך, לחקות, ועדיין לזהות.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע מה השתנה",
      instructions: "הקשיבו פעמיים לפני שעונים.",
      items: [
        { kind: "ear", prompt: "מה קרה לרעיון בפעם השנייה?", meter: [4, 4], s: "e E5 D5 q G5 h C5 | e E5 F#5 q C#5 h G#5", bpm: 92, options: ["היפוך", "מהסוף להתחלה", "סקוונצה"], answer: 0, is: [{ rule: "line", notes: "E D G C E F# C# G#" }], why: "הרעיון ירד, קפץ למעלה ונפל. עכשיו הוא עלה, קפץ למטה וטיפס, בדיוק באותם גדלים." },
        { kind: "ear", prompt: "איפה מסתתרת נקודת העוגב?", meter: [4, 4], s: "h B4+D5 C5+E5 | A4+C5 B4+D5", a: "w G4 | w G4", b: "h G3 C3 | F3 G3", bpm: 72, options: ["בקול העליון", "באמצע", "בבס"], answer: 1, is: [{ rule: "hold", notes: "G" }], why: "סול מוחזק באמצע. הבס והמנגינה זזים סביבו." },
        { kind: "ear", prompt: "אחרי כמה רבעים נכנס הקול השני?", meter: [4, 4], s: "q A4 C5 B4 E5 | D5 B4 h A4 | w A4", b: "h - q A3 C4 | B3 E4 D4 B3 | w A3", bpm: 84, options: ["אחד", "שניים", "ארבעה"], answer: 1, is: [{ rule: "line", notes: "A C B E D B A", voices: ["b"] }], why: "הוא נכנס באמצע התיבה הראשונה, אוקטבה למטה." },
        { kind: "ear", prompt: "כמה צלילים יש בתבנית הבס לפני שהיא חוזרת?", meter: [3, 4], s: "h. F5 | q E5 D5 C5 | h. A4 | h. D5", b: "e D3 A3 C4 D3 A3 C4 | D3 A3 C4 D3 A3 C4 | D3 A3 C4 D3 A3 C4 | h. D3", bpm: 92, options: ["שלושה", "ארבעה", "חמישה"], answer: 0, is: [{ rule: "line", notes: `${Array(6).fill("D A C").join(" ")} D`, voices: ["b"] }], why: "רה, לה, דו, שוב ושוב. המנגינה למעלה לא מתחשבת בזה." },
      ],
    },
    {
      id: "label",
      title: "לתת שם",
      instructions: "הקישו על המקומות המסומנים ובחרו שם.",
      items: [
        { kind: "label", key: "קישוטים", prompt: "איזה סוג של קישוט הוא כל צליל מסומן?", ask: "ornament", palette: ["עובר", "שכן", "בורח", "אפוג'טורה", "עיכוב"], meter: [4, 4], s: "q G4 A4 G4 C5 | h C5 q B4 A4 | q C5 B4 h D5~ | q D5 C5 h E5", b: "w C3+E3+G3 | w F3+A3+C4 | w G2+D3+B3 | w C3+E3+G3", bpm: 84, why: "לה חוזר לסול: שכן. סי יורד הלאה: עובר. דו מגיע בקפיצה ונשען על סי: אפוג'טורה. רה נשאר מהתיבה הקודמת: עיכוב." },
        { kind: "label", key: "מוטיב", prompt: "הרעיון בתיבה הראשונה. מה נעשה איתו בכל פעם?", ask: { given: [N, N, N, "סקוונצה", N, N, "היפוך", N, N, "מהסוף", N, N, "הגדלה", N, N] }, palette: ["סקוונצה", "היפוך", "מהסוף", "הגדלה"], meter: [4, 4], s: "q D5 E5 h A4 | q C5 D5 h G4 | q D5 C5 h G5 | h A4 q E5 D5 | h D5 E5 | w A4", bpm: 96, why: "צעד למטה, אחר כך כיוונים הפוכים, אחר כך סדר הפוך, ובסוף אותם צלילים באורך כפול." },
      ],
    },
    {
      id: "tap",
      title: "למצוא את הזרים",
      instructions: "הקישו על כל המקומות שמתאימים.",
      items: [
        { kind: "tap", key: "מחוץ לאקורד", prompt: "סמנו כל צליל במנגינה שלא שייך לאקורד שמתחתיו.", find: { ornament: true }, meter: [4, 4], s: "q E5 D5 C5 B4 | A4 G#4 A4 D5 | h C5 B4", b: "w A2+E3+C4 | w D3+F3+A3 | w E3+B3", bpm: 88, why: "רה וסי עוברים, סול♯ שכן של לה, ודו עובר בין רה לסי." },
        { kind: "tap", key: "הצלבה", prompt: "איפה נוצרת הצלבה כרומטית עם האקורד הקודם?", find: { cross: true }, meter: [4, 4], s: "h G4+C5+E5 A4+C5+F5 | A4+D5+F#5 A4+C5+A5 | G4+C5+G5 E4+A4+C#5 | w F4+A4+D5", b: "h C3 F2 | D3 F3 | E3 A2 | w D3", bpm: 66, why: "פה♯ למעלה ואז פה בבס. אחר כך דו באמצע ואז דו♯ למעלה. בתחילת התיבה השנייה פה עולה לפה♯ באותו קול, ולכן אין הצלבה." },
      ],
    },
    {
      id: "write",
      title: "לכתוב קישוט וחיקוי",
      instructions: "המקצב כבר כתוב. בחרו את הצלילים.",
      items: [
        { kind: "write", key: "קישוטים", prompt: "השלימו שלושה צלילים. בתיבה הראשונה עובר, בשנייה שכן, ובשלישית אפוג'טורה.", open: ["s"], hints: { s: [0, 2, 3, 4, 6, 7, 9] }, meter: [4, 4], s: "q E5 D5 C5 G4 | A4 B4 A4 C5 | h F5 E5", b: "w C3+E3+G3 | w F3+A3+C4 | w C3+E3+G3", bpm: 84, want: [{ rule: "ornaments", are: [X, "passing", X, X, X, "neighbor", X, X, "appoggiatura", X] }], why: "רה ממלא את הטרצה, השכן יכול להיות מלמעלה או מלמטה, והאפוג'טורה מגיעה בקפיצה ונפתרת בצעד." },
        { kind: "write", key: "היפוך", prompt: "הקול השני עונה תיבה אחת אחרי הראשון, בהיפוך, החל מרה. כתבו אותו.", open: ["b"], meter: [4, 4], s: "q D5 E5 G5 F5 | E5 C5 h D5 | w A4", b: "w - | q D4 C4 A3 B3 | q C4 E4 h D4", bpm: 84, want: [{ rule: "line", notes: "D C A B C E D", voices: ["b"] }], why: "עלייה של סקונדה הופכת לירידה של סקונדה, וכך הלאה. סביב רה הכול נשאר על הקלידים הלבנים." },
      ],
    },
    {
      id: "hunt",
      title: "מי לא עמד בתוכנית",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "אוסטינטו", prompt: "הבס חוזר תמיד על ארבעה צלילים: מי, סי, רה, סי.", want: [{ rule: "line", notes: Array(6).fill("E B D B").join(" "), voices: ["b"] }], plant: "line", meter: [4, 4], s: "h G5 F#5 | q E5 D5 h B4 | w E5", b: "e E3 B3 D4 B3 E3 B3 D4 B3 | E3 B3 C4 B3 E3 B3 D4 B3 | E3 B3 D4 B3 E3 B3 D4 B3", bpm: 100, fix: { s: "h G5 F#5 | q E5 D5 h B4 | w E5", b: "e E3 B3 D4 B3 E3 B3 D4 B3 | E3 B3 D4 B3 E3 B3 D4 B3 | E3 B3 D4 B3 E3 B3 D4 B3" }, why: "דו במקום רה. בתבנית שחוזרת בדיוק, כל סטייה קטנה היא אירוע." },
        { kind: "hunt", key: "אוניסון", prompt: "שתי הידיים מנגנות אותו קו באוקטבות.", want: [{ rule: "apart", semis: 0 }], plant: "apart", meter: [3, 4], s: "q G4 Bb4 D5 | Eb5 D5 C5 | h. G4", b: "q G3 Bb3 D4 | Eb4 D4 Bb3 | h. G3", bpm: 96, fix: { s: "q G4 Bb4 D5 | Eb5 D5 C5 | h. G4", b: "q G3 Bb3 D4 | Eb4 D4 C4 | h. G3" }, why: "למעלה דו, למטה סי♭. באוניסון אין איפה להסתתר." },
        { kind: "hunt", key: "עוגב", prompt: "לה נשמע לאורך כל הדרך.", want: [{ rule: "hold", notes: "A" }], plant: null, meter: [4, 4], s: "h C5+E5 B4+D5 | Bb4+Eb5 G#4+B4 | w C5+E5", b: "w A2 | w A2 | w A2", bpm: 69, why: "גם מול סול♯ ומי♭ הבס לא זז. המרחק הזה הוא כל העניין." },
      ],
    },
    {
      id: "quiz",
      title: "להבין את הכלי",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "הצלבה", prompt: "באיזו גרסה המעבר מלה מז'ור לפה מז'ור יוצר הצלבה כרומטית?", scores: [{ s: "h E4+A4+C#5 F4+A4+C5", b: "h A2 F2", meter: [4, 4], bpm: 60 }, { s: "h E4+A4+C#5 F4+A4+F5", b: "h A2 C3", meter: [4, 4], bpm: 60 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "chords", are: ["M"] }], why: "בראשונה דו♯ יורד לדו באותו קול. בשנייה דו♯ למעלה, ודו צץ בבס." },
        { kind: "quiz", key: "שני קולות", prompt: "מה עושה הקול התחתון?", music: { meter: [4, 4], s: "e E5 G5 A5 G5 q E5 D5 | w B4", b: "q E3 G3 A3 G3 | h E3 D3", bpm: 92 }, options: ["את אותה מנגינה, לאט פי שניים", "את המנגינה מהסוף להתחלה", "את המנגינה בהיפוך"], answer: 0, is: [{ rule: "line", notes: "E G A G E D", voices: ["b"] }], why: "אותם שישה צלילים באותו סדר, וכל אחד מהם ארוך כפליים." },
        { kind: "quiz", key: "שינוי", prompt: "מה משתנה כשסי במנגינה הופך לסי♭?", music: { meter: [4, 4], s: "h D4+G4+B4 D4+G4+Bb4 | w D4+F#4+A4", b: "h G2 G2 | w D3", bpm: 60 }, options: ["הצבע מתכהה, והשורש נשאר סול", "השורש עובר לסי♭", "האקורד נעשה מוגדל"], answer: 0, is: [{ rule: "kinds", are: ["M", "m", "M"] }], why: "מז'ור הופך למינור על אותו שורש. ההורדה מרפה את המתח בדרך לרה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "קחו מוטיב של ארבעה או חמישה צלילים וכתבו ממנו שמונה תיבות.",
          steps: [
            "תיבות 1 ו־2: המוטיב, ומיד סקוונצה שלו.",
            "תיבות 3 ו־4: חיקוי בקול שני, בהיפוך או לאט פי שניים.",
            "תיבות 5 ו־6: אוסטינטו בבס, ומעליו המוטיב עם צלילי קישוט.",
            "תיבות 7 ו־8: אוניסון, ואז אקורד אחד עם צליל שהשתנה כרומטית.",
          ],
        },
      ],
    },
  ],
};
