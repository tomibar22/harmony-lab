import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 6: third species in two voices. All original. */
export const CP06: CpWorkbook = {
  unit: 6,
  title: "סוג שלישי בשני קולות",
  lede: "ארבעה תווים מול כל תו של הקאנטוס. כל פתרון חוקי מתקבל, גם אם הוא שונה מהפתרון לדוגמה.",
  exercises: [
    {
      id: "ear",
      title: "ארבעה תווים בתיבה",
      instructions: "האזינו כמה פעמים. נסו לשיר את הקו הזז.",
      items: [
        {
          kind: "ear", key: ["רה", "major"], starts: false, ends: false, voices: ["3 D5 C#5 D5 E5 | F#5", "cf B3 D4"],
          prompt: "מה עושה הקו מיד אחרי הצליל הראשון?", options: ["צעד הצידה וחזרה", "ממשיך בסולם", "קופץ"], answer: 0,
          why: "רה–דו♯–רה. דו♯ הוא שכן, ורק אחריו מתחילה העלייה.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], starts: false, ends: false, voices: ["3 Bb4 A4 F4 G4 | A4", "cf Bb3 F3"],
          prompt: "איזו תבנית שמעתם?", options: ["שכן כפול", "קמביאטה", "סולם"], answer: 1,
          why: "צעד מטה, קפיצת טרצה לאותו כיוון, ושני צעדים חזרה.",
        },
        {
          kind: "ear", key: ["דו", "major"], starts: false, ends: false, voices: ["3 C5 D5 B4 C5 | B4 A4 B4 C5 | D5 E5 C5 D5 | C5", "cf C4 D4 F4 E4"],
          prompt: "אילו צלילים נמצאים על הפעמות החזקות?", options: ["דו, סי, רה, דו", "דו, רה, סי, דו", "דו, לה, מי, דו"], answer: 0,
          why: "כל תיבה מקיפה את הצליל הראשון שלה, ולכן הוא זה שנשאר באוזן.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], voices: ["3 r Bb4 F4 Eb4 | F4 G4 A4 Bb4 | C5 D5 Eb5 F5 | G5 F5 Eb5 Bb4 | Eb5 C5 D5 C5 | Bb4 A4 G4 F4 | Eb4 F4 G4 A4 | Bb4", "cf Bb3 D4 C4 Eb4 F4 D4 C4 Bb3"], plant: "dissonance",
          prompt: "באחת התיבות יש דיסוננס על הפעמה החזקה. באיזו?", options: ["תיבה 3", "תיבה 5", "תיבה 7"], answer: 1,
          why: "מי♭ מול פה היא ספטימה. הפעמה החזקה נשארת קונסוננטית גם כאן.",
        },
      ],
    },
    {
      id: "roles",
      title: "מה תפקיד הדיסוננס?",
      instructions: "הסתכלו מאיפה הקו מגיע אל הדיסוננס, ולאן הוא ממשיך.",
      items: [
        {
          kind: "label", key: ["לה", "major"], voices: ["3 r A4 B4 A4 | G#4 A4 B4 C#5 | D5 B4 D5 E5 | D5 C#5 A4 B4 | C#5 B4 G#4 F#4 | E4 F#4 D4 E4 | D4 E4 F#4 G#4 | A4", "cf A3 C#4 B3 D4 E4 C#4 B3 A3"], ask: "role", voice: 0,
          prompt: "סמנו כל תו דיסוננטי: מה הוא?", why: "כל הסוגים נמצאים כאן: עוברים, שכנים, קמביאטה בתיבה 4 ושכן כפול בתיבה 6.",
        },
        {
          kind: "label", key: ["סול", "major"], voices: ["cf G4 A4 C5 B4 D5 E5 C5 B4 A4 G4", "3 r G3 A3 B3 | F#3 E3 F#3 G3 | A3 B3 C4 D4 | E4 F#4 E4 D4 | F#4 G4 F#4 D4 | C4 D4 E4 F#4 | E4 C4 B3 A3 | G3 F#3 G3 B3 | C4 A3 G3 F#3 | G3"], ask: "role", voice: 1,
          prompt: "הפעם הבס זז.", why: "שכן אחד בכל אחת מתיבות 2, 4, 6 ו־8. כל השאר עוברים.",
        },
        {
          kind: "tap", key: ["דו", "major"], voices: ["3 r G5 F5 E5 | C5 B4 A4 G4 | A4 D5 E5 D5 | C5 B4 A4 B4 | C5 E5 F5 G5 | B5 A5 G5 F5 | E5 D5 C5 B4 | C5 F5 G5 A5 | G5 E5 F5 G5 | F5 D5 C5 B4 | C5", "cf C4 E4 D4 F4 E4 G4 A4 F4 E4 D4 C4"], voice: 0, ask: "dissonant",
          prompt: "הקישו על כל דיסוננס.", why: "שני שכנים, בתיבות 3 ו־7, וכל השאר עוברים.",
        },
      ],
    },
    {
      id: "fill",
      title: "משלד לקו",
      instructions: "חלק מהקו כבר כתוב. השלימו את השאר.",
      items: [
        {
          kind: "write", key: ["דו", "major"], voices: ["3 r C5 D5 C5 | B4 C5 D5 E5 | F5 D5 F5 G5 | F5 E5 C5 D5 | E5 D5 B4 A4 | G4 A4 F4 G4 | F4 G4 A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"], open: [0], hints: { 0: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 17, 18, 19, 20, 24, 25, 26, 27, 28] },
          prompt: "חסרות שתי תיבות. באחת כתבו קמביאטה, ובשנייה שכן כפול.", ask: { cambiata: 1, double: 1 },
        },
        {
          kind: "write", key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "3 r F3 G3 A3 | C4 D4 F4 C4 | Bb3 G3 A3 Bb3 | D4 E4 F4 G4 | F4 E4 D4 C4 | Bb3 C4 D4 E4 | F4 G4 F4 E4 | F4 D4 C4 A3 | Bb3 C4 D4 E4 | F4"], open: [1], hints: { 1: [1, 2, 3, 4, 8, 9, 10, 11, 12, 16, 17, 18, 19, 20, 24, 25, 26, 27, 28, 32, 36] },
          prompt: "השלימו את התיבות החסרות. חפשו דרך חלקה אל הפעמה החזקה הבאה.",
        },
        {
          kind: "write", key: ["דו", "major"], voices: ["3 r C5 D5 E5 | B4 D5 C5 B4 | D5 E5 D5 F5 | C5 B4 D5 C5 | B4 A4 B4 D5 | A4 G4 B4 A4 | G4 A4 B4 C5 | B4 C5 A4 B4 | C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"], open: [0], hints: { 0: [1, 4, 8, 12, 16, 20, 24, 28, 32] },
          prompt: "רק השלד נתון. בנו ממנו קו שלם.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. שימו לב במיוחד לסוף כל תיבה.",
      items: [
        {
          kind: "hunt", key: ["רה", "major"], voices: ["3 r D5 A4 G4 | A4 B4 C#5 D5 | E5 F#5 G5 A5 | B5 A5 G5 D5 | C#5 B4 F#5 E5 | D5 C#5 B4 A4 | G4 A4 B4 C#5 | D5", "cf D4 F#4 E4 G4 A4 F#4 E4 D4"], plant: "dissonance", fix: ["3 r D5 A4 G4 | A4 B4 C#5 D5 | E5 F#5 G5 A5 | B5 A5 G5 D5 | C#5 E5 F#5 E5 | D5 C#5 B4 A4 | G4 A4 B4 C#5 | D5", "cf D4 F#4 E4 G4 A4 F#4 E4 D4"],
          why: "סי מול לה נכנס בצעד, אבל יוצא בקפיצת קווינטה. זה לא עובר, לא שכן ולא קמביאטה.",
        },
        {
          kind: "hunt", key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "3 r F3 G3 A3 | C4 D4 F4 C4 | Bb3 G3 A3 Bb3 | D4 E4 F4 G4 | F4 E4 D4 C4 | Bb3 C4 D4 G4 | F4 G4 F4 E4 | F4 D4 C4 A3 | Bb3 C4 D4 E4 | F4"], plant: "parallel-fifths", fix: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "3 r F3 G3 A3 | C4 D4 F4 C4 | Bb3 G3 A3 Bb3 | D4 E4 F4 G4 | F4 E4 D4 C4 | Bb3 C4 D4 E4 | F4 G4 F4 E4 | F4 D4 C4 A3 | Bb3 C4 D4 E4 | F4"],
          why: "סול–רה בסוף תיבה 6, ומיד פה–דו. הרבע הרביעי צמוד לפעמה החזקה שאחריו.",
        },
        {
          kind: "hunt", key: ["רה", "major"], voices: ["3 r A5 G5 F#5 | D5 C#5 B4 A4 | B4 E5 F#5 E5 | D5 C#5 B4 C#5 | D5 F#5 G5 A5 | C#6 B5 A5 G5 | F#5 E5 D5 C#5 | D5 G5 A5 B5 | A5 F#5 G5 A5 | G5 E5 D5 C#5 | D5", "cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4"], plant: null,
          why: "כל הדיסוננסים עוברים או חוזרים בצעד, ואין מקבילות. הכול תקין.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], voices: ["3 r E4 G4 A4 | B4 C5 D5 B4 | A4 B4 A4 G4 | A4 E4 D4 C4 | B3 D4 E4 F#4 | G4 F#4 E4 D4 | C4 B3 D4 C4 | B3 C4 D4 E4 | D#4 C#4 E4 D#4 | E4", "cf E3 G3 F#3 A3 G3 B3 A3 G3 F#3 E3"], plant: "direct", fix: ["3 r E4 G4 A4 | B4 C5 D5 B4 | A4 B4 A4 G4 | F#4 E4 D4 C4 | B3 D4 E4 F#4 | G4 F#4 E4 D4 | C4 B3 D4 C4 | B3 C4 D4 E4 | D#4 C#4 E4 D#4 | E4", "cf E3 G3 F#3 A3 G3 B3 A3 G3 F#3 E3"],
          why: "סול–לה עולה יחד עם פה♯–לה, אל אוקטבה. עם פה♯ הקו יורד כשהבס עולה.",
        },
        {
          kind: "hunt", key: ["לה", "major"], voices: ["3 r A4 E4 D4 | E4 F#4 G#4 A4 | B4 C#5 D5 E5 | F#5 E5 D5 A4 | G#4 B4 E5 B4 | A4 G#4 F#4 E4 | D4 E4 F#4 G#4 | A4", "cf A3 C#4 B3 D4 E4 C#4 B3 A3"], plant: "leaps", fix: ["3 r A4 E4 D4 | E4 F#4 G#4 A4 | B4 C#5 D5 E5 | F#5 E5 D5 A4 | G#4 B4 C#5 B4 | A4 G#4 F#4 E4 | D4 E4 F#4 G#4 | A4", "cf A3 C#4 B3 D4 E4 C#4 B3 A3"],
          why: "סול♯–סי–מי הן שתי קפיצות רצופות למעלה. אחרי הטרצה מספיק צעד אחד.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["cf C5 D5 F5 E5 G5 A5 F5 E5 D5 C5", "3 r C4 D4 E4 | B3 A3 B3 F4 | D4 E4 F4 G4 | A4 B4 A4 G4 | B4 C5 B4 G4 | F4 G4 A4 B4 | A4 F4 E4 D4 | C4 B3 C4 E4 | F4 D4 C4 B3 | C4"], plant: "melodic", fix: ["cf C5 D5 F5 E5 G5 A5 F5 E5 D5 C5", "3 r C4 D4 E4 | B3 A3 B3 C4 | D4 E4 F4 G4 | A4 B4 A4 G4 | B4 C5 B4 G4 | F4 G4 A4 B4 | A4 F4 E4 D4 | C4 B3 C4 E4 | F4 D4 C4 B3 | C4"],
          why: "סי–פה היא קווינטה מוקטנת. קשה לשיר אותה, ואין אחריה צעד חזרה אל מי.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["3 r C5 D5 C5 | B4 C5 D5 E5 | F5 D5 F5 G5 | F5 E5 C5 F5 | E5 D5 B4 A4 | G4 A4 F4 G4 | F4 G4 A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"], plant: "dissonance", fix: ["3 r C5 D5 C5 | B4 C5 D5 E5 | F5 D5 F5 G5 | F5 E5 C5 D5 | E5 D5 B4 A4 | G4 A4 F4 G4 | F4 G4 A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"],
          why: "בתיבה 4 מתחילה קמביאטה, והיא לא נסגרת. אחרי דו צריך לעלות בצעדים: רה, מי.",
        },
      ],
    },
    {
      id: "full",
      title: "תרגיל שלם",
      instructions: "כתבו קול שלם בסוג שלישי. התחילו מהסוף ומהשלד.",
      items: [
        {
          kind: "write", key: ["סול", "major"], voices: ["3 r G4 F#4 E4 | D4 F#4 G4 B4 | C5 D5 E5 D5 | C5 A4 G4 A4 | B4 C5 D5 E5 | F#5 E5 D5 A4 | G4 F#4 E4 G4 | E4 F#4 G4 A4 | G4 F#4 E4 D4 | E4 F#4 E4 F#4 | G4", "cf G3 B3 A3 C4 B3 D4 E4 C4 B3 A3 G3"], open: [0],
          prompt: "מעל הקאנטוס.",
        },
        {
          kind: "write", key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "3 r A3 G3 F3 | A3 B3 C4 D4 | E4 F4 G4 A4 | G4 F4 D4 C4 | A3 B3 C4 D4 | C4 B3 A3 C4 | D4 C4 B3 G3 | A3 B3 C4 D4 | E4 F#4 E4 G#4 | A4"], open: [1],
          prompt: "מתחת לקאנטוס, במינור.",
        },
        {
          kind: "write", key: ["רה", "minor"], voices: ["3 r D5 F5 G5 | A5 Bb5 C6 A5 | G5 A5 G5 F5 | E5 D5 C5 Bb4 | A4 C5 D5 E5 | F5 G5 A5 F5 | E5 D5 C5 D5 | F5 G5 F5 A5 | G5 E5 D5 C#5 | D5", "cf D4 F4 E4 G4 F4 A4 G4 F4 E4 D4"], open: [0],
          prompt: "מעל הקאנטוס, עם שיא בחצי הראשון.", ask: { half: "first" },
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
          prompt: "קחו מנגינה מהירה שאתם מנגנים, ארבע עד שמונה תיבות, וצמצמו אותה לשלד.",
          steps: [
            "סמנו בכל תיבה את הצליל שהיא מקיפה. לרוב הוא על הפעמה החזקה, אבל לא תמיד.",
            "נגנו רק את הצלילים שסימנתם. האם נשאר קו שאפשר לשיר?",
            "חפשו בתווים שביניהם שכן כפול או קמביאטה.",
          ],
        },
      ],
    },
  ],
};
