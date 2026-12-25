import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 8: fourth species in two voices. All original. */
export const CP08: CpWorkbook = {
  unit: 8,
  title: "מין רביעי בשני קולות",
  lede: "תווים שנקשרים מעל קו התיבה. כל פתרון חוקי מתקבל, גם אם הוא שונה מהפתרון לדוגמה.",
  exercises: [
    {
      id: "ear",
      title: "מתח ופתרון",
      instructions: "האזינו לרגע שבו הקאנטוס זז והקול השני נשאר.",
      items: [
        {
          kind: "ear", key: ["דו", "major"], starts: false, ends: false, voices: ["4 r C5 | C5 B4 | A4", "cf E4 D4 C4"],
          prompt: "מה קורה כשהקאנטוס זז?", options: ["נוצר דיסוננס, והוא נפתר", "נוצר דיסוננס, והוא לא נפתר", "הכול נשאר קונסוננטי"], answer: 0,
          why: "דו נשאר מעל רה: ספטימה. צעד אחד מטה, והיא נפתרת לסקסטה.",
        },
        {
          kind: "ear", key: ["דו", "major"], starts: false, ends: false, voices: ["4 r A4 | A4 C5 | D5", "cf C4 F4 B3"],
          prompt: "ועכשיו?", options: ["נוצר דיסוננס, והוא נפתר", "נוצר דיסוננס, והוא לא נפתר", "הכול נשאר קונסוננטי"], answer: 2,
          why: "לה מעל פה היא טרצה. קשת קונסוננטית, ולכן מותר לקפוץ ממנה.",
        },
        {
          kind: "ear", key: ["דו", "major"], starts: false, ends: false, voices: ["4 r F4 | F4 E4 | D4", "cf D4 C4 B3"], scores: [["4 r C5 | C5 B4 | A4", "cf E4 D4 C4"], ["4 r F4 | F4 E4 | D4", "cf D4 C4 B3"]],
          prompt: "איזו השהיה שמעתם?", options: ["קטע 1", "קטע 2"], answer: 1,
          why: "[4–3]. הקולות קרובים, והפתרון הוא לטרצה. בקטע 1 הספטימה נפתרת לסקסטה.",
        },
        {
          kind: "ear", key: ["דו", "major"], voices: ["4 r C5 | C5 A4 | A4 B4 | C5 E5 | E5 B4 | B4 A4 | A4 G4 | A4 B4 | C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"], plant: "resolution",
          prompt: "השהיה אחת לא נפתרת. באיזו תיבה?", options: ["תיבה 2", "תיבה 5", "תיבה 7"], answer: 0,
          why: "דו מעל רה קופץ אל לה. הפתרון הנכון הוא צעד אל סי.",
        },
      ],
    },
    {
      id: "types",
      title: "איזו קשת?",
      instructions: "לכל תו שנקשר אל הפעמה החזקה: השהיה, ואם כן איזו, או קשת קונסוננטית.",
      items: [
        {
          kind: "label", key: ["מי♭", "major"], voices: ["4 r Eb5 | Eb5 D5 | D5 C5 | D5 G5 | G5 Bb5 | Bb5 Ab5 | Ab5 G5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"], ask: "tie", voice: 0,
          prompt: "הקול העליון.", why: "שלוש [7–6] ואחת [4–3]. משתי הקשתות הקונסוננטיות הקו קופץ, כי הן לא חייבות פתרון.",
        },
        {
          kind: "label", key: ["מי", "minor"], voices: ["cf E5 G5 F#5 A5 G5 B5 A5 G5 F#5 E5", "4 r E5 | C5 E5 | E5 D5 | D5 C5 | C5 B4 | B4 G4 | G4 F#4 | F#4 E4 | E4 D#4 | E4"], ask: "tie", voice: 1,
          prompt: "עכשיו הקול התחתון.", why: "אחת [2–3] ושלוש [9–10]. ביניהן קשתות קונסוננטיות, והקו יורד בלי מתח.",
        },
        {
          kind: "tap", key: ["רה", "major"], voices: ["4 r D5 | C#5 A4 | B4 C#5 | C#5 B4 | B4 A4 | A4 A5 | A5 G5 | G5 E5 | E5 D5 | D5 C#5 | D5", "cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4"], voice: 0, ask: "resolution",
          prompt: "הקישו על כל תו שבו השהיה נפתרת.", why: "חמש השהיות: בתיבות 4, 5, 7, 9 ו־10. כל אחת נפתרת בחצי השני של התיבה שלה.",
        },
      ],
    },
    {
      id: "fill",
      title: "משלימים קשתות",
      instructions: "חלק מהתווים נתונים. שני תווים זהים משני צדי קו התיבה נקשרים מעצמם.",
      items: [
        {
          kind: "write", key: ["רה", "minor"], voices: ["4 r D5 | D5 C5 | E5 G5 | G5 E5 | E5 D5 | D5 C5 | C5 Bb4 | C5 D5 | D5 C#5 | D5", "cf D4 F4 E4 G4 F4 A4 G4 F4 E4 D4"], open: [0], hints: { 0: [1, 3, 4, 5, 7, 11, 13, 14, 18] },
          prompt: "הקול העליון. השלימו הכנות ופתרונות.",
        },
        {
          kind: "write", key: ["סי♭", "major"], voices: ["cf Bb4 C5 Eb5 D5 F5 G5 Eb5 D5 C5 Bb4", "4 r Bb4 | Bb4 A4 | A4 G4 | F4 Eb4 | D4 F4 | Eb4 G4 | G4 C5 | C5 Bb4 | Bb4 A4 | Bb4"], open: [1], hints: { 1: [1, 6, 7, 8, 9, 10, 11, 18] },
          prompt: "הקול התחתון. בהתחלה ובסוף יש שרשרת.",
        },
      ],
    },
    {
      id: "break",
      title: "איפה לשבור",
      instructions: "כאן הקשת לא עובדת, או שהקו נתקע. שנו רק את התווים הפתוחים.",
      items: [
        {
          kind: "write", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "4 r G3 | G3 D4 | D4 C4 | C4 D4 | Eb4 G4 | G4 F4 | F4 A4 | A4 G4 | G4 F#4 | G4"], open: [1], hints: { 1: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] }, start: { 1: "4 r G3 | G3 D4 | D4 C4 | C4 F4 | F4 G4 | G4 F4 | F4 A4 | A4 G4 | G4 F#4 | G4" },
          prompt: "פה נקשר אל תיבה 5 ונהיה שם קוורטה שעולה.", remark: "ויתור על הקשת, צעד אחד, והקו ממשיך",
        },
        {
          kind: "write", key: ["מי♭", "major"], voices: ["4 r Eb5 | Eb5 D5 | D5 C5 | D5 G5 | G5 Bb5 | Bb5 Ab5 | Ab5 G5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"], open: [0], hints: { 0: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 18] }, start: { 0: "4 r Eb5 | Eb5 D5 | D5 C5 | D5 G5 | G5 Bb5 | Bb5 Ab5 | Ab5 G5 | G5 Bb4 | Bb4 D5 | Eb5" },
          prompt: "לפני הסיום סי♭ נקשר ולא נפתר.", remark: "שני צעדים אל הטוניקה, בלי קשת",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. בדקו כל קשת: הכנה, דיסוננס, פתרון.",
      items: [
        {
          kind: "hunt", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "4 r G3 | G3 D4 | D4 C4 | C4 D4 | Eb4 G4 | A4 F4 | F4 A4 | A4 G4 | G4 F#4 | G4"], plant: "dissonance", fix: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "4 r G3 | G3 D4 | D4 C4 | C4 D4 | Eb4 G4 | G4 F4 | F4 A4 | A4 G4 | G4 F#4 | G4"],
          why: "לה מול רה הוא דיסוננס על פעמה חזקה בלי הכנה. אם משאירים את סול, נשמעת קווינטה.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], voices: ["4 r Eb5 | Eb5 D5 | D5 C5 | D5 G5 | G5 Bb5 | Bb5 Ab5 | Ab5 F5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"], plant: "resolution", fix: ["4 r Eb5 | Eb5 D5 | D5 C5 | D5 G5 | G5 Bb5 | Bb5 Ab5 | Ab5 G5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"],
          why: "לה♭ מעל סי♭ קופץ אל פה. הפתרון הוא סול, צעד אחד למטה.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], voices: ["cf E5 G5 F#5 A5 G5 B5 A5 G5 F#5 E5", "4 r E5 | C5 E5 | E5 D5 | D5 C5 | C5 B4 | B4 G4 | A4 F#4 | F#4 E4 | E4 D#4 | E4"], plant: "parallel-octaves", fix: ["cf E5 G5 F#5 A5 G5 B5 A5 G5 F#5 E5", "4 r E5 | C5 E5 | E5 D5 | D5 C5 | C5 B4 | B4 G4 | G4 F#4 | F#4 E4 | E4 D#4 | E4"],
          why: "אוקטבות על הפעמות החזקות של תיבות 6 ו־7. אם קושרים את סול, הוא מתעכב ונפתר אל פה♯.",
        },
        {
          kind: "hunt", key: ["רה", "major"], voices: ["4 r D5 | C#5 A4 | B4 C#5 | C#5 B4 | B4 A4 | A4 A5 | A5 G5 | G5 E5 | E5 D5 | D5 C#5 | D5", "cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4"], plant: null,
          why: "כל השהיה מוכנה ונפתרת בצעד, וקפיצת האוקטבה יוצאת מקשת קונסוננטית. הכול תקין.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["4 r C5 | C5 B4 | A4 G4 | C5 E5 | E5 B4 | B4 A4 | A4 G4 | A4 B4 | C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"], plant: "dissonance", fix: ["4 r C5 | C5 B4 | A4 B4 | C5 E5 | E5 B4 | B4 A4 | A4 G4 | A4 B4 | C5", "cf C4 D4 F4 E4 G4 F4 E4 D4 C4"],
          why: "סול מול פה על הפעמה החלשה של תיבה 3. במין הרביעי הפעמה החלשה קונסוננטית.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], voices: ["4 r Eb5 | Eb5 D5 | D5 C5 | D5 G5 | F5 Bb5 | Bb5 Ab5 | Ab5 G5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"], plant: "parallel-fifths", fix: ["4 r Eb5 | Eb5 D5 | D5 C5 | D5 G5 | G5 Bb5 | Bb5 Ab5 | Ab5 G5 | G5 Bb4 | C5 D5 | Eb5", "cf Eb4 F4 Ab4 G4 Bb4 C5 Bb4 G4 F4 Eb4"],
          why: "רה מעל סול, ואז פה מעל סי♭: קווינטות על שתי פעמות חזקות. קשירת סול מוחקת אותן.",
        },
      ],
    },
    {
      id: "full",
      title: "תרגיל שלם",
      instructions: "כתבו קול שלם. קושרים בכל מקום שאפשר, ושוברים רק כשצריך.",
      items: [
        {
          kind: "write", key: ["לה", "minor"], voices: ["4 r A4 | A4 G4 | G4 B4 | B4 A4 | A4 G4 | G4 C5 | D5 B4 | B4 A4 | A4 G#4 | A4", "cf A3 C4 B3 D4 C4 E4 D4 C4 B3 A3"], open: [0], ask: { suspension: 2 },
          prompt: "מעל הקאנטוס, עם לפחות שתי השהיות דיסוננטיות.",
        },
        {
          kind: "write", key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "4 r F4 | F4 D4 | E4 C4 | Bb3 G3 | A3 C4 | C4 Bb3 | Bb3 A3 | A3 F3 | F3 E3 | F3"], open: [1], ask: { suspension: 2 },
          prompt: "מתחת לקאנטוס, עם לפחות שתי השהיות דיסוננטיות.",
        },
        {
          kind: "write", key: ["רה", "major"], voices: ["4 r D5 | C#5 A4 | B4 C#5 | C#5 B4 | A4 F#5 | F#5 A5 | A5 G5 | G5 E5 | E5 D5 | D5 C#5 | D5", "cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4"], open: [0], ask: { suspension: 3 },
          prompt: "מעל הקאנטוס, עם לפחות שלוש השהיות דיסוננטיות.",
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
          prompt: "חפשו שלוש השהיות ביצירה שאתם מנגנים.",
          steps: [
            "סמנו בכל אחת את ההכנה, הדיסוננס והפתרון.",
            "כתבו איזו השהיה זאת: [7–6], [4–3], [9–8], או [2–3] בבס.",
            "נגנו כל מקום פעם אחת עם הקשת ופעם אחת בלי העיכוב. מה השתנה?",
          ],
        },
      ],
    },
  ],
};
