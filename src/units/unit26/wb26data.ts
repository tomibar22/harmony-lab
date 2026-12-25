import { uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 26 - further mixture, augmented triads, altered dominants and the
 *  common-tone diminished seventh. All music here is original. */

export const WB26: WorkbookData = {
  unit: 26,
  title: "אקורדים כרומטיים אחרים — תרגול",
  lede: "אוסף של אורחים נדירים. את רובם מולידה תנועה אחת קטנה, ולכן מחפשים קודם איזה קול זז בחצי טון.",
  exercises: [
    {
      id: "ear",
      title: "מי האורח?",
      instructions: "הטוניקה תמיד מז'ורית. בכל קטע יש אורח אחד שלא שייך לסולם. מצאו מה הוא עושה.",
      items: [
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I ♭III IV V I",
          lines: { s: "D5 D5 C5 A4 B4", a: "G4 F4 E4 D4 D4", t: "B3 Bb3 G3 F#3 G3", b: "G2 Bb2 C3 D3 G2" },
          prompt: "האקורד השני בנוי על הדרגה השלישית. איזו?", options: ["הרגילה, [iii]", "השאולה, [♭III]"], answer: 1,
          why: "סי♭ מז'ור. הבס עלה מסול בטרצה קטנה, והאקורד מז'ורי. [iii] היה מינורי, חצי טון גבוה יותר.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h | w", rn: "I I♯5 IV V7 I",
          lines: { s: "C5 C#5 D5 E5 F5", a: "A4 A4 Bb4 Bb4 A4", t: "F4 F4 F4 C4 C4", b: "F3 F3 Bb2 C3 F2" },
          prompt: "איך הסופרן מגיע אל [IV]?", options: ["בקפיצה", "בחצאי טונים, דרך הקווינטה המוגבהת", "נשאר במקום"], answer: 1,
          why: "דו–דו♯–רה. המשולש המוגדל הוא רק הרגע שבו האמצעי מביניהם נשמע.",
        },
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h", rn: "I ii6 V7♯5 I",
          lines: { s: "D5 E5 E#5 F#5", a: "A4 B4 C#5 A4", t: "F#4 G4 G4 F#4", b: "D3 G3 A3 D3" },
          prompt: "לאן נמשך הצליל המתוח של הדומיננטה?", options: ["למעלה, אל טרצת הטוניקה", "למטה, אל שורש הטוניקה"], answer: 0,
          why: "מי♯ עולה בחצי טון אל פה♯. הקווינטה הוגבהה, ומאותו רגע יש לה כיוון.",
        },
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | w", rn: "I CT°7 I",
          lines: { s: "F4 G4 F4", a: "D4 C#4 D4", t: "F3 E3 F3", b: "Bb2 Bb2 Bb2" },
          prompt: "ספטאקורד מוקטן מעל בס שלא זז. לאן הוא מוביל?", options: ["אל הדומיננטה", "לשום מקום, הוא חוזר אל הטוניקה"], answer: 1,
          why: "אין בו צליל מוביל. שני קולות ירדו בחצי טון ועלו בחזרה, וסי♭ נשאר משותף לכולם.",
        },
        {
          kind: "ear", key: ["לה", "major"], rhythm: "h h | h h", rn: "I ♭VII V7 I",
          lines: { s: "C#5 D5 D5 C#5", a: "E4 G4 G#4 E4", t: "A3 B3 B3 A3", b: "A2 G2 E2 A2" },
          prompt: "הבס יורד צעד אחד מן הטוניקה. כמה?", options: ["חצי טון, אל הצליל המוביל", "טון שלם, אל [♭VII]"], answer: 1,
          why: "סול טבעי. רה, הקווינטה של [♭VII], מחכה במקום ונעשית הספטימה של [V7].",
        },
        {
          kind: "ear", key: ["מי♭", "major"], rhythm: "h h | h h | w", rn: "I v6 IV6 V I",
          lines: { s: "Bb4 Bb4 Ab4 Bb4 G4", a: "G4 F4 Eb4 F4 Eb4", t: "Bb3 Bb3 C4 D4 Bb3", b: "Eb3 Db3 C3 Bb2 Eb3" },
          prompt: "הבס גולש אל הדומיננטה. ומה התחנה הראשונה שלו?", options: ["דומיננטה מינורית, בלי צליל מוביל", "דומיננטה רגילה בהיפוך"], answer: 0,
          why: "רה♭ במקום רה: [v6]. הצל עובר מהר, והדומיננטה האמיתית מגיעה עם הצליל המוביל שלה.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים צבעים",
      instructions: "סימן ♯ אחרי הדרגה אומר שהטרצה הוגבהה. [CT] הוא קיצור של צליל משותף.",
      items: [
        {
          kind: "label", key: ["רה", "major"], rhythm: "q q q q | h h | w", rn: "I III♯ IV iv Cad64 V7 I",
          lines: {
            s: "A4 A#4 B4 Bb4 A4 G4 F#4",
            a: "F#4 F#4 D4 D4 F#4 E4 D4",
            t: "D4 C#4 B3 D4 D4 C#4 A3",
            b: "D3 F#3 G3 G3 A3 A2 D3",
          },
          prompt: "הסופרן עולה ויורד בחצאי טונים. סמנו מה קורה מתחתיו.", palette: "I iii III♯ ♭III IV iv vi ♭VI V7 Cad64", fixed: [0],
          why: "לה♯ הגיע עם [III♯], מיקסטורה משנית. סי♭, אותו קליד בדיוק, הגיע עם [iv]. הכיוון קובע את השם.",
        },
        {
          kind: "label", key: ["פה", "major"], rhythm: "h h | q q h | h h", rn: "I CT°7 I I♯5 IV V7 I",
          lines: {
            s: "C5 D5 C5 C#5 D5 E5 F5",
            a: "A4 G#4 A4 A4 Bb4 Bb4 A4",
            t: "C4 B3 C4 F4 F4 C4 C4",
            b: "F3 F3 F3 F3 Bb2 C3 F2",
          },
          prompt: "ארבעה אקורדים על אותו בס.", palette: "I I♯5 CT°7 IV ii6 V7 V7♯5 ♭III", fixed: [0],
          why: "[CT°7] מקשט וחוזר. [I♯5] כבר דוחף קדימה, אל [IV].",
        },
        {
          kind: "quiz",
          prompt: "לה♭ מינור בתוך דו מז'ור. איזו מיקסטורה זו?",
          options: ["פשוטה: הדרגה מושאלת כמו שהיא", "משנית: רק איכות האקורד השתנתה", "כפולה: גם הדרגה מושאלת וגם האיכות השתנתה"], answer: 2,
          why: "לה♭ הגיע מדו מינור, אבל שם האקורד מז'ורי. דו♭ לא קיים באף אחד משני הסולמות.",
        },
        {
          kind: "quiz",
          prompt: "מה עושה הקווינטה המוגבהת ב־[V7♯5] של לה מז'ור?",
          options: ["סי♯ עולה אל דו♯", "סי♯ יורד אל לה", "סול♯ עולה אל לה"], answer: 0,
          why: "[V7] של לה הוא מי–סול♯–סי–רה. סי הוגבה לסי♯, והוא חצי טון מתחת לטרצת הטוניקה.",
        },
        {
          kind: "quiz",
          prompt: "איך יודעים שהמוקטן הזה הוא [CT°7] ולא אקורד מוביל?",
          music: {
            key: ["סול", "major"], rhythm: "h h | w", rn: "I CT°7 I", marks: [["b", 1], ["b", 2]],
            lines: { s: "D5 E5 D5", a: "B4 A#4 B4", t: "D4 C#4 D4", b: "G2 G2 G2" },
          },
          options: ["לפי הצליל המוביל שבו", "הוא שומר על שורש הטוניקה וחוזר אליה", "לפי הסופרן, שיורד בחצי טון"], answer: 1,
          why: "סול משותף לשלושת האקורדים. אקורד מוביל היה כולל פה♯ שרוצה לעלות, ודוחף הלאה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: חצי טון אחד",
      instructions: "צליל מוגבה עולה, צליל מונמך יורד. מצאו קודם את הקול שעושה את זה.",
      items: [
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | w", rn: "I I♯5 IV", given: "b", harmony: "labels", open: true,
          lines: { s: "D5 D#5 E5", a: "G4 G4 G4", t: "B3 B3 C4", b: "G3 G3 C3" },
          prompt: "רק קול אחד זז בין שני האקורדים הראשונים.",
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h", rn: "V7♯5 I", given: "b", harmony: "labels",
          lines: { s: "G#4 A4", a: "E4 C4", t: "Bb3 A3", b: "C3 F2" },
          prompt: "שני צלילים עולים כאן בחצי טון, ואחד יורד.",
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h", rn: "I ♭VII V7 I", given: "b", harmony: "labels",
          lines: { s: "F#4 G4 G4 F#4", a: "D4 E4 E4 D4", t: "A3 C4 C#4 A3", b: "D3 C3 A2 D3" },
          prompt: "סול הוא קווינטה, ובלי לזוז נעשה ספטימה.",
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | w", rn: "I CT°7 I", given: "b", harmony: "labels",
          lines: { s: "Bb4 C5 Bb4", a: "G4 F#4 G4", t: "Bb3 A3 Bb3", b: "Eb3 Eb3 Eb3" },
          prompt: "פה♯ ולה הם שכנים תחתונים. החזירו כל אחד למקומו.",
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | w", rn: "I III♯ IV", given: "sb", harmony: "labels", open: true,
          lines: { s: "E5 E#5 F#5", a: "A4 G#4 F#4", t: "C#4 C#4 A3", b: "A2 C#3 D3" },
          prompt: "אותו קו עולה, והפעם גם הבס זז. השלימו את האמצע.",
        },
        {
          kind: "write", key: ["סי♭", "major"], rhythm: "h h | h h | w", rn: "I III♯ IV V7 I", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "I I♯5 iii III♯ IV iv ii6 V V7 vi", fixed: [0, 4],
          lines: { s: "F4 F#4 G4 A4 Bb4", a: "D4 D4 Bb3 Eb4 D4", t: "Bb3 A3 G3 F3 F3", b: "Bb2 D3 Eb3 F3 Bb2" },
          prompt: "פה♯ בסופרן. יש יותר מאקורד אחד שמכיל אותו.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "כשמופיע סימן היתק, שאלו לאן הוא רוצה ללכת ובדקו אם הוא הגיע.",
      items: [
        {
          kind: "hunt", key: ["סי♭", "major"], rhythm: "h h | h h", rn: "I ii6 V7♯5 I", plant: "chromatic-tone",
          lines: { s: "Bb4 C5 C#5 F5", a: "F4 G4 A4 F4", t: "D4 Eb4 Eb4 D4", b: "Bb2 Eb3 F3 Bb2" }, fix: { s: "Bb4 C5 C#5 D5" },
          why: "דו♯ הוגבה כדי להגיע אל רה, וברגע האחרון קפץ מעליו. הקו נקטע חצי טון לפני הסוף.",
        },
        {
          kind: "hunt", key: ["מי♭", "major"], rhythm: "h h | h h | w", rn: "I ♭III IV V I", plant: "cross-relation",
          lines: { s: "Eb5 Db5 C5 Bb4 Bb4", a: "G4 Bb4 Ab4 F4 G4", t: "G4 Gb4 Eb4 D4 Eb4", b: "Eb3 Gb3 Ab3 Bb3 Eb3" }, fix: { a: "Bb4 Bb4 Ab4 F4 G4" },
          why: "סול טבעי באלט, ומיד סול♭ בבס. כשהטרצה נשארת רק בטנור, אותו קול עצמו יורד סול–סול♭ והאוזן מבינה.",
        },
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h | w", rn: "I CT°7 I V7 I", plant: "chromatic-tone",
          lines: { s: "F#5 E#5 F#5 G5 F#5", a: "A4 G#4 F#4 A4 A4", t: "A3 B3 D4 C#4 D4", b: "D3 D3 D3 A2 D3" }, fix: { a: "A4 G#4 A4 A4 A4" },
          why: "סול♯ הוא שכן של לה, וצריך לחזור אליו. באקורד שכל תפקידו קישוט, החזרה היא כל העניין.",
        },
        {
          kind: "hunt", key: ["לה", "major"], rhythm: "q q h | h h", rn: "I III♯ IV iv I", plant: "wrong-tone",
          lines: { s: "A4 G#4 F#4 D4 C#4", a: "C#4 C#4 A3 A3 A3", t: "E3 E3 F#3 F3 E3", b: "A2 C#3 D3 D3 A2" }, fix: { t: "E3 E#3 F#3 F3 E3" },
          why: "בלי מי♯ זה סתם [iii]. הסימן ♯ שאחרי הדרגה דורש טרצה גדולה, והיא זו שדוחפת אל [IV].",
        },
        {
          kind: "hunt", key: ["פה", "major"], rhythm: "h h | h h", rn: "I ♭VII V7 I", plant: "parallel-octaves",
          lines: { s: "F5 Eb5 E5 F5", a: "A4 Bb4 Bb4 A4", t: "F4 G4 G4 F4", b: "F3 Eb3 C3 F3" }, fix: { s: "C5 Eb5 E5 F5" },
          why: "פה–מי♭ בסופרן ובבס גם יחד. [♭VII] יושב צעד אחד מתחת לטוניקה, ולכן הקולות העליונים צריכים לעלות נגדו.",
        },
        {
          kind: "hunt", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I v6 IV6 V I", plant: null,
          lines: { s: "B4 A4 G4 A4 G4", a: "D4 D4 E4 F#4 D4", t: "G3 A3 C4 A3 B3", b: "G3 F3 E3 D3 G2" },
          why: "פה טבעי יורד אל מי, ובצדק. בדומיננטה מינורית אין צליל מוביל, והוא מופיע רק ב־[V] שבסוף.",
        },
      ],
    },
    {
      id: "bass",
      title: "בס ממוספר",
      instructions: "ספרה 5 עם סימן היא קווינטה ששינו אותה. בדקו מאיזה צליל היא הגיעה.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h | h q q | w", rn: "I I♯5 IV iv Cad64 V7 V7♯5 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "C5 C#5 D5 Db5 C5 Bb4 Bb4 A4",
            a: "F4 F4 F4 F4 F4 E4 E4 C4",
            t: "A3 A3 Bb3 Bb3 A3 G3 G#3 A3",
            b: "F3 F3 Bb2 Bb2 C3 C3 C3 F2",
          },
          prompt: "ארבעה חצאי טונים, ואף אחד מהם לא בבס.",
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "q q q q | h h | h h | w", rn: "I v6 IV6 iv6 V I6 ii6 V7 I", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "F#5 E5 D5 D5 C#5 D5 B4 C#5 D5",
            a: "A4 E4 G4 G4 E4 D4 E4 E4 D4",
            t: "A3 A3 B3 G3 A3 A3 G3 G3 F#3",
            b: "D3 C3 B2 Bb2 A2 F#2 G2 A2 D3",
          },
          prompt: "בס קינה במז'ור. לכל תחנה צבע אחר, ורק אחריה הקדנצה.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "צליל כרומטי במנגינה פותח כמה דלתות. נסו שתיים, ובחרו באוזן.",
      items: [
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | h h | h q q | w", rn: "I III♯ IV ii6 Cad64 V7 V7♯5 I", given: "s", harmony: "choose",
          palette: "I I6 I♯5 iii III♯ IV iv ii6 V V7 V7♯5 vi Cad64", fixed: [0, 7],
          lines: {
            s: "E5 E#5 F#5 D5 C#5 B4 B#4 C#5",
            a: "C#5 C#5 A4 B4 A4 G#4 G#4 E4",
            t: "E4 C#4 F#4 F#4 E4 D4 D4 C#4",
            b: "A2 C#3 D3 D3 E3 E3 E3 A2",
          },
          prompt: "פעמיים המנגינה מטפסת בחצאי טונים, פעם מתוך הטוניקה ופעם מתוך הדומיננטה.",
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I ♭III ♭VI iiø65 V vi ii6 V7 I", given: "s", harmony: "choose",
          palette: "I iii ♭III IV iv ii6 iiø65 V V7 vi ♭VI", fixed: [0, 8], want: [uses(["♭III", "♭VI"], 1)],
          lines: {
            s: "A4 Ab4 Ab4 G4 G4 F4 G4 E4 F4",
            a: "F4 Eb4 F4 F4 E4 D4 D4 C4 C4",
            t: "C4 C4 Db4 Db4 C4 A3 Bb3 Bb3 A3",
            b: "F3 Ab3 Db3 Bb2 C3 D3 Bb2 C3 F2",
          },
          prompt: "לה, לה♭, סול. שלבו לפחות אקורד מז'ורי שאול אחד.",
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
          prompt: "קו אחד, ארבעה לבושים.",
          steps: [
            "קחו את הקו {5–♯5–6} בסולם שאתם אוהבים, ושימו אותו בסופרן.",
            "כתבו לו הרמוניה בארבע דרכים: עם [I♯5], עם [III♯], עם דומיננטה משנית, ועם רעיון משלכם.",
            "כתבו מנגינה של שמונה תיבות שמשתמשת בגרסה האהובה עליכם פעם אחת בלבד, במקום הכי חשוב.",
          ],
        },
      ],
    },
  ],
};
