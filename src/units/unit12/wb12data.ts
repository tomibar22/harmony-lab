import { doubles, sopranoOn, uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 12 - vi and IV6. All passages are original. */

export const WB12: WorkbookData = {
  unit: 12,
  title: "VI ו־IV6 — תרגול",
  lede: "שני אקורדים על אותו בס, {6}. האחד קרוב לבית ויודע להתחפש אליו, השני כבר בדרך אל הדומיננטה.",
  exercises: [
    {
      id: "sixth-ear",
      title: "מה קורה מעל 6?",
      instructions: "הקשיבו לרגע שבו הבס מגיע אל {6}. מאיפה הוא בא, ולאן הוא ממשיך?",
      items: [
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h", rn: "I ii6 V vi", open: true,
          lines: { s: "B4 A4 F#4 G4", a: "G4 E4 D4 B3", t: "D4 C4 A3 G3", b: "G3 C3 D3 E3" },
          prompt: "איך מסתיים המשפט?", options: ["[I ii6 V I]", "[I ii6 V vi]", "[I ii6 V I6]"], answer: 1,
          why: "הסופרן הגיע הביתה, פה♯–סול. הבס לא: הוא עלה צעד במקום לקפוץ. קדנצה נמנעת.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I vi IV V I",
          lines: { s: "C5 D5 D5 C5 A4", a: "A4 A4 Bb4 G4 F4", t: "F4 F4 F4 E4 C4", b: "F3 D3 Bb2 C3 F3" },
          prompt: "הבס יורד. באילו מרווחים?", options: ["[I vi IV V I]", "[I V6 IV V I]", "[I I6 IV V I]"], answer: 0,
          why: "פה, רה, סי♭: שתי טרצות יורדות. בכל צעד שני צלילים נשארים ורק אחד זז.",
        },
        {
          kind: "ear", key: ["לה", "minor"], rhythm: "h h | w", rn: "i iv6 V", open: true,
          lines: { s: "C5 D5 E5", a: "A4 A4 G#4", t: "E4 D4 B3", b: "A3 F3 E3" },
          prompt: "חצי קדנצה במינור.", options: ["[i iv V]", "[i ii°6 V]", "[i iv6 V]"], answer: 2,
          why: "הבס יורד חצי טון, פה–מי, והסופרן עולה מולו. זו החתימה של הקדנצה הפריגית.",
        },
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h", rn: "I V IV6 V6", open: true,
          lines: { s: "F#4 E4 G4 A4", a: "D4 C#4 D4 E4", t: "A3 A3 G3 E3", b: "D3 A2 B2 C#3" },
          prompt: "הבס מטפס בצעדים מ־{5}. מה מלווה את {6}?", options: ["[I V vi V6]", "[I V IV6 V6]", "[I V I V6]"], answer: 1,
          why: "‏IV6 עובר בין V ל־V6. האוזן שומעת דומיננטה אחת שהבס שלה זז.",
        },
        {
          kind: "ear", key: ["מי♭", "major"], rhythm: "q q q q | h h | w", rn: "I IV V7 vi ii6 V I",
          lines: {
            s: "G4 Ab4 F4 Eb4 C5 Bb4 G4",
            a: "Eb4 Eb4 D4 C4 C4 D4 Bb3",
            t: "Bb3 C4 Ab3 G3 F3 F3 Eb3",
            b: "Eb3 Ab2 Bb2 C3 Ab2 Bb2 Eb3",
          },
          prompt: "שבעה אקורדים. היכן ההפתעה, ומה בא אחריה?",
          options: ["[I IV V7 vi ii6 V I]", "[I IV V7 I ii6 V I]", "[I ii6 V7 I6 IV V I]"], answer: 0,
          why: "אקורד 4 נשמע כמעט כמו סיום. ‏vi דוחה את הבית, ואחריו באה הכנה חדשה וקדנצה אמיתית.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "מעל {6} בבס יכולים לשבת שני אקורדים. צליל אחד מבדיל ביניהם.",
      items: [
        {
          kind: "label", key: ["סי♭", "major"], rhythm: "h h | h h | q q q q | w", rn: "I vi IV6 V V7 vi IV V I",
          lines: {
            s: "D5 D5 Eb5 F5 Eb5 D5 Eb5 C5 D5",
            a: "Bb4 Bb4 Bb4 A4 A4 Bb4 Bb4 A4 Bb4",
            t: "F4 G4 Eb4 C4 C4 G4 G4 F4 F4",
            b: "Bb3 G3 G3 F3 F3 G3 Eb3 F3 Bb2",
          },
          prompt: "סול בבס שלוש פעמים. מתי הוא vi ומתי IV6?", palette: "I IV vi IV6 V V7", fixed: [0],
          why: "רה מעל סול: vi. ‏מי♭ מעל סול: IV6, והוא באמת ממשיך מיד אל V.",
        },
        {
          kind: "quiz",
          prompt: "איזה צליל מוכפל באקורד השני, ולמה?",
          music: {
            key: ["דו", "major"], rhythm: "h h", rn: "V7 vi", showRn: true, open: true, marks: [["s", 1], ["a", 1], ["t", 1]],
            lines: { s: "B4 C5", a: "F4 E4", t: "D4 C4", b: "G3 A3" },
          },
          options: ["דו: סי חייב לעלות אליו, ורה יורד אליו", "לה: תמיד מכפילים את היסוד", "מי: הוא צליל משותף"], answer: 0,
          why: "בקדנצה נמנעת מכפילים את הטרצה של vi. היא הטוניקה, והקולות העליונים מגיעים אליה כאילו באמת חזרנו הביתה.",
        },
        {
          kind: "quiz",
          prompt: "כמה צלילים משותפים יש ל־I ול־vi?",
          options: ["אחד: {1}", "שניים: {1} ו־{3}", "שלושה, הם אותו אקורד"], answer: 1,
          why: "רק {5} הופך ל־{6}. לכן המעבר ביניהם כל כך חלק, ולכן vi יכול להחליף את הבית.",
        },
        {
          kind: "quiz",
          prompt: "מה מיוחד בסיום הזה?",
          music: {
            key: ["מי", "minor"], rhythm: "h h | w", rn: "i iv6 V", showRn: true, open: true,
            lines: { s: "G4 A4 B4", a: "E4 E4 D#4", t: "B3 A3 F#3", b: "E3 C3 B2" },
          },
          options: ["הבס יורד אל V בחצי טון והסופרן עולה מולו", "הדומיננטה בהיפוך", "הבס קופץ בקוורטה אל V"], answer: 0,
          why: "קדנצה פריגית: חצי קדנצה במינור שבה iv6 גולש אל V.",
        },
        {
          kind: "label", key: ["דו", "minor"], rhythm: "h h | h h | q q h | w", rn: "i V VI iv i6 ii°6 V i",
          lines: {
            s: "Eb5 D5 C5 C5 C5 D5 B4 C5",
            a: "G4 G4 Eb4 Ab4 G4 Ab4 G4 G4",
            t: "C4 B3 C4 C4 Eb4 D4 D4 Eb4",
            b: "C3 G3 Ab3 F3 Eb3 F3 G3 C3",
          },
          prompt: "במינור.", palette: "i i6 iv ii°6 V VI", fixed: [0],
          why: "‏V–VI, כבר בכניסה לתיבה השנייה, הוא הפתעה קטנה: VI כאן מז'ורי, אור במקום הבית הכהה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: גישות אל VI ואל V",
      instructions: "אחרי V, הצליל המוביל עולה גם אם הבס לא חוזר הביתה.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h", rn: "V vi", given: "sb", harmony: "labels", open: true,
          lines: { s: "E4 F4", a: "C4 A3", t: "G3 F3", b: "C3 D3" },
          prompt: "קדנצה נמנעת. שני קולות נפגשים על פה.",
          want: [doubles(1, 1)],
        },
        {
          kind: "write", key: ["סול", "minor"], rhythm: "h h", rn: "V7 VI", given: "b", harmony: "figures", open: true,
          lines: { s: "F#4 G4", a: "C4 Bb3", t: "A3 G3", b: "D3 Eb3" },
          prompt: "אותו דבר במינור. היזהרו מהמרווח מי♭–פה♯.",
          want: [doubles(1, 1)],
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h", rn: "I vi IV V", given: "b", hints: { s: [0] }, harmony: "figures", open: true,
          lines: { s: "D5 D5 D5 C#5", a: "F#4 F#4 G4 E4", t: "A3 B3 B3 A3", b: "D3 B2 G2 A2" },
          prompt: "טרצות יורדות בבס. השאירו במקומו כל מה שיכול להישאר.",
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | w", rn: "I IV6 V", given: "sb", harmony: "labels", open: true,
          lines: { s: "C#5 D5 E5", a: "A4 A4 G#4", t: "E4 D4 B3", b: "A3 F#3 E3" },
          prompt: "‏IV6 גולש אל V, והקולות החיצוניים מתרחקים זה מזה.",
        },
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h | w", rn: "i iv6 V", given: "s", harmony: "choose", open: true,
          palette: "i iv iv6 VI V V6", fixed: [0],
          lines: { s: "F4 G4 A4", a: "D4 D4 C#4", t: "A3 G3 E3", b: "D3 Bb2 A2" },
          prompt: "סיימו בקדנצה פריגית.",
          want: [uses(["iv6"])],
        },
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h h | h h", rn: "I ii6 V7 vi", given: "", harmony: "labels", open: true,
          lines: { s: "D5 C5 A4 Bb4", a: "Bb4 G4 Eb4 D4", t: "F4 Eb4 C4 Bb3", b: "Bb2 Eb3 F3 G3" },
          prompt: "הכול שלכם. הטעו את המאזין: הסופרן מגיע אל {1}.",
          want: [sopranoOn(-1, 1), doubles(3, 1)],
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. האזינו, הקישו על האקורד שבו היא נשמעת, ובחרו מה היא.",
      items: [
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h", rn: "I ii6 V vi", plant: "parallel-octaves", open: true,
          lines: { s: "F#5 E5 E5 D5", a: "A4 B4 A4 B4", t: "D4 B3 C#4 B3", b: "D3 G2 A2 B2" }, fix: { a: "A4 B4 A4 F#4" },
          why: "האלט עולה לה–סי יחד עם הבס, וגם היסוד של vi מוכפל. כשהאלט יורד אל פה♯ שתי הבעיות נעלמות.",
        },
        {
          kind: "hunt", key: ["לה", "minor"], rhythm: "h h | h h | w", rn: "i iv V VI iv", plant: "melodic", open: true,
          lines: { s: "C5 D5 B4 A4 F4", a: "E4 F4 E4 C4 D4", t: "A3 F3 G#3 A3 A3", b: "A2 D3 E3 F3 D3" }, fix: { t: "A3 A3 G#3 A3 A3" },
          why: "הטנור עולה מפה אל סול♯, סקונדה מוגדלת. אל הצליל המוביל במינור מגיעים מלמעלה, מלה.",
        },
        {
          kind: "hunt", key: ["רה", "minor"], rhythm: "h h | h h | w", rn: "i V7 VI iv V", plant: null, open: true,
          lines: { s: "F4 E4 D4 D4 C#4", a: "D4 C#4 D4 Bb3 A3", t: "A3 G3 F3 G3 E3", b: "D3 A2 Bb2 G2 A2" },
          why: "הספטימה סול יורדת אל פה, דו♯ עולה אל רה, ורה מוכפל. הקדנצה הנמנעת עובדת דווקא כי הכול נפתר כהלכה.",
        },
        {
          kind: "hunt", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I V vi ii6 V", plant: "leading-tone", open: true,
          lines: { s: "G4 F#4 E4 E4 D4", a: "D4 D4 B3 C4 A3", t: "B3 A3 G3 A3 F#3", b: "G3 D3 E3 C3 D3" }, fix: { s: "G4 F#4 G4 E4 D4" },
          why: "פה♯ בסופרן יורד אל מי. בלי פה♯–סול אין הטעיה: האוזן צריכה לקבל את הבית למעלה ולאבד אותו למטה.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], rhythm: "h h | h h | w", rn: "i VI iv V7 VI", plant: "seventh-resolution", open: true,
          lines: { s: "G4 G4 A4 A4 E4", a: "E4 E4 E4 D#4 E4", t: "B3 C4 C4 B3 G3", b: "E3 C3 A2 B2 C3" }, fix: { s: "G4 G4 A4 A4 G4" },
          why: "לה, הספטימה של V7, קופץ אל מי. גם כשהקדנצה נמנעת הספטימה יורדת בצעד, אל סול.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I IV6 V V7 I", plant: "parallel-octaves",
          lines: { s: "F5 G5 F5 Eb5 D5", a: "Bb4 Bb4 A4 A4 F4", t: "D4 Eb4 C4 C4 Bb3", b: "Bb3 G3 F3 F3 Bb2" }, fix: { s: "F5 Eb5 F5 Eb5 D5" },
          why: "הסופרן מכפיל את סול שבבס, ושניהם יורדים אל פה. ב־IV6 שהולך אל V עדיף סופרן שנע נגד הבס, מי♭–פה.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "כשהבס עולה {5-6} בלי ספרור, זו קדנצה נמנעת. כשמעל {6} כתוב 6, זה IV6.",
      items: [
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | q q h | h h | h q q | w", rn: "I vi IV6 V V6 I V7 vi ii6 V I",
          given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "G4 G4 Ab4 Bb4 Bb4 Bb4 Ab4 G4 F4 D4 Eb4",
            a: "Eb4 Eb4 Eb4 F4 F4 Eb4 D4 Eb4 C4 Bb3 Bb3",
            t: "Bb3 C4 C4 D4 Bb3 G3 F3 Eb3 F3 F3 G3",
            b: "Eb3 C3 C3 Bb2 D3 Eb3 Bb2 C3 Ab2 Bb2 Eb3",
          },
          prompt: "שלושה דו בבס: פעם vi, פעם IV6, ופעם הפתעה.",
        },
        {
          kind: "write", key: ["סי", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i VI iv V VI iv6 V V7 i",
          given: "b", harmony: "figures",
          lines: {
            s: "D5 D5 E5 C#5 B4 B4 C#5 A#4 B4",
            a: "F#4 G4 G4 F#4 D4 E4 C#4 E4 D4",
            t: "B3 B3 B3 A#3 B3 B3 A#3 F#3 F#3",
            b: "B2 G2 E2 F#2 G2 G2 F#2 F#2 B2",
          },
          prompt: "במינור. מתחת לסי שבסופרן הבס עומד על סול, וההרמוניה מתחלפת בקול פנימי.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "כשהמנגינה מגיעה אל {1} לפני הזמן, שאלו אם זה באמת הבית.",
      items: [
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I vi ii6 V vi IV Cad64 V7 I",
          given: "s", harmony: "choose", palette: "I I6 IV IV6 ii ii6 V V6 V7 V65 V43 V42 vi vii°6 Cad64", fixed: [0, 8],
          lines: {
            s: "B4 B4 A4 F#4 G4 G4 G4 F#4 G4",
            a: "D4 E4 E4 D4 B3 E4 D4 C4 B3",
            t: "G3 G3 A3 A3 G3 G3 B3 A3 G3",
            b: "G3 E3 C3 D3 E3 C3 D3 D3 G2",
          },
          prompt: "סול מגיע כבר באקורד החמישי. אל תסגרו שם: תנו לו vi.",
          want: [uses(["vi"])],
        },
        {
          kind: "write", key: ["דו", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i V65 i iv6 V V7 VI V7 i",
          given: "s", harmony: "choose", palette: "i i6 iv iv6 ii°6 V V6 V7 V65 V43 V42 VI vii°6 Cad64", fixed: [0, 8],
          lines: {
            s: "G4 F4 Eb4 F4 G4 B4 C5 B4 C5",
            a: "Eb4 D4 C4 C4 B3 D4 C4 D4 C4",
            t: "G3 G3 G3 F3 D3 F3 Eb3 F3 Eb3",
            b: "C3 B2 C3 Ab2 G2 G2 Ab2 G2 C3",
          },
          prompt: "במינור. נסו קדנצה פריגית אל סול, ואחר כך הטעיה אחת לפני הסוף.",
          want: [uses(["iv6"]), uses(["VI"])],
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
          prompt: "כתבו משפט שמונה תיבות שנראה כאילו נגמר בתיבה 6, אבל לא.",
          steps: [
            "בתיבה 6 הביאו את הסופרן אל {1} מעל קדנצה נמנעת, V7–vi.",
            "בשתי התיבות שנשארו כתבו את הסיום האמיתי. אפשר לחזור על אותה מנגינה מעל בס אחר.",
            "נגנו פעמיים: פעם עם ההטעיה, ופעם עם I במקומה. מה איבד המשפט?",
          ],
        },
      ],
    },
  ],
};
