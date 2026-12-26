import { WorkbookData } from "../../workbook/tasks";

/** Unit 24 - the Phrygian II: the Neapolitan sixth, its ways in and out, and
 *  the pivot hidden in it. All music here is original. */

export const WB24: WorkbookData = {
  unit: 24,
  title: "הנפוליטני – תרגול",
  lede: "דרגה שנייה שירדה בחצי טון והפכה לאקורד מז׳ורי. שומעים אותה, מורידים אותה, ובסוף יוצאים דרכה לבית אחר.",
  exercises: [
    {
      id: "ear",
      title: "הסקונדה הנמוכה",
      instructions: "לפני הדומיננטה עומד אקורד הכנה. הקשיבו כמה קרוב הוא יושב לטוניקה.",
      items: [
        {
          kind: "ear", key: ["מי", "minor"], rhythm: "h h | h h", rn: "i ♭II6 V i",
          lines: { s: "E5 F5 D#5 E5", a: "G4 A4 F#4 G4", t: "B3 C4 B3 B3", b: "E3 A2 B2 E3" },
          prompt: "איזה אקורד הכנה זה?", options: ["[ii°6], מוקטן וצורם", "[♭II6], מז׳ורי ורך"], answer: 1,
          why: "הסופרן עלה בחצי טון בלבד, אל פה טבעי, והאקורד מז׳ורי. זו הסקסטה הנפוליטנית.",
        },
        {
          kind: "ear", key: ["סול", "minor"], rhythm: "h h | h h", rn: "i ii°6 V i",
          lines: { s: "G4 A4 F#4 G4", a: "D4 Eb4 D4 D4", t: "Bb3 A3 A3 Bb3", b: "G3 C3 D3 G2" },
          prompt: "איזה אקורד הכנה זה?", options: ["[ii°6], מוקטן וצורם", "[♭II6], מז׳ורי ורך"], answer: 0,
          why: "לה טבעי, טון שלם מעל הטוניקה. אותו בס ואותו תפקיד, רק בלי הצל של נאפולי.",
        },
        {
          kind: "ear", key: ["דו", "minor"], rhythm: "h h | h h | w", rn: "i6 ♭II6 Cad64 V7 i",
          lines: { s: "C5 Db5 C5 B4 C5", a: "G4 Ab4 G4 F4 Eb4", t: "G4 F4 Eb4 D4 C4", b: "Eb3 F3 G3 G2 C3" },
          prompt: "איך {♭2} יורדת כאן אל הצליל המוביל?", options: ["בקפיצה אחת", "בשני צעדים, דרך {1}"], answer: 1,
          why: "רה♭–דו–סי. הקוורט־סקסט הקדנציאלי ממלא את הטרצה המוקטנת בצליל מעבר.",
        },
        {
          kind: "ear", key: ["רה", "minor"], rhythm: "h h | h h | w", rn: "i VI ♭II6 V7 i",
          lines: { s: "D5 D5 Eb5 C#5 D5", a: "F4 F4 G4 G4 F4", t: "A3 Bb3 Bb3 A3 A3", b: "D3 Bb2 G2 A2 D3" },
          prompt: "מי הגיש את הנפוליטני?", options: ["[VI], כאילו היה הדומיננטה שלו", "[iv], מעל אותו בס"], answer: 0,
          why: "סי♭ מז׳ור אל מי♭ מז׳ור: היסודות יורדים בקווינטה, כמו דומיננטה וטוניקה קטנות.",
        },
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I I6 ♭II6 V7 I",
          lines: { s: "G4 G4 Ab4 F#4 G4", a: "D4 D4 Eb4 D4 D4", t: "B3 D4 C4 C4 B3", b: "G2 B2 C3 D3 G2" },
          prompt: "באיזה בית הנפוליטני מתארח הפעם?", options: ["במינור, כרגיל", "במז׳ור"], answer: 1,
          why: "סול מז׳ור. כאן שני צלילים זרים, לה♭ וגם מי♭, ולכן ההפתעה גדולה יותר.",
        },
        {
          kind: "ear", key: ["לה", "minor"], to: [["פה", "major"]], rhythm: "q q q q | h h | w", rn: "i V6 i ♭II6=IV6 Cad64 V7 I",
          lines: {
            s: "C5 B4 A4 Bb4 A4 G4 F4",
            a: "E4 E4 A4 F4 F4 E4 C4",
            t: "A3 B3 C4 F4 C4 Bb3 A3",
            b: "A3 G#3 A3 D3 C3 C3 F2",
          },
          prompt: "איפה נגמר המשפט?", options: ["בלה מינור", "בטרצה מתחתיו, במז׳ור", "בדומיננטה"], answer: 1,
          why: "פה מז׳ור. הנפוליטני של לה מינור הוא [IV6] של פה, ומי שנכנס אליו יכול לצאת מן הצד השני.",
        },
      ],
    },
    {
      id: "read",
      title: "מזהים ומאייתים",
      instructions: "הסימן שמסגיר אותו: {♭2} בקול עליון, ו־{4} בבס.",
      items: [
        {
          kind: "label", key: ["סי", "minor"], rhythm: "h h | q q h | w", rn: "i V6 i ♭II6 V7 i",
          lines: { s: "D5 C#5 B4 C5 A#4 B4", a: "F#4 F#4 F#4 G4 F#4 F#4", t: "B3 C#4 D4 E4 E4 D4", b: "B3 A#3 B3 E3 F#3 B2" },
          prompt: "סמנו דרגות.", palette: "i i6 iv VI ii°6 ♭II6 V V6 V7", fixed: [0],
          why: "דו♯ בהתחלה, דו טבעי באקורד הרביעי. אותה דרגה בשני גבהים, והנמוך מביניהם הוא הנפוליטני.",
        },
        {
          kind: "label", key: ["רה", "minor"], to: [["סי♭", "major"]], rhythm: "q q q q | h h | w", rn: "i V43 i6 ♭II6=IV6 Cad64 V7 I",
          lines: {
            s: "D5 C#5 D5 Eb5 D5 C5 Bb4",
            a: "F4 G4 F4 Bb4 F4 Eb4 D4",
            t: "A3 A3 A3 Bb3 Bb3 A3 F3",
            b: "D3 E3 F3 G3 F3 F2 Bb2",
          },
          prompt: "מודולציה דרך הנפוליטני. לציר שני שמות.", palette: "i i6 iv I V43 V7 Cad64 iv=vi VI=I ♭II6=IV6", fixed: [0],
          why: "מי♭ מז׳ור על סול: הנפוליטני של רה מינור, ו־[IV6] רגיל לגמרי בסי♭ מז׳ור.",
        },
        {
          kind: "quiz",
          prompt: "איך נראה [♭II6] של פה מינור?",
          options: ["סול♭ בבס, ומעליו סי♭ ורה♭", "סי♭ בבס, ומעליו רה♭ וסול", "סי♭ בבס, ומעליו רה♭ וסול♭"], answer: 2,
          why: "אקורד סול♭ מז׳ור שהטרצה שלו למטה. עם סול טבעי היינו מקבלים את [ii°6].",
        },
        {
          kind: "quiz",
          prompt: "איזה צליל הוכפל כאן, ולמה דווקא הוא?",
          music: {
            key: ["דו♯", "minor"], rhythm: "h h | w", rn: "♭II6 V7 i", showRn: true, marks: [["b", 0], ["t", 0]], open: true,
            lines: { s: "D5 B#4 C#5", a: "A4 G#4 G#4", t: "F#4 F#4 E4", b: "F#3 G#3 C#3" },
          },
          options: ["{♭2}, כי הוא היסוד", "{4}, כי הוא יציב ומכין את הספטימה", "{♭6}, כי הוא יפה"], answer: 1,
          why: "{4} הוא היחיד באקורד שאין לו כיוון חובה. הוא יכול פשוט להישאר, ולהפוך לספטימה של [V7].",
        },
        {
          kind: "quiz",
          prompt: "קו כרומטי עולה מדו אל רה. איך כותבים אותו?",
          options: ["דו–דו♯–רה", "דו–רה♭–רה"], answer: 0,
          why: "צליל מוגבה רוצה לעלות, צליל מונמך רוצה לרדת. בדרך למטה היינו כותבים רה–רה♭–דו.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: להיכנס ולצאת",
      instructions: "מכפילים את הבס, ו־{♭2} יורדת. טרצה מוקטנת בסופרן מותרת כאן, ואפילו רצויה.",
      items: [
        {
          kind: "write", key: ["דו♯", "minor"], rhythm: "h h | w", rn: "iv ♭II6 V", given: "b", harmony: "labels", open: true,
          lines: { s: "C#5 D5 B#4", a: "A4 A4 G#4", t: "F#4 F#4 D#4", b: "F#3 F#3 G#3" },
          prompt: "קול אחד עולה בחצי טון מעל בס קבוע, ו־[iv] נעשה נפוליטני.",
        },
        {
          kind: "write", key: ["פה", "minor"], rhythm: "h h | w", rn: "♭II6 V i", given: "b", harmony: "labels",
          lines: { s: "Gb4 E4 F4", a: "Db4 C4 C4", t: "Bb3 G3 Ab3", b: "Bb2 C3 F3" },
          prompt: "סול♭ קופץ אל מי, ומשם הביתה.",
        },
        {
          kind: "write", key: ["סול", "minor"], rhythm: "h h | h h | w", rn: "i6 ♭II6 Cad64 V7 i", given: "b", harmony: "labels",
          lines: { s: "G4 Ab4 G4 F#4 G4", a: "D4 Eb4 D4 C4 Bb3", t: "D4 C4 Bb3 A3 G3", b: "Bb2 C3 D3 D3 G2" },
          prompt: "אותה ירידה, והפעם ממולאת: לה♭, סול, פה♯.",
        },
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h | w", rn: "VI ♭II6 V", given: "b", harmony: "labels", open: true,
          lines: { s: "D5 Eb5 C#5", a: "F4 G4 E4", t: "Bb3 Bb3 A3", b: "Bb2 G2 A2" },
          prompt: "כניסה מ־[VI].",
        },
        {
          kind: "write", key: ["מי", "major"], rhythm: "h h | h h", rn: "I6 ♭II6 V7 I", given: "b", harmony: "labels",
          lines: { s: "E5 F5 D#5 E5", a: "B4 A4 A4 G#4", t: "B3 C4 B3 B3", b: "G#3 A3 B3 E3" },
          prompt: "במז׳ור מנמיכים שני צלילים. איזה מהם פגשתם כבר ביחידה 22?",
        },
        {
          kind: "write", key: ["סי", "minor"], rhythm: "h h | h h", rn: "i ♭II6 V i", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "i i6 iv ii°6 ♭II6 VI V V7", fixed: [0, 3],
          lines: { s: "B4 C5 A#4 B4", a: "F#4 G4 F#4 F#4", t: "D4 E4 C#4 D4", b: "B3 E3 F#3 B2" },
          prompt: "דו טבעי בסופרן. בחרו לו אקורד.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "קפיצה מוזרה היא לא תמיד טעות. אצל הנפוליטני צריך לדעת להבדיל.",
      items: [
        {
          kind: "hunt", key: ["פה♯", "minor"], rhythm: "h h | h h", rn: "i ♭II6 V i", plant: "chromatic-tone",
          lines: { s: "F#4 G4 G#4 A4", a: "C#4 D4 C#4 C#4", t: "A3 B3 E#3 F#3", b: "F#2 B2 C#3 F#2" }, fix: { s: "F#4 G4 E#4 F#4", t: "A3 B3 G#3 A3" },
          why: "סול וסול♯ זה אחר זה בסופרן: הנפוליטני נשמע כמו טעות שתוקנה. תנו ל־{♭2} לקפוץ למטה, אל הצליל המוביל.",
        },
        {
          kind: "hunt", key: ["דו", "minor"], rhythm: "h h | h h", rn: "i6 ♭II6 V i", plant: "parallel-octaves",
          lines: { s: "Eb5 Db5 B4 C5", a: "C5 Ab4 G4 G4", t: "G4 F4 G4 Eb4", b: "Eb3 F3 G3 C3" }, fix: { t: "G4 F4 D4 Eb4" },
          why: "מכפילים את {4}, אבל אחת משתיהן חייבת להתרחק כשהבס עולה. הטנור עלה יחד איתו.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], rhythm: "h h | h h | w", rn: "i VI ♭II6 V7 i", plant: "wrong-tone",
          lines: { s: "Bb4 Bb4 C5 C5 Bb4", a: "G4 G4 A4 F#4 G4", t: "D4 Eb4 Eb4 D4 D4", b: "G3 Eb3 C3 D3 G2" }, fix: { a: "G4 G4 Ab4 F#4 G4" },
          why: "עם לה טבעי זה [ii°6], לא הנפוליטני. חצי טון אחד באלט הוא כל ההבדל.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], rhythm: "h h | h h", rn: "i ♭II6 V i", plant: "melodic",
          lines: { s: "G4 A4 F#4 G4", a: "B3 C4 D#4 E4", t: "G3 F3 F#3 E3", b: "E2 A2 B2 E2" }, fix: { a: "B3 C4 B3 B3", t: "G3 F3 D#3 E3" },
          why: "דו–רה♯ באלט היא סקונדה מוגדלת. את הצליל המוביל מביאים מלמעלה, מ־{♭2}, ולא מלמטה.",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I I6 ♭II6 V7 I", plant: "borrowed",
          lines: { s: "A4 A4 Db5 G4 A4", a: "F4 F4 Gb4 E4 F4", t: "C4 C4 Bb3 Bb3 A3", b: "F2 A2 Bb2 C3 F2" }, fix: { s: "A4 A4 Db5 C5 C5" },
          why: "במז׳ור יש שני אורחים. הסקונדה הנמוכה נפתרה באלט, אבל רה♭ בסופרן נזרק הצידה במקום לרדת אל דו.",
        },
        {
          kind: "hunt", key: ["סי♭", "minor"], rhythm: "h h | h h | w", rn: "i iv ♭II6 V i", plant: null,
          lines: { s: "Bb4 Bb4 Cb5 A4 Bb4", a: "F4 Gb4 Gb4 F4 F4", t: "Db4 Eb4 Eb4 C4 Db4", b: "Bb2 Eb3 Eb3 F3 Bb2" },
          why: "דו♭–לה נראה מוזר על הנייר. זו טרצה מוקטנת, החתימה של הנפוליטני, והיא מותרת לגמרי.",
        },
      ],
    },
    {
      id: "bass",
      title: "בס ממוספר",
      instructions: "[6] עם סימן היתק מעל {4}: כנראה הוא. בדקו מאיפה {♭2} מגיעה ולאן היא יורדת.",
      items: [
        {
          kind: "write", key: ["דו", "minor"], rhythm: "h h | q q h | h h | w", rn: "i V6 i VI ♭II6 Cad64 V7 i", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "Eb5 D5 C5 C5 Db5 C5 B4 C5",
            a: "G4 G4 Eb4 Eb4 F4 Eb4 D4 C4",
            t: "G3 G3 G3 Ab3 Ab3 G3 F3 Eb3",
            b: "C3 B2 C3 Ab2 F2 G2 G2 C3",
          },
          prompt: "קדנצה מלאה עם נפוליטני לפני הקוורט־סקסט.",
        },
        {
          kind: "write", key: ["פה♯", "minor"], rhythm: "h h | q q h | h h | w", rn: "i V6 i VI V42/♭II ♭II6 V7 i", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "A4 G#4 F#4 F#4 F#4 G4 E#4 F#4",
            a: "C#4 C#4 C#4 D4 D4 D4 C#4 C#4",
            t: "F#3 G#3 A3 A3 A3 B3 B3 A3",
            b: "F#3 E#3 F#3 D3 C3 B2 C#3 F#2",
          },
          prompt: "כאן הנפוליטני מקבל דומיננטה משלו. דו טבעי בבס הוא הספטימה שלה.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "{♭2} במנגינה היא רמז אחד. השאלה מה עושים איתה אחר כך.",
      items: [
        {
          kind: "write", key: ["מי", "minor"], rhythm: "h h | q q h | h h | w", rn: "i V6 i VI ♭II6 Cad64 V7 i", given: "s", harmony: "choose",
          palette: "i i6 iv VI ii°6 ♭II6 V V6 V43 V7 Cad64", fixed: [0, 7],
          lines: {
            s: "G5 F#5 E5 E5 F5 E5 D#5 E5",
            a: "B4 B4 G4 G4 A4 G4 F#4 E4",
            t: "B3 B3 B3 C4 C4 B3 A3 G3",
            b: "E3 D#3 E3 C3 A2 B2 B2 E3",
          },
          prompt: "פה♯ בדרך למטה, פה טבעי בדרך אל הסוף.",
        },
        {
          kind: "write", key: ["מי", "minor"], to: [["דו", "major"]], rhythm: "h h | h h | h h | h h | w", rn: "i V i ♭II6=IV6 V7 I ii6 V7 I", given: "s", harmony: "choose",
          palette: "i iv V V7 VI I ii6 IV vi iv=vi VI=I ♭II6=IV6", fixed: [0, 8],
          lines: {
            s: "E5 D#5 E5 F5 F5 E5 D5 B4 C5",
            a: "G4 F#4 G4 A4 B4 C5 A4 G4 G4",
            t: "B3 B3 B3 C4 D4 C4 D4 F4 E4",
            b: "E3 B2 E3 A2 G2 C3 F3 G3 C3",
          },
          prompt: "ממי מינור אל דו מז׳ור. פה מופיע פעמיים, ובין הפעמיים הוא מחליף תפקיד.",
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
          prompt: "אותו נפוליטני, שתי יציאות.",
          steps: [
            "כתבו ארבע תיבות במינור שמגיעות אל [♭II6].",
            "המשיכו פעם אחת הביתה, דרך הדומיננטה, ופעם אחת החוצה, כאילו היה [IV6] של מז׳ור אחר.",
            "נגנו את שתי הגרסאות למישהו. באיזה רגע הוא מבין שהלכתם למקום אחר?",
          ],
        },
      ],
    },
  ],
};
