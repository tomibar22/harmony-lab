import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const THREES = ["3", "4"];

export const BB16: TcWorkbook = {
  unit: 16,
  title: "אקורדים פתוחים",
  lede: "טרצות, קווינטות, ואוויר.",
  exercises: [
    {
      id: "ear",
      title: "איזו ספטימה?",
      instructions: "אקורד שבור, ואז יחד.",
      items: [
        { kind: "ear", prompt: "המשולש שלמטה מז׳ורי או מינורי? הספטימה גדולה בשניהם.", meter: [4, 4], s: "q G4 Bb4 D5 F#5 | w G4+Bb4+D5+F#5", bpm: 92, options: ["מז׳ורי", "מינורי"], answer: 1, is: [{ rule: "kinds", are: ["mM7"], cols: [4] }], why: "סול, סי♭, רה, פה♯: 3, 4, 4." },
        { kind: "ear", prompt: "המשולש שלמטה מז׳ורי או מינורי?", meter: [4, 4], s: "q E4 G#4 B4 D#5 | w E4+G#4+B4+D#5", bpm: 92, options: ["מז׳ורי", "מינורי"], answer: 0, is: [{ rule: "kinds", are: ["M7"], cols: [4] }], why: "מי, סול♯, סי, רה♯: 4, 3, 4." },
        { kind: "ear", prompt: "שלושה אקורדים. מה הם?", meter: [4, 4], s: "h Bb3+D4+F#4 A3+C#4+F4 | w Bb3+D4+F#4", bpm: 72, options: ["מז׳וריים", "מוגדלים", "מוקטנים"], answer: 1, is: [{ rule: "kinds", are: ["A", "A", "A"] }], why: "רק טרצות גדולות. אף אחד מהם לא נשמע כמו בית." },
      ],
    },
    {
      id: "label",
      title: "קטנה או גדולה?",
      instructions: "מגדל נבנה צליל אחרי צליל. בחרו 3 או 4 לכל קומה.",
      items: [
        { kind: "label", key: "מגדל על פה", prompt: "הקשיבו קודם, ואז ספרו.", ask: "step", palette: THREES, meter: [4, 4], s: "q F4 A4 C5 E5 | w G5", bpm: 84, why: "4, 3, 4, 3. מגדל שמחליף גדולה וקטנה לאורך הסולם." },
        { kind: "label", key: "מגדל על מי♭", prompt: "כאן יש שתי גדולות ברצף.", ask: "step", palette: THREES, meter: [4, 4], s: "q Eb4 Gb4 Bb4 D5 | w F5", bpm: 84, why: "3, 4, 4, 3." },
      ],
    },
    {
      id: "tap",
      title: "לסמן",
      instructions: "הקישו על האקורדים המבוקשים.",
      items: [
        { kind: "tap", key: "ספטימה גדולה", prompt: "איפה יש אקורד מז׳ורי עם ספטימה גדולה?", find: { is: "M7" }, meter: [4, 4], s: "h F4+A4+C5+E5 G4+B4+D5+F5 | D4+F4+A4+C5 Bb4+D5+F5+A5 | C4+E4+G4+B4 E4+G4+B4+D5", bpm: 72, why: "על פה, על סי♭ ועל דו. בכולם 4, 3, 4." },
        { kind: "tap", key: "מוגדל", prompt: "ואיפה האקורד המוגדל?", find: { is: "A" }, meter: [4, 4], s: "h C4+E4+A4 C4+E4+G#4 | C4+F4+A4 C#4+F4+A4 | w C4+E4+G4", bpm: 72, why: "דו–מי–סול♯, ואחר כך דו♯–פה–לה. כל אחד מהם רחוק חצי טון משכנו." },
      ],
    },
    {
      id: "keys",
      title: "לבנות",
      instructions: "הצלילים האפורים נתונים.",
      items: [
        { kind: "keys", key: "4 למעלה, 3 למטה", prompt: "סול הוא הצליל הראשי. הוסיפו טרצה גדולה מעליו, ושתי טרצות קטנות מתחתיו, זו מתחת לזו.", given: "G4", range: ["C4", "D5"], want: [{ rule: "stack", semis: [3, 3, 4] }, { rule: "count", n: 4 }], model: "C#4 E4 G4 B4", why: "דו♯, מי, סול, סי. עם סול בבס זה הלב של האקורד האקוסטי." },
        { kind: "keys", key: "ערימת קווינטות", prompt: "המשיכו לבנות קווינטות זכות מעל פה, עד שיש חמישה צלילים.", given: "F3 C4", range: ["F3", "A5"], want: [{ rule: "stack", semis: [7, 7, 7, 7] }], model: "F3 C4 G4 D5 A5", why: "פה, דו, סול, רה, לה. אם מקפלים אותם לאוקטבה אחת יוצא פנטטוני." },
      ],
    },
    {
      id: "write",
      title: "לפתוח",
      instructions: "כתבו את הצלילים החסרים.",
      items: [
        { kind: "write", key: "שיר מאקורד אחד", prompt: "כתבו מנגינה רק מהצלילים סול, סי, רה, פה♯, בלי צליל שחוזר מיד. היא מסתיימת על הספטימה הגדולה.", open: ["s"], hints: { s: [0, 8] }, meter: [3, 4], s: "e G4 B4 D5 F#5 q D5 | B4 G4 D5 | h. F#5", b: "h. G2+D3 | G2+D3 | G2+D3", bpm: 92, want: [{ rule: "moves", semis: [3, 4, 5, 7, 8, 11, 12], voices: ["s"] }, { rule: "has", notes: "G B D F#", only: true, voices: ["s"] }], why: "כל קו בתוך אקורד אחד הוא גם קפיצות וגם רוגע." },
        { kind: "write", key: "קול עליון לפתוחים", prompt: "השלימו לכל אקורד את הטרצה הגדולה, כדי שיהיה מז׳ורי.", open: ["s"], hints: { s: [0] }, meter: [4, 4], s: "h E5 G5 | F#5 D5 | w E5", b: "h C3+G3 Eb3+Bb3 | D3+A3 Bb2+F3 | w C3+G3", bpm: 72, want: [{ rule: "kinds", are: ["M", "M", "M", "M", "M"] }], why: "קווינטה פתוחה בבס וטרצה גדולה הרבה מעליה, כמו בסדרת הצלילים העיליים." },
      ],
    },
    {
      id: "hunt",
      title: "קומה לא נכונה",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "ספטימות", prompt: "התוכנית: כל אקורד הוא מז׳ורי עם ספטימה גדולה.", want: [{ rule: "kinds", are: ["M7", "M7", "M7", "M7", "M7"] }], plant: "kinds", meter: [4, 4], s: "h C4+E4+G4+B4 D4+F#4+A4+C#5 | Eb4+G4+Bb4+Db5 D4+F#4+A4+C#5 | w C4+E4+G4+B4", bpm: 72, fix: { s: "h C4+E4+G4+B4 D4+F#4+A4+C#5 | Eb4+G4+Bb4+D5 D4+F#4+A4+C#5 | w C4+E4+G4+B4" }, why: "רה♭ הוא ספטימה קטנה. רה היה משאיר את האקורד פתוח." },
        { kind: "hunt", key: "טרצות", prompt: "התוכנית: עולים ויורדים רק בטרצות.", want: [{ rule: "moves", semis: [3, 4] }], plant: "moves", meter: [4, 4], s: "q D4 F#4 A4 C#5 | E5 C#5 A4 F#4 | w E4", bpm: 96, fix: { s: "q D4 F#4 A4 C#5 | E5 C#5 A4 F#4 | w D4" }, why: "מפה♯ למי יש רק 2. רה סוגר את המגדל במקום שבו התחיל." },
        { kind: "hunt", key: "קווינטות", prompt: "התוכנית: בכל אקורד הבס מחזיק קווינטה זכה, והכול מז׳ורי.", want: [{ rule: "kinds", are: ["M", "M", "M", "M"] }], plant: null, meter: [4, 4], s: "h F5 G5 | A5 F5", a: "h A4 B4 | C#5 A4", b: "h F3+C4 G3+D4 | A2+E3 F3+C4", bpm: 72, why: "פה, סול ולה, כולם מז׳וריים ופתוחים." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "בס", prompt: "אותם ארבעה צלילים, ובס אחר. איזה מהשניים נשמע רגוע?", scores: [{ meter: [4, 4], s: "w B4+D5+F#5 | B4+D5+F#5", b: "w D2+G#2 | D2+G#2", bpm: 60 }, { meter: [4, 4], s: "w B4+D5+F#5 | B4+D5+F#5", b: "w G#2+D3 | G#2+D3", bpm: 60 }], options: ["הראשון, עם רה בבס", "השני, עם סול♯ בבס"], answer: 0, is: [{ rule: "bass", notes: "D D" }], why: "עם רה זה אקורד אקוסטי. עם סול♯ זה אקורד חצי מוקטן, שרוצה להמשיך." },
        { kind: "quiz", key: "למיין", prompt: "איזו רשימה כולה פתוחה?", options: ["אקוסטי, קווינטות, מז׳ורי עם ספטימה גדולה", "אלפא, 1:2, פנטטוני", "אקוסטי, אלפא, קווינטות"], answer: 0, why: "אלפא, המודלים והפנטטוני שייכים לעולם הכרומטי." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "הלחינו פתיחה של שמונה תיבות, כולה אור.",
          steps: [
            "בחרו צליל בס והחזיקו אותו ארבע תיבות.",
            "בנו מעליו מגדל של טרצות, צליל אחד בכל תיבה.",
            "בתיבות 5 עד 8 כתבו מנגינה מצלילי המגדל.",
            "לפני הסוף הכניסו אקורד אלפא אחד. מה קורה לאור?",
          ],
        },
      ],
    },
  ],
};
