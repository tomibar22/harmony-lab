import { parallelTenths, smoothBass, uses, variety } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 9 - V65, V43, V42. All passages are original. */

export const WB09: WorkbookData = {
  unit: 9,
  title: "היפוכי V7 — תרגול",
  lede: "אותה דומיננטה, שלושה בסים. כל אחד מהם כבר יודע לאן הוא הולך, והעבודה היא להקשיב לו.",
  exercises: [
    {
      id: "inversion-ear",
      title: "איזה היפוך שמעתם?",
      instructions: "שירו את הבס. אם הוא {7} זה V65, אם {2} זה V43, ואם {4} זה V42.",
      items: [
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | w", rn: "I V65 I",
          lines: { s: "A4 Bb4 A4", a: "F4 G4 F4", t: "C4 C4 C4", b: "F3 E3 F3" },
          prompt: "שלושה אקורדים.", options: ["[I V43 I6]", "[I V65 I]", "[I V42 I6]"], answer: 1,
          why: "הבס יורד חצי טון וחוזר: פה–מי–פה. הסופרן עושה את התנועה ההפוכה.",
        },
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h", rn: "I V V42 I6", open: true,
          lines: { s: "F#4 E4 E4 D4", a: "D4 C#4 C#4 D4", t: "A3 A3 A3 A3", b: "D3 A3 G3 F#3" },
          prompt: "ארבעה אקורדים.", options: ["[I V V7 I]", "[I V65 I I6]", "[I V V42 I6]"], answer: 2,
          why: "הבס קופץ אל V ואז גולש לה–סול–פה♯. הספטימה נכנסת מלמטה ומושכת הלאה.",
        },
        {
          kind: "ear", key: ["דו", "minor"], rhythm: "h h | h h", rn: "i V43 i6 V", open: true,
          lines: { s: "G4 F4 Eb4 D4", a: "Eb4 B3 C4 B3", t: "G3 G3 G3 G3", b: "C3 D3 Eb3 G3" },
          prompt: "במינור, עד חצי קדנצה.", options: ["[i V43 i6 V]", "[i V65 i V]", "[i V42 i6 V]"], answer: 0,
          why: "דו–רה–מי♭ בבס: גשר בצעדים, כמו vii°6, אבל מלא יותר.",
        },
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I V42 I6 V65 I",
          lines: { s: "B4 A4 G4 A4 B4", a: "G4 F#4 D4 D4 D4", t: "D4 D4 D4 C4 B3", b: "G3 C4 B3 F#3 G3" },
          prompt: "חמישה אקורדים.", options: ["[I V43 I6 V7 I]", "[I V42 I6 V65 I]", "[I V65 I V43 I6]"], answer: 1,
          why: "קפיצה למעלה אל {4} שיורד בצעד, ואז קפיצה למטה אל {7} שעולה בצעד. הבס מקיף את הטוניקה.",
        },
        {
          kind: "ear", key: ["לה", "minor"], rhythm: "h h | h h | w", rn: "i V65 i V43 i6", open: true,
          lines: { s: "E5 D5 C5 D5 E5", a: "E4 E4 E4 E4 E4", t: "C4 B3 A3 G#3 A3", b: "A2 G#2 A2 B2 C3" },
          prompt: "הבס כולו בצעדים.", options: ["[i V65 i V43 i6]", "[i V43 i6 V65 i]", "[i V65 i V42 i6]"], answer: 0,
          why: "שכן תחתון, חזרה, ואז טיפוס: לה–סול♯–לה–סי–דו. הסופרן מלווה אותו בדצימות.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "הבס קובע את ההיפוך. אחרי שזיהיתם אותו, חפשו את הספטימה.",
      items: [
        {
          kind: "label", key: ["סי♭", "major"], rhythm: "h h | h h | h h | w", rn: "I V43 I6 V42 I6 V65 I",
          lines: {
            s: "D5 Eb5 F5 C5 Bb4 Eb5 D5",
            a: "F4 F4 F4 F4 F4 F4 F4",
            t: "Bb3 A3 Bb3 A3 Bb3 C4 Bb3",
            b: "Bb2 C3 D3 Eb3 D3 A2 Bb2",
          },
          prompt: "סמנו דרגות והיפוכים.", palette: "I I6 V65 V43 V42", fixed: [0],
          why: "שלושת ההיפוכים, וכולם מרחיבים טוניקה אחת.",
        },
        {
          kind: "quiz",
          prompt: "איזה קול מחזיק את הספטימה של V65?",
          music: {
            key: ["רה", "major"], rhythm: "h h | w", rn: "I V65 I", showRn: true,
            lines: { s: "D5 E5 D5", a: "A4 A4 A4", t: "F#4 G4 F#4", b: "D3 C#3 D3" },
          },
          options: ["סופרן", "אלט", "טנור", "בס"], answer: 2,
          why: "סול בטנור הוא {4}, הספטימה של V7. הוא עולה מפה♯ וחוזר אליו.",
        },
        {
          kind: "quiz",
          prompt: "לאן ימשיך הבס המסומן?",
          music: {
            key: ["מי♭", "major"], rhythm: "h h", rn: "V V42", showRn: true, open: true, marks: [["b", 1]],
            lines: { s: "D5 D5", a: "Bb4 Bb4", t: "F4 F4", b: "Bb3 Ab3" },
          },
          options: ["אל סול: I6", "אל מי♭: I ביסודו", "בחזרה אל סי♭: V"], answer: 0,
          why: "הבס עצמו הוא הספטימה, והוא יורד בצעד. לכן V42 נפתר אל I6.",
        },
        {
          kind: "quiz",
          prompt: "איזה צליל הופך את vii°6 ל־V43?",
          options: ["{5}, היסוד של V", "{4}, הספטימה", "{1}, הטוניקה"], answer: 0,
          why: "‏vii°6 מכיל כבר את {7}, {2} ו־{4}. חסר בו רק {5}, והבס נשאר {2} בשני המקרים.",
        },
        {
          kind: "label", key: ["פה♯", "minor"], rhythm: "h h | h h | h h | h h | w", rn: "i V65 i V43 i6 V42 i6 V i",
          lines: {
            s: "C#5 B4 A4 B4 C#5 G#4 F#4 E#4 F#4",
            a: "A4 G#4 F#4 E#4 F#4 E#4 C#4 C#4 C#4",
            t: "C#4 C#4 C#4 C#4 C#4 C#4 C#4 C#4 A3",
            b: "F#3 E#3 F#3 G#3 A3 B3 A3 C#3 F#3",
          },
          prompt: "במינור, תשעה אקורדים. הבס הולך בצעדים עד הקדנצה.", palette: "i i6 V V65 V43 V42", fixed: [0],
          why: "מי♯ בבס מסגיר את V65 כבר בקריאה ראשונה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: סופרן אחד, כמה בסים",
      instructions: "ב־V7 הפוך כל ארבעת הצלילים נמצאים, בלי השמטות. הספטימה יורדת בצעד, גם כשהיא בבס.",
      items: [
        {
          kind: "write", key: ["דו", "major"], rhythm: "h h | w", rn: "I V65 I", given: "sb", harmony: "labels",
          lines: { s: "E5 F5 E5", a: "G4 G4 G4", t: "C4 D4 C4", b: "C3 B2 C3" },
          prompt: "הסופרן והבס מתרחקים וחוזרים. השלימו באמצע.",
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | w", rn: "I V43 I6", given: "s", harmony: "choose",
          palette: "I I6 V V65 V43 V42", fixed: [0], open: true,
          lines: { s: "G4 F#4 G4", a: "D4 D4 D4", t: "B3 C4 B3", b: "G2 A2 B2" },
          prompt: "הסופרן {1-7-1}. מצאו בס שעולה בצעדים.",
          want: [uses(["V43"]), smoothBass(0, 2)],
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | w", rn: "I V42 I6", given: "s", harmony: "choose",
          palette: "I I6 V V65 V43 V42", fixed: [0], open: true,
          lines: { s: "G4 F#4 G4", a: "D4 D4 D4", t: "B3 A3 G3", b: "G2 C3 B2" },
          prompt: "אותו סופרן. הפעם הבס קופץ אל הספטימה, ויורד ממנה בצעד.",
          want: [uses(["V42"])],
        },
        {
          kind: "write", key: ["מי", "major"], rhythm: "h h | w", rn: "I V43 I6", given: "b", harmony: "figures", open: true,
          lines: { s: "G#4 A4 B4", a: "E4 D#4 E4", t: "B3 B3 B3", b: "E3 F#3 G#3" },
          prompt: "סופרן בדצימות מקבילות עם הבס. זה המקום היחיד שבו הספטימה רשאית לעלות.",
          want: [parallelTenths(0, 2)],
        },
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h | h h | w", rn: "V V42 i6 V65 i", given: "b", harmony: "figures",
          lines: { s: "C#5 C#5 D5 E5 F5", a: "A4 A4 A4 A4 A4", t: "E4 E4 F4 G4 F4", b: "A3 G3 F3 C#3 D3" },
          prompt: "במינור, ומתחילים ישר מהדומיננטה. הדיאז שבספרור הוא הצליל המוביל.",
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h q q | w", rn: "I V65 V43 I", given: "sb", harmony: "labels",
          lines: { s: "C#5 D5 D5 C#5", a: "E4 E4 E4 E4", t: "A3 B3 G#3 A3", b: "A2 G#2 B2 A2" },
          prompt: "הבס מקיף את לה משני צדדיו. הספטימה מחכה, ונפתרת רק בסוף.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. האזינו, הקישו על האקורד שבו היא נשמעת, ובחרו מה היא.",
      items: [
        {
          kind: "hunt", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I V65 I V7 I", plant: "seventh-resolution",
          lines: { s: "B4 A4 G4 F#4 G4", a: "D4 D4 D4 C4 D4", t: "B3 C4 B3 A3 B3", b: "G2 F#2 G2 D3 G2" }, fix: { a: "D4 D4 D4 C4 B3" },
          why: "דו באלט הוא הספטימה של V7, ובמקום לרדת לסי הוא עולה לרה.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], rhythm: "h h | h h | w", rn: "I V43 I6 V7 I", plant: null,
          lines: { s: "G4 Ab4 Bb4 Ab4 G4", a: "Eb4 D4 Eb4 D4 Eb4", t: "Bb3 Bb3 Bb3 Bb3 Bb3", b: "Eb3 F3 G3 Bb2 Eb3" },
          why: "לה♭ עולה לסי♭ מעל V43 עובר, יחד עם הבס. זו ההקלה המוכרת, לא שגיאה.",
        },
        {
          kind: "hunt", key: ["רה", "minor"], rhythm: "h h | h h | w", rn: "i V65 i V i", plant: "incomplete",
          lines: { s: "F4 G4 F4 E4 D4", a: "D4 A3 D4 C#4 A3", t: "A3 A3 A3 A3 F3", b: "D3 C#3 D3 A2 D3" },
          fix: { a: "D4 E4 D4 C#4 A3" },
          why: "ב־V65 חסר מי, ולה מוכפל. בהיפוכים אין סיבה להשמיט: ארבעה צלילים לארבעה קולות.",
        },
        {
          kind: "hunt", key: ["לה", "major"], rhythm: "h h | h h | w", rn: "I V42 I6 V65 I", plant: "leading-tone",
          lines: { s: "A4 G#4 C#5 B4 C#5", a: "E4 E4 E4 E4 E4", t: "C#4 B3 A3 D4 C#4", b: "A2 D3 C#3 G#2 A2" }, fix: { s: "A4 G#4 A4 B4 C#5" },
          why: "סול♯ בסופרן לא עולה אל לה. הצליל המוביל בקול העליון לא מוותר.",
        },
        {
          kind: "hunt", key: ["סי", "minor"], rhythm: "h h | h h | w", rn: "i V43 i6 V i", plant: "parallel-octaves",
          lines: { s: "B4 A#4 B4 A#4 B4", a: "F#4 F#4 F#4 F#4 F#4", t: "D4 E4 D4 F#4 D4", b: "B2 C#3 D3 F#3 B2" },
          fix: { t: "D4 E4 D4 C#4 D4" },
          why: "הטנור קופץ יחד עם הבס, רה–פה♯ מול רה–פה♯, ולרגע נשארו רק שלושה קולות.",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I V V42 I6 V", plant: "parallel-fifths", open: true,
          lines: { s: "F5 E5 E5 F5 G5", a: "A4 C5 C5 C5 C5", t: "C4 G4 G4 F4 E4", b: "F3 C4 Bb3 A3 C4" },
          fix: { t: "F4 G4 G4 F4 E4" },
          why: "כבר בצעד הראשון: דו מעל פה, ואז סול מעל דו. הטנור והבס קופצים יחד מקווינטה זכה לקווינטה זכה.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "ספרור של היפוכי V7: 6/5, 4/3, 4/2. קראו קודם את הבס כמלודיה, ואז מלאו.",
      items: [
        {
          kind: "write", key: ["רה♭", "major"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "I V65 I V43 I6 V42 I6 V7 I",
          given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "Ab4 Gb4 F4 Gb4 Ab4 C5 Db5 C5 Db5",
            a: "F4 Eb4 Db4 C4 Db4 Eb4 F4 Gb4 F4",
            t: "Ab3 Ab3 Ab3 Ab3 Ab3 Ab3 Ab3 Ab3 Ab3",
            b: "Db3 C3 Db3 Eb3 F3 Gb3 F3 Ab2 Db3",
          },
          prompt: "תשעה אקורדים, שלושה היפוכים, קדנצה אחת.",
        },
        {
          kind: "write", key: ["סול", "minor"], rhythm: "h h | q q h | q q h | h h", rn: "i V65 i V43 i6 V V42 i6 V7 i",
          given: "b", harmony: "figures",
          lines: {
            s: "D5 C5 Bb4 C5 Bb4 A4 A4 G4 F#4 G4",
            a: "Bb4 A4 G4 F#4 G4 F#4 F#4 D4 D4 D4",
            t: "D4 D4 D4 D4 D4 D4 D4 Bb3 C4 Bb3",
            b: "G3 F#3 G3 A3 Bb3 D3 C3 Bb2 D3 G2",
          },
          prompt: "במינור. הסימנים שליד הספרות מגביהים את {7}.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "כתבו קודם בס ששווה לשיר. כל {4} בסופרן הוא הזמנה ל־V7 כלשהו: איזה בס יתאים מתחתיו?",
      items: [
        {
          kind: "write", key: ["מי", "major"], rhythm: "h q q | h q q | h h | w", rn: "I V43 I6 V65 I V42 I6 V7 I",
          given: "s", harmony: "choose", palette: "I I6 V V6 V7 V65 V43 V42 vii°6", fixed: [0, 8],
          lines: {
            s: "G#4 A4 B4 A4 G#4 F#4 E4 D#4 E4",
            a: "E4 D#4 E4 F#4 E4 D#4 B3 B3 B3",
            t: "B3 B3 B3 B3 B3 B3 B3 A3 G#3",
            b: "E3 F#3 G#3 D#3 E3 A3 G#3 B2 E3",
          },
          prompt: "השתמשו לפחות בשני היפוכים שונים של V7.",
          want: [variety(["V65", "V43", "V42"], 2)],
        },
        {
          kind: "write", key: ["סי", "minor"], meter: [3, 4], rhythm: "q q q | h q | h q | h.", rn: "i V43 i6 V65 i V V7 i",
          given: "s", harmony: "choose", palette: "i i6 V V6 V7 V65 V43 V42 vii°6", fixed: [0, 7],
          lines: {
            s: "D5 E5 F#5 E5 D5 C#5 A#4 B4",
            a: "F#4 F#4 F#4 F#4 F#4 F#4 E4 D4",
            t: "B3 A#3 B3 C#4 B3 A#3 F#3 F#3",
            b: "B2 C#3 D3 A#2 B2 F#3 F#2 B2",
          },
          prompt: "מי מופיע פעמיים בסופרן, בעלייה ובירידה. איזה היפוך מתאים לכל כיוון?",
          want: [uses(["V65", "V43", "V42"])],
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
          prompt: "קחו מלודיה של ארבעה צלילים, {3-4-4-3}, וכתבו לה שלושה בסים שונים לגמרי.",
          steps: [
            "בכל גרסה השתמשו בהיפוך אחר של V7, ובאחת מהן בשני היפוכים ברצף.",
            "נגנו כל בס לבדו. האם הוא קו, או רק אוסף של צלילים מתחת למלודיה?",
            "בחרו את האהוב עליכם, השלימו ארבעה קולות, והמשיכו אותו עד קדנצה.",
          ],
        },
      ],
    },
  ],
};
