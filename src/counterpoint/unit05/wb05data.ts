import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 5: second species in three voices. All original. */
export const CP05: CpWorkbook = {
  unit: 5,
  title: "סוג שני בשלושה קולות",
  lede: "קול אחד בחצאים, שניים בתווים שלמים. כל פתרון חוקי מתקבל, גם אם הוא שונה מהפתרון לדוגמה.",
  exercises: [
    {
      id: "ear",
      title: "מי זז?",
      instructions: "האזינו לכולם יחד, ואז לכל קול לבדו.",
      items: [
        {
          kind: "ear", key: ["מי♭", "major"], starts: false, ends: false, voices: ["1 Eb4 F4 G4", "2 G3 Bb3 | C4 F4 | D4", "1 Eb3 Ab3 Bb3"],
          prompt: "איזה קול זז פי שניים מהר?", options: ["העליון", "האמצעי", "התחתון"], answer: 1,
          why: "הסופרן והבס מחזיקים, והתנועה מגיעה מבפנים. לכן קשה יותר לשמוע אותה.",
        },
        {
          kind: "ear", key: ["פה", "major"], starts: false, ends: false, voices: ["2 C5 D5 | E5", "1 A4 Bb4", "cf F4 G4"],
          prompt: "מה קורה לאקורד באמצע התיבה הראשונה?", options: ["הוא מתחלף", "עובר דרכו דיסוננס", "נוסף לו צליל חסר"], answer: 0,
          why: "קווינטה עולה לסקסטה: פה מז'ור הופך לסקסט־אקורד של רה מינור.",
        },
        {
          kind: "ear", key: ["רה", "major"], starts: false, voices: ["cf E5 D5", "1 A4 A4", "2 A3 C#4 | D4"],
          scores: [["2 B4 C#5 | D5", "1 G4 F#4", "cf E3 D3"], ["1 C#5 D5", "2 E4 G4 | A4", "cf E3 D3"], ["cf E5 D5", "1 A4 A4", "2 A3 C#4 | D4"]],
          prompt: "איזה סיום שמעתם?", options: ["סיום 1", "סיום 2", "סיום 3"], answer: 2,
          why: "הבס הוא שזז, מלה אל דו♯, והסופרן יורד מי–רה.",
        },
        {
          kind: "ear", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "1 Bb3 Bb3 C4 A4 G4 F4 A4 G4 F#4 G4", "2 r G3 | Eb3 G3 | A3 G3 | F3 A3 | G3 Eb4 | Bb3 D4 | F4 A3 | Bb3 C4 | D4 D3 | G3"], plant: "parallel-octaves",
          prompt: "יש כאן אוקטבות מקבילות. בין אילו קולות?", options: ["העליון והתחתון", "האמצעי והתחתון", "העליון והאמצעי"], answer: 1,
          why: "לה–סול בשני הקולות יחד, מתיבה 4 לתיבה 5.",
        },
      ],
    },
    {
      id: "harmony",
      title: "מה עושה התו החלש לאקורד?",
      instructions: "השוו את שני חצאי התיבה. אותו אקורד: כל הצלילים של שני החצאים שייכים למשולש אחד.",
      items: [
        {
          kind: "label", key: ["לה", "major"], voices: ["2 r E4 | G#4 A4 | B4 D5 | A4 C#5 | B4 C#5 | D5 F#5 | C#5 B4 | A4 E4 | F#4 G#4 | A4", "1 C#4 D4 D4 E4 G#4 F#4 G#4 E4 D4 E4", "cf A2 B2 D3 C#3 E3 F#3 E3 C#3 B2 A2"], ask: "harmony", voice: 0,
          prompt: "סמנו כל תו חלש.", why: "קפיצה בדרך כלל נשארת באותו אקורד. צעד מביא דיסוננס או אקורד אחר.",
        },
        {
          kind: "label", key: ["מי♭", "major"], voices: ["cf Eb4 G4 F4 Ab4 Bb4 C5 Bb4 G4 F4 Eb4", "1 Eb4 D4 Bb3 C4 F4 G4 G4 Eb4 D4 Eb4", "2 r Eb3 | Bb2 C3 | D3 Bb3 | Ab3 C4 | D4 D3 | Eb3 F3 | G3 Eb3 | G3 Ab3 | Bb3 Bb2 | Eb3"], ask: "harmony", voice: 2,
          prompt: "הפעם הבס זז. סמנו כל תו חלש.", why: "הבס קופץ בתוך האקורד, וכשהוא זז בצעד הוא עובר.",
        },
        {
          kind: "tap", key: ["דו", "major"], voices: ["2 r C5 | G4 D5 | A4 B4 | C5 G4 | A4 B4 | C5 A4 | B4 A4 | G4 A4 | G4 F4 | E4", "cf C4 D4 E4 C4 F4 E4 G4 E4 D4 C4", "1 C3 B2 C3 E3 D3 A3 G3 C4 B3 C4"], voice: 0, ask: "dissonant",
          prompt: "הקישו על כל דיסוננס בקול הזז.", why: "שלושה, וכולם מול הבס: ספטימה, נונה וקווינטה מוקטנת. כל אחד מהם עובר בצעד.",
        },
      ],
    },
    {
      id: "move",
      title: "הקול הזז",
      instructions: "שני קולות נתונים. כתבו את השלישי בחצאים.",
      items: [
        {
          kind: "write", key: ["סול", "major"], voices: ["2 r G4 | F#4 G4 | A4 C5 | G4 F#4 | D4 F#4 | G4 C4 | D4 E4 | F#4 D4 | E4 F#4 | G4", "1 D4 C4 A3 B3 A3 G3 B3 B3 C4 D4", "cf G2 A2 C3 B2 D3 E3 D3 B2 A2 G2"], open: [0],
          prompt: "הסופרן זז.",
        },
        {
          kind: "write", key: ["מי♭", "major"], voices: ["cf Eb4 F4 G4 F4 Bb4 C5 Ab4 G4 F4 Eb4", "2 r Eb4 | C4 F4 | D4 Bb3 | C4 F4 | D4 Bb3 | Eb4 D4 | C4 F3 | G3 Ab3 | Bb3 Ab3 | G3", "1 Eb3 Ab3 Bb3 Ab3 G3 Eb3 F3 Bb2 D3 Eb3"], open: [1], hints: { 1: [1, 2, 9, 17, 18] },
          prompt: "האמצע זז. כמה צלילים כבר מודפסים.",
        },
        {
          kind: "write", key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "1 C4 C4 D4 B4 A4 G4 B4 A4 G#4 A4", "2 r A3 | E3 F3 | D3 G3 | D3 G3 | A3 F3 | E3 F3 | G3 B3 | C4 D4 | E4 E3 | A3"], open: [2],
          prompt: "הבס זז. חפשו קפיצות בתוך האקורד.",
        },
      ],
    },
    {
      id: "hold",
      title: "הקול המחזיק",
      instructions: "הקול הזז כבר כתוב. הוסיפו קול בתווים שלמים, שמתאים לשני חצאי התיבה.",
      items: [
        {
          kind: "write", key: ["רה", "minor"], voices: ["2 r D5 | C5 D5 | E5 G5 | D5 Bb4 | D5 E5 | F5 C5 | Bb4 C5 | D5 A4 | B4 C#5 | D5", "1 A4 A4 C5 Bb4 A4 F4 E4 F4 G4 F4", "cf D3 F3 E3 G3 F3 A3 G3 F3 E3 D3"], open: [1],
          prompt: "קול אמצעי.",
        },
        {
          kind: "write", key: ["רה", "major"], voices: ["2 r D5 | A4 E5 | B4 C#5 | D5 A4 | B4 C#5 | D5 B4 | C#5 B4 | A4 B4 | A4 G4 | F#4", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"], open: [2],
          prompt: "בס.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. בדקו כל זוג קולות.",
      items: [
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["1 Bb4 A4 C5 Bb4 A4 G4 F4 A4 Bb4", "2 r D4 | Eb4 F4 | G4 Eb4 | F4 Eb4 | C4 D4 | Eb4 G3 | A3 Bb3 | C4 Eb4 | F4", "cf Bb2 C3 Eb3 D3 F3 Eb3 D3 C3 Bb2"], plant: "dissonance", fix: ["1 Bb4 A4 C5 Bb4 A4 G4 F4 A4 Bb4", "2 r D4 | Eb4 F4 | G4 Eb4 | F4 D4 | C4 D4 | Eb4 G3 | A3 Bb3 | C4 Eb4 | F4", "cf Bb2 C3 Eb3 D3 F3 Eb3 D3 C3 Bb2"],
          why: "מי♭ באמצע התיבה הרביעית דיסוננטי מול הבס, והקו קופץ ממנו לדו. צליל עובר היה ממשיך לרה.",
        },
        {
          kind: "hunt", key: ["רה", "major"], voices: ["2 r A4 | C#5 E5 | B4 C#5 | D5 A4 | B4 C#5 | D5 B4 | C#5 B4 | A4 B4 | A4 G4 | F#4", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"], plant: "doubled-leading-tone", fix: ["2 r D5 | A4 E5 | B4 C#5 | D5 A4 | B4 C#5 | D5 B4 | C#5 B4 | A4 B4 | A4 G4 | F#4", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"],
          why: "דו♯ בבס ודו♯ בסופרן באותה פעמה חזקה. הצליל המוביל נשאר בקול אחד.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["2 r Bb4 | F4 C5 | G4 F4 | D4 F4 | G4 A4 | Bb4 C5 | D5 C5 | Bb4 G4 | F4 Eb4 | D4", "cf Bb3 C4 D4 Bb3 Eb4 D4 F4 D4 C4 Bb3", "1 Bb2 A2 Bb2 D3 C3 G3 F3 G3 A3 Bb3"], plant: null,
          why: "הדיסוננסים כולם עוברים בצעד, והקולות החיצוניים נקיים. הכול תקין.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "1 Bb3 Bb3 C4 A4 G4 F4 A4 G4 F#4 G4", "2 r G3 | Eb3 G3 | A3 G3 | F3 A3 | Bb3 Eb4 | Bb3 D4 | F4 A3 | Bb3 Eb4 | D4 D3 | G3"], plant: "parallel-fifths", fix: ["cf G4 Bb4 A4 C5 Bb4 D5 C5 Bb4 A4 G4", "1 Bb3 Bb3 C4 A4 G4 F4 A4 G4 F#4 G4", "2 r G3 | Eb3 G3 | A3 G3 | F3 A3 | Bb3 Eb4 | Bb3 D4 | F4 A3 | Bb3 C4 | D4 D3 | G3"],
          why: "מי♭–סי♭ ומיד רה–לה, בין הבס לסופרן. קווינטה בחלשה וקווינטה צמודה אחריה.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], voices: ["1 Eb5 D5 F5 Eb5 D5 C5 Bb4 D5 Eb5", "2 r G4 | Ab4 Bb4 | C5 Ab4 | Bb4 G4 | F4 G4 | Ab4 C4 | D4 G4 | F4 Ab4 | Bb4", "cf Eb3 F3 Ab3 G3 Bb3 Ab3 G3 F3 Eb3"], plant: "parallel-octaves", fix: ["1 Eb5 D5 F5 Eb5 D5 C5 Bb4 D5 Eb5", "2 r G4 | Ab4 Bb4 | C5 Ab4 | Bb4 G4 | F4 G4 | Ab4 C4 | D4 Eb4 | F4 Ab4 | Bb4", "cf Eb3 F3 Ab3 G3 Bb3 Ab3 G3 F3 Eb3"],
          why: "סול–פה באמצע ובבס יחד. גם קול פנימי לא מקבל רשות לאוקטבות צמודות.",
        },
        {
          kind: "hunt", key: ["רה", "major"], voices: ["2 r D5 | A4 E5 | B4 C#5 | D5 A4 | B4 C#5 | D5 B4 | C#5 B4 | A4 B4 | A4 G4 | F#4", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 B2 F#3 E3 B3 A3 D4 C#4 D4"], plant: "direct", fix: ["2 r D5 | A4 E5 | B4 C#5 | D5 A4 | B4 C#5 | D5 B4 | C#5 B4 | A4 B4 | A4 G4 | F#4", "cf D4 E4 F#4 D4 G4 F#4 A4 F#4 E4 D4", "1 D3 C#3 D3 F#3 E3 B3 A3 D4 C#4 D4"],
          why: "מי–סי בסופרן ודו♯–סי בבס, שניהם יורדים אל אוקטבה. אלה הקולות החיצוניים, ואין מה שיסתיר.",
        },
      ],
    },
    {
      id: "full",
      title: "תרגיל שלם",
      instructions: "קאנטוס נתון, ושני קולות שלכם: אחד בחצאים ואחד בתווים שלמים.",
      items: [
        {
          kind: "write", key: ["דו", "major"], voices: ["2 r E5 | D5 B4 | A4 F4 | G4 F4 | E4 G4 | A4 B4 | C5 G4 | A4 B4 | C5", "1 G4 F4 D4 C4 B3 C4 E4 F4 G4", "cf C3 D3 F3 E3 G3 F3 E3 D3 C3"], open: [0, 1],
          prompt: "הקאנטוס בבס, והסופרן זז.",
        },
        {
          kind: "write", key: ["לה", "minor"], voices: ["cf A4 C5 B4 D5 C5 E5 D5 C5 B4 A4", "2 r E4 | A4 F4 | D4 B4 | G4 F4 | E4 F4 | G4 A4 | B4 A4 | G4 E4 | F#4 G#4 | A4", "1 A3 F3 G3 B3 C4 C4 D4 E4 D4 A3"], open: [1, 2],
          prompt: "הקאנטוס למעלה, והאמצע זז. התחילו מהבס.",
        },
        {
          kind: "write", key: ["סי♭", "major"], voices: ["1 D4 F4 G4 Bb4 C5 Bb4 A4 Bb4 F4 F4", "cf Bb3 C4 D4 Bb3 Eb4 D4 F4 D4 C4 Bb3", "2 r Bb3 | A3 F3 | Bb3 A3 | G3 F3 | Eb3 F3 | G3 Bb2 | D3 C3 | Bb2 Bb3 | A3 A2 | Bb2"], open: [0, 2],
          prompt: "הקאנטוס באמצע, והבס זז.",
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
          prompt: "קחו תרגיל בשלושה קולות מיחידה 3, והזיזו בו קול אחד.",
          steps: [
            "פעם אחת את הסופרן, פעם את האמצע ופעם את הבס. השאירו את הפעמות החזקות כמו שהן.",
            "סמנו איפה התו החלש מחליף את האקורד ואיפה הוא רק עובר.",
            "הקליטו או נגנו את שלוש הגרסאות. באיזו מהן התנועה הכי ברורה?",
          ],
        },
      ],
    },
  ],
};
