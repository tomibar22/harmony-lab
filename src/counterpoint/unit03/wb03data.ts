import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 3: first species in three voices. All original. */
export const CP03: CpWorkbook = {
  unit: 3,
  title: "סוג ראשון בשלושה קולות",
  lede: "שלושה קווים, ובכל תיבה אקורד. כל פתרון חוקי מתקבל, גם אם הוא שונה מהפתרון לדוגמה.",
  exercises: [
    {
      id: "ear",
      title: "מקשיבים לאקורדים",
      instructions: "האזינו לכולם יחד, ואז לכל קול לבדו.",
      items: [
        {
          kind: "ear", key: ["מי♭", "major"], starts: false, ends: false, voices: ["1 Eb5 F5 Eb5", "1 G4 Bb4 Bb4", "cf C4 Bb3 G3"], plant: "incomplete",
          prompt: "באחד האקורדים אין טרצה. באיזה?", options: ["בראשון", "בשני", "בשלישי"], answer: 1,
          why: "באמצע נשמעים רק סי♭ ופה. קווינטה חלולה, בלי הצבע של הטרצה.",
        },
        {
          kind: "ear", key: ["פה", "major"], starts: false, ends: false, voices: ["1 A4 G4 F4", "1 E4 D4 C4", "cf C4 Bb3 A3"],
          prompt: "איזו תנועה שומעים כאן?", options: ["שלושה סקסט־אקורדים מקבילים", "שלושה משולשים מקבילים", "הבס עולה והאחרים יורדים"], answer: 0,
          why: "כל הקולות יורדים יחד בצעדים, והסקסטה למעלה. משולשים מקבילים היו יוצרים קווינטות.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], starts: false, voices: ["1 G4 A4 Bb4", "1 Eb4 Eb4 D4", "cf Eb3 C3 Bb2"],
          scores: [["1 G4 A4 Bb4", "1 Eb4 Eb4 D4", "cf Eb3 C3 Bb2"], ["cf D5 C5 Bb4", "1 F4 F4 D4", "1 Bb3 A3 Bb3"]],
          prompt: "איזה סיום שמעתם?", options: ["סיום 1", "סיום 2"], answer: 0,
          why: "הבס יורד דו–סי♭, והסופרן עולה לה–סי♭. בסיום השני זה בדיוק הפוך.",
        },
        {
          kind: "ear", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "1 Bb3 Bb3 C4 A4 G4 G4 F4 G4 F#4 G4", "1 G3 G3 A3 F3 G3 Bb3 A3 Bb3 D4 G3"], plant: "parallel-fifths",
          prompt: "יש כאן קווינטות מקבילות. בין אילו קולות?", options: ["העליון והאמצעי", "העליון והתחתון", "האמצעי והתחתון"], answer: 0,
          why: "סול–רה ואחריה פה–דו, שתיהן בין שני הקולות העליונים. בשלושה קולות בודקים כל זוג לבדו.",
        },
      ],
    },
    {
      id: "chords",
      title: "איזה אקורד זה?",
      instructions: "5/3 הוא משולש במצב יסוד, 6/3 הוא סקסט־אקורד. חסר: אקורד שאין בו שלושה צלילים שונים.",
      items: [
        {
          kind: "label", key: ["דו", "major"], voices: ["1 C5 B4 D5 C5 B4 A4 G4 B4 C5", "1 G4 F4 A4 G4 D4 D4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], ask: "chord", voice: 2,
          prompt: "סמנו כל אקורד.", why: "הדרך עשויה בעיקר מסקסט־אקורדים. יש בה משולש מלא אחד, על סול, ואקורד חסר אחד.",
        },
        {
          kind: "label", key: ["רה", "major"], voices: ["1 F#4 A4 B4 A4 C#5 D5 C#5 B4 A4 F#4", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"], ask: "chord", voice: 2,
          prompt: "הקאנטוס באמצע. סמנו כל אקורד.", why: "המשולש המלא היחיד עומד על סי, מיד אחרי הקפיצה הגדולה של הבס. כמעט כל השאר סקסט־אקורדים.",
        },
        {
          kind: "tap", key: ["פה", "major"], voices: ["cf F4 A4 G4 Bb4 C5 D5 C5 A4 G4 F4", "1 F4 E4 C4 D4 G4 A4 A4 F4 E4 F4", "1 F3 C3 E3 D3 E3 F3 A3 A3 C4 F3"], voice: 2, ask: "incomplete",
          prompt: "הקישו על כל אקורד חסר.", why: "בפתיחה ובסיום זה טבעי. בשלושת האמצעיים נשארת טרצה או סקסטה מעל הבס, ולכן הצליל לא ריק.",
        },
      ],
    },
    {
      id: "third",
      title: "קול שלישי",
      instructions: "שני קולות נתונים. כתבו את השלישי, כך שהאקורדים יתמלאו והקו יישאר קו.",
      items: [
        {
          kind: "write", key: ["סול", "major"], voices: ["1 D4 F#4 E4 B4 A4 G4 A4 G4 F#4 G4", "1 B3 C4 C4 D4 F#4 E4 F#4 D4 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"], open: [1],
          prompt: "כתבו את הקול האמצעי.",
        },
        {
          kind: "write", key: ["דו", "major"], voices: ["1 C5 B4 A4 B4 G4 D5 C5 B4 C5", "1 E4 D4 C4 G4 E4 F4 G4 F4 E4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], open: [0],
          prompt: "כתבו את הקול העליון. הוא חיצוני, ולכן בולט יותר.",
        },
        {
          kind: "write", key: ["סי♭", "major"], voices: ["1 D4 F4 G4 F4 G4 A4 A4 G4 F4 D4", "cf Bb3 C4 D4 Bb3 Eb4 D4 F4 D4 C4 Bb3", "1 Bb2 A2 Bb2 D3 C3 F3 D3 Bb3 A3 Bb3"], open: [2],
          prompt: "כתבו את הבס. הוא קובע איזה אקורד יישמע בכל תיבה.",
        },
        {
          kind: "write", key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "1 C4 C4 D4 B4 A4 G4 B4 A4 G#4 A4", "1 A3 A3 B3 G3 A3 C4 B3 C4 E4 A3"], open: [1], hints: { 1: [0, 3, 9] },
          prompt: "קול אמצעי במינור. כמה צלילים כבר מודפסים.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. בדקו כל זוג קולות.",
      items: [
        {
          kind: "hunt", key: ["דו", "major"], voices: ["1 E4 B4 A4 C5 D5 C5 B4 C5 G4 G4", "cf C4 D4 E4 C4 F4 E4 G4 E4 D4 C4", "1 C3 B2 C3 E3 D3 A3 G3 A3 B3 C4"], plant: "doubled-leading-tone", fix: ["1 E4 G4 A4 C5 D5 C5 B4 C5 G4 G4", "cf C4 D4 E4 C4 F4 E4 G4 E4 D4 C4", "1 C3 B2 C3 E3 D3 A3 G3 A3 B3 C4"],
          why: "סי נמצא גם בסופרן וגם בבס. סול למעלה משלים את האקורד, והצליל המוביל נשאר בקול אחד.",
        },
        {
          kind: "hunt", key: ["רה", "minor"], voices: ["1 D5 C5 C5 G4 F4 F4 G4 A4 G4 F4", "1 A4 A4 G4 E4 D4 C4 Bb3 A3 C#4 D4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], plant: "parallel-octaves", fix: ["1 D5 C5 C5 G4 A4 F4 G4 A4 G4 F4", "1 A4 A4 G4 E4 D4 C4 Bb3 A3 C#4 D4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"],
          why: "הסופרן והבס יורדים יחד סול–פה, באוקטבות. לה בסופרן מחזיר תנועה נגדית.",
        },
        {
          kind: "hunt", key: ["לה", "major"], voices: ["1 A4 G#4 B4 A4 G#4 F#4 G#4 A4 G#4 A4", "1 E4 D4 F#4 C#4 B3 A3 C#4 C#4 D4 E4", "cf A2 B2 D3 C#3 E3 F#3 E3 C#3 B2 A2"], plant: "direct", fix: ["1 A4 G#4 B4 A4 G#4 F#4 G#4 A4 G#4 A4", "1 E4 D4 B3 C#4 B3 A3 C#4 C#4 D4 E4", "cf A2 B2 D3 C#3 E3 F#3 E3 C#3 B2 A2"],
          why: "הקול האמצעי והבס יורדים יחד אל אוקטבה על דו♯, וגם הסופרן יורד. אף קול לא מסתיר את זה.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["1 E4 G4 A4 C5 D5 C5 B4 A4 G4 G4", "cf C4 D4 E4 C4 F4 E4 G4 E4 D4 C4", "1 C3 B2 C3 E3 D3 A3 G3 C4 B3 C4"], plant: null,
          why: "יש כאן קוורטות בין הקולות העליונים, אבל אף אחת לא מול הבס. הכול תקין.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "1 Bb3 Bb3 C4 A4 G4 F4 D4 G4 F#4 G4", "1 G3 G3 A3 F3 G3 Bb3 A3 Bb3 D4 G3"], plant: "dissonance", fix: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "1 Bb3 Bb3 C4 A4 G4 F4 A4 G4 F#4 G4", "1 G3 G3 A3 F3 G3 Bb3 A3 Bb3 D4 G3"],
          why: "רה באמצע יוצר קוורטה מול לה שבבס. קוורטה מותרת רק בין שני הקולות העליונים.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["1 C5 B4 A4 B4 D5 D5 C5 B4 C5", "1 G4 F4 F4 G4 B4 D4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], plant: "parallel-fifths", fix: ["1 C5 B4 A4 E5 D5 D5 C5 B4 C5", "1 G4 F4 F4 G4 B4 D4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"],
          why: "מי–סי ואחריה סול–רה, בין הסופרן לבס. קל לפספס כי הקול האמצעי ממלא את האקורד.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["1 Bb4 A4 C5 Bb4 A4 G4 A4 F4 G4 Bb4", "1 F4 Eb4 C4 D4 C4 Bb3 D4 D4 Eb4 F4", "cf Bb2 C3 Eb3 D3 F3 G3 F3 D3 C3 Bb2"], plant: "frame", fix: ["1 Bb4 A4 C5 Bb4 A4 G4 A4 Bb4 A4 Bb4", "1 F4 Eb4 C4 D4 C4 Bb3 D4 D4 Eb4 F4", "cf Bb2 C3 Eb3 D3 F3 G3 F3 D3 C3 Bb2"],
          why: "הצליל המוביל, לה, חסר לפני הסיום. בלעדיו האקורד לא מבקש להגיע לטוניקה.",
        },
      ],
    },
    {
      id: "ends",
      title: "סוגרים",
      instructions: "כתבו שני קולות לסיום קצר.",
      items: [
        {
          kind: "write", key: ["רה", "major"], starts: false, voices: ["1 B4 C#5 D5", "1 G4 G4 F#4", "cf G3 E3 D3"], open: [0, 1],
          prompt: "הקאנטוס בבס. לפני הסיום צריך להישמע אקורד מלא עם {7} ועם {2}.",
        },
        {
          kind: "write", key: ["סול", "major"], starts: false, voices: ["cf B4 A4 G4", "1 D4 D4 B3", "1 G3 F#3 G3"], open: [1, 2],
          prompt: "הקאנטוס למעלה, והבס שלכם. יש יותר מדרך אחת.",
        },
        {
          kind: "write", key: ["סי", "minor"], starts: false, voices: ["1 B4 A#4 B4", "cf D4 C#4 B3", "1 B2 F#3 B2"], open: [0, 2],
          prompt: "הקאנטוס באמצע, במינור. נסו בס שקופץ {5-1}.",
        },
      ],
    },
    {
      id: "full",
      title: "תרגיל שלם",
      instructions: "קאנטוס נתון, ושני קולות שלכם. התחילו מהקולות החיצוניים.",
      items: [
        {
          kind: "write", key: ["רה", "major"], voices: ["1 F#4 A4 B4 B4 E5 F#5 E5 B4 A4 F#4", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 G3 G3 A3 C#4 D4 C#4 D4"], open: [0, 2],
          prompt: "הקאנטוס באמצע.",
        },
        {
          kind: "write", key: ["רה", "minor"], voices: ["1 D5 C5 E5 D5 D5 C5 Bb4 A4 C#5 D5", "1 A4 A4 C5 Bb4 A4 F4 E4 F4 G4 F4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], open: [0, 1],
          prompt: "הקאנטוס בבס, במינור.",
        },
        {
          kind: "write", key: ["מי♭", "major"], voices: ["cf Eb4 F4 G4 F4 Bb4 C5 Ab4 G4 F4 Eb4", "1 Bb3 C4 D4 C4 D4 Eb4 C4 D4 Bb3 Bb3", "1 Eb3 Ab3 Bb3 Ab3 G3 Eb3 F3 Bb2 D3 Eb3"], open: [1, 2],
          prompt: "הקאנטוס למעלה.",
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
          prompt: "קחו תרגיל בשני קולות מיחידה 2, והוסיפו לו קול שלישי.",
          steps: [
            "פעם אחת קול פנימי, ופעם אחת בס חדש.",
            "בכל גרסה סמנו את האקורדים. אם יש שני אקורדים חסרים ברצף, חפשו פתרון אחר.",
            "נגנו שני קולות ושירו את השלישי. החליפו עד ששרתם את כולם.",
          ],
        },
      ],
    },
  ],
};
