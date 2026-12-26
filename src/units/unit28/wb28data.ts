import { uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 28 - chromaticism in larger contexts: common-tone and enharmonic
 *  modulation, and the expanded ♭VI. All music here is original. */

export const WB28: WorkbookData = {
  unit: 28,
  title: "כרומטיקה בהקשרים רחבים – תרגול",
  lede: "אותם קלידים, שם חדש, וסולם אחר לגמרי. בחוברת האחרונה כל אקורד יכול להיות דלת.",
  exercises: [
    {
      id: "ear",
      title: "איפה נחתנו?",
      instructions: "בכל קטע הסולם מתחלף. זמזמו את הטוניקה הראשונה, והשוו אותה אל האחרונה.",
      items: [
        {
          kind: "ear", key: ["רה", "major"], to: [["סי♭", "major"]], rhythm: "h h | h h | h h", rn: "I V7 I=III♯ I V7 I", open: true,
          lines: { s: "D5 C#5 D5 D5 C5 D5", a: "F#4 G4 F#4 F4 Eb4 D4", t: "A3 A3 A3 Bb3 A3 F3", b: "D3 A2 D3 Bb2 F3 Bb2" },
          prompt: "מה מחזיק את שני הסולמות יחד ברגע המעבר?", options: ["צליל אחד שנשאר בסופרן", "דומיננטה של הסולם החדש", "הבס, שנשאר במקום"], answer: 0,
          why: "רה הוא הטוניקה של סולם אחד והטרצה של האחר. הבס צנח מתחתיו בטרצה גדולה, והוא לא זז.",
        },
        {
          kind: "ear", key: ["פה", "major"], to: [["מי", "major"]], rhythm: "h h | w | h h | w", rn: "I ii6 V7=Ger65 Cad64 V7 I",
          lines: { s: "C5 Bb4 Bb4 B4 A4 G#4", a: "A4 G4 G4 G#4 F#4 E4", t: "C4 D4 E4 E4 D#4 B3", b: "F3 Bb2 C3 B2 B2 E3" },
          prompt: "איפה הטוניקה החדשה לעומת הראשונה?", options: ["חצי טון מעליה", "חצי טון מתחתיה", "טון שלם מעליה"], answer: 1,
          why: "מפה אל מי. הספטימה סי♭ נשמעה כאילו היא לה♯: במקום לרדת אל לה, היא עלתה אל סי.",
        },
        {
          kind: "ear", key: ["סול", "major"], to: [["לה♭", "major"]], rhythm: "h h | h h | h h | w", rn: "I ♭VI Ger65=V7 I ii6 V7 I",
          lines: {
            s: "B4 Bb4 C#5 C5 Bb4 G4 Ab4",
            a: "G4 G4 Bb4 Ab4 F4 Eb4 Eb4",
            t: "D4 Eb4 G4 Eb4 Db4 Db4 C4",
            b: "G3 Eb3 Eb3 Ab2 Db3 Eb3 Ab2",
          },
          prompt: "איפה הטוניקה החדשה לעומת הראשונה?", options: ["חצי טון מעל ההתחלה", "חצי טון מתחתיה", "חזרנו הביתה"], answer: 0,
          why: "הכיוון ההפוך. הסקסטה המוגדלת הייתה אמורה להיפתח אל רה, ונסגרה פנימה כמו [V7], אל לה♭.",
        },
        {
          kind: "ear", key: ["סול", "minor"], to: [["מי", "minor"]], rhythm: "h h | h h | h h | w", rn: "i V6 i vii°7=vii°65 i6 V7 i",
          lines: {
            s: "D5 D5 D5 C5 B4 A4 G4",
            a: "D4 D4 D4 Eb4 E4 D#4 E4",
            t: "Bb3 A3 Bb3 A3 B3 B3 B3",
            b: "G3 F#3 G3 F#3 G3 B2 E3",
          },
          prompt: "באיזה רגע האוזן יודעת שעזבנו את סול מינור?", options: ["כבר במוקטן", "רק באקורד שאחריו"], answer: 1,
          why: "המוקטן נשמע רגיל לגמרי. רק כשמי♭ מתנהגת כמו רה♯, ועולה אל מי, מתברר שהוא היה שייך לסולם אחר.",
        },
        {
          kind: "ear", key: ["לה", "major"], to: [["פה", "major"], ["לה", "major"]], rhythm: "h h | h h | h h | h h | w", rn: "I V7 ♭VI=I V7 I=♭VI Ger65 Cad64 V7 I",
          lines: {
            s: "C#5 D5 C5 Bb4 A4 A4 A4 G#4 A4",
            a: "E4 E4 C4 E4 F4 D#4 E4 D4 C#4",
            t: "A3 G#3 A3 C4 C4 C4 C#4 B3 A3",
            b: "A2 E3 F3 C3 F3 F3 E3 E3 A2",
          },
          prompt: "יצאנו מלה מז׳ור אל פה מז׳ור. מה החזיר אותנו?", options: ["סקסטה מוגדלת, על אותו בס", "מעגל קווינטות", "קפיצה ישר אל הטוניקה"], answer: 0,
          why: "רה♯ אחד נוסף מעל פה, והאקורד שהיה בית הפך לחץ אל מי, הדומיננטה של לה.",
        },
        {
          kind: "ear", key: ["מי♭", "major"], to: [["דו", "major"]], rhythm: "h h | h h | h h", rn: "I V7 I III♯=V V7 I",
          lines: { s: "G4 F4 G4 G4 F4 E4", a: "Eb4 D4 Bb3 B3 B3 C4", t: "Bb3 Ab3 G3 G3 G3 G3", b: "Eb3 Bb2 Eb3 G2 G2 C3" },
          prompt: "המעבר הזה חשוף יותר מן האחרים. איזה צעד הסגיר אותו?", options: ["סי♭ שנעשה סי טבעי", "סול שנשאר במקום", "הבס, שירד לסול"], answer: 0,
          why: "חצי הטון סי♭–סי הפך צליל יציב לצליל מוביל, לעיני כולם. כאן אף אחד לא מנסה להסתיר את התפר.",
        },
      ],
    },
    {
      id: "read",
      title: "שני שמות לאקורד",
      instructions: "חפשו את האקורד שנפתר לא כמו שציפיתם. שם נמצאת הדלת, ולכן יש לו שתי דרגות.",
      items: [
        {
          kind: "label", key: ["סי♭", "major"], to: [["לה", "minor"]], rhythm: "h h | h h | h h | w", rn: "I vi ii6 V7=Ger65 Cad64 V7 i",
          lines: {
            s: "D5 D5 Eb5 Eb5 E5 D5 C5",
            a: "F4 G4 G4 A4 A4 G#4 E4",
            t: "Bb3 Bb3 C4 C4 C4 B3 A3",
            b: "Bb2 G2 Eb3 F3 E3 E3 A2",
          },
          prompt: "סמנו דרגות, כולל שני השמות של אקורד הציר.", palette: "I vi ii6 IV V7 V7=Ger65 V=♭VI Cad64 iv i", fixed: [0],
          why: "פה–לה–דו–מי♭ נכתב כמו [V7] של סי♭. מי♭ עלתה אל מי, אז היא הייתה בעצם רה♯.",
        },
        {
          kind: "label", key: ["מי", "minor"], to: [["סול", "minor"]], rhythm: "h h | h h | w | w", rn: "i V6 i vii°7=vii°42 V7 i",
          lines: { s: "G4 F#4 G4 A4 A4 G4", a: "E4 F#4 E4 F#4 F#4 D4", t: "B3 B3 B3 C4 C4 Bb3", b: "E3 D#3 E3 D#3 D3 G2" },
          prompt: "המוקטן הזה יורד במקום לעלות.", palette: "i V6 iv V7 vii°7 vii°7=vii°42 i=vi V6=III♯6", fixed: [0],
          why: "רה♯ לא עלה אל מי. הוא ירד אל רה, כמו מי♭, ושאר האקורד פשוט חיכה והפך ל־[V7] של סול.",
        },
        {
          kind: "quiz",
          prompt: "סול–סי–רה–פה הוא [V7] של דו. של איזה סולם הוא [Ger65]?",
          options: ["רה♭", "סי", "פה♯"], answer: 1,
          why: "כותבים מי♯ במקום פה. סול ומי♯ נפתחים אל פה♯, הדומיננטה של סי, חצי טון מתחת לדו.",
        },
        {
          kind: "quiz",
          prompt: "קטע בלה♭ מז׳ור מגיע אל [♭VI], והמלחין רושם אותו במי מז׳ור במקום בפה♭ מז׳ור. מה השתנה?",
          options: ["רק הכתיב, כדי שיהיה נוח לקרוא", "גם הצליל וגם הכתיב", "תפקיד האקורד"], answer: 0,
          why: "זו אנהרמוניה כתיבית. באנהרמוניה אמיתית צליל מחליף תפקיד והולך לכיוון אחר, ואת זה שומעים.",
        },
        {
          kind: "quiz",
          prompt: "מוטיב הפתיחה של יצירה הוא דו–לה♭–סול. איזו תוכנית סולמות מגדילה אותו?",
          options: ["דו מז׳ור, סול מז׳ור, רה מז׳ור", "דו מז׳ור, לה♭ מז׳ור, ואז הדומיננטה סול", "דו מז׳ור, לה מינור, פה מז׳ור"], answer: 1,
          why: "שלושת צלילי המוטיב נעשו שלוש תחנות. זה הרעיון של ההגדלה: אותו סיפור, פעם בשנייה אחת ופעם ביצירה שלמה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: לפתוח דלת",
      instructions: "אקורד הציר נכתב לפי הסולם הישן, ונפתר לפי החדש. בדקו איזה צליל מחליף כיוון.",
      items: [
        {
          kind: "write", key: ["דו", "major"], to: [["סי", "minor"]], rhythm: "w | h h", rn: "V7=Ger65 Cad64 V", given: "b", harmony: "labels", open: true,
          lines: { s: "F4 F#4 F#4", a: "D4 D4 C#4", t: "B3 B3 A#3", b: "G2 F#2 F#2" },
          prompt: "פה היא הספטימה, אבל כאן היא מי♯: היא עולה.",
        },
        {
          kind: "write", key: ["רה", "minor"], to: [["מי♭", "major"]], rhythm: "h h | w", rn: "i Ger65=V7 I", given: "b", harmony: "labels", open: true,
          lines: { s: "F4 G#4 G4", a: "D4 F4 Eb4", t: "A3 D4 Bb3", b: "D3 Bb2 Eb3" },
          prompt: "סול♯ היא עכשיו לה♭, ספטימה שיורדת.",
        },
        {
          kind: "write", key: ["פה", "minor"], to: [["רה", "minor"]], rhythm: "h h | w", rn: "i vii°7=vii°65 i6", given: "b", harmony: "labels",
          lines: { s: "C5 Bb4 A4", a: "Ab4 G4 F4", t: "C4 Db4 D4", b: "F3 E3 F3" },
          prompt: "רה♭ נכתבת כאן כמו תמיד, אבל נפתרת כמו דו♯.",
        },
        {
          kind: "write", key: ["סול", "major"], to: [["מי♭", "major"]], rhythm: "h h | h h", rn: "I=III♯ I V7 I", given: "sb", harmony: "labels",
          lines: { s: "G4 G4 F4 G4", a: "D4 Eb4 D4 Bb3", t: "B3 Bb3 Ab3 G3", b: "G2 Eb3 Bb2 Eb3" },
          prompt: "סול נשאר בסופרן. השאר זזים בחצאי טונים.",
        },
        {
          kind: "write", key: ["לה♭", "major"], to: [["דו", "major"]], rhythm: "h h | h h | w", rn: "I=♭VI Ger65 Cad64 V7 I", given: "b", harmony: "labels",
          lines: { s: "C5 C5 C5 B4 C5", a: "Eb4 Eb4 E4 D4 C4", t: "Ab3 F#3 G3 F3 E3", b: "Ab2 Ab2 G2 G2 C3" },
          prompt: "היציאה הקלסית מ־[♭VI]: מוסיפים פה♯ ופותחים.",
        },
        {
          kind: "write", key: ["פה", "major"], to: [["לה", "major"]], rhythm: "h h | h h | h h | w", rn: "I V7 I=♭VI Ger65 Cad64 V7 I", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "I I6 ii6 IV iv V V7 I=♭VI vi=iv It6 Ger65 Fr43 Cad64", fixed: [0, 6],
          lines: {
            s: "A4 G4 A4 A4 A4 G#4 A4",
            a: "F4 E4 F4 D#4 E4 D4 C#4",
            t: "C4 Bb3 A3 C4 C#4 B3 A3",
            b: "F3 C3 F3 F3 E3 E3 A2",
          },
          prompt: "הסופרן כמעט לא זז, ובכל זאת עוברים מפה מז׳ור אל לה מז׳ור.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "אחרי אקורד הציר חושבים בסולם החדש. צליל שנפתר לפי הסולם הישן הוא שגיאה.",
      items: [
        {
          kind: "hunt", key: ["רה", "minor"], to: [["סי", "minor"]], rhythm: "h h | h h | w", rn: "i vii°7=vii°65 i6 V7 i", plant: "seventh-resolution",
          lines: { s: "D5 E5 F#5 E5 D5", a: "F4 G4 B4 F#4 F#4", t: "A3 Bb3 B3 A#3 B3", b: "D3 C#3 D3 F#3 B2" }, fix: { a: "F4 G4 F#4 F#4 F#4" },
          why: "בסי מינור הצליל המוביל הוא לה♯, והספטימה היא סול. היא רוצה לרדת אל פה♯, ובמקום זה קפצה אל סי.",
        },
        {
          kind: "hunt", key: ["לה♭", "major"], to: [["סול", "minor"]], rhythm: "h h | h h", rn: "I V7=Ger65 V i", plant: "parallel-fifths",
          lines: { s: "Eb5 Db5 D5 Bb4", a: "Ab4 G4 F#4 G4", t: "C4 Bb3 A3 Bb3", b: "Ab2 Eb3 D3 G2" }, fix: { t: "C4 Bb3 D4 D4" },
          why: "מרגע שהאקורד נעשה [Ger65], חוזר הסיכון הישן שלה: מי♭–סי♭ ואחריו רה–לה. גם כאן עוזר לעבור דרך קוורט־סקסט.",
        },
        {
          kind: "hunt", key: ["מי", "minor"], to: [["פה", "major"]], rhythm: "h h | w", rn: "i Ger65=V7 I", plant: "seventh-resolution",
          lines: { s: "B4 A#4 C5", a: "E4 E4 C4", t: "G3 G3 A3", b: "E3 C3 F3" }, fix: { s: "B4 A#4 A4" },
          why: "לה♯ בסופרן היא כבר סי♭, הספטימה של [V7]. מי שממשיך לשמוע סקסטה מוגדלת מעלה אותה, ומפספס את הדלת.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], to: [["סול", "major"]], rhythm: "h h | h h", rn: "I III♯=V V7 I", plant: "cross-relation",
          lines: { s: "F5 D5 C5 B4", a: "Bb4 F#4 F#4 G4", t: "D4 D4 D4 D4", b: "Bb2 D3 D3 G2" }, fix: { a: "F4 F#4 F#4 G4" },
          why: "פה בסופרן ומיד פה♯ באלט. חצי הטון הזה הוא כל המודולציה, אז נותנים אותו לקול אחד.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], to: [["רה", "major"]], rhythm: "h h | h h | w", rn: "I=♭VI Ger65 Cad64 V7 I", plant: "wrong-tone",
          lines: { s: "Bb4 G4 A4 G4 F#4", a: "F4 F4 F#4 E4 D4", t: "D4 D4 D4 C#4 A3", b: "Bb2 Bb2 A2 A2 D3" }, fix: { s: "Bb4 G#4 A4 G4 F#4" },
          why: "סול טבעי במקום סול♯. עם סול האקורד נשאר בסי♭ מז׳ור, ואין שום דבר שמושך אל לה.",
        },
        {
          kind: "hunt", key: ["לה", "minor"], to: [["דו", "minor"]], rhythm: "h h | h h", rn: "i vii°7=vii°42 V7 i", plant: null,
          lines: { s: "C5 B4 B4 C5", a: "A4 F4 F4 Eb4", t: "E4 D4 D4 C4", b: "A3 G#3 G3 C3" },
          why: "סול♯ יורד במקום לעלות, ובצדק. בדו מינור הוא לה♭, הספטימה של האקורד המוביל, והירידה היא הפתרון.",
        },
      ],
    },
    {
      id: "bass",
      title: "בס ממוספר",
      instructions: "הספרות נראות תמימות עד אקורד הציר. משם קראו אותן בסולם החדש.",
      items: [
        {
          kind: "write", key: ["סול", "major"], to: [["פה♯", "minor"]], rhythm: "h h | h h | w | h h | w", rn: "I V43 I6 IV V7=Ger65 Cad64 V7 i", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "B4 C5 D5 E5 C5 C#5 B4 A4",
            a: "G4 F#4 G4 G4 F#4 F#4 E#4 C#4",
            t: "D4 D4 D4 C4 A3 A3 G#3 F#3",
            b: "G2 A2 B2 C3 D3 C#3 C#3 F#2",
          },
          prompt: "מסול מז׳ור אל פה♯ מינור, דרך אקורד אחד עם שני שמות.",
        },
        {
          kind: "write", key: ["דו", "minor"], to: [["לה", "minor"]], rhythm: "h h | h h | h h | h h", rn: "i ii°6 V7 i vii°7=vii°65 i6 V7 i", given: "b", hints: { s: [0] }, harmony: "figures", open: true,
          lines: {
            s: "Eb5 D5 D5 Eb5 D5 C5 B4 A4",
            a: "G4 Ab4 F4 Eb4 F4 E4 D4 C4",
            t: "C4 D4 B3 G3 Ab3 A3 G#3 E3",
            b: "C3 F3 G3 C3 B2 C3 E3 A2",
          },
          prompt: "קדנצה בדו מינור, ואז אותו מוקטן מוביל אל לה מינור.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "החליטו קודם איפה מתחלף הסולם. סימן היתק במנגינה הוא רמז טוב.",
      items: [
        {
          kind: "write", key: ["מי", "major"], to: [["דו", "major"]], rhythm: "h h | h h | h h | w", rn: "I V7 I=III♯ I ii6 V7 I", given: "s", harmony: "choose",
          palette: "I I6 ii6 IV V V6 V7 vi I=III♯ ♭VI=I", fixed: [0, 6],
          lines: {
            s: "B4 A4 G#4 G4 A4 B4 C5",
            a: "E4 D#4 E4 E4 D4 F4 E4",
            t: "G#3 B3 B3 C4 A3 G3 G3",
            b: "E3 B2 E3 C3 F3 G3 C3",
          },
          prompt: "סול♯ יורד אל סול טבעי. ממי מז׳ור אל דו מז׳ור, ויש יותר מציר אחד אפשרי.",
        },
        {
          kind: "write", key: ["סי♭", "major"], to: [["לה", "major"]], rhythm: "h h | h h | h h | w", rn: "I V6 I V7=Ger65 Cad64 V7 I", given: "s", harmony: "choose",
          palette: "I I6 ii6 IV V V6 V43 V7 vi V7=Ger65 V=♭VI Ger65 Cad64", fixed: [0, 6], want: [uses(["V7=Ger65", "Ger65"], 1)],
          lines: {
            s: "D5 C5 D5 Eb5 E5 D5 C#5",
            a: "F4 F4 F4 A4 A4 G#4 E4",
            t: "Bb3 C4 Bb3 C4 C#4 B3 A3",
            b: "Bb2 A2 Bb2 F3 E3 E3 A2",
          },
          prompt: "רה, מי♭, מי. המנגינה מטפסת בזמן שהסולם כולו יורד בחצי טון.",
        },
      ],
    },
    {
      id: "notebook",
      title: "למחברת",
      instructions: "המשימה האחרונה בספר. פתוחה, בלי בדיקה.",
      items: [
        {
          kind: "open",
          prompt: "מוטיב קטן, מפה גדולה.",
          steps: [
            "כתבו מוטיב של שלושה צלילים שיש בו חצי טון אחד לפחות.",
            "כתבו קטע של שש עשרה תיבות שהסולמות שלו עוקבים אחרי אותם שלושה צלילים. עברו ביניהם בשתי דרכים שונות מן היחידה.",
            "נגנו למישהו שלא קרא את הספר, ושאלו באיזה רגע היה נדמה לו שהרצפה זזה.",
          ],
        },
      ],
    },
  ],
};
