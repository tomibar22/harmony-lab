import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 2: first species in two voices. All the lines were
 *  written for this workbook. Voices run from top to bottom. */
export const CP02: CpWorkbook = {
  unit: 2,
  title: "סוג ראשון בשני קולות",
  lede: "תו מול תו, רק קונסוננסים. כל פתרון חוקי מתקבל, גם אם הוא שונה מהפתרון לדוגמה.",
  exercises: [
    {
      id: "ear",
      title: "מקשיבים לשני קולות",
      instructions: "האזינו לכל קול לבדו, ואז לשניהם יחד.",
      items: [
        {
          kind: "ear", key: ["פה", "major"], starts: false, ends: false, voices: ["1 C5 Bb4 A4 G4", "cf F4 G4 F4 E4"],
          prompt: "איך הקולות זזים בצעד הראשון?", options: ["בתנועה נגדית", "בתנועה מקבילה", "קול אחד מחזיק"], answer: 0,
          why: "העליון יורד והתחתון עולה. הקווינטה נסגרת לטרצה.",
        },
        {
          kind: "ear", key: ["פה", "major"], starts: false, ends: false, voices: ["1 A4 G4 F4 G4", "cf F4 E4 D4 Bb3"],
          prompt: "מתי הקולות מפסיקים לזוז במקביל?", options: ["במעבר השני", "במעבר השלישי", "הם מקבילים עד הסוף"], answer: 1,
          why: "שלוש טרצות ברצף, ואז העליון עולה והתחתון יורד אל סקסטה.",
        },
        {
          kind: "ear", key: ["סול", "major"], voices: ["1 G4 C5 A4 G4 B4 B4 A4 A4 F#4 G4", "cf G3 A3 C4 B3 D4 E4 D4 C4 A3 G3"], plant: "parallel-fifths",
          prompt: "באמצע הקטע יש שגיאה אחת. מה היא?", options: ["דיסוננס", "קווינטות מקבילות", "קפיצת ספטימה"], answer: 1,
          why: "מי–סי, ואחריה רה–לה. שני הקולות יורדים יחד צעד, והמרקם מתרוקן לרגע.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], voices: ["1 Bb3 A3 C4 D4 D4 C4 Eb4 F4 A3 Bb3", "cf Bb2 C3 Eb3 D3 F3 G3 Eb3 D3 C3 Bb2"], plant: "dissonance",
          prompt: "גם כאן שגיאה אחת. מה היא?", options: ["דיסוננס", "אוקטבות מקבילות", "הצלבה"], answer: 0,
          why: "דו מעל סול: קוורטה. בין שני קולות היא דיסוננס, והיא בולטת כשכל התווים שלמים.",
        },
        {
          kind: "ear", key: ["מי♭", "major"], voices: ["cf Eb4 G4 F4 Ab4 G4 Bb4 C5 Ab4 G4 F4 Eb4", "1 Eb4 Bb3 Ab3 F3 G3 G3 Ab3 C4 Bb3 D4 Eb4"],
          scores: [["cf Eb4 G4 F4 Ab4 G4 Bb4 C5 Ab4 G4 F4 Eb4", "1 Eb4 C4 D4 C4 Bb3 G3 Ab3 Ab3 Eb3 D3 Eb3"], ["cf Eb4 G4 F4 Ab4 G4 Bb4 C5 Ab4 G4 F4 Eb4", "1 Eb4 Bb3 Ab3 F3 G3 G3 Ab3 C4 Bb3 D4 Eb4"]],
          prompt: "הקאנטוס זהה בשני הקטעים. איזה מהם שמעתם?", options: ["קטע 1", "קטע 2"], answer: 1,
          why: "הבס יורד מוקדם אל פה הנמוך, וחוזר אל הטוניקה מלמטה. בקטע השני הסיום הוא פרימה.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את המרווחים",
      instructions: "סמנו לפי ההוראה. מרווח שגדול מדצימה כתוב במספר המלא שלו.",
      items: [
        {
          kind: "label", key: ["מי♭", "major"], voices: ["cf Eb4 F4 G4 Eb4 Bb4 Ab4 C5 Bb4 G4 F4 Eb4", "1 Eb3 D3 Eb3 Ab3 G3 F3 Ab3 Bb3 C4 D4 Eb4"], ask: "interval", voice: 1, fixed: [0],
          prompt: "כתבו את המרווח בין הקולות בכל תיבה.", why: "חמישה מרווחים זכים: בהתחלה, בסוף, ושלושה בדרך. כל השאר דצימות, וטרצה אחת לפני הסיום.",
        },
        {
          kind: "tap", key: ["מי", "minor"], voices: ["1 E5 D5 B5 G5 F#5 E5 D5 C5 B4 D#5 E5", "cf E4 F#4 G4 E4 A4 G4 B4 A4 G4 F#4 E4"], voice: 0, ask: "perfect",
          prompt: "הקישו על כל מקום שבו המרווח זך.", why: "רק שניים: האוקטבה הפותחת והאוקטבה הסוגרת. כל האמצע טרצות, סקסטות ודצימות.",
        },
        {
          kind: "label", key: ["סול", "major"], voices: ["cf G4 B4 A4 B4 D5 E5 D5 C5 G4 A4 G4", "1 G4 E4 F#4 G4 F#4 E4 B3 C4 B3 F#3 G3"], ask: "motion", voice: 1,
          prompt: "איזו תנועה הובילה אל כל תיבה?", why: "רוב התנועה נגדית. אל כל המרווחים הזכים הקולות מגיעים מכיוונים הפוכים.",
        },
        {
          kind: "tap", key: ["לה", "minor"], voices: ["cf A4 C5 B4 A4 E5 D5 F5 E5 C5 B4 A4", "1 A4 A4 G4 F4 E4 F4 D4 C4 E4 G#3 A3"], voice: 1, ask: "perfect",
          prompt: "הקישו על כל מקום שבו המרווח זך.", why: "פרימה בהתחלה, אוקטבה באמצע הדרך ואוקטבה בסוף.",
        },
      ],
    },
    {
      id: "fill",
      title: "משלימים קול",
      instructions: "חלק מהצלילים מודפסים. כתבו את השאר, רק בקונסוננסים.",
      items: [
        {
          kind: "write", key: ["מי♭", "major"], voices: ["1 Bb4 Bb4 D5 C5 D5 G5 Eb5 F5 Eb5 D5 Eb5", "cf Eb4 G4 F4 Ab4 Bb4 G4 C5 Bb4 G4 F4 Eb4"], open: [0], hints: { 0: [0, 5, 9, 10] },
          prompt: "עלו אל סול ורדו ממנו. שמרו על רוב טרצות וסקסטות.",
        },
        {
          kind: "write", key: ["רה", "major"], voices: ["cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4", "1 D4 B3 C#4 B3 A3 F#3 G3 G3 D3 C#3 D3"], open: [1], hints: { 1: [0, 4, 9, 10] },
          prompt: "הפעם הקול שלכם למטה, ומסתיים אוקטבה מתחת לקאנטוס.",
        },
        {
          kind: "write", key: ["סי♭", "major"], voices: ["1 Bb3 A3 C4 D4 D4 Eb4 G4 F4 A3 Bb3", "cf Bb2 C3 Eb3 D3 F3 G3 Eb3 D3 C3 Bb2"], open: [0], hints: { 0: [0, 6, 9] },
          prompt: "השיא נתון: סול. הסיום שלכם.",
        },
        {
          kind: "write", key: ["מי", "minor"], voices: ["cf E4 G4 F#4 D4 B4 A4 G4 E4 F#4 E4", "1 E4 B3 A3 F#3 G3 F#3 E3 E3 D#3 E3"], open: [1], hints: { 1: [0, 4, 9] },
          prompt: "במינור, מתחת לקאנטוס. זכרו להגביה את {7} לפני הסיום.",
        },
      ],
    },
    {
      id: "hunt",
      title: "מה לא מסתדר?",
      instructions: "בכל קטע שגיאה אחת לכל היותר. הקישו על המקום ובחרו מה קרה בו.",
      items: [
        {
          kind: "hunt", key: ["דו", "major"], voices: ["1 G4 G4 B4 A4 B4 E5 E5 D5 C5 B4 C5", "cf C4 E4 D4 F4 G4 E4 A4 G4 E4 D4 C4"], plant: "parallel-fifths", fix: ["1 G4 G4 B4 A4 B4 E5 C5 D5 C5 B4 C5", "cf C4 E4 D4 F4 G4 E4 A4 G4 E4 D4 C4"],
          why: "לה–מי ואחריה סול–רה. דו במקום מי נותן טרצה, והקולות מתקרבים לקווינטה מכיוונים שונים.",
        },
        {
          kind: "hunt", key: ["רה", "major"], voices: ["cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4", "1 D4 A3 G3 E3 F#3 F#3 B3 B3 A3 C#4 D4"], plant: "direct", fix: ["cf D4 F#4 E4 G4 F#4 A4 B4 G4 F#4 E4 D4", "1 D4 A3 G3 E3 F#3 F#3 G3 B3 A3 C#4 D4"],
          why: "שני הקולות עולים יחד אל אוקטבה על סי. אל מרווח זך מגיעים בתנועה נגדית או אלכסונית.",
        },
        {
          kind: "hunt", key: ["לה", "minor"], voices: ["1 A4 C5 D5 D5 E5 G5 F5 C5 B4 G#4 A4", "cf A3 C4 B3 D4 C4 E4 F4 E4 D4 B3 A3"], plant: "parallel-octaves", fix: ["1 A4 G4 D5 D5 E5 G5 F5 C5 B4 G#4 A4", "cf A3 C4 B3 D4 C4 E4 F4 E4 D4 B3 A3"],
          why: "לה ואז דו בשני הקולות. שני קווים הפכו לאחד.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], voices: ["cf Eb4 F4 G4 Eb4 Bb4 Ab4 C5 Bb4 G4 F4 Eb4", "1 Eb4 D4 Bb3 C4 D4 C4 Ab3 G3 G3 D3 Eb3"], plant: null,
          why: "הזכים כאן מגיעים בתנועה נגדית או אלכסונית, ואין יותר משתי סקסטות ברצף. הכול תקין.",
        },
        {
          kind: "hunt", key: ["סול", "major"], voices: ["1 G4 C5 A4 G4 F#4 E4 A4 A4 F#4 G4", "cf G3 A3 C4 B3 D4 E4 D4 C4 A3 G3"], plant: "unison", fix: ["1 G4 C5 A4 G4 F#4 G4 A4 A4 F#4 G4", "cf G3 A3 C4 B3 D4 E4 D4 C4 A3 G3"],
          why: "באמצע התרגיל שני הקולות נפגשים על מי, ולרגע נשאר קול אחד. פרימה שייכת להתחלה או לסוף.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], voices: ["1 Bb3 A3 C4 Bb3 D4 Eb4 Eb4 F4 A3 Bb3", "cf Bb2 C3 Eb3 D3 F3 G3 Eb3 D3 C3 Bb2"], plant: "interval-run", fix: ["1 Bb3 A3 C4 D4 D4 Eb4 Eb4 F4 A3 Bb3", "cf Bb2 C3 Eb3 D3 F3 G3 Eb3 D3 C3 Bb2"],
          why: "חמש סקסטות ברצף. כל אחת מהן טובה, ויחד הן מצמידות את הקול לקאנטוס.",
        },
        {
          kind: "hunt", key: ["לה", "minor"], voices: ["1 A4 G4 D5 D5 E5 G5 F5 G4 B4 G#4 A4", "cf A3 C4 B3 D4 C4 E4 F4 E4 D4 B3 A3"], plant: "melodic", fix: ["1 A4 G4 D5 D5 E5 G5 F5 C5 B4 G#4 A4", "cf A3 C4 B3 D4 C4 E4 F4 E4 D4 B3 A3"],
          why: "המרווחים בין הקולות תקינים, אבל הקו עצמו קופץ ספטימה מפה לסול. כל קול צריך להיות קו טוב גם לבדו.",
        },
        {
          kind: "hunt", key: ["דו", "major"], voices: ["1 G4 G4 B4 A4 B4 E5 C5 D5 C5 F4 C5", "cf C4 E4 D4 F4 G4 E4 A4 G4 E4 D4 C4"], plant: "frame", fix: ["1 G4 G4 B4 A4 B4 E5 C5 D5 C5 B4 C5", "cf C4 E4 D4 F4 G4 E4 A4 G4 E4 D4 C4"],
          why: "לפני הסיום חסר הצליל המוביל. {7} מול {2} הוא מה שמכריז שהתרגיל נגמר.",
        },
      ],
    },
    {
      id: "repair",
      title: "מתקנים",
      instructions: "הקול כמעט טוב. שנו רק את הצלילים הפתוחים, עד שהכול עובד.",
      items: [
        {
          kind: "write", key: ["סול", "major"], voices: ["1 D4 F#4 E4 B4 A4 G4 F#4 G4 F#4 G4", "cf G3 A3 C4 B3 D4 E4 D4 C4 A3 G3"], open: [0], start: { 0: "1 D4 F#4 E4 B4 D5 G4 F#4 G4 F#4 G4" }, hints: { 0: [0, 1, 2, 3, 5, 6, 7, 8, 9] },
          prompt: "צליל אחד פתוח. בחרו אותו כך שגם המרווח וגם הקו יעבדו.",
        },
        {
          kind: "write", key: ["סול", "minor"], voices: ["cf G4 Bb4 A4 G4 D5 C5 Eb5 D5 Bb4 A4 G4", "1 G4 G4 F4 Eb4 D4 Eb4 C4 Bb3 D4 F#3 G3"], open: [1], start: { 1: "1 G4 G4 F4 Eb4 G4 F4 G4 Bb3 D4 F#3 G3" }, hints: { 1: [0, 1, 2, 3, 7, 8, 9, 10] },
          prompt: "שלושה צלילים פתוחים באמצע.",
        },
        {
          kind: "write", key: ["דו", "minor"], voices: ["1 C5 Bb4 G5 Eb5 D5 C5 Bb4 Ab4 G4 B4 C5", "cf C4 D4 Eb4 C4 F4 Eb4 G4 F4 Eb4 D4 C4"], open: [0], start: { 0: "1 C5 Bb4 G5 Eb5 C5 Bb4 D5 Ab4 G4 Bb4 C5" }, hints: { 0: [0, 1, 2, 3, 7, 8, 10] },
          prompt: "גם באמצע יש בעיה, וגם הסיום לא נסגר.",
        },
      ],
    },
    {
      id: "same",
      title: "אותו קאנטוס, פעמיים",
      instructions: "כתבו מולו פעם אחת מלמעלה ופעם אחת מלמטה.",
      items: [
        {
          kind: "write", key: ["לה", "major"], voices: ["cf A4 B4 C#5 A4 E5 D5 F#5 E5 C#5 B4 A4", "1 A3 D4 E4 F#4 G#4 F#4 D4 E4 F#4 G#4 A4"], open: [1],
          prompt: "קול חדש *מתחת* לקאנטוס. פתחו בלה.",
        },
        {
          kind: "write", key: ["לה", "major"], voices: ["1 A4 F#4 E4 F#4 G#4 B4 A4 G#4 E4 G#4 A4", "cf A3 B3 C#4 A3 E4 D4 F#4 E4 C#4 B3 A3"], open: [0],
          prompt: "אותו קאנטוס, אוקטבה נמוך יותר. עכשיו הקול שלכם *מעליו*.",
        },
      ],
    },
    {
      id: "full",
      title: "קול שלם",
      instructions: "התחילו מהפתיחה ומהסיום, בחרו מקום לשיא, ורק אז חברו.",
      items: [
        {
          kind: "write", key: ["פה", "major"], voices: ["1 C4 C4 E4 D4 E4 F4 Bb4 G4 F4 E4 F4", "cf F3 A3 G3 Bb3 C4 D4 Bb3 C4 A3 G3 F3"], open: [0],
          prompt: "מעל הקאנטוס, במז'ור.",
        },
        {
          kind: "write", key: ["דו", "major"], voices: ["cf C5 E5 D5 F5 G5 E5 A5 G5 E5 D5 C5", "1 C5 G4 F4 D4 E4 E4 F4 G4 A4 B4 C5"], open: [1],
          prompt: "מתחת לקאנטוס. נסו לבנות נקודה נמוכה אחת, ולעלות ממנה עד הסוף.",
        },
        {
          kind: "write", key: ["סי", "minor"], voices: ["1 B4 A4 F#4 G4 A4 E5 D5 D5 B4 A#4 B4", "cf B3 C#4 D4 B3 F#4 E4 G4 F#4 D4 C#4 B3"], open: [0],
          prompt: "מעל הקאנטוס, במינור.",
        },
        {
          kind: "write", key: ["דו", "minor"], voices: ["cf C5 D5 G5 F5 Eb5 Ab5 F5 Eb5 D5 C5", "1 C4 F4 Eb4 D4 Eb4 F4 F4 G4 B4 C5"], open: [1],
          prompt: "מתחת לקאנטוס, במינור.",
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
          prompt: "קחו קאנטוס שכתבתם ביחידה 1, וכתבו מולו ארבעה קולות שונים.",
          steps: [
            "שניים מעליו ושניים מתחתיו.",
            "שירו כל אחד מהם בלי הקאנטוס. אם הוא לא מחזיק לבד, תקנו אותו.",
            "נגנו את הקאנטוס ושירו את הקול שלכם, ואז להפך.",
          ],
        },
      ],
    },
  ],
};
