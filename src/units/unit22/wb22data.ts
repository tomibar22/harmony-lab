import { WorkbookData } from "../../workbook/tasks";

/** Unit 22 - mixture: chords borrowed from the parallel mode, and the Picardy
 *  third. All music here is original. */

export const WB22: WorkbookData = {
  unit: 22,
  title: "מיקסטורה – תרגול",
  lede: "אותו בית, אור אחר. שומעים איזה צליל התקדר, ואז כותבים אותו ומורידים אותו לאן שהוא רוצה.",
  exercises: [
    {
      id: "ear",
      title: "מה התקדר?",
      instructions: "הטוניקה לא זזה. חפשו את האקורד שנשמע כאילו הגיע ממינור, או להפך.",
      items: [
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h", rn: "I IV iv I",
          lines: { s: "A4 B4 Bb4 A4", a: "F#4 G4 G4 F#4", t: "D4 D4 D4 D4", b: "D3 G2 G2 D3" },
          prompt: "מה השתנה בין האקורד השני לשלישי?", options: ["הבס ירד", "הטרצה ירדה בחצי טון", "שום דבר, זה אותו אקורד"], answer: 1,
          why: "סי נעשה סי♭, ו־[IV] התקדר ל־[iv]. משם נשאר לו רק חצי טון עד לה.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h", rn: "I ii6 V7 ♭VI", open: true,
          lines: { s: "C5 D5 E5 F5", a: "A4 G4 G4 F4", t: "C4 Bb3 Bb3 Ab3", b: "F3 Bb2 C3 Db3" },
          prompt: "הקדנצה נמנעת. לאן הבס מטפס?", options: ["טון שלם, אל [vi]", "חצי טון, אל [♭VI]"], answer: 1,
          why: "דו עולה אל רה♭, והאקורד מז'ורי וזוהר. ב־[vi] הבס היה עולה אל רה, והצבע היה מינורי.",
        },
        {
          kind: "ear", key: ["לה", "major"], rhythm: "h h | h h", rn: "I IV V7 vi", open: true,
          lines: { s: "C#5 D5 B4 A4", a: "A4 A4 G#4 F#4", t: "E4 F#4 D4 C#4", b: "A3 D3 E3 F#3" },
          prompt: "עוד קדנצה נמנעת. לאן הפעם?", options: ["טון שלם, אל [vi]", "חצי טון, אל [♭VI]"], answer: 0,
          why: "פה♯ שייך ללה מז'ור. זו ההפתעה הביתית, בלי שום צליל שאול.",
        },
        {
          kind: "ear", key: ["סול", "minor"], rhythm: "h h | h h", rn: "i iv V7 I",
          lines: { s: "D5 C5 C5 B4", a: "D4 Eb4 D4 D4", t: "Bb3 G3 F#3 G3", b: "G3 C3 D3 G2" },
          prompt: "איך המשפט נסגר?", options: ["במינור, כמו שהתחיל", "על טוניקה מז'ורית", "על אקורד אחר, לא הטוניקה"], answer: 1,
          why: "סי טבעי בסופרן: טרצת פיקרדי. הבית אותו בית, והמנורה נדלקה ברגע האחרון.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I I6 iiø65 V7 I",
          lines: { s: "F4 F4 Gb4 F4 F4", a: "D4 D4 C4 Eb4 D4", t: "Bb3 Bb3 Bb3 A3 Bb3", b: "Bb2 D3 Eb3 F3 Bb2" },
          prompt: "איזה אקורד הכנה שמעתם לפני [V7]?", options: ["[ii65] הרגיל, עם סול", "[iiø65] השאול, עם סול♭"], answer: 1,
          why: "סול♭ נשען על פה משני הצדדים. עם סול הנשיפה הייתה בהירה יותר.",
        },
        {
          kind: "ear", key: ["מי", "major"], rhythm: "h h | h h | w", rn: "I ♭VI iv V I",
          lines: { s: "G#4 G4 A4 F#4 E4", a: "E4 E4 E4 D#4 B3", t: "B3 C4 C4 B3 G#3", b: "E3 C3 A2 B2 E3" },
          prompt: "הרבה צבע זר. האם הבית התחלף?", options: ["כן, זו מודולציה", "לא, הטוניקה נשארה מי"], answer: 1,
          why: "[♭VI] ו־[iv] הגיעו ממי מינור, אבל הדומיננטה והטוניקה לא זזו. החליפו צבע, לא מרכז.",
        },
      ],
    },
    {
      id: "read",
      title: "מזהים את האורח",
      instructions: "בדקו כל סימן מזדמן: האם הוא {♭6} שהושאל, או סימן שכבר הכרתם?",
      items: [
        {
          kind: "label", key: ["רה", "major"], rhythm: "q q q q | h h | w", rn: "I I6 IV iv Cad64 V7 I",
          lines: {
            s: "A4 A4 B4 Bb4 A4 G4 F#4",
            a: "F#4 A4 G4 G4 F#4 E4 D4",
            t: "D4 D4 D4 D4 D4 C#4 A3",
            b: "D3 F#3 G3 G3 A3 A2 D3",
          },
          prompt: "סמנו דרגות. שימו לב לאות גדולה ולאות קטנה.", palette: "I I6 ii6 IV iv V7 vi ♭VI Cad64", fixed: [0],
          why: "חצי הטון סי–סי♭–לה עובר כולו בסופרן, ו־[IV] מתקדר בדרך.",
        },
        {
          kind: "label", key: ["מי", "minor"], rhythm: "h h | h h | h h | w", rn: "i iv6 V i6 ii°6 V7 I",
          lines: {
            s: "B4 A4 B4 B4 A4 A4 G#4",
            a: "E4 E4 D#4 E4 F#4 D#4 E4",
            t: "G3 A3 F#3 G3 C4 B3 B3",
            b: "E3 C3 B2 G2 A2 B2 E3",
          },
          prompt: "ועכשיו במינור. הביטו היטב באקורד האחרון.", palette: "i i6 I iv iv6 ii°6 V V7 VI", fixed: [0],
          why: "סול♯ בסוף: המינור שאל מן המז'ור. לכן הטוניקה האחרונה נכתבת [I], באות גדולה.",
        },
        {
          kind: "quiz",
          prompt: "אילו צלילים יש ב־[♭VI] של מי♭ מז'ור?",
          options: ["דו♭–מי♭–סול♭", "דו–מי♭–סול", "דו♭–מי♭–סול"], answer: 0,
          why: "אקורד מז'ורי על {♭6}. דו♭ וסול♭ מגיעים ממי♭ מינור, ומי♭ משותף לשני הצדדים.",
        },
        {
          kind: "quiz",
          prompt: "איזה צליל מכפילים ב־[♭VI], ולמה?",
          music: {
            key: ["לה♭", "major"], rhythm: "h h | w", rn: "IV V7 ♭VI", showRn: true, marks: [["s", 2]], open: true,
            lines: { s: "Ab4 G4 Ab4", a: "F4 Db4 Cb4", t: "Db4 Bb3 Ab3", b: "Db3 Eb3 Fb3" },
          },
          options: ["את היסוד, כי הוא בבס", "את הטרצה, כי הצליל המוביל עולה אליה", "את הקווינטה, כי היא יציבה"], answer: 1,
          why: "סול עולה ללה♭ כמו תמיד, ולכן יש שניים כאלה. {♭6} עצמו רגיש, ועדיף להשאיר אותו לבד בבס.",
        },
        {
          kind: "quiz",
          prompt: "יצירה בדו מינור נגמרת על דו–מי–סול. מה קרה?",
          options: ["מודולציה לדו מז'ור", "טוניקיזציה של פה מינור", "טרצת פיקרדי"], answer: 2,
          why: "אקורד אחד לא מחליף בית. {3} המוגבהת הושאלה מדו מז'ור, לסיום בלבד.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: לשאול ולהחזיר",
      instructions: "{♭6} יורדת אל {5} בחצי טון, באותו קול. סמנו אותה לפני שאתם ממלאים את השאר.",
      items: [
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h h | h h", rn: "I iv V I", given: "sb", harmony: "labels",
          lines: { s: "D5 Eb5 C5 D5", a: "Bb4 Bb4 A4 Bb4", t: "F4 Gb4 F4 F4", b: "Bb3 Eb3 F3 Bb2" },
          prompt: "סול♭ באחד הקולות הפנימיים. לאן הוא ממשיך?",
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | w", rn: "IV iv I", given: "b", harmony: "labels",
          lines: { s: "E5 Eb5 D5", a: "G4 G4 G4", t: "C4 C4 B3", b: "C3 C3 G2" },
          prompt: "מי, מי♭, רה. כל הירידה בקול אחד.",
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h", rn: "V7 ♭VI", given: "b", harmony: "labels", open: true,
          lines: { s: "G#4 A4", a: "D4 C4", t: "B3 A3", b: "E3 F3" },
          prompt: "הנמנעת המושאלת. הצליל המוביל עדיין עולה.",
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h", rn: "I iiø65 V7 I", given: "b", harmony: "labels",
          lines: { s: "C5 Db5 C5 C5", a: "A4 G4 Bb4 A4", t: "F4 F4 E4 F4", b: "F3 Bb3 C4 F3" },
          prompt: "פה הוא הספטימה של [iiø65]. החזיקו אותו באותו קול, ואז הורידו.",
        },
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h | w", rn: "iv V7 I", given: "b", harmony: "labels",
          lines: { s: "D5 C#5 D5", a: "G4 G4 F#4", t: "Bb3 A3 A3", b: "G2 A2 D3" },
          prompt: "סיימו בטרצת פיקרדי.",
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | h h", rn: "I iv V I", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "I I6 ii6 IV iv vi ♭VI V V7", fixed: [0, 3],
          lines: { s: "Bb4 Cb5 Bb4 Bb4", a: "G4 Ab4 F4 G4", t: "Eb4 Eb4 D4 Eb4", b: "Eb3 Ab2 Bb2 Eb3" },
          prompt: "דו♭ בסופרן. מי מהאקורדים מכיל אותו?",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "עקבו אחרי הצליל השאול מהרגע שהוא מופיע ועד שהוא נפתר.",
      items: [
        {
          kind: "hunt", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I vi iv V I", plant: "cross-relation",
          lines: { s: "G4 G4 G4 F#4 G4", a: "D4 G4 Eb4 D4 D4", t: "B3 B3 C4 A3 B3", b: "G3 E3 C3 D3 G2" }, fix: { a: "D4 E4 Eb4 D4 D4" },
          why: "מי טבעי בבס, ומיד מי♭ באלט. אם האלט עצמו נמצא על מי ויורד משם, ההתקדרות נשמעת כתנועה אחת.",
        },
        {
          kind: "hunt", key: ["לה", "major"], rhythm: "h h | h h", rn: "I iv V7 I", plant: "borrowed",
          lines: { s: "E5 F5 B4 C#5", a: "A4 A4 G#4 A4", t: "C#4 D4 D4 C#4", b: "A2 D3 E3 A2" }, fix: { s: "E5 F5 E5 E5" },
          why: "פה הגיע מלה מינור ורוצה רק דבר אחד: לרדת אל מי. כאן הסופרן קפץ ממנו והשאיר אותו תלוי.",
        },
        {
          kind: "hunt", key: ["סול", "major"], rhythm: "h h | h h", rn: "I iv V I", plant: "melodic",
          lines: { s: "G5 Eb5 F#5 G5", a: "B4 C5 A4 B4", t: "D4 Eb4 D4 D4", b: "G3 C3 D3 G3" }, fix: { s: "G5 G5 F#5 G5" },
          why: "מי♭–פה♯ בסופרן: סקונדה מוגדלת. {♭6} ו־{7} מושכות לכיוונים הפוכים, ולכן לא שמים אותן זו אחר זו באותו קול.",
        },
        {
          kind: "hunt", key: ["רה♭", "major"], rhythm: "h h | h h", rn: "I iiø65 V7 I", plant: "wrong-tone",
          lines: { s: "Ab4 Bb4 Ab4 Ab4", a: "F4 Eb4 Gb4 F4", t: "Db4 Db4 C4 Db4", b: "Db3 Gb3 Ab3 Db3" }, fix: { s: "Ab4 Bbb4 Ab4 Ab4" },
          why: "הסימון מבטיח אקורד חצי־מוקטן, אבל בסופרן נשאר סי♭ של המז'ור. בלי סי♭♭ אין כאן שום השאלה.",
        },
        {
          kind: "hunt", key: ["סול", "major"], rhythm: "h h | h h | h h", rn: "I V ♭VI iv V I", plant: "parallel-fifths",
          lines: { s: "D5 D5 Bb4 C5 A4 B4", a: "G4 F#4 G4 G4 F#4 G4", t: "B3 A3 Bb3 Eb4 D4 D4", b: "G3 D3 Eb3 C3 D3 G2" }, fix: { t: "B3 A3 Eb4 Eb4 D4 D4" },
          why: "הבס עלה בחצי טון, והטנור עלה איתו: קווינטה אל קווינטה. זו הסכנה הקבועה של כל קדנצה נמנעת, גם המושאלת.",
        },
        {
          kind: "hunt", key: ["מי", "major"], rhythm: "h h | h h | w", rn: "I IV6 iv6 V I", plant: null,
          lines: { s: "B4 A4 A4 B4 G#4", a: "E4 E4 E4 D#4 B3", t: "G#3 A3 A3 F#3 E3", b: "E3 C#3 C3 B2 E3" },
          why: "דו♯ ואחריו דו נראים חשודים, אבל שניהם בבס. זו ירידה כרומטית חלקה, והכול במקום.",
        },
      ],
    },
    {
      id: "bass",
      title: "בס ממוספר",
      instructions: "סימן היתק ליד ספרה הוא הצליל השאול. סימן לבדו מתייחס לטרצה.",
      items: [
        {
          kind: "write", key: ["סי", "minor"], rhythm: "h h | h h | h h | h h | w", rn: "i V6 i iv6 V i6 ii°6 V7 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "B4 C#5 D5 E5 F#5 F#5 E5 E5 D#5",
            a: "F#4 F#4 F#4 B4 A#4 B4 G4 F#4 F#4",
            t: "D4 C#4 B3 B3 C#4 D4 C#4 A#3 B3",
            b: "B3 A#3 B3 G3 F#3 D3 E3 F#3 B2",
          },
          prompt: "מינור עד הצליל שלפני האחרון. מה אומר הסימן האחרון?",
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I I6 ii6 V7 ♭VI iiø65 Cad64 V7 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "A4 A4 B4 C#5 D5 D5 D5 C#5 D5",
            a: "F#4 F#4 E4 G4 F4 Bb4 A4 G4 F#4",
            t: "D4 D4 B3 E4 D4 E4 F#4 E4 D4",
            b: "D3 F#3 G3 A3 Bb3 G3 A3 A2 D3",
          },
          prompt: "באמצע הדרך הקדנצה נשמטת אל אקורד זר, ורק הקדנצה השנייה מגיעה הביתה.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "צליל עם סימן היתק הוא ההזמנה לאורח. בחרו לו אקורד, ואז השלימו סביבו.",
      items: [
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | q q q q | h h | w", rn: "I V43 I6 IV iv I6 Cad64 V7 I", given: "s", harmony: "choose",
          palette: "I I6 ii ii6 IV iv V V6 V7 V43 vi ♭VI Cad64", fixed: [0, 8],
          lines: {
            s: "B4 C5 D5 E5 Eb5 D5 B4 A4 G4",
            a: "G4 F#4 G4 G4 G4 G4 G4 F#4 D4",
            t: "D4 D4 D4 C4 C4 D4 D4 C4 B3",
            b: "G2 A2 B2 C3 C3 B2 D3 D3 G2",
          },
          prompt: "שיא המנגינה הוא מי, ומיד אחריו מי♭.",
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I V6 I ii6 V7 ♭VI iiø65 V I", given: "s", harmony: "choose",
          palette: "I I6 ii6 IV iv iiø65 V V6 V7 vi ♭VI ♭III", fixed: [0, 8],
          lines: {
            s: "A4 G4 A4 Bb4 Bb4 Ab4 G4 G4 F4",
            a: "F4 G4 F4 D4 E4 F4 F4 E4 C4",
            t: "C4 C4 C4 G3 G3 Db4 Db4 C4 A3",
            b: "F3 E3 F3 Bb2 C3 Db3 Bb2 C3 F2",
          },
          prompt: "כאן הסופרן נושא דווקא את {♭3}. איזה אקורד שאול מתאים לו אחרי הדומיננטה?",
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
          prompt: "משפט אחד בשני אורות.",
          steps: [
            "כתבו שמונה תיבות במז'ור עם אקורדים דיאטוניים בלבד.",
            "כתבו אותן שוב, והחליפו שני אקורדים באחים השאולים שלהם. הסופרן יכול להישאר כמעט זהה.",
            "נגנו את שתי הגרסאות ברצף. באיזה מקום ההשאלה הכי מוצדקת, ובאיזה היא סתם צבע?",
          ],
        },
      ],
    },
  ],
};
