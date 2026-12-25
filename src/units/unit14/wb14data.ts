import { uses, variety } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 14 - root motion in 5/3 chords, and III. All passages are original. */

export const WB14: WorkbookData = {
  unit: 14,
  title: "טכניקות 5/3 ו־iii – תרגול",
  lede: "קווינטה, טרצה או סקונדה: המרחק בין היסודות קובע כמה קולות נחים וכמה חייבים לזוז. ול־III יש תפקיד אחד מיוחד לו.",
  exercises: [
    {
      id: "roots-ear",
      title: "איך זזים היסודות?",
      instructions: "כל האקורדים במצב יסודי, ולכן הבס מספר הכול. שירו אותו לפני שבוחרים.",
      items: [
        {
          kind: "ear", key: ["דו", "major"], rhythm: "h h | h h", rn: "I iii IV V", open: true,
          lines: { s: "C5 B4 A4 G4", a: "G4 G4 F4 D4", t: "E4 E4 C4 B3", b: "C3 E3 F3 G3" },
          prompt: "הסופרן יורד {8-7-6-5}. מה תומך ב־{7}?", options: ["[I iii IV V]", "[I V IV V]", "[I vi IV V]"], answer: 0,
          why: "הבס עולה בטרצה, דו–מי, ואז בצעדים. סי יורד בלי מאבק, כי הוא קווינטה של iii ולא צליל מוביל.",
        },
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I vi ii V I",
          lines: { s: "D5 E5 E5 D5 B4", a: "G4 G4 A4 F#4 G4", t: "B3 B3 C4 D4 D4", b: "G3 E3 A2 D3 G2" },
          prompt: "חמישה אקורדים.", options: ["[I iii IV V I]", "[I vi ii V I]", "[I vi IV V I]"], answer: 1,
          why: "טרצה למטה, ואז שרשרת של קווינטות: מי–לה–רה–סול.",
        },
        {
          kind: "ear", key: ["לה", "minor"], rhythm: "h h | h h", rn: "i III iv V", open: true,
          lines: { s: "A4 G4 F4 E4", a: "E4 E4 D4 B3", t: "C4 C4 A3 G#3", b: "A2 C3 D3 E3" },
          prompt: "במינור. האם אקורד 2 מינורי או מז'ורי?", options: ["[i VI iv V]", "[i III iv V]", "[i V iv V]"], answer: 1,
          why: "‏III במינור הוא מז'ורי: דו–מי–סול, הטוניקה של הסולם הרלטיבי. סול טבעי, וסול♯ מחכה ל־V.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I V vi iii IV", open: true,
          lines: { s: "A4 G4 F4 E4 D4", a: "F4 E4 D4 C4 Bb3", t: "C4 C4 A3 A3 F3", b: "F3 C3 D3 A2 Bb2" },
          prompt: "הסופרן יורד חמישה צעדים. והבס?", options: ["[I V vi iii IV]", "[I V vi IV V]", "[I iii vi V IV]"], answer: 0,
          why: "קווינטה, צעד, קווינטה, צעד. ‏iii תומך ב־{7} היורד באמצע הקו.",
        },
        {
          kind: "ear", key: ["מי", "minor"], rhythm: "h h | h h | h h", rn: "i VI III iv V i",
          lines: { s: "B4 C5 B4 A4 F#4 G4", a: "G4 G4 G4 E4 D#4 E4", t: "E4 E4 D4 C4 B3 B3", b: "E3 C3 G2 A2 B2 E3" },
          prompt: "שישה אקורדים. חפשו את הרגע המואר.", options: ["[i VI III iv V i]", "[i iv III iv V i]", "[i VI iv ii°6 V i]"], answer: 0,
          why: "‏VI–III הם שני משולשים מז'וריים בקווינטה זה מזה, והאוזן כמעט משתכנעת שהגענו לסול מז'ור.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "ספרו צלילים משותפים. המספר מגלה את המרחק בין היסודות.",
      items: [
        {
          kind: "label", key: ["רה", "major"], rhythm: "h h | h h | h h | w", rn: "I iii vi IV ii V I",
          lines: {
            s: "A4 A4 B4 B4 G4 A4 F#4",
            a: "D4 C#4 D4 D4 E4 E4 D4",
            t: "F#3 F#3 F#3 G3 B3 C#4 A3",
            b: "D3 F#3 B2 G2 E3 A2 D3",
          },
          prompt: "כל המשולשים במצב יסודי. סמנו דרגות.", palette: "I ii iii IV V vi", fixed: [0],
          why: "‏iii–vi ו־ii–V–I הם קווינטות יורדות. ‏vi–IV–ii הן טרצות יורדות.",
        },
        {
          kind: "quiz",
          prompt: "באיזה זוג אין אף צליל משותף?",
          options: ["[I vi]", "[ii V]", "[IV V]", "[I iii]"], answer: 2,
          why: "יסודות במרחק סקונדה: אפס צלילים משותפים. שם הקולות העליונים חייבים לנוע נגד הבס.",
        },
        {
          kind: "quiz",
          prompt: "למה מותר לצליל המסומן לרדת?",
          music: {
            key: ["סי♭", "major"], rhythm: "h h h h", rn: "I iii IV V", showRn: true, open: true, marks: [["s", 1]],
            lines: { s: "Bb4 A4 G4 F4", a: "F4 F4 Eb4 C4", t: "D4 D4 Bb3 A3", b: "Bb2 D3 Eb3 F3" },
          },
          options: ["כי הוא קווינטה של iii ולא טרצה של V", "כי הוא בסופרן", "כי האקורד הבא הוא V"], answer: 0,
          why: "המשיכה למעלה נולדת מתוך דומיננטה. מחוץ לה, {7} הוא מדרגה רגילה בסולם.",
        },
        {
          kind: "quiz",
          prompt: "בסי מינור, אילו צלילים יש ב־III?",
          options: ["רה, פה♯, לה", "רה, פה♯, לה♯", "רה, פה, לה"], answer: 0,
          why: "לה טבעי. הגבהה אל לה♯ שמורה לאקורדים דומיננטיים, וכאן היא הייתה הופכת את המשולש למוגדל.",
        },
        {
          kind: "label", key: ["דו", "minor"], rhythm: "h h | h h | h h | w", rn: "i III iv i6 iv V i",
          lines: {
            s: "C5 Bb4 Ab4 C5 C5 B4 C5",
            a: "G4 G4 F4 G4 Ab4 G4 G4",
            t: "Eb4 Eb4 C4 C4 F4 D4 Eb4",
            b: "C3 Eb3 F3 Eb3 F3 G3 C3",
          },
          prompt: "במינור. מי♭ בבס פעמיים, אבל לא אותו אקורד.", palette: "i i6 III iv V VI", fixed: [0],
          why: "עם סי♭ זה III, ועם דו זה i6. צליל אחד מפריד ביניהם.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: לפי מרחק היסודות",
      instructions: "קווינטה: צליל אחד נשאר. טרצה: שניים. סקונדה: אף אחד, וכולם נגד הבס.",
      items: [
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | w", rn: "ii V I", given: "b", harmony: "labels",
          lines: { s: "B4 G#4 A4", a: "F#4 E4 E4", t: "D4 B3 C#4", b: "B2 E3 A2" },
          prompt: "קווינטות יורדות. החזיקו את הצליל המשותף באותו קול.",
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | w", rn: "I vi IV", given: "b", harmony: "labels", open: true,
          lines: { s: "Eb5 Eb5 Eb5", a: "G4 G4 Ab4", t: "Bb3 C4 C4", b: "Eb3 C3 Ab2" },
          prompt: "טרצות יורדות. בכל מעבר רק קול עליון אחד צריך לזוז.",
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h", rn: "I iii IV V", given: "sb", harmony: "labels", open: true,
          lines: { s: "G4 F#4 E4 D4", a: "D4 D4 C4 A3", t: "B3 B3 G3 F#3", b: "G2 B2 C3 D3" },
          prompt: "התפקיד המיוחד של iii. הקולות החיצוניים נעים זה מול זה.",
        },
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h | h h", rn: "i III iv V", given: "b", harmony: "figures", open: true,
          lines: { s: "D5 C5 Bb4 A4", a: "A4 A4 G4 E4", t: "F4 F4 D4 C#4", b: "D3 F3 G3 A3" },
          prompt: "במינור: דו טבעי ב־III, דו♯ ב־V. שמרו אותם רחוקים זה מזה.",
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h", rn: "I iii vi IV", given: "s", harmony: "choose", open: true,
          palette: "I ii iii IV V vi", fixed: [0],
          lines: { s: "C5 C5 D5 D5", a: "A4 A4 A4 Bb4", t: "F4 E4 F4 F4", b: "F3 A3 D3 Bb2" },
          prompt: "שני זוגות של צלילים שחוזרים. החליפו מתחתיהם הרמוניה, בלי לחזור על אף אקורד.",
          want: [variety("I ii iii IV V vi".split(" "), 4)],
        },
        {
          kind: "write", key: ["סי", "minor"], rhythm: "h h | h h", rn: "i VI III iv", given: "sb", harmony: "choose", open: true,
          palette: "i III iv V VI", fixed: [0],
          lines: { s: "D5 D5 F#5 G5", a: "F#4 G4 A4 G4", t: "B3 B3 D4 B3", b: "B2 G2 D3 E3" },
          prompt: "קולות חיצוניים נתונים. קבעו דרגות והשלימו.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. האזינו, הקישו על האקורד שבו היא נשמעת, ובחרו מה היא.",
      items: [
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h", rn: "I iii IV V", plant: "parallel-octaves", open: true,
          lines: { s: "D5 C#5 B4 A4", a: "A4 A4 G4 A4", t: "F#4 F#4 D4 C#4", b: "D3 F#3 G3 A3" }, fix: { a: "A4 A4 G4 E4" },
          why: "בין IV ל־V, במרחק סקונדה, האלט עולה יחד עם הבס, סול–לה. שלושת הקולות העליונים צריכים לרדת.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], rhythm: "h h | h h | w", rn: "i III iv V i", plant: "melodic",
          lines: { s: "G4 F4 Eb4 D4 D4", a: "D4 D4 C4 A3 Bb3", t: "Bb3 Bb3 Eb3 F#3 G3", b: "G2 Bb2 C3 D3 G2" }, fix: { t: "Bb3 Bb3 G3 F#3 G3" },
          why: "הטנור עולה ממי♭ אל פה♯. הסופרן דווקא בסדר: הוא משתמש בפה הטבעי, בירידה, מעל III.",
        },
        {
          kind: "hunt", key: ["מי", "major"], rhythm: "h h | h h | w", rn: "I iii IV V I", plant: null,
          lines: { s: "E5 D#5 C#5 B4 B4", a: "G#4 B4 A4 F#4 G#4", t: "B3 B3 E4 D#4 E4", b: "E3 G#3 A3 B3 E3" },
          why: "רה♯ בסופרן יורד, ומותר לו: הוא קווינטה של iii. רה♯ שב־V נפתר כרגיל אל מי.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], rhythm: "h h | h h | w", rn: "I iii vi IV V", plant: "parallel-fifths", open: true,
          lines: { s: "Bb4 D5 Eb5 Eb5 D5", a: "G4 G4 G4 Ab4 F4", t: "Bb3 Bb3 C4 C4 Bb3", b: "Eb3 G3 C3 Ab2 Bb2" }, fix: { s: "Eb5 D5 Eb5 Eb5 D5" },
          why: "הסופרן קופץ בטרצה יחד עם הבס, מקווינטה לקווינטה. כשהוא מתחיל על מי♭ הוא יורד בצעד, נגד הבס.",
        },
        {
          kind: "hunt", key: ["סי", "minor"], rhythm: "h h | h h | w", rn: "i VI III iv V", plant: "parallel-octaves", open: true,
          lines: { s: "F#5 G5 F#5 E5 C#5", a: "B4 B4 A4 G4 F#4", t: "D4 D4 D4 E4 A#3", b: "B2 G2 D3 E3 F#3" }, fix: { t: "D4 D4 D4 B3 A#3" },
          why: "הטנור עולה רה–מי עם הבס. ‏III–iv הוא צעד של סקונדה: אין צליל משותף, וכולם יורדים מול הבס.",
        },
        {
          kind: "hunt", key: ["לה♭", "major"], rhythm: "h h | h h | w", rn: "I iii IV V I", plant: "leading-tone",
          lines: { s: "C5 C5 Ab4 G4 C5", a: "Ab4 G4 F4 Eb4 Eb4", t: "Eb4 Eb4 Db4 Bb3 C4", b: "Ab2 C3 Db3 Eb3 Ab2" }, fix: { s: "C5 C5 Ab4 G4 Ab4" },
          why: "פעמיים סול: באלט הוא יורד מתוך iii, וזה מצוין. בסופרן הוא הטרצה של V, ושם הוא חייב לעלות אל לה♭.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "ליד כל צעד בבס רשמו 5, 3 או 2, לפי המרחק בין היסודות. זה מסמן מראש איפה הסכנה.",
      items: [
        {
          kind: "write", key: ["רה♭", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I iii IV I6 vi ii65 Cad64 V7 I",
          given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "Db5 C5 Bb4 Ab4 Db5 Db5 Db5 C5 Db5",
            a: "F4 F4 Db4 Db4 F4 Eb4 F4 Eb4 Db4",
            t: "Ab3 Ab3 Gb3 Ab3 Bb3 Bb3 Ab3 Gb3 F3",
            b: "Db3 F3 Gb3 F3 Bb2 Gb2 Ab2 Ab2 Db3",
          },
          prompt: "חמישה במולים. בהתחלה שתי שורות נגדיות: הבס עולה אל {4}, והסופרן יכול לרדת מולו.",
        },
        {
          kind: "write", key: ["פה♯", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i III VI iv V i6 iiø65 V7 i",
          given: "b", harmony: "figures",
          lines: {
            s: "A4 A4 F#4 F#4 E#4 F#4 F#4 E#4 F#4",
            a: "F#4 E4 D4 D4 C#4 C#4 D4 C#4 C#4",
            t: "C#4 C#4 A3 B3 G#3 A3 G#3 B3 A3",
            b: "F#3 A3 D3 B2 C#3 A2 B2 C#3 F#2",
          },
          prompt: "במינור. ‏III ו־VI מצלצלים לרגע כמו לה מז'ור.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "חפשו {8-7-6} או {1-7-6} יורד: ‏iii יכול לשאת את {7} בדרך למטה.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I iii IV I6 IV ii65 Cad64 V7 I",
          given: "s", harmony: "choose", palette: "I I6 ii ii6 ii7 ii65 iii IV IV6 V V6 V7 V65 V43 V42 vi vii°6 Cad64", fixed: [0, 8],
          lines: {
            s: "F5 E5 D5 C5 D5 D5 C5 Bb4 A4",
            a: "A4 A4 F4 F4 F4 G4 A4 G4 F4",
            t: "C4 C4 D4 F4 F4 F4 F4 E4 C4",
            b: "F3 A3 Bb3 A3 Bb3 Bb3 C4 C3 F3",
          },
          prompt: "ארבעה צעדים בירידה, ואז קדנצה.",
          want: [uses(["iii"])],
        },
        {
          kind: "write", key: ["סול", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i III iv V VI iv V V7 i",
          given: "s", harmony: "choose", palette: "i i6 ii°6 iiø65 III iv iv6 V V6 V7 V65 V43 V42 VI vii°6 Cad64", fixed: [0, 8],
          lines: {
            s: "G4 F4 Eb4 D4 G4 C5 A4 F#4 G4",
            a: "Bb3 Bb3 G3 D4 Bb3 Eb4 D4 C4 Bb3",
            t: "D3 D3 G3 F#3 G3 G3 F#3 A3 G3",
            b: "G2 Bb2 C3 D3 Eb3 C3 D3 D3 G2",
          },
          prompt: "במינור. פה טבעי באקורד השני, ופה♯ לפני האחרון: מה כל אחד מבקש?",
          want: [uses(["III"])],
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
          prompt: "כתבו שני משפטים של ארבע תיבות על אותה מנגינה יורדת, {8-7-6-5-4-3-2-1}.",
          steps: [
            "במשפט הראשון תמכו ב־{7} עם iii, ובשני מצאו לו פתרון אחר.",
            "חזרו על שניהם במינור טבעי, עם III, והשאירו את ההגבהה רק לקדנצה.",
            "רשמו ליד כל צעד של היסודות: קווינטה, טרצה או סקונדה. איזה סוג שולט אצלכם?",
          ],
        },
      ],
    },
  ],
};
