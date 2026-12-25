import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 1: the single line. Every line here was written for this
 *  workbook. Notes count from 0 in `hints`. */
export const CP01: CpWorkbook = {
  unit: 1,
  title: "כתיבת קאנטוס פירמוס",
  lede: "קו אחד, בלי ליווי ובלי מקצב. כל קו חוקי מתקבל, גם אם הוא שונה מהפתרון לדוגמה.",
  exercises: [
    {
      id: "ear",
      title: "מקשיבים לקו",
      instructions: "האזינו ובחרו. אפשר לשמוע כמה פעמים שרוצים.",
      items: [
        {
          kind: "line-ear", key: ["פה♯", "minor"], line: "F#4 D5 C#5 B4 C#5 A4 B4 A4 G#4 F#4",
          prompt: "איפה נמצא השיא?", options: ["בתחילת הקו", "באמצע", "לקראת הסוף"], answer: 0,
          why: "השיא הוא הצליל השני. קפיצת סקסטה מגיעה אליו, וכל השאר הוא ירידה מתונה ממנו.",
        },
        {
          kind: "line-ear", key: ["סול", "major"], line: "G4 A4 B4 G4 D5 C5 E5 D5 B4 A4 G4", scores: true,
          prompt: "איזה קו שמעתם?",
          options: ["G4 A4 C5 B4 D5 E5 C5 D5 B4 A4 G4", "G4 A4 B4 G4 D5 C5 E5 D5 B4 A4 G4", "G4 B4 A4 C5 D5 E5 C5 D5 B4 A4 G4"], answer: 1,
          why: "הסימן הבולט הוא קפיצת הקווינטה מסול לרה, ומיד אחריה צעד חזרה.",
        },
        {
          kind: "line-ear", key: ["סי", "minor"], line: "B4 A4 F#5 E5 D5 C#5 B4 C#5 A#4 B4",
          prompt: "איך הקו מגיע אל הצליל האחרון?", options: ["יורד אליו מ־{2}", "עולה אליו מ־{7}"], answer: 1,
          why: "לה♯ עולה חצי טון אל סי. במינור מגביהים את {7} כדי לקבל את המשיכה הזאת.",
        },
        {
          kind: "line-ear", key: ["מי♭", "major"], line: "Eb4 G4 F4 Bb4 Ab4 Bb4 G4 F4 Eb4", plant: "climax",
          prompt: "משהו בקו הזה לא עובד. מה?", options: ["צליל חוזר מיד", "השיא מופיע פעמיים", "הסיום בא אחרי קפיצה"], answer: 1,
          why: "סי♭ מגיע, הקו זז ממנו צעד, וסי♭ חוזר. בפעם השנייה הוא כבר לא יעד.",
        },
        {
          kind: "line-ear", key: ["מי", "minor"], line: "E4 G4 F#4 D4 B4 A4 G4 E4 D#4 E4", scores: true,
          prompt: "איזה קו שמעתם?",
          options: ["E4 G4 F#4 D4 B4 A4 G4 E4 D#4 E4", "E4 D4 B4 A4 G4 F#4 E4 F#4 D#4 E4", "E4 F#4 D4 A4 G4 D4 E4 C#4 D#4 E4"], answer: 0,
          why: "טרצה למעלה בהתחלה, ואחר כך קפיצת סקסטה מרה אל השיא, סי.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים קו",
      instructions: "הקישו על הצלילים שעליהם שואלים. הקשה נוספת מבטלת.",
      items: [
        {
          kind: "line-mark", key: ["רה", "major"], line: "D3 E3 F#3 D3 G3 F#3 A3 B3 G3 F#3 E3 D3", low: true, ask: "peak",
          prompt: "סמנו את השיא.", why: "סי הוא הצליל הגבוה ביותר, והוא מופיע פעם אחת.",
        },
        {
          kind: "line-mark", key: ["מי♭", "major"], line: "Eb4 F4 G4 Eb4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4", ask: "leaps",
          prompt: "סמנו כל צליל שהקו *קופץ* אליו.", why: "ארבע קפיצות: שלוש טרצות וקוורטה אחת. כל השאר צעדים.",
        },
        {
          kind: "line-mark", key: ["לה", "minor"], line: "A4 B4 C5 E5 D5 C5 A4 B4 G#4 A4", ask: "turns",
          prompt: "סמנו כל צליל שבו הקו מחליף כיוון.", why: "ארבע פניות. הראשונה היא השיא, והשאר קטנות ומגוונות את הירידה.",
        },
        {
          kind: "line-mark", key: ["דו", "major"], line: "C4 G4 F4 A4 G4 E4 F4 D4 E4 D4 C4", ask: "leaps",
          prompt: "סמנו כל צליל שהקו *קופץ* אליו.", why: "אחרי כל אחת מהקפיצות הקו פונה לכיוון ההפוך, בצעד.",
        },
      ],
    },
    {
      id: "bridge",
      title: "משלימים את הדרך",
      instructions: "ההתחלה, השיא והסוף מודפסים. כתבו את הצלילים שמחברים ביניהם.",
      items: [
        {
          kind: "line-write", key: ["פה", "major"], line: "F4 A4 G4 Bb4 C5 D5 Bb4 C5 A4 G4 F4", hints: [0, 5, 9, 10], want: { peak: "D5" },
          prompt: "עלו אל רה ורדו ממנו. שלבו צעדים עם שתיים או שלוש קפיצות.",
        },
        {
          kind: "line-write", key: ["דו", "minor"], line: "C4 D4 G4 F4 Eb4 Ab4 F4 Eb4 D4 C4", hints: [0, 5, 8, 9], want: { peak: "Ab4" },
          prompt: "השיא הוא לה♭. נסו לשלב בדרך אליו קפיצה גדולה אחת.",
        },
        {
          kind: "line-write", key: ["לה", "major"], line: "A2 B2 C#3 A2 E3 D3 F#3 E3 C#3 B2 A2", low: true, hints: [0, 6, 10], want: { peak: "F#3" },
          prompt: "במפתח פה. הפעם גם הצליל שלפני האחרון שלכם.",
        },
        {
          kind: "line-write", key: ["לה", "minor"], line: "A4 G4 A4 B4 E5 D5 C5 B4 G#4 A4", hints: [0, 4, 9], want: { peak: "E5", end: 7 },
          prompt: "השיא הוא מי, והסיום עולה דרך {7}.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה מפריע כאן?",
      instructions: "בכל קו שגיאה אחת לכל היותר. הקישו על המקום ובחרו מה קרה בו.",
      items: [
        {
          kind: "line-hunt", key: ["סול", "major"], line: "G4 A4 C5 B4 D5 E5 D5 C5 B4 G4", plant: "frame", fix: "G4 A4 C5 B4 D5 E5 D5 C5 A4 G4",
          why: "הקו קופץ טרצה אל הטוניקה ונעצר. לה במקום סי נותן כניסה בצעד.",
        },
        {
          kind: "line-hunt", key: ["פה", "major"], line: "F4 A4 G4 A4 C5 D5 C5 Bb4 E4 G4 F4", plant: "melodic", fix: "F4 A4 G4 A4 C5 D5 C5 Bb4 F4 G4 F4",
          why: "מסי♭ למי יש קווינטה מוקטנת. זו קפיצה דיסוננטית, וקשה לכוון אותה בשירה.",
        },
        {
          kind: "line-hunt", key: ["פה", "major"], line: "F4 G4 F4 C5 D5 Bb4 C5 A4 G4 F4", plant: "leap", fix: "F4 G4 F4 C5 Bb4 D5 C5 A4 G4 F4",
          why: "אחרי קפיצת קווינטה הקו ממשיך לעלות. צעד חזרה מתחיל למלא את החלל.",
        },
        {
          kind: "line-hunt", key: ["סי", "minor"], line: "B3 C#4 D4 B3 F#4 E4 G4 F#4 D4 C#4 B3", plant: null,
          why: "יש כאן קפיצת קווינטה, אבל היא מתאזנת מיד בצעד הפוך. הקו תקין.",
        },
        {
          kind: "line-hunt", key: ["מי", "minor"], line: "E4 G4 F#4 A4 B4 C5 A4 B4 G4 F#4 E4", plant: "outline", fix: "E4 G4 F#4 E4 C5 B4 A4 B4 G4 F#4 E4",
          why: "התנועה למעלה מתחילה בפה♯ ונגמרת בדו. שני הקצוות בולטים, וביניהם קווינטה מוקטנת.",
        },
        {
          kind: "line-hunt", key: ["סי♭", "major"], line: "Bb3 D4 F4 Eb4 G4 F4 D4 C4 Bb3", plant: "leaps", fix: "Bb3 D4 C4 D4 G4 F4 D4 C4 Bb3",
          why: "שתי טרצות ברצף באותו כיוון מפרקות אקורד. קאנטוס הוא קו, לא הרמוניה.",
        },
        {
          kind: "line-hunt", key: ["מי♭", "major"], line: "Eb4 F4 G4 Eb4 Bb4 Ab4 G4 Bb4 Ab4 F4 Eb4", plant: "climax", fix: "Eb4 F4 G4 Eb4 Bb4 Ab4 C5 Bb4 G4 F4 Eb4",
          why: "סי♭ הוא הצליל הגבוה ביותר, והוא מופיע פעמיים. כך אין רגע אחד שהכול מוביל אליו.",
        },
        {
          kind: "line-hunt", key: ["סול", "minor"], line: "G4 F4 D5 C5 Bb4 A4 G4 A4 F4 G4", plant: "frame", fix: "G4 F4 D5 C5 Bb4 A4 G4 A4 F#4 G4",
          why: "מפה לסול יש טון שלם, והסיום רפה. מלמטה נכנסים לטוניקה רק בחצי טון: פה♯.",
        },
      ],
    },
    {
      id: "repair",
      title: "מתקנים",
      instructions: "הקו כמעט טוב. שנו רק את הצלילים הפתוחים, עד שהכול עובד.",
      items: [
        {
          kind: "line-write", key: ["דו", "major"], start: "C4 E4 D4 G4 F4 G4 E4 D4 C4", line: "C4 E4 D4 G4 F4 D4 E4 D4 C4", hints: [0, 1, 2, 3, 4, 6, 7, 8],
          prompt: "השיא חוזר. צליל אחד פתוח.",
        },
        {
          kind: "line-write", key: ["מי♭", "major"], start: "Eb4 F4 Eb4 Bb4 C5 Ab4 Bb4 G4 F4 Eb4", line: "Eb4 F4 Eb4 Bb4 Ab4 C5 Bb4 G4 F4 Eb4", hints: [0, 1, 2, 3, 6, 7, 8, 9],
          prompt: "הקפיצה לא מתאזנת. שני צלילים פתוחים.",
        },
        {
          kind: "line-write", key: ["לה", "minor"], start: "A4 G4 E5 D5 C5 B4 A4 B4 G4 A4", line: "A4 G4 E5 D5 C5 B4 A4 B4 G#4 A4", hints: [0, 1, 2, 3, 4, 5, 6, 9],
          prompt: "הסיום לא משכנע. שני צלילים פתוחים, ויש יותר מפתרון אחד.",
        },
      ],
    },
    {
      id: "major",
      title: "קו שלם במז'ור",
      instructions: "הכול שלכם, גם האורך: משמונה עד שישה־עשר צלילים.",
      items: [
        {
          kind: "line-write", key: ["דו", "major"], line: "C4 D4 F4 E4 G4 F4 E4 D4 C4",
          prompt: "קו ראשון, קצר. התחילו מההתחלה, מהשיא ומהסוף, ורק אז חברו ביניהם.",
        },
        {
          kind: "line-write", key: ["סול", "major"], line: "G4 A4 B4 G4 C5 B4 D5 E5 D5 B4 A4 G4", want: { half: "second" }, len: [10, 16],
          prompt: "לפחות עשרה צלילים, והשיא בחצי השני.",
        },
        {
          kind: "line-write", key: ["מי♭", "major"], line: "Eb4 G4 F4 Ab4 G4 Eb4 F4 D4 Eb4", want: { end: 7 },
          prompt: "הפעם הסיום עולה: הצליל שלפני האחרון הוא {7}.",
        },
        {
          kind: "line-write", key: ["פה", "major"], line: "F3 G3 A3 F3 Bb3 A3 C4 D4 Bb3 A3 G3 F3", low: true, want: { peak: "D4" },
          prompt: "במפתח פה. השיא הוא רה, בדיוק פעם אחת.",
        },
      ],
    },
    {
      id: "minor",
      title: "קו שלם במינור",
      instructions: "המינור טבעי לכל אורך הקו. {7} מוגבה רק אם הוא הצליל שלפני האחרון.",
      items: [
        {
          kind: "line-write", key: ["מי", "minor"], line: "E4 F#4 G4 E4 B4 A4 C5 B4 G4 F#4 E4", want: { end: 2 },
          prompt: "סיימו בירידה, {2-1}.",
        },
        {
          kind: "line-write", key: ["סי", "minor"], line: "B4 A4 B4 C#5 F#5 E5 D5 C#5 A#4 B4", want: { end: 7 },
          prompt: "סיימו בעלייה, {7-1}. לה הופך כאן ללה♯.",
        },
        {
          kind: "line-write", key: ["סול", "minor"], line: "G4 Eb5 D5 C5 D5 Bb4 C5 Bb4 A4 G4", want: { half: "first" },
          prompt: "שיא מוקדם, בחצי הראשון, וירידה ארוכה שלא נעשית משעממת.",
        },
      ],
    },
    {
      id: "notebook",
      title: "למחברת",
      instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {
          kind: "open",
          prompt: "כתבו שלושה קאנטוסים שתרצו להשתמש בהם ביחידות הבאות.",
          steps: [
            "אחד במז'ור, אחד במינור, ואחד בסולם שאתם כמעט לא כותבים בו.",
            "בכל אחד השיא במקום אחר: מוקדם, באמצע, ומאוחר.",
            "שירו כל אחד בלי כלי. במקום שבו הקול מהסס, בדרך כלל יש מה לשפר.",
          ],
        },
      ],
    },
  ],
};
