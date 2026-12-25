import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 7: third species in three voices, and three notes to one. All original. */
export const CP07: CpWorkbook = {
  unit: 7,
  title: "סוג שלישי בשלושה קולות",
  lede: "קול אחד ברבעים, שניים בתווים שלמים. בהמשך גם שלושה תווים מול אחד. כל פתרון חוקי מתקבל.",
  exercises: [
    {
      id: "ear",
      title: "מי זז, וכמה",
      instructions: "האזינו לכל הקולות, ואז רק לקול הזז.",
      items: [
        {
          kind: "ear", key: ["פה", "major"], starts: false, ends: false, voices: ["cf G4 A4 G4 C5", "3 D4 C4 Bb3 D4 | E4 A4 G4 F4 | D4 E4 F4 G4 | A4", "1 Bb3 C4 Bb3 A3"],
          prompt: "איזה קול נע ברבעים?", options: ["העליון", "האמצעי", "הבס"], answer: 1,
          why: "שני הקולות החיצוניים מחזיקים תווים שלמים, והתנועה ביניהם.",
        },
        {
          kind: "ear", key: ["מי♭", "major"], starts: false, ends: false, voices: ["3 Eb5 D5 Bb4 C5 | D5", "1 G4 F4", "cf Eb3 Bb3"],
          prompt: "מה עושה הסופרן?", options: ["שכן כפול", "קמביאטה", "סולם יורד"], answer: 1,
          why: "צעד מטה, קפיצת טרצה מטה, ושני צעדים חזרה למעלה.",
        },
        {
          kind: "ear", key: ["לה", "major"], voices: ["3t r C#5 A4 | G#4 F#4 E4 | D4 F#4 G#4 | A4 B4 A4 | G#4 E4 D4 | C#4 D4 C#4 | E4 F#4 G#4 | A4 B4 A4 | G#4 F#4 G#4 | A4", "1 E4 D4 B3 C#4 B3 A3 C#4 C#4 D4 E4", "cf A2 B2 D3 C#3 E3 F#3 E3 C#3 B2 A2"],
          prompt: "כמה תווים יש בקול הזז מול כל תו של הבס?", options: ["שניים", "שלושה", "ארבעה"], answer: 1,
          why: "משקל של שלושה רבעים. בכל תיבה פעמה חזקה אחת ושתיים חלשות.",
        },
        {
          kind: "ear", key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "3 r C4 E4 D4 | C4 F4 G4 F4 | D4 E4 F4 E4 | D4 C4 B3 D4 | E4 F4 G4 F4 | E4 D4 E4 F4 | G4 F4 E4 D4 | E4 B4 G4 A4 | G4 E4 F#4 G#4 | A4", "1 A3 F3 G3 B3 A3 G3 B3 C4 E4 A3"], plant: "dissonance",
          prompt: "באחת התיבות הקול האמצעי קופץ אל דיסוננס. באיזו?", options: ["תיבה 3", "תיבה 6", "תיבה 8"], answer: 2,
          why: "מי קופץ קווינטה אל סי, שמתנגש עם דו בשני הקולות האחרים.",
        },
      ],
    },
    {
      id: "roles",
      title: "מה תפקיד הדיסוננס?",
      instructions: "דיסוננס נבדק מול שני הקולות האחרים. מספיק שהוא מתנגש עם אחד מהם.",
      items: [
        {
          kind: "label", key: ["רה", "major"], voices: ["3 r D5 A4 G4 | A4 B4 G4 A4 | B4 A4 B4 C#5 | D5 E5 C#5 D5 | E5 C#5 B4 C#5 | D5 E5 F#5 G5 | F#5 E5 D5 C#5 | B4 A4 G4 F#4 | A4 E4 F#4 G4 | F#4", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"], ask: "role", voice: 0,
          prompt: "סמנו כל תו דיסוננטי.", why: "שני שכנים כפולים, בתיבות 2 ו־4. בשאר התיבות שכנים רגילים ועוברים.",
        },
        {
          kind: "label", key: ["סול", "major"], voices: ["cf G4 B4 A4 C5 D5 E5 D5 B4 A4 G4", "1 G4 F#4 D4 E4 A4 B4 B4 G4 F#4 G4", "3 r G3 F#3 E3 | D3 E3 D3 C3 | D3 F#3 G3 F#3 | E3 C3 D3 E3 | D3 C3 D3 E3 | G3 F#3 E3 F#3 | G3 A3 G3 F#3 | G3 A3 B3 C4 | D4 E4 C4 D4 | G3"], ask: "role", voice: 2,
          prompt: "הפעם הבס זז.", why: "בסוף תיבה 5 קמביאטה עולה: רה, מי, קפיצה לסול, וחזרה. בתיבה 9 שכן כפול.",
        },
      ],
    },
    {
      id: "fill",
      title: "משלימים תיבות",
      instructions: "כמה תיבות בקול הזז ריקות. הסתכלו לאן צריך להגיע.",
      items: [
        {
          kind: "write", key: ["דו", "major"], voices: ["3 r E5 D5 C5 | B4 A4 B4 C5 | D5 E5 F5 D5 | C5 E5 D5 C5 | B4 C5 D5 B4 | A4 G4 B4 A4 | G4 E4 F4 G4 | A4 B4 C5 B4 | C5", "1 G4 F4 A4 G4 D4 D4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], open: [0], hints: { 0: [1, 2, 3, 4, 8, 9, 10, 11, 12, 16, 17, 18, 19, 20, 24, 28, 32] },
          prompt: "הסופרן זז.",
        },
        {
          kind: "write", key: ["מי♭", "major"], voices: ["cf Eb4 F4 G4 F4 Bb4 C5 Ab4 G4 F4 Eb4", "3 r Eb4 C4 D4 | C4 Bb3 Ab3 C4 | D4 Bb3 C4 D4 | C4 D4 Eb4 F4 | G4 F4 Eb4 F4 | G4 Ab4 G4 Eb4 | D4 C4 Bb3 Ab3 | Bb3 G3 F3 G3 | Bb3 C4 Bb3 Ab3 | G3", "1 Eb3 Ab3 Bb3 Ab3 G3 Eb3 F3 Bb2 D3 Eb3"], open: [1], hints: { 1: [1, 2, 3, 4, 5, 6, 7, 8, 12, 16, 17, 18, 19, 20, 24, 28, 29, 30, 31, 32, 36] },
          prompt: "האמצע זז.",
        },
        {
          kind: "write", key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "1 F4 E4 C4 D4 G4 A4 A4 F4 E4 F4", "3 r F3 E3 D3 | C3 Bb2 C3 Bb2 | C3 C4 Bb3 A3 | G3 F3 E3 D3 | E3 F3 D3 E3 | F3 E3 F3 G3 | A3 G3 F3 E3 | F3 G3 A3 Bb3 | C4 D4 Bb3 C4 | F3"], open: [2], hints: { 2: [1, 4, 5, 6, 7, 8, 12, 16, 17, 18, 19, 20, 24, 25, 26, 27, 28, 32, 36] },
          prompt: "הבס זז.",
        },
      ],
    },
    {
      id: "three",
      title: "שלושה מול אחד",
      instructions: "משקל של שלושה רבעים. הרבע הראשון קונסוננטי, והשניים אחריו עוברים, שכנים או צלילי אקורד.",
      items: [
        {
          kind: "write", key: ["דו", "major"], voices: ["3t r C5 A4 | G4 F4 E4 | A4 B4 C5 | D5 E5 F5 | E5 B4 A4 | G4 F4 E4 | F4 A4 B4 | C5", "cf C4 E4 D4 F4 G4 E4 D4 C4"], open: [0], hints: { 0: [1, 3, 6, 9, 12, 15, 18, 21] },
          prompt: "שני קולות. תחילת כל תיבה נתונה.",
        },
        {
          kind: "write", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "3t r G4 F4 | Eb4 D4 Eb4 | F4 D4 C4 | A3 G3 A3 | Bb3 D4 Eb4 | F4 Eb4 D4 | F4 G4 A4 | G4 D4 C4 | D4 E4 F#4 | G4"], open: [1],
          prompt: "קול שלם מתחת לקאנטוס.",
        },
        {
          kind: "write", key: ["סי♭", "major"], voices: ["3t r D4 Eb4 | F4 G4 F4 | G4 Bb4 C5 | Bb4 A4 Bb4 | C5 D5 C5 | Bb4 A4 G4 | A4 Bb4 C5 | G4 F4 Eb4 | F4 G4 F4 | D4", "cf Bb3 C4 D4 Bb3 Eb4 D4 F4 D4 C4 Bb3", "1 Bb2 A2 Bb2 D3 C3 G3 F3 G3 A3 Bb3"], open: [0],
          prompt: "שלושה קולות. כתבו את הסופרן.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. בדקו כל זוג קולות.",
      items: [
        {
          kind: "hunt", key: ["סי", "minor"], voices: ["cf B4 D5 C#5 E5 D5 F#5 E5 D5 C#5 B4", "3 r D4 F#4 E4 | D4 G4 A4 G4 | A4 F#4 G4 F#4 | E4 D4 C#4 E4 | F#4 G4 A4 G4 | F#4 E4 F#4 G4 | A4 G4 F#4 E4 | F#4 G4 A4 B4 | A4 F#4 G#4 A#4 | B4", "1 B3 G3 A3 C#4 B3 A3 C#4 D4 F#4 B3"], plant: "parallel-octaves", fix: ["cf B4 D5 C#5 E5 D5 F#5 E5 D5 C#5 B4", "3 r D4 F#4 E4 | D4 G4 A4 G4 | E4 F#4 G4 F#4 | E4 D4 C#4 E4 | F#4 G4 A4 G4 | F#4 E4 F#4 G4 | A4 G4 F#4 E4 | F#4 G4 A4 B4 | A4 F#4 G#4 A#4 | B4", "1 B3 G3 A3 C#4 B3 A3 C#4 D4 F#4 B3"],
          why: "האמצע והבס עולים יחד מסול ללה. רבע רביעי ופעמה חזקה הם תווים צמודים.",
        },
        {
          kind: "hunt", key: ["רה", "major"], voices: ["cf D4 E4 F#4 E4 A4 B4 G4 F#4 E4 D4", "3 r F#3 D4 C#4 | B3 A3 G3 B3 | C#4 F#4 E4 D4 | B3 C#4 D4 E4 | F#4 E4 D4 E4 | F#4 G4 F#4 D4 | C#4 B3 A3 G3 | A3 G3 A3 B3 | A3 E3 F#3 G3 | A3", "1 D3 G3 A3 G3 F#3 D3 E3 A2 C#3 D3"], plant: "parallel-fifths", fix: ["cf D4 E4 F#4 E4 A4 B4 G4 F#4 E4 D4", "3 r F#3 D4 C#4 | B3 A3 G3 B3 | C#4 F#4 E4 D4 | B3 C#4 D4 E4 | F#4 E4 D4 E4 | F#4 G4 F#4 D4 | C#4 B3 A3 G3 | A3 G3 F#3 G3 | A3 E3 F#3 G3 | A3", "1 D3 G3 A3 G3 F#3 D3 E3 A2 C#3 D3"],
          why: "סי–פה♯ ומיד לה–מי, בין שני הקולות העליונים. הבס לא קשור לעניין.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["3t r D5 Bb4 | A4 G4 F4 | Eb4 G4 A4 | Bb4 G4 Bb4 | A4 F4 Eb4 | D4 Eb4 D4 | F4 G4 A4 | Bb4 C5 Bb4 | A4 G4 A4 | Bb4", "1 F4 Eb4 C4 D4 C4 Bb3 D4 D4 Eb4 F4", "cf Bb2 C3 Eb3 D3 F3 G3 F3 D3 C3 Bb2"], plant: "dissonance", fix: ["3t r D5 Bb4 | A4 G4 F4 | Eb4 G4 A4 | Bb4 C5 Bb4 | A4 F4 Eb4 | D4 Eb4 D4 | F4 G4 A4 | Bb4 C5 Bb4 | A4 G4 A4 | Bb4", "1 F4 Eb4 C4 D4 C4 Bb3 D4 D4 Eb4 F4", "cf Bb2 C3 Eb3 D3 F3 G3 F3 D3 C3 Bb2"],
          why: "סול הוא קוורטה מעל רה שבבס, והקו קופץ אליו וממנו. דו במקומו הוא שכן.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], voices: ["cf Eb4 G4 F4 Ab4 Bb4 C5 Bb4 G4 F4 Eb4", "1 Eb4 D4 Bb3 C4 F4 G4 G4 Eb4 D4 Eb4", "3 r Eb3 D3 C3 | Bb2 C3 Bb2 Ab2 | Bb2 D3 Eb3 D3 | C3 Ab2 Bb2 C3 | Bb2 Ab2 Bb2 C3 | Eb3 D3 C3 D3 | Eb3 F3 Eb3 D3 | Eb3 F3 G3 Ab3 | Bb3 C4 Ab3 Bb3 | Eb3"], plant: null,
          why: "הבס נע כמעט כולו בצעדים, וכל הדיסוננסים מוסברים. הכול תקין.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["3 r C5 G4 E4 | G4 A4 F4 G4 | A4 G4 A4 B4 | C5 D5 B4 C5 | D5 B4 A4 B4 | C5 D5 E5 F5 | E5 D5 C5 B4 | A4 G4 F4 E4 | G4 D4 E4 F4 | E4", "cf C4 D4 E4 C4 F4 E4 G4 E4 D4 C4", "1 C3 B2 C3 E3 D3 A3 G3 C4 B3 C4"], plant: "leaps", fix: ["3 r C5 G4 F4 | G4 A4 F4 G4 | A4 G4 A4 B4 | C5 D5 B4 C5 | D5 B4 A4 B4 | C5 D5 E5 F5 | E5 D5 C5 B4 | A4 G4 F4 E4 | G4 D4 E4 F4 | E4", "cf C4 D4 E4 C4 F4 E4 G4 E4 D4 C4", "1 C3 B2 C3 E3 D3 A3 G3 C4 B3 C4"],
          why: "דו–סול–מי: שתי קפיצות מטה ברצף כבר בתיבה הראשונה.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], voices: ["3 r Eb5 Bb4 Ab4 | Bb4 C5 Ab4 Bb4 | C5 Bb4 C5 D5 | Eb5 F5 D5 Eb5 | F5 D5 C5 D5 | Eb5 F5 G5 Ab5 | G5 F5 Eb5 D5 | C5 Bb4 Ab4 G4 | D5 F4 G4 Ab4 | G4", "cf Eb4 F4 G4 Eb4 Ab4 G4 Bb4 G4 F4 Eb4", "1 Eb3 D3 Eb3 G3 F3 C4 Bb3 Eb4 D4 Eb4"], plant: "doubled-leading-tone", fix: ["3 r Eb5 Bb4 Ab4 | Bb4 C5 Ab4 Bb4 | C5 Bb4 C5 D5 | Eb5 F5 D5 Eb5 | F5 D5 C5 D5 | Eb5 F5 G5 Ab5 | G5 F5 Eb5 D5 | C5 Bb4 Ab4 G4 | Bb4 F4 G4 Ab4 | G4", "cf Eb4 F4 G4 Eb4 Ab4 G4 Bb4 G4 F4 Eb4", "1 Eb3 D3 Eb3 G3 F3 C4 Bb3 Eb4 D4 Eb4"],
          why: "רה כבר בבס של התיבה שלפני האחרונה. הסופרן לא צריך לחזור עליו.",
        },
      ],
    },
    {
      id: "full",
      title: "תרגיל שלם",
      instructions: "קאנטוס נתון, ושני קולות שלכם. קודם שלד של שלושה קולות בתווים שלמים, ואז את התנועה.",
      items: [
        {
          kind: "write", key: ["סול", "major"], voices: ["3 r B4 G4 F#4 | E4 D4 C4 D4 | E4 A4 B4 C5 | G4 F#4 A4 G4 | F#4 E4 D4 C4 | B3 C4 B3 E4 | F#4 E4 D4 C4 | D4 C4 B3 D4 | E4 F#4 G4 F#4 | G4", "1 D4 C4 A3 B3 A3 G3 B3 B3 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"], open: [0, 1],
          prompt: "הקאנטוס בבס, והסופרן ברבעים.",
        },
        {
          kind: "write", key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "3 r C4 E4 D4 | C4 F4 G4 F4 | D4 E4 F4 E4 | D4 C4 B3 D4 | E4 F4 G4 F4 | E4 D4 E4 F4 | G4 F4 E4 D4 | E4 F4 G4 A4 | G4 E4 F#4 G#4 | A4", "1 A3 F3 G3 B3 A3 G3 B3 C4 E4 A3"], open: [1, 2],
          prompt: "הקאנטוס למעלה, והאמצע ברבעים.",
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
          prompt: "קחו תרגיל שכתבתם ביחידה 3 בתווים שלמים, והזיזו בו קול אחד ברבעים.",
          steps: [
            "בחרו את הקול שיש לו הכי הרבה מקום מסביב.",
            "השאירו את הצלילים שלו על הפעמות החזקות, ומלאו ביניהם.",
            "עכשיו כתבו את אותו קול פעם נוספת בשלושה רבעים. איזה תו ירד, ומה זה עשה לקו?",
          ],
        },
      ],
    },
  ],
};
