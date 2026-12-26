import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 9: fourth species in three voices. All original. */
export const CP09: CpWorkbook = {
  unit: 9,
  title: "סוג רביעי בשלושה קולות",
  lede: "השהיה, ומתחתיה או מעליה עוד קול. כל פתרון חוקי מתקבל, גם אם הוא שונה מהפתרון לדוגמה.",
  exercises: [
    {
      id: "ear",
      title: "מי מתעכב?",
      instructions: "שלושה קולות זזים יחד, ואחד מהם מאחר.",
      items: [
        {
          kind: "ear", key: ["רה", "major"], starts: false, ends: false, voices: ["cf B4 C#5 D5", "1 G4 | F#4 | A4", "4 r B3 | B3 A3 | D3"],
          prompt: "איזה קול מתעכב?", options: ["העליון", "האמצעי", "התחתון"], answer: 2,
          why: "שני הקולות העליונים זזים בתחילת התיבה, והבס יורד מסי ללה באמצע שלה.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], starts: false, ends: false, voices: ["1 F4 | G4 | Bb4", "4 r F4 | F4 Eb4 | D4", "cf D3 Eb3 Bb2"],
          prompt: "איזה קול מתעכב?", options: ["העליון", "האמצעי", "התחתון"], answer: 1,
          why: "פה מתחיל באותו גובה כמו הסופרן, נשאר כשהוא עולה, ואז יורד למי♭.",
        },
        {
          kind: "ear", key: ["מי♭", "major"], starts: false, ends: false, voices: ["4 r Ab4 | Ab4 G4 | F4", "1 F4 | Bb3 | D4", "cf F3 Eb3 Bb3"], scores: [["4 r Ab4 | Ab4 G4 | F4", "1 F4 | Bb3 | D4", "cf F3 Eb3 Bb3"], ["4 r Ab4 | Ab4 G4 | F4", "1 F4 | C4 | D4", "cf F3 Eb3 Bb3"]],
          prompt: "באמצע הקטע, הפתרון הוא לאקורד יסודי או לסקסט־אקורד?", options: ["קטע 1: יסודי", "קטע 2: סקסט־אקורד"], answer: 0,
          why: "הקול האמצעי הוא סי♭, קווינטה מעל הבס. עם דו במקומו זה היה סקסט־אקורד.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], voices: ["4 r D5 | C5 Eb5 | Eb5 C5 | C5 Bb4 | Bb4 A4 | A4 G4 | G4 D4 | G4 A4 | Bb4", "1 F4 Eb4 G4 F4 C4 C4 D4 Eb4 F4", "cf Bb2 C3 Eb3 D3 F3 Eb3 D3 C3 Bb2"], plant: "resolution",
          prompt: "השהיה אחת לא נפתרת. באיזו תיבה?", options: ["תיבה 4", "תיבה 5", "תיבה 7"], answer: 2,
          why: "סול מעל רה קופץ לרה, ובמקום פתרון נשמעת אוקטבה ריקה.",
        },
      ],
    },
    {
      id: "types",
      title: "איזו קשת?",
      instructions: "לכל תו שנקשר אל הפעמה החזקה: איזו השהיה זאת, או קשת קונסוננטית.",
      items: [
        {
          kind: "label", key: ["רה", "minor"], voices: ["4 r F5 | F5 C5 | C5 D5 | E5 D5 | D5 A4 | A4 C5 | C5 Bb4 | Bb4 A4 | B4 C#5 | D5", "1 A4 A4 C5 Bb4 A4 F4 E4 F4 G4 F4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], ask: "tie", voice: 0,
          prompt: "הקול העליון. סופרים מהבס.", why: "שתי השהיות, שתיהן [4–3], בירידה לפני הסיום. שאר הקשתות קונסוננטיות, ומרובן הקו קופץ.",
        },
        {
          kind: "label", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "4 r D4 | D4 Eb4 | C4 F4 | F4 A4 | A4 G4 | F4 G4 | G4 F4 | F4 G4 | G4 F#4 | G4", "1 G3 G3 A3 F3 G3 Bb3 A3 Bb3 D4 G3"], ask: "tie", voice: 1,
          prompt: "הקול האמצעי.", why: "[9–8] בתיבה 5, [7–6] בתיבה 7 ו־[4–3] בתיבה 9. ה־[9–8] לא דלילה כאן, כי הסופרן מוסיף טרצה.",
        },
        {
          kind: "label", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "1 D4 F4 Eb4 F4 A4 G4 G4 A4 A4 Bb4", "4 r Bb3 | Bb3 A3 | G3 A3 | Bb3 D4 | D4 C4 | Bb3 G3 | G3 G4 | G4 F4 | F4 F3 | Bb3"], ask: "tie", voice: 2,
          prompt: "הבס. סופרים אל הקול שמתנגש איתו.", why: "בתיבה 2 הבס מתנגש עם הקול העליון, ובתיבה 8 עם האמצעי.",
        },
      ],
    },
    {
      id: "third",
      title: "הקול השלישי",
      instructions: "ההשהיה נתונה. כתבו לה קול שמשלים אקורד, ולא מקדים את צליל הפתרון.",
      items: [
        {
          kind: "write", key: ["פה", "major"], starts: false, ends: false, voices: ["4 r F5 | F5 E5 | D5", "1 C5 | Bb4 | A4", "cf A3 G3 F3"], open: [1],
          prompt: "קול אמצעי מתחת ל־[7–6].",
        },
        {
          kind: "write", key: ["לה", "major"], starts: false, ends: false, voices: ["1 B4 | G#4 | A4", "4 r E4 | E4 D4 | C#4", "cf G#3 B3 A3"], open: [0],
          prompt: "קול עליון מעל [4–3].",
        },
        {
          kind: "write", key: ["דו", "major"], starts: false, ends: false, voices: ["cf A4 B4 C5", "1 F4 | D4 | E4", "4 r A3 | A3 G3 | C3"], open: [1],
          prompt: "קול אמצעי, כשהבס הוא שמתעכב.",
        },
      ],
    },
    {
      id: "fill",
      title: "משלימים קשתות",
      instructions: "חלק מהתווים נתונים. שני תווים זהים משני צדי קו התיבה נקשרים מעצמם.",
      items: [
        {
          kind: "write", key: ["סול", "major"], voices: ["4 r G4 | F#4 A4 | A4 E4 | E4 D4 | D4 C4 | B3 C4 | D4 F#4 | F#4 G4 | G4 F#4 | G4", "1 D4 C4 A3 B3 A3 G3 B3 B3 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"], open: [0], hints: { 0: [1, 2, 3, 5, 10, 11, 12, 13, 15, 18] },
          prompt: "הקול העליון.",
        },
        {
          kind: "write", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "4 r D4 | D4 Eb4 | F4 A4 | A4 F4 | F4 Eb4 | D4 G4 | G4 F4 | F4 G4 | G4 F#4 | G4", "1 G3 G3 A3 F3 G3 Bb3 A3 Bb3 D4 G3"], open: [1], hints: { 1: [1, 3, 4, 5, 7, 10, 11, 15, 18] },
          prompt: "הקול האמצעי.",
        },
        {
          kind: "write", key: ["דו", "major"], voices: ["cf C5 D5 F5 E5 G5 F5 E5 D5 C5", "1 C5 G4 F4 A4 G4 C5 B4 B4 C5", "4 r C4 | C4 B3 | B3 A3 | A3 C4 | C4 B3 | B3 A3 | A3 G3 | G3 G4 | C4"], open: [2], hints: { 2: [1, 3, 5, 7, 9, 14, 15, 16] },
          prompt: "הבס. כמעט כולו השהיות.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. בדקו גם את הקולות שלא נקשרים.",
      items: [
        {
          kind: "hunt", key: ["רה", "minor"], voices: ["4 r F5 | F5 C5 | C5 D5 | E5 D5 | D5 A4 | A4 C5 | C5 Bb4 | Bb4 A4 | B4 C#5 | D5", "1 A4 A4 C5 Bb4 A4 F4 E4 A4 G4 F4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], plant: "doubled-resolution", fix: ["4 r F5 | F5 C5 | C5 D5 | E5 D5 | D5 A4 | A4 C5 | C5 Bb4 | Bb4 A4 | B4 C#5 | D5", "1 A4 A4 C5 Bb4 A4 F4 E4 F4 G4 F4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"],
          why: "בתיבה 8 הקול האמצעי כבר מנגן לה, הצליל שהסופרן עומד להגיע אליו. פה במקומו משאיר את לה לסופרן.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "4 r Bb3 | Bb3 Eb4 | Eb4 D4 | C4 F4 | Eb4 D4 | D4 F4 | F4 A4 | A4 G4 | G4 F#4 | G4", "1 G3 Eb3 F3 A3 G3 F3 A3 Bb3 D4 G3"], plant: "parallel-fifths", fix: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "4 r Bb3 | Bb3 Eb4 | Eb4 D4 | C4 D4 | Eb4 D4 | D4 F4 | F4 A4 | A4 G4 | G4 F#4 | G4", "1 G3 Eb3 F3 A3 G3 F3 A3 Bb3 D4 G3"],
          why: "פה–דו ואחריהן מי♭–סי♭ בין שני הקולות העליונים, במעבר לתיבה 5. רה במקום פה מתקן.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "1 D4 F4 Eb4 F4 A4 G4 G4 A4 A4 Bb4", "4 r Bb3 | Bb3 A3 | G3 C4 | C4 D4 | D4 C4 | Bb3 G3 | G3 G4 | G4 F4 | F4 F3 | Bb3"], plant: "resolution", fix: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "1 D4 F4 Eb4 F4 A4 G4 G4 A4 A4 Bb4", "4 r Bb3 | Bb3 A3 | G3 A3 | Bb3 D4 | D4 C4 | Bb3 G3 | G3 G4 | G4 F4 | F4 F3 | Bb3"],
          why: "דו נקשר אל תיבה 4, מתנגש עם פה, ואז עולה לרה. השהיה נפתרת רק למטה.",
        },
        {
          kind: "hunt", key: ["סול", "major"], voices: ["4 r B4 | A4 F#4 | F#4 E4 | E4 D4 | D4 C4 | B3 C4 | D4 B3 | B3 G4 | G4 F#4 | G4", "1 D4 C4 A3 B3 A3 G3 B3 B3 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"], plant: null,
          why: "שלוש השהיות, וכל אחת נפתרת בצעד אל צליל שעוד לא נשמע. הכול תקין.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 Eb5 D5 C5 Bb4", "1 D4 C4 G4 F4 A4 Bb4 A4 A4 Bb4", "4 r Bb3 | Bb3 A3 | G3 A3 | Bb3 D4 | D4 A3 | A3 G3 | G3 F3 | F3 F4 | Bb3"], plant: "doubled-leading-tone", fix: ["cf Bb4 C5 Eb5 D5 F5 Eb5 D5 C5 Bb4", "1 D4 C4 G4 F4 F4 Bb4 A4 A4 Bb4", "4 r Bb3 | Bb3 A3 | G3 A3 | Bb3 D4 | D4 A3 | A3 G3 | G3 F3 | F3 F4 | Bb3"],
          why: "בתיבה 5 לה נמצא גם באמצע וגם בבס. שני צלילים מובילים ירצו לעלות יחד לסי♭, וייווצרו אוקטבות.",
        },
        {
          kind: "hunt", key: ["רה", "major"], voices: ["4 r F#5 | E5 G5 | G5 E5 | F#5 D5 | D5 C#5 | C#5 B4 | B4 A4 | B4 C#5 | D5", "1 A4 G4 B4 A4 E4 E4 F#4 G4 A4", "cf D3 E3 G3 F#3 A3 G3 F#3 E3 D3"], plant: "parallel-octaves", fix: ["4 r F#5 | E5 G5 | G5 E5 | E5 D5 | D5 C#5 | C#5 B4 | B4 A4 | B4 C#5 | D5", "1 A4 G4 B4 A4 E4 E4 F#4 G4 A4", "cf D3 E3 G3 F#3 A3 G3 F#3 E3 D3"],
          why: "סול מעל סול בתיבה 3, ופה♯ מעל פה♯ בתיבה 4. אם קושרים את מי, הוא מתנגש עם פה♯ ונפתר לרה.",
        },
      ],
    },
    {
      id: "full",
      title: "תרגיל שלם",
      instructions: "כתבו את הקול הנקשר לאורך כל התרגיל.",
      items: [
        {
          kind: "write", key: ["דו", "major"], voices: ["4 r E5 | D5 F5 | F5 D5 | C5 B4 | B4 G4 | A4 D5 | D5 C5 | C5 B4 | C5", "1 G4 F4 A4 G4 D4 D4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], open: [0], ask: { suspension: 2 },
          prompt: "הקול העליון, עם לפחות שתי השהיות דיסוננטיות.",
        },
        {
          kind: "write", key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "4 r C4 | C4 D4 | E4 G4 | D4 E4 | F4 E4 | E4 G4 | G4 B4 | B4 A4 | A4 G#4 | A4", "1 A3 F3 G3 B3 A3 G3 B3 C4 E4 A3"], open: [1], ask: { suspension: 1 },
          prompt: "הקול האמצעי, עם לפחות השהיה דיסוננטית אחת.",
        },
        {
          kind: "write", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "1 D4 F4 Eb4 F4 A4 Bb4 Bb4 A4 A4 Bb4", "4 r Bb3 | Bb3 A3 | A3 G3 | F3 D4 | D4 F4 | F4 Eb4 | Eb4 G4 | G4 F4 | F4 F3 | Bb3"], open: [2], ask: { suspension: 2 },
          prompt: "הבס, עם לפחות שתי השהיות דיסוננטיות.",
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
          prompt: "קחו מהלך של ארבעה אקורדים שאתם אוהבים, והוסיפו לו השהיות.",
          steps: [
            "סמנו בכל קול את המקומות שבהם הוא יורד צעד בין אקורד לאקורד.",
            "בכל מקום כזה עכבו את הקול, ונגנו.",
            "בדקו שאף קול אחר לא מנגן כבר את צליל הפתרון.",
          ],
        },
      ],
    },
  ],
};
