import { parallelTenths, smoothSoprano, sopranoOn, uses, voiceExchange } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 8 - I6, V6, vii°6. All passages are original. */

export const WB08: WorkbookData = {
  unit: 8,
  title: "סקסט־אקורדים – תרגול",
  lede: "הבס לומד ללכת בצעדים. שומעים אותו, כותבים מעליו, ובסוף בוחרים לבד מתי לקפוץ ומתי ללכת.",
  exercises: [
    {
      id: "bass-ear",
      title: "מה עושה הבס?",
      instructions: "כל הקטעים נעים בין טוניקה לדומיננטה. ההבדל הוא בבס: האם הוא קופץ, שכן או עובר?",
      items: [
        {
          kind: "ear", key: ["דו", "major"], rhythm: "h h | w", rn: "I V6 I",
          lines: { s: "E5 D5 C5", a: "G4 G4 E4", t: "G3 G3 G3", b: "C3 B2 C3" },
          prompt: "מה שמעתם?", options: ["[I V I]", "[I V6 I]", "[I vii°6 I6]"], answer: 1,
          why: "הבס יורד חצי טון וחוזר: דו–סי–דו. הצליל המוביל בבס, כשכן תחתון.",
        },
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | w", rn: "I vii°6 I6",
          lines: { s: "B4 A4 G4", a: "D4 C4 D4", t: "G3 F#3 G3", b: "G2 A2 B2" },
          prompt: "מה שמעתם?", options: ["[I V6 I]", "[I V I]", "[I vii°6 I6]"], answer: 2,
          why: "הבס מטפס סול–לה–סי, והסופרן יורד מולו סי–לה–סול. האקורד האמצעי הוא גשר.",
        },
        {
          kind: "ear", key: ["לה", "minor"], rhythm: "h h | h h", rn: "i vii°6 i6 V", open: true,
          lines: { s: "C5 D5 E5 E5", a: "A4 G#4 A4 G#4", t: "E4 D4 C4 B3", b: "A2 B2 C3 E3" },
          prompt: "במינור, ארבעה אקורדים עד חצי קדנצה.", options: ["[i V6 i V]", "[i vii°6 i6 V]", "[i V i6 V]"], answer: 1,
          why: "שני צעדים למעלה ואז קפיצה אל V: לה–סי–דו–מי.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I I6 V V6 I",
          lines: { s: "D5 Bb4 A4 C5 Bb4", a: "F4 F4 F4 F4 F4", t: "Bb3 Bb3 C4 C4 D4", b: "Bb2 D3 F3 A2 Bb2" },
          prompt: "חמישה אקורדים. עקבו אחרי הבס.", options: ["[I I6 V V6 I]", "[I V6 I V I]", "[I vii°6 I6 V I]"], answer: 0,
          why: "הבס פורט את הטוניקה עד V, ומשם צונח אל הצליל המוביל, שמחזיר אותו הביתה בצעד.",
        },
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h | w", rn: "I V6 I vii°6 I6",
          lines: { s: "F#4 E4 D4 C#4 D4", a: "A3 A3 A3 G3 A3", t: "D3 E3 F#3 G3 F#3", b: "D3 C#3 D3 E3 F#3" }, open: true,
          prompt: "הבס לא קופץ אפילו פעם אחת. מה הסדר?",
          options: ["[I vii°6 I6 V6 I]", "[I V6 I vii°6 I6]", "[I V6 I V6 I]"], answer: 1,
          why: "קודם שכן מלמטה, ואחר כך מעבר למעלה: רה–דו♯–רה–מי–פה♯. זו עדיין טוניקה אחת ארוכה.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התווים",
      instructions: "סמנו דרגות והיפוכים, ובדקו מי מכפיל ומי מתחלף.",
      items: [
        {
          kind: "label", key: ["מי♭", "major"], rhythm: "h h | h h | h h | w", rn: "I V6 I vii°6 I6 V I",
          lines: {
            s: "Bb4 Bb4 G4 F4 Eb4 D4 Eb4",
            a: "G4 F4 Eb4 D4 Bb3 Bb3 Bb3",
            t: "Bb3 Bb3 Bb3 Ab3 Bb3 Bb3 G3",
            b: "Eb3 D3 Eb3 F3 G3 Bb2 Eb3",
          },
          prompt: "התחילו מהבס: צעד או קפיצה?", palette: "I I6 V V6 vii°6", fixed: [0],
          why: "כל עוד הבס בצעדים, הטוניקה נמשכת. הקפיצה אל V פותחת את הקדנצה.",
        },
        {
          kind: "quiz",
          prompt: "בין אילו קולות יש החלפת קולות?",
          music: {
            key: ["לה", "major"], rhythm: "h h | w", rn: "I vii°6 I6", showRn: true, open: true,
            lines: { s: "C#5 B4 A4", a: "E4 D4 E4", t: "A3 G#3 A3", b: "A2 B2 C#3" },
          },
          options: ["סופרן ובס", "אלט וטנור", "אלט ובס"], answer: 0,
          why: "דו♯–סי–לה למעלה, לה–סי–דו♯ למטה. שני הקולות החליפו מקומות, והאקורד נשאר טוניקה.",
        },
        {
          kind: "quiz",
          prompt: "איזה צליל מוכפל ב־vii°6, ולמה דווקא הוא?",
          music: {
            key: ["דו", "major"], rhythm: "h h | w", rn: "I vii°6 I6", showRn: true, open: true,
            lines: { s: "G4 F4 E4", a: "E4 D4 C4", t: "C4 B3 G3", b: "C3 D3 E3" },
          },
          options: [
            "רה: הצליל היחיד שאינו שייך לטריטון",
            "סי: הוא היסוד, ויסוד תמיד מכפילים",
            "פה: הוא יציב יותר משאר הצלילים",
          ],
          answer: 0,
          why: "סי רוצה לעלות ופה רוצה לרדת. להכפיל אחד מהם פירושו להזמין אוקטבות מקבילות.",
        },
        {
          kind: "label", key: ["סול", "minor"], rhythm: "h h | h h | h h | h h", rn: "i i6 V6 i vii°6 i6 V7 i",
          lines: {
            s: "Bb4 D5 D5 Bb4 C5 Bb4 A4 G4",
            a: "G4 G4 A4 G4 F#4 G4 F#4 D4",
            t: "D4 D4 D4 D4 C4 D4 C4 Bb3",
            b: "G3 Bb3 F#3 G3 A3 Bb3 D3 G2",
          },
          prompt: "במינור. הבס קופץ פעם אחת באמצע: לאן, ומה מציל אותו?", palette: "i i6 V6 V7 vii°6", fixed: [0],
          why: "מסי♭ אל פה♯: קפיצה יורדת אל הצליל המוביל, שנפתר מיד בצעד.",
        },
        {
          kind: "quiz",
          prompt: "פה בטנור (המסומן) עולה לסול במקום לרדת למי. זו שגיאה?",
          music: {
            key: ["דו", "major"], rhythm: "h h | w", rn: "I vii°6 I6", showRn: true, open: true, marks: [["t", 1]],
            lines: { s: "G4 F4 E4", a: "C4 B3 C4", t: "E3 F3 G3", b: "C3 D3 E3" },
          },
          options: ["לא: ב־vii°6 עובר, {4} רשאית להמשיך עם הקו", "כן: ספטימה חייבת לרדת", "כן: נוצרו קווינטות מקבילות"], answer: 0,
          why: "‏{4} הוא חלק מהטריטון, אבל כאן הוא צליל עובר בקו עולה, בדצימות או בטרצות עם הבס. הכיוון גובר.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: שכנים וגשרים",
      instructions: "השלימו את הקולות החסרים. זכרו: את הבס של V6 לא מכפילים, את הבס של vii°6 דווקא כן.",
      items: [
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | w", rn: "I V6 I", given: "sb", harmony: "labels",
          lines: { s: "C#5 B4 A4", a: "E4 E4 C#4", t: "E3 E3 E3", b: "A2 G#2 A2" },
          prompt: "השלימו אלט וטנור מעל השכן התחתון.",
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | w", rn: "I vii°6 I6", given: "b", harmony: "labels", open: true,
          lines: { s: "G4 F4 Eb4", a: "Eb4 D4 Eb4", t: "Bb3 Ab3 Bb3", b: "Eb3 F3 G3" },
          prompt: "הבס עולה. כתבו סופרן שמחליף איתו מקומות.",
          want: [voiceExchange(0, 2), smoothSoprano()],
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | w", rn: "I vii°6 I6", given: "b", harmony: "labels", open: true,
          lines: { s: "G4 Ab4 Bb4", a: "Eb4 D4 Eb4", t: "Bb3 Ab3 G3", b: "Eb3 F3 G3" },
          prompt: "אותו בס, סופרן אחר: הפעם הוא מלווה את הבס בדצימות מקבילות.",
          want: [parallelTenths(0, 2)],
          remark: "‏{4} עולה אל {5}: מותר, כי זה קו עובר",
        },
        {
          kind: "write", key: ["פה♯", "minor"], rhythm: "h h | h h", rn: "i V6 i V", given: "b", harmony: "figures", open: true,
          lines: { s: "A4 G#4 A4 G#4", a: "F#4 G#4 F#4 E#4", t: "C#4 C#4 C#4 C#4", b: "F#3 E#3 F#3 C#3" },
          prompt: "במינור, עד חצי קדנצה. אותו V פעמיים, פעם כשכן ופעם כיעד.",
        },
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h | h h", rn: "i vii°6 i6 V", given: "s", harmony: "choose",
          palette: "i i6 V V6 vii°6", fixed: [0], open: true,
          lines: { s: "F4 E4 D4 C#4", a: "D4 C#4 A3 A3", t: "A3 G3 A3 A3", b: "D3 E3 F3 A3" },
          prompt: "הסופרן נתון, הדרגות עליכם. לפחות פעם אחת vii°6.",
          want: [uses(["vii°6"])],
        },
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I V6 I V7 I", given: "", harmony: "labels",
          lines: { s: "D5 C5 Bb4 A4 Bb4", a: "F4 F4 D4 Eb4 D4", t: "F3 F3 F3 F3 F3", b: "Bb2 A2 Bb2 F2 Bb2" },
          prompt: "כתבו הכול לבד, וסיימו בקדנצה אותנטית שלמה.",
          want: [sopranoOn(-1, 1)],
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל קטע לכל היותר שגיאה אחת. האזינו, הקישו על האקורד שבו היא נשמעת, ובחרו מה היא.",
      items: [
        {
          kind: "hunt", key: ["דו", "major"], rhythm: "h h | h h | w", rn: "I V6 I V7 I", plant: "doubled-leading-tone",
          lines: { s: "E5 D5 C5 D5 E5", a: "G4 G4 E4 F4 E4", t: "G3 B3 G3 B3 C4", b: "C3 B2 C3 G2 C3" }, fix: { t: "G3 G3 G3 B3 C4" },
          why: "הבס של V6 הוא הצליל המוביל, והטנור מכפיל אותו. לשניהם יש רק לאן אחד לעלות.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], rhythm: "h h | h h | w", rn: "i i6 V6 i V", plant: "melodic", open: true,
          lines: { s: "D5 D5 D5 D5 D5", a: "G4 G4 A4 G4 F#4", t: "Bb3 Bb3 A3 Bb3 A3", b: "G2 Bb2 F#3 G3 D3" }, fix: { b: "G2 Bb2 F#2 G2 D3" },
          why: "הבס קופץ קווינטה מוגדלת למעלה, מסי♭ אל פה♯. הכיוון הנכון הוא למטה: קוורטה מוקטנת, שנפתרת פנימה אל סול.",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I vii°6 I6 V I", plant: null,
          lines: { s: "A4 Bb4 C5 G4 F4", a: "F4 E4 F4 E4 C4", t: "C4 Bb3 A3 G3 A3", b: "F2 G2 A2 C3 F2" },
          why: "סי♭ עולה לדו בתוך vii°6 עובר, בדצימות עם הבס. זה תקין לגמרי.",
        },
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h | w", rn: "I V6 I I6 V", plant: "parallel-octaves", open: true,
          lines: { s: "F#5 E5 F#5 D5 E5", a: "A4 A4 A4 F#4 A4", t: "A3 A3 A3 A3 C#4", b: "D3 C#3 D3 F#3 A3" },
          fix: { a: "A4 A4 A4 A4 A4" },
          why: "האלט מכפיל את הבס ב־I6, פה♯ על פה♯, ושניהם עולים יחד אל לה.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], rhythm: "h h | h h | w", rn: "i vii°6 i6 V7 i", plant: "parallel-fifths",
          lines: { s: "B4 A4 G4 F#4 B4", a: "E4 D#4 E4 D#4 B3", t: "G3 A3 B3 A3 G3", b: "E3 F#3 G3 B2 E3" },
          fix: { s: "B4 A4 G4 F#4 E4" },
          why: "בסוף הסופרן והבס עולים יחד: סי–פה♯ ואז מי–סי, קווינטה זכה אחרי קווינטה זכה. בקולות החיצוניים זה נשמע מיד.",
        },
        {
          kind: "hunt", key: ["לה♭", "major"], rhythm: "h h | h h | w", rn: "I V6 I vii°6 I6", plant: "leading-tone", open: true,
          lines: { s: "C5 Bb4 Ab4 G4 Eb4", a: "Eb4 Eb4 C4 Bb3 Ab3", t: "Eb3 Eb3 Eb3 Db3 Eb3", b: "Ab2 G2 Ab2 Bb2 C3" }, fix: { s: "C5 Bb4 Ab4 G4 Ab4" },
          why: "סול בסופרן יורד אל מי♭ במקום לעלות אל לה♭. המעבר לא נסגר.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "ספרה 6 פירושה: הבס הוא הטרצה. מצאו את היסוד, ואז כתבו שלושה קולות עליונים.",
      items: [
        {
          kind: "write", key: ["לה", "major"], rhythm: "q q h | h h | q q h | w", rn: "I vii°6 I6 V6 I I6 V V7 I",
          given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "C#5 B4 A4 B4 C#5 C#5 B4 G#4 A4",
            a: "A4 G#4 E4 E4 E4 E4 E4 D4 C#4",
            t: "E4 D4 C#4 B3 A3 A3 G#3 B3 A3",
            b: "A2 B2 C#3 G#2 A2 C#3 E3 E3 A2",
          },
          prompt: "תשעה אקורדים. בתיבה הראשונה נסו החלפת קולות בין הסופרן לבס.",
          want: [voiceExchange(0, 2)],
        },
        {
          kind: "write", key: ["פה", "minor"], meter: [3, 4], rhythm: "h q | h q | q q q | h.", rn: "i V6 i vii°6 i6 V V7 i",
          given: "b", harmony: "figures",
          lines: {
            s: "C5 C5 Ab4 Bb4 C5 G4 Bb4 Ab4",
            a: "Ab4 G4 Ab4 G4 F4 E4 E4 F4",
            t: "C4 C4 C4 E4 C4 C4 C4 C4",
            b: "F3 E3 F3 G3 Ab3 C4 C3 F3",
          },
          prompt: "במינור. הקפידו על מי בכל V ובכל vii°6.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "כתבו קודם את הבס, ורק אחר כך דרגות וקולות פנימיים. בס טוב הולך ברובו בצעדים וקופץ בקדנצה.",
      items: [
        {
          kind: "write", key: ["רה", "major"], rhythm: "q q q q | h h | h h | w", rn: "I vii°6 I6 I V6 I V V7 I",
          given: "s", harmony: "choose", palette: "I I6 V V6 V7 vii°6", fixed: [0, 8],
          lines: {
            s: "F#4 G4 A4 F#4 E4 D4 E4 C#4 D4",
            a: "D4 C#4 D4 D4 A3 A3 C#4 A3 A3",
            t: "A3 G3 F#3 A3 A3 F#3 E3 G3 F#3",
            b: "D3 E3 F#3 D3 C#3 D3 A2 A2 D3",
          },
          prompt: "מה יכול לשבת מתחת ל{4} שעולה אל {5}? השתמשו לפחות פעם אחת ב־V6 או ב־vii°6.",
          want: [uses(["V6", "vii°6"])],
        },
        {
          kind: "write", key: ["סול", "minor"], meter: [3, 4], rhythm: "q q q | h q | h q | h.", rn: "i vii°6 i6 V6 i V V7 i",
          given: "s", harmony: "choose", palette: "i i6 V V6 V7 vii°6", fixed: [0, 7],
          lines: {
            s: "Bb4 A4 G4 A4 Bb4 D5 C5 Bb4",
            a: "G4 F#4 D4 D4 D4 F#4 F#4 G4",
            t: "D4 C4 D4 D4 D4 D4 D4 D4",
            b: "G3 A3 Bb3 F#3 G3 D3 D3 G2",
          },
          prompt: "הסופרן עובר פעמיים על לה. תנו לו שני אקורדים שונים.",
          want: [
            ({ labels }) => (labels[1] === labels[3] ? { at: 3, message: "אותו אקורד כמו בפעם הראשונה. מה עוד מכיל את לה?" } : null),
          ],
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
          prompt: "כתבו בס לפני הכול: קו של שמונה צלילים שאפשר לשיר, ורק אז הלבישו עליו סופרן.",
          steps: [
            "רוב הבס בצעדים, קפיצה אחת גדולה לפחות, וקדנצה אותנטית בסוף.",
            "השתמשו ב־I6, ב־V6 וב־vii°6, כל אחד פעם אחת לפחות.",
            "כתבו מעליו שני סופרנים שונים: אחד נע מול הבס, ואחד לצידו בדצימות. שירו כל אחד מהם מעל הבס, ובחרו.",
          ],
        },
      ],
    },
  ],
};
