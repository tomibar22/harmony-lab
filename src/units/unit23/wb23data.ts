import { uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 23 - ninths over the dominant, the leading-tone sevenths hidden in
 *  them, and ninths as suspensions in a falling chain. All music here is original. */

export const WB23: WorkbookData = {
  unit: 23,
  title: "נונות – תרגול",
  lede: "עוד צליל אחד מעל הדומיננטה. שומעים אותו צף, מורידים אותו בצעד, ומגלים את האקורד שהוא מסתיר.",
  exercises: [
    {
      id: "ear",
      title: "מה צף מעל הדומיננטה?",
      instructions: "שירו את {5} והקשיבו לצליל שיושב ממש מעליה.",
      items: [
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | w", rn: "I V97 I",
          lines: { s: "A4 B4 A4", a: "F#4 G4 F#4", t: "D4 C#4 D4", b: "D3 A2 D3" },
          prompt: "מה היה הצליל העליון של הדומיננטה?", options: ["הקווינטה שלה", "הספטימה שלה", "הנונה שלה"], answer: 2,
          why: "סי, נונה מעל לה. היא עלתה מ־{5} וחזרה אליה, כמו צליל שכן שנתנו לו הרמוניה משלו.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h", rn: "I ii6 V7♭9 I",
          lines: { s: "C5 D5 Db5 C5", a: "A4 G4 E4 F4", t: "C4 Bb3 Bb3 A3", b: "F3 Bb2 C3 F2" },
          prompt: "איזו נונה נשמעה כאן?", options: ["גדולה, מתוך הסולם", "קטנה, שאולה מן המינור"], answer: 1,
          why: "רה♭. הסופרן גלש רה–רה♭–דו, והנונה השאולה חידדה את הדרך אל {5}.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | h h", rn: "IV V97 V7 I",
          lines: { s: "G4 G4 F4 F4", a: "Eb4 Eb4 Eb4 D4", t: "Bb3 A3 A3 Bb3", b: "Eb3 F3 F3 Bb2" },
          prompt: "מתי הנונה נפתרת?", options: ["ביחד עם הטוניקה", "עוד לפניה, בתוך הדומיננטה"], answer: 1,
          why: "סול נתפס מן האקורד הקודם וירד אל פה בזמן שהבס מחזיק. זו השהיה 9–8 רגילה.",
        },
        {
          kind: "ear", key: ["דו", "minor"], rhythm: "h h | w", rn: "i vii°7 i",
          lines: { s: "G4 Ab4 G4", a: "Eb4 D4 Eb4", t: "G3 F3 Eb3", b: "C3 B2 C3" },
          prompt: "מה שמעתם באמצע?", options: ["אקורד נונה, עם {5} בבס", "ספטאקורד מוקטן, עם {7} בבס"], answer: 1,
          why: "ארבעת הצלילים העליונים של אקורד הנונה, בלי הבס שלו. אותה משיכה, בלי הקרקע.",
        },
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | w", rn: "I viiø7 I",
          lines: { s: "D5 C5 B4", a: "B4 A4 G4", t: "D4 E4 D4", b: "G3 F#3 G3" },
          prompt: "הספטאקורד של הצליל המוביל. מאיזה סוג?", options: ["חצי־מוקטן, רך יותר", "מוקטן, חד יותר"], answer: 0,
          why: "מי טבעי שייך לסול מז'ור. מי♭ היה הופך אותו למוקטן, ומכניס צבע של מינור.",
        },
        {
          kind: "ear", key: ["לה♭", "major"], rhythm: "h h | h h | h h", rn: "I iii vi97 ii7 V97 I",
          lines: {
            s: "Ab4 G4 G4 F4 F4 Eb4",
            a: "Eb4 Eb4 Eb4 Db4 Db4 C4",
            t: "C4 C4 Ab3 Ab3 G3 Ab3",
            b: "Ab2 C3 F2 Bb2 Eb3 Ab2",
          },
          prompt: "הבס קופץ בקווינטות והסופרן כמעט לא זז. מאיפה מגיעות הנונות?",
          options: ["נכנסות בקפיצה, מבחוץ", "נשארות מן האקורד הקודם"], answer: 1,
          why: "כל נונה כאן היא צליל שלא מיהר ללכת. הבס התחלף מתחתיו, והוא יורד צעד אחד אחריו.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את הערימה",
      instructions: "מסדרים בטרצות מן הבס: אם נשאר צליל אחד מעל הספטימה, זו נונה.",
      items: [
        {
          kind: "label", key: ["מי♭", "major"], rhythm: "h h | h q q | h h", rn: "I V97 I IV iv V7♭9 I",
          lines: {
            s: "Bb4 C5 Bb4 C5 Cb5 Cb5 Bb4",
            a: "G4 Ab4 G4 Ab4 Ab4 Ab4 G4",
            t: "Eb4 D4 Eb4 Eb4 Eb4 D4 Eb4",
            b: "Eb3 Bb2 Eb3 Ab2 Ab2 Bb2 Eb3",
          },
          prompt: "סמנו דרגות. שתי הדומיננטות אינן זהות.", palette: "I ii6 IV iv vi V7 V97 V7♭9 viiø7", fixed: [0],
          why: "בפעם הראשונה דו, מתוך הסולם. בפעם השנייה דו♭, שהגיע מ־[iv] ופשוט נשאר.",
        },
        {
          kind: "label", key: ["סי", "minor"], rhythm: "h q q | h h | h h", rn: "i vii°7 V65 i iv V97 i",
          lines: {
            s: "F#4 G4 F#4 F#4 G4 G4 F#4",
            a: "F#4 E4 E4 D4 E4 E4 D4",
            t: "D4 C#4 C#4 B3 B3 A#3 B3",
            b: "B3 A#3 A#3 B3 E3 F#3 B2",
          },
          prompt: "במינור. שימו לב מה קורה כשסול יורד מעל לה♯.", palette: "i iv ii°6 VI V7 V65 V97 vii°7", fixed: [0],
          why: "צעד אחד בסופרן הופך [vii°7] ל־[V65]. שני האקורדים הם פרצופים של אותה דומיננטה.",
        },
        {
          kind: "quiz",
          prompt: "חמישה צלילים וארבעה קולות. על איזה צליל של [V97] מוותרים?",
          options: ["על הטרצה", "על הקווינטה", "על הספטימה"], answer: 1,
          why: "הטרצה היא הצליל המוביל, והספטימה דוחפת אל הטוניקה. הקווינטה לא תחסר לאיש.",
        },
        {
          kind: "quiz",
          prompt: "פה♯–לה–דו–מי♭. איזה בס יהפוך אותם לאקורד נונה?",
          options: ["סול", "רה", "סי♭"], answer: 1,
          why: "רה–פה♯–לה–דו–מי♭ הוא [V7♭9] של סול. בלי הבס זהו [vii°7] של אותו סולם.",
        },
        {
          kind: "quiz",
          prompt: "מעל [V7] של דו מז'ור הסופרן מחזיק מי, ואז קופץ ישר אל דו. מה מי עושה שם?",
          options: ["הוא הספטימה של האקורד", "הוא סקסטה שתפסה את מקום הקווינטה ולא נפתרה", "זו מודולציה למי מינור"], answer: 1,
          why: "היינו מצפים שירד אל רה. האוזן משלימה את הצעד לבד, ולכן קוראים לזה לפעמים אקורד 13.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: לתלות ולהוריד",
      instructions: "הנונה והספטימה יורדות שתיהן בצעד. הצליל המוביל עולה, כמו תמיד.",
      items: [
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h", rn: "V97 I", given: "b", harmony: "labels",
          lines: { s: "E4 D4", a: "C4 B3", t: "F#3 G3", b: "D3 G2" },
          prompt: "ארבעה קולות, בלי הקווינטה של [V97].",
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | h h", rn: "I IV V7♭9 I", given: "sb", harmony: "labels",
          lines: { s: "E4 F#4 F4 E4", a: "C#4 D4 D4 C#4", t: "A3 A3 G#3 A3", b: "A2 D3 E3 A2" },
          prompt: "פה♯ מתקדר לפה ונעשה נונה קטנה. השלימו את האמצע.",
        },
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h h | w", rn: "I V97 I", given: "s", harmony: "labels",
          lines: { s: "F4 G4 F4", a: "D4 Eb4 D4", t: "Bb3 A3 Bb3", b: "Bb2 F3 Bb2" },
          prompt: "צליל שכן בסופרן, ודומיננטה שלמה מתחתיו.",
        },
        {
          kind: "write", key: ["מי", "major"], rhythm: "h h | h h", rn: "IV V97 V7 I", given: "b", harmony: "labels",
          lines: { s: "C#5 C#5 B4 B4", a: "A4 A4 A4 G#4", t: "E4 D#4 D#4 E4", b: "A2 B2 B2 E3" },
          prompt: "9–8: הנונה נתפסת מ־[IV] ונפתרת עוד לפני הטוניקה.",
        },
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h | w", rn: "i vii°7 i", given: "b", harmony: "labels",
          lines: { s: "A4 Bb4 A4", a: "F4 E4 F4", t: "A3 G3 F3", b: "D3 C#3 D3" },
          prompt: "ספטאקורד מוקטן שלם. הקווינטה הלא זכה שבו נסגרת פנימה, אל טרצה.",
        },
        {
          kind: "write", key: ["פה", "minor"], rhythm: "h h | w", rn: "vii°7 V65 i", given: "b", harmony: "labels",
          lines: { s: "Db5 C5 C5", a: "Bb4 Bb4 Ab4", t: "G4 G4 F4", b: "E3 E3 F3" },
          prompt: "קול אחד זז בצעד, והאקורד המוקטן נעשה [V65].",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בכל דומיננטה שאלו: איפה הנונה, ולאן היא הלכה?",
      items: [
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | w", rn: "I V97 I", plant: "seventh-resolution",
          lines: { s: "C5 D5 A4", a: "F4 E4 F4", t: "A3 Bb3 A3", b: "F2 C3 F2" }, fix: { s: "C5 D5 C5" },
          why: "הסופרן קפץ מן הנונה. צעד אחד למטה, אל {5}, והיא נפתרת.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], rhythm: "h h | h h", rn: "I IV V97 I", plant: "incomplete",
          lines: { s: "Bb4 C5 C5 Bb4", a: "G4 Ab4 F4 G4", t: "Eb4 Eb4 D4 Eb4", b: "Eb3 Ab2 Bb2 Eb3" }, fix: { a: "G4 Ab4 Ab4 G4" },
          why: "כאן שמרו על הקווינטה וויתרו על הספטימה. נונה בלי ספטימה נשמעת כמו השהיה בלבד, לא כמו אקורד.",
        },
        {
          kind: "hunt", key: ["לה", "major"], rhythm: "h h | h h", rn: "I iv V7♭9 I", plant: "wrong-tone",
          lines: { s: "C#5 D5 D5 C#5", a: "E4 F4 F#4 E4", t: "A3 A3 G#3 A3", b: "A2 D3 E3 A2" }, fix: { a: "E4 F4 F4 E4" },
          why: "הסימון מבקש נונה קטנה, והאלט כבר החזיק אותה. אין סיבה לחזור לפה♯ באמצע הדרך למטה.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], rhythm: "h h | h h", rn: "I IV viiø7 I", plant: "parallel-fifths",
          lines: { s: "F4 G4 G4 F4", a: "D4 Eb4 Eb4 D4", t: "Bb3 Bb3 C4 Bb3", b: "Bb2 Eb3 A2 Bb2" }, fix: { t: "Bb3 Bb3 C4 D4" },
          why: "הסכנה של [viiø7]: הטרצה והספטימה שלו רחוקות קווינטה זו מזו. אם שתיהן יורדות יחד נוצרות מקבילות, ולכן הטרצה עולה.",
        },
        {
          kind: "hunt", key: ["סול", "major"], rhythm: "h h | h h | h h", rn: "I iii vi97 ii7 V97 I", plant: "seventh-resolution",
          lines: { s: "D5 D5 D5 C5 C5 B4", a: "B4 B4 G4 G4 F#4 G4", t: "G4 F#4 F#4 E4 E4 B3", b: "G3 B3 E3 A2 D3 G2" }, fix: { t: "G4 F#4 F#4 E4 E4 D4" },
          why: "הטנור ירד בצעד לאורך כל השרשרת, ובדיוק בסוף קפץ מן הנונה. דווקא שם מחכה לו רה.",
        },
        {
          kind: "hunt", key: ["דו♯", "minor"], rhythm: "h h | h h | w", rn: "i iv vii°7 V65 i", plant: null,
          lines: { s: "G#4 A4 A4 G#4 G#4", a: "E4 F#4 F#4 F#4 E4", t: "C#4 C#4 D#4 D#4 C#4", b: "C#3 F#3 B#2 B#2 C#3" },
          why: "הבס יורד בקווינטה מוקטנת וממשיך מיד פנימה, אל דו♯. קפיצה כזאת מותרת, והנונה הסמויה נפתרת בזמן.",
        },
      ],
    },
    {
      id: "bass",
      title: "בס ממוספר",
      instructions: "[9/7] מעל הבס: נונה וספטימה. בדקו מאיפה כל אחת מהן מגיעה.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h | h h | w", rn: "I iii vi97 ii7 V97 V7 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "F4 E4 E4 D4 D4 C4 C4",
            a: "C4 C4 C4 Bb3 Bb3 Bb3 A3",
            t: "A3 A3 F3 F3 E3 E3 F3",
            b: "F3 A2 D3 G2 C3 C3 F2",
          },
          prompt: "שרשרת קווינטות יורדות. ספטימות ונונות מתחלפות בין הקולות.",
        },
        {
          kind: "write", key: ["סול", "minor"], rhythm: "h q q | h h | h h | w", rn: "i vii°7 V65 i iv V97 V7 i", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "D5 Eb5 D5 D5 Eb5 Eb5 D5 D5",
            a: "Bb4 A4 A4 G4 G4 F#4 F#4 G4",
            t: "D4 C4 C4 Bb3 C4 C4 C4 Bb3",
            b: "G3 F#3 F#3 G3 C3 D3 D3 G2",
          },
          prompt: "במינור הנונה קטנה מעצמה, ואין צורך לשאול אותה מאף אחד.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "כש־{6} יורדת אל {5}, היא יכולה להיות נונה. חפשו את הרגע הזה במנגינה.",
      items: [
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I V43 I6 V97 I ii6 Cad64 V7 I", given: "s", harmony: "choose",
          palette: "I I6 ii6 IV V V6 V43 V7 V97 vi Cad64", fixed: [0, 8], want: [uses(["V97"], 1)],
          lines: {
            s: "F#4 G4 A4 B4 A4 G4 F#4 E4 D4",
            a: "D4 C#4 D4 C#4 D4 E4 D4 C#4 A3",
            t: "A3 A3 A3 G3 F#3 B3 A3 G3 F#3",
            b: "D3 E3 F#3 A2 D3 G2 A2 A2 D3",
          },
          prompt: "שיא המנגינה הוא {6}. הלבישו אותו ב־[V97].",
        },
        {
          kind: "write", key: ["מי", "minor"], rhythm: "h h | h h | h h | w", rn: "i vii°7 i iv Cad64 V7 i", given: "s", harmony: "choose",
          palette: "i i6 iv ii°6 VI V7 V97 vii°7 Cad64", fixed: [0, 6],
          lines: {
            s: "B4 C5 B4 A4 G4 F#4 E4",
            a: "G4 A4 G4 E4 E4 D#4 B3",
            t: "E4 F#4 B3 C4 B3 A3 G3",
            b: "E3 D#3 E3 A2 B2 B2 E3",
          },
          prompt: "דו בסופרן יכול לשבת על כמה בסים. נסו שניים לפחות והחליטו.",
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
          prompt: "שרשרת קווינטות בשני סגנונות.",
          steps: [
            "כתבו iii–vi–ii–V–I בסולם שנוח לכם, ותנו לכל נונה וספטימה להיתפס מן האקורד הקודם.",
            "נגנו אותה שוב, והפעם השאירו את הנונות בלי פתרון, כמו פסנתרן ג'אז.",
            "הוסיפו מעל הדומיננטה סקסטה במקום קווינטה. מה השתנה במשיכה, ומה רק בצבע?",
          ],
        },
      ],
    },
  ],
};
