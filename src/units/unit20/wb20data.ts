import { uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 20 - applied dominants. All music here is original. */

export const WB20: WorkbookData = {
  unit: 20,
  title: "דומיננטות משניות – תרגול",
  lede: "סימן היתק אחד, ודרגה מן השורה מרגישה לרגע כמו בית. שומעים מי קיבל שגריר, ואז כותבים אותו.",
  exercises: [
    {
      id: "ear",
      title: "לאן הצבע החדש מוביל?",
      instructions: "חפשו את הצליל שמחוץ לסולם, ושימו לב על איזה אקורד הוא נוחת.",
      items: [
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h", rn: "I V7/V V I",
          lines: { s: "A4 G#4 A4 F#4", a: "F#4 E4 E4 D4", t: "D4 D4 C#4 A3", b: "D3 E3 A2 D3" },
          prompt: "האקורד השני הוא…", options: ["[ii7], הכנה רגילה", "[V7/V], דומיננטה של הדומיננטה"], answer: 1,
          why: "סול♯ בסופרן. ב־[ii7] היה שם סול טבעי, והמשיכה אל לה הייתה חלשה בהרבה.",
        },
        {
          kind: "ear", key: ["דו", "major"], rhythm: "h h | h h | w", rn: "I V7/IV IV V I",
          lines: { s: "C5 Bb4 A4 B4 C5", a: "G4 G4 A4 G4 G4", t: "E4 E4 F4 D4 E4", b: "C3 C3 F3 G3 C3" },
          prompt: "הסופרן גולש למטה בחצאי טונים. לאן?", options: ["אל [V]", "אל [vi]", "אל [IV]"], answer: 2,
          why: "סי♭ הופך את הטוניקה לדומיננטה של פה. הבס לא זז, ובכל זאת התפקיד התחלף.",
        },
        {
          kind: "ear", key: ["לה♭", "major"], rhythm: "h h | h h | h h", rn: "I V43/vi vi ii6 V I",
          lines: {
            s: "Eb5 E5 F5 F5 Eb5 Eb5",
            a: "Ab4 Bb4 Ab4 Bb4 G4 Ab4",
            t: "C4 C4 C4 Bb3 Bb3 C4",
            b: "Ab3 G3 F3 Db3 Eb3 Ab2",
          },
          prompt: "למי ניתנה כאן דומיננטה משנית?", options: ["ל־[vi]", "ל־[ii]", "ל־[V]"], answer: 0,
          why: "מי טבעי הוא הצליל המוביל של פה. האוזן מציצה אל פה מינור ומיד חוזרת.",
        },
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I V65/ii ii V7 I",
          lines: { s: "D5 D5 C5 C5 B4", a: "D4 E4 E4 F#4 D4", t: "B3 B3 A3 A3 G3", b: "G2 G#2 A2 D3 G2" },
          prompt: "הפעם חצי הטון בבס. לאן הוא מטפס?", options: ["אל [IV]", "אל [ii]", "אל [vi]"], answer: 1,
          why: "הבס עולה סול–סול♯–לה. צליל מוביל בבס נותן קו חלק במקום קפיצה.",
        },
        {
          kind: "ear", key: ["פה", "minor"], rhythm: "h h | h h | w", rn: "i V42/iv iv6 V i",
          lines: { s: "Ab4 A4 Bb4 C5 C5", a: "F4 F4 F4 E4 F4", t: "C4 C4 Bb3 G3 Ab3", b: "F3 Eb3 Db3 C3 F2" },
          prompt: "במינור, מה קרה לטוניקה באקורד השני?",
          options: ["היא נעשתה מז'ורית ומובילה אל [iv]", "היא התחלפה ב־[VI]", "היא נעשתה מז'ורית וזה הסיום"], answer: 0,
          why: "לה טבעי נשמע לרגע כמו קרן אור, אבל עם מי♭ בבס זו דומיננטה של סי♭ מינור.",
        },
        {
          kind: "ear", key: ["מי♭", "major"], rhythm: "h h | h h | w", rn: "I vi ii65 V7 I",
          lines: { s: "G4 G4 F4 F4 Eb4", a: "Eb4 Eb4 Eb4 D4 Bb3", t: "Bb3 C4 C4 Ab3 G3", b: "Eb3 C3 Ab2 Bb2 Eb3" },
          prompt: "יש כאן דומיננטה משנית?", options: ["כן, אל [ii]", "כן, אל [V]", "לא, הכול בתוך הסולם"], answer: 2,
          why: "הספטימה של [ii65] יוצרת מתח, אבל אין אף צליל זר. בלי סימן היתק אין שגריר.",
        },
      ],
    },
    {
      id: "read",
      title: "מזהים בתווים",
      instructions: "סימן היתק שעולה הוא בדרך כלל צליל מוביל. שאלו לאן, ותדעו את שם האקורד.",
      items: [
        {
          kind: "label", key: ["סול", "major"], rhythm: "h h | h h | h h | h h", rn: "I V65/V V V42 I6 ii6 V7 I",
          lines: {
            s: "D5 E5 D5 D5 D5 E5 F#5 G5",
            a: "B4 A4 A4 A4 B4 A4 C5 B4",
            t: "G4 G4 F#4 F#4 G4 E4 D4 D4",
            b: "G3 C#3 D3 C3 B2 C3 D3 G2",
          },
          prompt: "סמנו דרגות.", palette: "I I6 ii6 V V7 V42 V65/V V7/IV", fixed: [0],
          why: "דו♯ עולה אל רה, ומיד אחריו דו טבעי יורד אל סי. בבס רואים את ההצצה החוצה ואת החזרה הביתה.",
        },
        {
          kind: "label", key: ["רה", "minor"], rhythm: "h h | h h | h h | w", rn: "i6 V65/iv iv V65/V V V7 i",
          lines: {
            s: "A4 A4 Bb4 B4 A4 G4 F4",
            a: "D4 D4 D4 E4 E4 E4 D4",
            t: "A3 C4 Bb3 D4 C#4 C#4 A3",
            b: "F3 F#3 G3 G#3 A3 A2 D3",
          },
          prompt: "במינור, עם שני שגרירים.", palette: "i i6 iv iv6 V V7 V65/iv V65/V V7/VI", fixed: [0],
          why: "בס עולה בחצאי טונים, וכל סימן ♯ בו הוא צליל מוביל: פה♯ אל סול, סול♯ אל לה.",
        },
        {
          kind: "quiz",
          prompt: "מה תפקיד הצליל המסומן?",
          music: {
            key: ["מי", "major"], rhythm: "h h | h h | w", rn: "I V7/IV IV V I", showRn: true, marks: [["s", 1]],
            lines: { s: "E5 D5 C#5 B4 B4", a: "G#4 G#4 E4 D#4 E4", t: "B3 B3 A3 F#3 G#3", b: "E3 E3 A2 B2 E3" },
          },
          options: ["צליל מוביל של לה", "הספטימה של [V7/IV]", "צליל שכן של מי"], answer: 1,
          why: "רה טבעי הוא הספטימה, ולכן הוא יורד. הצליל המוביל של לה הוא סול♯, והוא כבר היה בטוניקה.",
        },
        {
          kind: "quiz",
          prompt: "איזה סימן היתק צריך [V7/ii] בסי♭ מז'ור?",
          options: ["סי טבעי", "פה♯", "לה♭"], answer: 0,
          why: "[ii] הוא דו מינור, והצליל המוביל של דו הוא סי. האקורד: סול, סי, רה, פה.",
        },
        {
          kind: "quiz",
          prompt: "איזו דרגה במז'ור לא מקבלת דומיננטה משנית?",
          options: ["[iii]", "[vi]", "[vii°]"], answer: 2,
          why: "כדי להישמע כמו בית לרגע צריך אקורד מז'ורי או מינורי. אקורד מוקטן לא יכול לשמש טוניקה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: שגריר ויעד",
      instructions: "כתבו קודם את הצליל הכרומטי באותו קול שבו עמד הצליל הטבעי. אחר כך את השאר.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | w", rn: "I V7/V V", given: "sb", harmony: "figures", open: true,
          lines: { s: "C5 B4 C5", a: "A4 G4 G4", t: "F4 F4 E4", b: "F3 G3 C3" },
          prompt: "הצליל המוביל המקומי כבר בסופרן. אל תכפילו אותו.",
        },
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h h | w", rn: "I V7/IV IV", given: "b", harmony: "figures", open: true,
          lines: { s: "Bb4 Ab4 G4", a: "F4 F4 Eb4", t: "D4 D4 Bb3", b: "Bb2 Bb2 Eb3" },
          prompt: "הטוניקה הופכת לדומיננטה. איזה קול ירד אל הספטימה?",
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | w", rn: "I V7/vi vi", given: "b", harmony: "figures", open: true,
          lines: { s: "E5 E#5 F#5", a: "A4 B4 A4", t: "C#4 C#4 C#4", b: "A2 C#3 F#3" },
          prompt: "מי ומי♯ חייבים להיות באותו קול. בחרו באיזה.",
        },
        {
          kind: "write", key: ["מי", "minor"], rhythm: "h h | w", rn: "i V7/V V", given: "b", harmony: "figures", open: true,
          lines: { s: "E5 E5 D#5", a: "G4 F#4 F#4", t: "B3 A#3 B3", b: "E3 F#3 B2" },
          prompt: "במינור צריך שני סימני היתק: לה♯ ודו♯.",
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I V7/ii ii V7 I", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "I vi ii IV V7 V7/ii V65/V V7/IV", fixed: [0, 4],
          lines: { s: "G4 G#4 A4 F#4 G4", a: "D4 D4 C4 C4 B3", t: "B3 B3 A3 A3 G3", b: "G3 E3 A2 D3 G2" },
          prompt: "הסופרן מסגיר את התשובה. לאן מוביל סול♯?",
          want: [uses(["V7/ii"])],
        },
        {
          kind: "write", key: ["דו", "minor"], rhythm: "h h | w", rn: "iv vii°7/V V", given: "b", harmony: "figures", open: true,
          lines: { s: "C5 C5 B4", a: "Ab4 A4 G4", t: "F4 Eb4 D4", b: "F3 F#3 G3" },
          prompt: "גם [vii°7] יכול לשמש שגריר: הוא [V7] בלי היסוד. הבס כבר מטפס אל סול.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "הצליל הכרומטי הוא הראשון לבדיקה: מאיפה בא, לאן הולך, ואם יש רק אחד כזה.",
      items: [
        {
          kind: "hunt", key: ["סול", "minor"], rhythm: "h h | h h | w", rn: "i V7/iv iv V i", plant: "wrong-tone",
          lines: { s: "Bb4 Bb4 C5 A4 Bb4", a: "G4 G4 G4 F#4 G4", t: "D4 F4 Eb4 D4 D4", b: "G3 G3 C3 D3 G2" }, fix: { s: "Bb4 B4 C5 A4 Bb4" },
          why: "הסי♭ נשאר, והאקורד השני הוא סתם מינורי. בלי סי טבעי אין צליל מוביל אל דו, ואין דומיננטה משנית.",
        },
        {
          kind: "hunt", key: ["לה", "major"], rhythm: "h h | h h | w", rn: "I ii V7/V V I", plant: "cross-relation",
          lines: { s: "E5 D5 B4 B4 C#5", a: "A4 F#4 A4 G#4 A4", t: "C#4 B3 D#4 E4 E4", b: "A2 B2 B2 E3 A2" }, fix: { t: "C#4 D4 D#4 E4 E4" },
          why: "רה בסופרן, ומיד רה♯ בטנור. האוזן שומעת שני קולות שלא הסכימו על הסולם. כשהטנור עצמו שר רה–רה♯, ההתנגשות נעלמת.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], rhythm: "h h | h h | w", rn: "I V/vi vi ii6 V", plant: "doubled-leading-tone", open: true,
          lines: { s: "Eb5 D5 Eb5 F5 F5", a: "G4 B4 G4 F4 F4", t: "Bb3 B3 C4 C4 D4", b: "Eb3 G3 C3 Ab2 Bb2" }, fix: { a: "G4 G4 G4 F4 F4" },
          why: "סי טבעי באלט וגם בטנור. צליל מוביל, גם מקומי, שייך לקול אחד: שני קולות לא יכולים לעלות יחד אל דו.",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I V7/IV IV V7 I", plant: "seventh-resolution",
          lines: { s: "F5 Eb5 Bb4 Bb4 A4", a: "A4 A4 Bb4 G4 F4", t: "C4 C4 D4 E4 F4", b: "F3 F3 Bb3 C4 F3" }, fix: { s: "F5 Eb5 D5 Bb4 A4" },
          why: "מי♭ הוא הספטימה, והוא קופץ במקום לרדת אל רה. צליל זר שנכנס בחצי טון חייב גם לצאת בצעד.",
        },
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h | h h", rn: "I V65/IV IV V65/V V I", plant: "parallel-fifths",
          lines: { s: "D5 C5 B4 D5 C#5 D5", a: "A4 A4 G4 B4 A4 F#4", t: "F#4 D4 D4 E4 E4 A3", b: "D3 F#3 G3 G#3 A3 D3" }, fix: { t: "F#4 D4 D4 E4 E4 D4" },
          why: "הכרומטיקה תקינה. הבעיה באה אחריה: בקדנצה הטנור והבס קופצים יחד מקווינטה לקווינטה.",
        },
        {
          kind: "hunt", key: ["לה♭", "major"], rhythm: "h h | h h | w", rn: "I V7/ii V7/V V7 I", plant: null,
          lines: { s: "C5 Eb5 D5 Db5 C5", a: "Ab4 A4 Ab4 G4 Ab4", t: "Eb4 F4 F4 Eb4 Eb4", b: "Ab3 F3 Bb2 Eb3 Ab2" },
          why: "רה טבעי לא עלה אל מי♭, והוא לא טעות: בשרשרת של דומיננטות הצליל המוביל גולש בחצי טון למטה והופך לספטימה הבאה.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "סימן היתק ליד ספרה משנה את הצליל שהיא מציינת. סימן לבדו שייך לטרצה.",
      items: [
        {
          kind: "write", key: ["לה♭", "major"], rhythm: "h h | h h | h h | h h | h h", rn: "I V65/IV IV V65/V V V42 I6 ii65 V7 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "C5 Ab4 Ab4 Ab4 G4 Bb4 Ab4 Ab4 G4 Ab4",
            a: "Ab4 Gb4 F4 F4 Eb4 Eb4 Eb4 F4 Eb4 Eb4",
            t: "Eb4 Eb4 Db4 Bb3 Bb3 G3 C4 Bb3 Db4 C4",
            b: "Ab2 C3 Db3 D3 Eb3 Db3 C3 Db3 Eb3 Ab2",
          },
          prompt: "הבס מטפס בחצאי טונים אל הדומיננטה, ויורד חזרה בסולם.",
        },
        {
          kind: "write", key: ["סי", "minor"], rhythm: "h h | h h | h h | h h", rn: "i V7/III III V65/iv iv V65/V V i", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "D5 C#5 D5 B4 B4 B4 A#4 B4",
            a: "F#4 G4 F#4 F#4 E4 C#4 C#4 D4",
            t: "F#3 A3 A3 A3 G3 G#3 F#3 F#3",
            b: "B2 A2 D3 D#3 E3 E#3 F#3 B2",
          },
          prompt: "במינור, שלושה שגרירים בדרך אחת. לראשון אין אף סימן היתק. למה?",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "סימני ההיתק במנגינה מגלים את השגרירים. מצאו אותם קודם, והשלימו מסביבם.",
      items: [
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h | h h | h h", rn: "I V7/V V I6 V65/IV IV V7 I", given: "s", harmony: "choose",
          palette: "I I6 ii ii6 IV IV6 V V6 V7 V65 vi V7/V V65/V V43/V V7/IV V65/IV V7/vi", fixed: [0, 7],
          lines: {
            s: "F#4 G#4 A4 D5 C5 B4 C#5 D5",
            a: "F#4 E4 E4 A4 A4 G4 G4 F#4",
            t: "D4 D4 C#4 D4 D4 D4 A3 A3",
            b: "D3 E3 A3 F#3 F#3 G3 A3 D3",
          },
          prompt: "סול♯ עולה, דו טבעי יורד. לכל אחד מהם דומיננטה משלו.",
          want: [uses(["V7/V", "V65/V", "V43/V"]), uses(["V7/IV", "V65/IV"])],
        },
        {
          kind: "write", key: ["סול", "minor"], rhythm: "h h | h h | h h | h h | w", rn: "i V7/iv iv V7/V V i6 iv V7 i", given: "s", harmony: "choose",
          palette: "i i6 ii°6 iv iv6 V V6 V7 V65 V43 VI V7/iv V65/iv V7/V V65/V V43/V V7/III", fixed: [0, 8],
          lines: {
            s: "Bb4 B4 C5 C#5 D5 D5 C5 C5 Bb4",
            a: "D4 F4 Eb4 E4 D4 D4 Eb4 D4 D4",
            t: "G3 G3 G3 G3 F#3 G3 G3 F#3 G3",
            b: "G2 G2 C3 A2 D3 Bb2 C3 D3 G2",
          },
          prompt: "הסופרן מטפס בחצאי טונים מ־{3} עד {5}. תנו לכל מדרגה כרומטית דומיננטה.",
          want: [uses(["V7/iv", "V65/iv"]), uses(["V7/V", "V65/V", "V43/V"])],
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
          prompt: "קחו שיר פשוט שאתם מכירים, והוסיפו לו שגרירים.",
          steps: [
            "רשמו את האקורדים המקוריים וסמנו כל מקום שבו הבס קופץ קוורטה למעלה או קווינטה למטה.",
            "הפכו שניים או שלושה מהאקורדים שלפני הקפיצה לדומיננטות משניות.",
            "נגנו את שתי הגרסאות. איפה הצבע עזר לשיר, ואיפה הוא הסתיר אותו?",
          ],
        },
      ],
    },
  ],
};
