import { uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 25 - augmented sixths: the interval that opens, the three "nations",
 *  and the ways in. All music here is original. */

export const WB25: WorkbookData = {
  unit: 25,
  title: "סקסטות מוגדלות – תרגול",
  lede: "שני חצאי טון בכיוונים הפוכים, וביניהם הדומיננטה. שומעים את הצבת נפתחת, ואז בונים אותה.",
  exercises: [
    {
      id: "ear",
      title: "הצבת נפתחת",
      instructions: "הקשיבו לשני הקולות החיצוניים. לאן כל אחד מהם נמשך?",
      items: [
        {
          kind: "ear", key: ["סול", "minor"], rhythm: "h h | w", rn: "iv6 It6 V", open: true,
          lines: { s: "C5 C#5 D5", a: "G4 G4 F#4", t: "G3 G3 A3", b: "Eb3 Eb3 D3" },
          prompt: "הסופרן עולה פעמיים בחצי טון. מה עושה הבס בסוף?", options: ["עולה איתו", "יורד בחצי טון, לכיוון ההפוך", "נשאר במקום"], answer: 1,
          why: "מי♭ יורד לרה בזמן שדו♯ עולה לרה. מסקסטה מוגדלת נפתחת אוקטבה.",
        },
        {
          kind: "ear", key: ["לה", "minor"], rhythm: "h h | h h", rn: "i V7/V V i",
          lines: { s: "C5 B4 B4 C5", a: "E4 D#4 E4 E4", t: "A3 A3 G#3 A3", b: "A2 B2 E3 A2" },
          prompt: "גם כאן נשמע רה♯. איזה אקורד הביא אותו?", options: ["דומיננטה משנית", "סקסטה מוגדלת"], answer: 0,
          why: "הבס קפץ מסי אל מי, כמו [V7] אל [I]. בסקסטה מוגדלת הבס היה גולש מפה, בחצי טון.",
        },
        {
          kind: "ear", key: ["רה", "minor"], rhythm: "h h | h h", rn: "i Fr43 V i",
          lines: { s: "A4 G#4 A4 A4", a: "F4 E4 E4 F4", t: "D4 D4 C#4 D4", b: "D3 Bb2 A2 D3" },
          prompt: "איזו מן האחיות נשמעה כאן?", options: ["[Ger65], מלאה ורכה", "[Fr43], חדה ועוקצנית"], answer: 1,
          why: "מי נמצא באקורד ונשאר גם ב־[V]. הטון השלם שהוא יוצר עם רה הוא כל העוקץ.",
        },
        {
          kind: "ear", key: ["דו", "minor"], rhythm: "h h | h h | w", rn: "i6 Ger65 Cad64 V7 i",
          lines: { s: "G4 F#4 G4 F4 Eb4", a: "Eb4 Eb4 Eb4 D4 C4", t: "C4 C4 C4 B3 G3", b: "Eb3 Ab2 G2 G2 C3" },
          prompt: "לאן הגיעה הסקסטה המוגדלת?", options: ["ישר אל [V]", "אל קוורט־סקסט קדנציאלי"], answer: 1,
          why: "דו ומי♭ נשארים במקומם, ורק אחר כך יורדים. ככה [Ger65] אוהבת לנחות.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "q q h | h h | w", rn: "I vi Ger65 Cad64 V7 I",
          lines: { s: "C5 D5 B4 C5 Bb4 A4", a: "F4 F4 F4 F4 E4 C4", t: "A3 F3 Ab3 A3 G3 F3", b: "F3 D3 Db3 C3 C3 F2" },
          prompt: "פה מז'ור, ובכל זאת רה♭ בבס. מאיפה הוא הגיע?", options: ["מפה מינור, בהשאלה", "מן הסולם של הדומיננטה"], answer: 0,
          why: "{♭6} של המיקסטורה. במז'ור צריך לשאול אותה קודם, ורק אז להלביש עליה את הסקסטה.",
        },
        {
          kind: "ear", key: ["מי", "minor"], rhythm: "h h | h h", rn: "i v6 It6 V", open: true,
          lines: { s: "B4 B4 A#4 B4", a: "B3 D4 E4 D#4", t: "G3 F#3 E3 F#3", b: "E3 D3 C3 B2" },
          prompt: "הבס גולש בארבע תחנות. באיזו מהן נכנס הצליל הכרומטי?", options: ["בשנייה", "בשלישית", "ברביעית"], answer: 1,
          why: "על דו. שם לה♯ מצטרף מלמעלה, והגלישה הופכת להגעה.",
        },
      ],
    },
    {
      id: "read",
      title: "שלוש אחיות",
      instructions: "לכולן אותו בס ואותו {♯4}. ההבדל הוא בצליל הנוסף.",
      items: [
        {
          kind: "label", key: ["סול", "minor"], rhythm: "q q q q | h h | h h | w", rn: "i iv6 Fr43 V i6 Ger65 Cad64 V7 i",
          lines: {
            s: "G4 C5 C#5 D5 D5 C#5 D5 C5 Bb4",
            a: "D4 Eb4 G4 F#4 G4 G4 G4 F#4 D4",
            t: "Bb3 G3 A3 A3 Bb3 Bb3 Bb3 A3 G3",
            b: "G3 Eb3 Eb3 D3 Bb2 Eb3 D3 D3 G2",
          },
          prompt: "סמנו דרגות. יש כאן שתי סקסטות מוגדלות, לא אותה אחת.", palette: "i i6 iv iv6 V V7 It6 Fr43 Ger65 Cad64", fixed: [0],
          why: "הראשונה עם לה, צליל משותף עם [V], ולכן נפתרה ישר. השנייה עם סי♭, ולכן עצרה קודם בקוורט־סקסט.",
        },
        {
          kind: "label", key: ["רה", "major"], rhythm: "h h | h h | h h | w", rn: "I V7 ♭VI Ger65 Cad64 V7 I",
          lines: {
            s: "D5 C#5 D5 D5 D5 C#5 D5",
            a: "F#4 G4 F4 F4 F#4 E4 D4",
            t: "A3 A3 F3 G#3 A3 G3 F#3",
            b: "D3 A2 Bb2 Bb2 A2 A2 D3",
          },
          prompt: "ובמז'ור, אחרי קדנצה נמנעת.", palette: "I ii6 IV vi ♭VI V V7 It6 Ger65 Fr43 Cad64", fixed: [0],
          why: "הבס נשאר על סי♭. צליל אחד נוסף, סול♯, הפך את [♭VI] לחץ שמכוון אל לה.",
        },
        {
          kind: "quiz",
          prompt: "איזה מאלה הוא [It6] בדו מינור?",
          options: ["לה♭–דו–סול♭", "לה–דו–פה♯", "לה♭–דו–פה♯"], answer: 2,
          why: "{♭6} בבס, {♯4} מעליו, והטוניקה באמצע. עם סול♭ זו כבר ספטימה קטנה, והיא תרצה להיסגר ולא להיפתח.",
        },
        {
          kind: "quiz",
          prompt: "למה [Ger65] לא ממהרת ישר אל [V]?",
          options: ["כי אין להן צלילים משותפים", "כי הבס והקווינטה שלו ירדו יחד, בקווינטות מקבילות", "כי {♯4} לא נפתר שם"], answer: 1,
          why: "בלה מינור: פה–דו ואחריו מי–סי. הקוורט־סקסט הקדנציאלי מפריד בין שתי הירידות.",
        },
        {
          kind: "quiz",
          prompt: "[Ger65] של דו מז'ור נשמעת בפסנתר בדיוק כמו ספטאקורד דומיננטי. של איזה סולם?",
          options: ["סול מז'ור", "רה♭ מז'ור", "לה♭ מז'ור"], answer: 1,
          why: "לה♭–דו–מי♭–סול♭ הוא [V7] של רה♭. אותם קלידים, ושתי יציאות: אחת החוצה ואחת פנימה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: לפתוח את הצבת",
      instructions: "שימו קודם את {♯4} ופתרו אותה אל {5}. {♭6} כבר יורדת בבס.",
      items: [
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h", rn: "It6 V", given: "b", harmony: "labels", open: true,
          lines: { s: "G#4 A4", a: "D4 C#4", t: "D3 E3", b: "Bb2 A2" },
          prompt: "שלושה צלילים לארבעה קולות: מכפילים את הטוניקה.",
        },
        {
          kind: "write", key: ["לה", "minor"], rhythm: "h h | w", rn: "iv6 Fr43 V", given: "b", harmony: "labels", open: true,
          lines: { s: "D5 D#5 E5", a: "A4 A4 G#4", t: "A3 B3 B3", b: "F3 F3 E3" },
          prompt: "רה, רה♯, מי באותו קול. סי יכול פשוט להישאר.",
        },
        {
          kind: "write", key: ["דו", "minor"], rhythm: "h h | h h | w", rn: "i6 Ger65 Cad64 V7 i", given: "b", harmony: "labels",
          lines: { s: "C5 F#4 G4 F4 Eb4", a: "Eb4 Eb4 Eb4 D4 C4", t: "G3 C4 C4 B3 G3", b: "Eb3 Ab2 G2 G2 C3" },
          prompt: "מי♭ הוא הקווינטה של [Ger65]. תנו לו לחכות עד [V7].",
        },
        {
          kind: "write", key: ["מי", "minor"], rhythm: "h h | h h", rn: "iv Ger65 Cad64 V", given: "sb", harmony: "labels", open: true,
          lines: { s: "C5 A#4 B4 B4", a: "E4 E4 E4 D#4", t: "C4 G3 G3 F#3", b: "A2 C3 B2 B2" },
          prompt: "החלפת קולות: הבס עולה מלה לדו, והסופרן יורד מדו ללה♯.",
        },
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h h | h h", rn: "I It6 V I", given: "b", harmony: "labels",
          lines: { s: "F4 E4 F4 D4", a: "D4 Bb3 C4 Bb3", t: "Bb3 Bb3 A3 F3", b: "Bb2 Gb2 F2 Bb2" },
          prompt: "במז'ור. שני הצלילים הזרים, סול♭ ומי, נפגשים על פה.",
        },
        {
          kind: "write", key: ["פה♯", "minor"], rhythm: "h h | h h", rn: "i Fr43 V i", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "i i6 iv iv6 V V7 It6 Ger65 Fr43", fixed: [0, 3],
          lines: { s: "C#5 B#4 C#5 C#5", a: "F#4 F#4 E#4 F#4", t: "A3 G#3 G#3 A3", b: "F#3 D3 C#3 F#2" },
          prompt: "סי♯ בסופרן. בחרו אחות שיודעת להיפתר ישר אל [V].",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "עקבו אחרי {♭6} ואחרי {♯4}. אחר כך בדקו את הקולות שביניהן.",
      items: [
        {
          kind: "hunt", key: ["סי", "minor"], rhythm: "h h | h h", rn: "i It6 V i", plant: "leading-tone",
          lines: { s: "B4 B4 A#4 B4", a: "F#4 E#4 C#4 D4", t: "D4 B3 C#4 B3", b: "B3 G3 F#3 B2" }, fix: { a: "F#4 E#4 F#4 D4" },
          why: "מי♯ באלט נזרק למטה. הבס כבר ירד אל פה♯, וחצי הטון שממול פשוט לא קרה: הצבת נפתחה רק מצד אחד.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], rhythm: "h h | h h", rn: "i6 Ger65 V i", plant: "parallel-fifths",
          lines: { s: "Bb4 Bb4 A4 Bb4", a: "D4 C#4 D4 D4", t: "G3 G3 F#3 G3", b: "Bb2 Eb3 D3 G2" }, fix: { s: "Bb4 Bb4 D5 Bb4" },
          why: "הסיכון המפורסם של [Ger65]: מי♭–סי♭ ואחריו רה–לה. התיקון המקובל הוא לעבור דרך קוורט־סקסט, ואפשר גם להרחיק את הקול.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], rhythm: "q q h | h h | w", rn: "I IV6 Ger65 Cad64 V7 I", plant: "cross-relation",
          lines: { s: "D5 Eb5 Db5 D5 C5 Bb4", a: "F4 G4 E4 F4 Eb4 D4", t: "Bb3 Bb3 Bb3 Bb3 A3 F3", b: "Bb2 G2 Gb2 F2 F2 Bb2" }, fix: { a: "F4 Eb4 E4 F4 Eb4 D4" },
          why: "מי♭ בסופרן, ומיד מי טבעי באלט. אם האלט עצמו עולה מי♭–מי–פה, שומעים קו אחד ולא שני קולות שמתווכחים.",
        },
        {
          kind: "hunt", key: ["פה♯", "minor"], rhythm: "h h | h h", rn: "i Fr43 V i", plant: "incomplete",
          lines: { s: "C#5 B#4 C#5 C#5", a: "F#4 F#4 E#4 F#4", t: "A3 F#3 G#3 A3", b: "F#3 D3 C#3 F#2" }, fix: { t: "A3 G#3 G#3 A3" },
          why: "בלי סול♯ זו [It6], שלושה צלילים בלבד. כדי שתהיה צרפתייה צריך את {2}.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], rhythm: "h h | h h | w", rn: "i Ger65 Cad64 V7 i", plant: "wrong-tone",
          lines: { s: "B4 A4 B4 A4 G4", a: "E4 E4 E4 D#4 B3", t: "G3 G3 G3 F#3 E3", b: "E3 C3 B2 B2 E2" }, fix: { s: "B4 A#4 B4 A4 G4" },
          why: "לה טבעי במקום לה♯. בלי {♯4} אין מרווח מוגדל, והאקורד נשאר סובדומיננטה עם ספטימה.",
        },
        {
          kind: "hunt", key: ["פה", "minor"], rhythm: "h h | h h", rn: "i It6 V i", plant: null,
          lines: { s: "Ab4 B4 C5 C5", a: "F4 F4 E4 F4", t: "F3 F3 G3 Ab3", b: "F3 Db3 C3 F2" },
          why: "לה♭–סי בסופרן היא סקונדה מוגדלת, אבל שני הצלילים שייכים ל־[Ger65] עצמה. כאן היא מותרת, ואפילו יפה.",
        },
      ],
    },
    {
      id: "bass",
      title: "בס ממוספר",
      instructions: "ספרה 6 עם סימן שמגביה, מעל {♭6}: זו הסקסטה המוגדלת. הספרות הנוספות אומרות איזו אחות.",
      items: [
        {
          kind: "write", key: ["סי", "minor"], rhythm: "q q q q | h h | h h | w", rn: "i v6 iv6 Fr43 V i6 ii°6 V7 i", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "F#5 F#5 E5 E#5 F#5 F#5 E5 C#5 B4",
            a: "F#4 F#4 G4 B4 A#4 B4 G4 E4 D4",
            t: "D4 C#4 B3 C#4 C#4 D4 C#4 A#3 F#3",
            b: "B3 A3 G3 G3 F#3 D3 E3 F#3 B2",
          },
          prompt: "בס קינה: ארבע תחנות מן הטוניקה אל הדומיננטה.",
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | q q h | h h | w", rn: "I V43 I6 vi Ger65 Cad64 V7 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "G4 Ab4 Bb4 C5 A4 Bb4 Ab4 G4",
            a: "Eb4 D4 Eb4 Eb4 Gb4 G4 F4 Eb4",
            t: "Bb3 Bb3 Bb3 Eb4 Eb4 Eb4 D4 Bb3",
            b: "Eb3 F3 G3 C3 Cb3 Bb2 Bb2 Eb3",
          },
          prompt: "במז'ור. הבס עצמו גולש בחצאי טונים: דו, דו♭, סי♭.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "סקסטה מוגדלת לא חייבת {♯4} בסופרן. לפעמים היא מסתתרת מתחת לצליל שלא זז.",
      items: [
        {
          kind: "write", key: ["מי", "minor"], rhythm: "h h | q q h | h h | w", rn: "i V6 i iv6 Ger65 Cad64 V7 i", given: "s", harmony: "choose",
          palette: "i i6 iv iv6 V V6 V7 VI It6 Ger65 Fr43 Cad64", fixed: [0, 7],
          lines: {
            s: "G4 F#4 G4 A4 A#4 B4 A4 G4",
            a: "E4 F#4 E4 E4 G4 G4 F#4 E4",
            t: "B3 B3 B3 C4 E4 E4 D#4 B3",
            b: "E3 D#3 E3 C3 C3 B2 B2 E3",
          },
          prompt: "לה, לה♯, סי. איזה בס ילך לקראתם?",
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "q q h | h h | h h | w", rn: "I ii6 V7 ♭VI Ger65 Cad64 V7 I", given: "s", harmony: "choose",
          palette: "I I6 ii6 IV iv V V7 vi ♭VI It6 Ger65 Fr43 Cad64", fixed: [0, 7], want: [uses(["It6", "Ger65", "Fr43"], 1)],
          lines: {
            s: "B4 A4 F#4 G4 G4 G4 F#4 G4",
            a: "G4 E4 C4 Bb3 C#4 D4 C4 B3",
            t: "D4 C4 A3 G3 Bb3 B3 A3 G3",
            b: "G3 C3 D3 Eb3 Eb3 D3 D3 G2",
          },
          prompt: "סול חוזר שלוש פעמים. שלבו מתחתיו סקסטה מוגדלת אחת לפחות.",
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
          prompt: "אקורד אחד, שתי יציאות.",
          steps: [
            "בחרו סולם וכתבו משפט קצר שמגיע אל [Ger65] ונפתר אל הקוורט־סקסט הקדנציאלי.",
            "כתבו את אותה סקסטה מוגדלת כספטאקורד דומיננטי, ופתרו אותה פנימה, אל סולם אחר לגמרי.",
            "נגנו את שתי הגרסאות עד האקורד הזה ועצרו. האם אפשר לנחש לאן ממשיכים?",
          ],
        },
      ],
    },
  ],
};
