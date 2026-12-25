import { uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 27 - chromatic voice leading: sliding sixth chords, laments, chains of
 *  diminished sevenths, chromatic voice exchange and equal divisions of the
 *  octave. All music here is original. */

export const WB27: WorkbookData = {
  unit: 27,
  title: "הובלת קולות כרומטית — תרגול",
  lede: "כאן קשה לשאול ״איזו דרגה זו״. שואלים מה כל קול עושה, ומאחורי הצבע מתגלה דרך פשוטה ומוכרת.",
  exercises: [
    {
      id: "ear",
      title: "מי מחליק ולאן?",
      instructions: "עקבו אחרי קול אחד בכל האזנה. אפשר לשמוע קודם רק את הבס.",
      items: [
        {
          kind: "ear", key: ["סול", "minor"], rhythm: "h h | h h | h h", rn: "i V6 v6 IV6 iv6 V", open: true,
          lines: { s: "D5 D5 D5 C5 C5 D5", a: "D4 D4 D4 E4 G4 F#4", t: "Bb3 A3 A3 G3 G3 A3", b: "G3 F#3 F3 E3 Eb3 D3" },
          prompt: "איך הבס יורד מן הטוניקה אל הדומיננטה?", options: ["בצעדים של הסולם", "בחצאי טונים, בלי לדלג על אף קליד", "בקפיצה אחת"], answer: 1,
          why: "סול, פה♯, פה, מי, מי♭, רה. בס קינה מלא. בלי הצלילים הכרומטיים נשארת הירידה הרגילה סול–פה–מי♭–רה.",
        },
        {
          kind: "ear", key: ["דו", "major"], rhythm: "q q q q | w", rn: "I V⁺6/ii II♯ V⁺6/iii III♯", open: true, sequence: [0, 4],
          lines: { s: "G4 A4 A4 B4 B4", a: "E4 E#4 F#4 F##4 G#4", t: "C4 A3 A3 F##3 B3", b: "C3 C#3 D3 D#3 E3" },
          prompt: "הבס מטפס בחצאי טונים. מה איכות האקורדים שבין המשולשים המז'וריים?", options: ["מינוריים", "מוגדלים", "גם הם מז'וריים"], answer: 1,
          why: "כל מוגדל הוא אקורד מוביל אל המז'ורי שאחריו. מתחת לצבע מסתתרת סקוונצת 5–6 עולה.",
        },
        {
          kind: "ear", key: ["רה", "minor"], rhythm: "h h | h h", rn: "i vii°43/V vii°7 i",
          lines: { s: "A4 G#4 G4 F4", a: "F4 F4 E4 D4", t: "A3 B3 Bb3 A3", b: "D3 D3 C#3 D3" },
          prompt: "שני מוקטנים, אחד אחרי השני. מה עושים הקולות ביניהם?", options: ["כולם יורדים בחצי טון", "כולם עולים בחצי טון", "כל קול הולך לכיוון אחר"], answer: 0,
          why: "האקורד כולו מחליק. לכן {♯4} לא עולה כאן אל {5}, אלא יורד אל {4} ונעשה ספטימה.",
        },
        {
          kind: "ear", key: ["פה", "major"], rhythm: "h h | h h | h h", rn: "V65 Ger65/ii ii64 vii°42 V7 I",
          lines: { s: "C5 C#5 D5 E5 E5 F5", a: "G4 G4 G4 G4 G4 F4", t: "Bb3 Bb3 Bb3 Bb3 Bb3 A3", b: "E3 Eb3 D3 Db3 C3 F2" },
          prompt: "הקשיבו לסופרן ולבס יחד. מה היחס ביניהם?", options: ["הם נעים במקביל", "הם מתרחקים זה מזה", "רק אחד מהם זז"], answer: 1,
          why: "הבס גולש למטה והסופרן מטפס למעלה, ובאמצע סי♭ וסול לא זזים. זו הארכה אחת גדולה של הדומיננטה.",
        },
        {
          kind: "ear", key: ["רה", "major"], rhythm: "h h | h h", rn: "I ♭VI III♯ I", open: true,
          lines: { s: "D5 D5 C#5 D5", a: "F#4 F4 F#4 F#4", t: "A3 Bb3 A#3 A3", b: "D3 Bb2 F#2 D3" },
          prompt: "הבס יורד שלוש פעמים וחוזר הביתה. איזה מרווח חוזר?", options: ["קוורטה", "טרצה גדולה", "טון שלם"], answer: 1,
          why: "רה, סי♭, פה♯, רה. שלוש טרצות גדולות מחלקות אוקטבה בדיוק לשלוש, ולכן אף תחנה לא נשמעת כמו דומיננטה.",
        },
        {
          kind: "ear", key: ["לה", "major"], rhythm: "q q q q | h h | w", rn: "I6 VII6 ♭VII6 VI6 ♭VI6 V6 I", open: true, sequence: [0, 5],
          lines: {
            s: "A4 G#4 G4 F#4 F4 E4 E4",
            a: "E4 B#3 D4 A#3 C4 B3 C#4",
            t: "E3 D#3 D3 C#3 C3 E3 E3",
            b: "C#3 B#2 B2 A#2 A2 G#2 A2",
          },
          prompt: "כל הקולות יורדים יחד. מה משותף לאקורדים?", options: ["כולם סקסט־אקורדים מז'וריים", "כולם מוקטנים", "כולם במצב יסודי"], answer: 0,
          why: "אותו צליל מלא נשמע שוב ושוב, חצי טון נמוך יותר בכל פעם. רק הקצוות, [I6] ו־[V6], הם תחנות של ממש.",
        },
      ],
    },
    {
      id: "read",
      title: "מה מסתתר מאחור?",
      instructions: "קטע כרומטי נבנה על תבנית פשוטה. מצאו קודם את התחנות, ורק אחר כך את המילוי.",
      items: [
        {
          kind: "label", key: ["מי", "minor"], rhythm: "h h | h h | h h | w", rn: "i V6 V42/iv IV6 iv6 V7 i",
          lines: {
            s: "G4 F#4 G#4 A4 A4 A4 G4",
            a: "B3 B3 B3 A3 A3 B3 B3",
            t: "E3 F#3 E3 E3 E3 D#3 E3",
            b: "E3 D#3 D3 C#3 C3 B2 E2",
          },
          prompt: "בס קינה כרומטי. סמנו דרגות.", palette: "i i6 V6 v6 V42/iv iv6 IV6 ii°6 V V7", fixed: [0],
          why: "כל צליל בבס קיבל אקורד משלו. דו♯ הביא [IV6] מז'ורי, ודו החזיר אותו למינור.",
        },
        {
          kind: "label", key: ["סי♭", "major"], rhythm: "h h | h h | h h | w", rn: "I ♭VI III♯ I ii6 V7 I",
          lines: {
            s: "Bb4 Bb4 A4 Bb4 C5 A4 Bb4",
            a: "F4 Gb4 F#4 F4 G4 F4 F4",
            t: "D4 Db4 D4 D4 Eb4 Eb4 D4",
            b: "Bb3 Gb3 D3 Bb2 Eb3 F3 Bb2",
          },
          prompt: "קודם סיבוב סימטרי, ואז קדנצה רגילה.", palette: "I iii III♯ ♭III IV ii6 vi ♭VI V V7", fixed: [0],
          why: "סול♭ ופה♯ הם אותו קליד: הטרצה של [III♯] היא פה♯, אף שהגענו אליה מסול♭. בסיבוב כזה מוכרחים להחליף כתיב.",
        },
        {
          kind: "quiz",
          prompt: "מתחילים מלה♭ מז'ור ויורדים בטרצות גדולות שוות. מה התחנות?",
          options: ["לה♭, פה, רה♭, לה♭", "לה♭, מי, דו, לה♭", "לה♭, פה♭, סי, לה♭"], answer: 1,
          why: "ארבעה חצאי טונים בכל צעד. מי הוא פה♭ בכתיב נוח יותר, ואחרי שלושה צעדים חזרנו הביתה.",
        },
        {
          kind: "quiz",
          prompt: "הורידו מן הבס את הצלילים שמחוץ לסולם. איזו תבנית נשארת?",
          music: {
            key: ["סול", "major"], rhythm: "q q q q | h h", rn: "I V6/ii ii V6/iii iii IV", showRn: true, open: true, sequence: [0, 4],
            marks: [["b", 1], ["b", 3]],
            lines: { s: "D5 E5 E5 F#5 F#5 E5", a: "B4 B4 A4 C#5 B4 G4", t: "D4 B3 C4 C#4 D4 C4", b: "G2 G#2 A2 A#2 B2 C3" },
          },
          options: ["עלייה בצעדים: סול, לה, סי, דו", "מעגל קווינטות", "נקודת פדל על סול"], answer: 0,
          why: "סול♯ ולה♯ הם צלילים מובילים זמניים. הם ממלאים את החריצים בסולם, ולא משנים את הדרך.",
        },
        {
          kind: "quiz",
          prompt: "על בס קינה כרומטי מופיע לעתים קרובות 7–6 בכל תחנה. מה הספטימות האלה?",
          options: ["ספטאקורדים דומיננטיים", "השהיות שמקשטות סקסט־אקורדים", "צלילי פדל"], answer: 1,
          why: "הצליל נשאר מן התחנה הקודמת ויורד אל הסקסטה. לבס של כל תחנה אין תפקיד של שורש.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: חצי טון בכל פעם",
      instructions: "קול שלא חייב לזוז נשאר. קול שזז, זז כמה שפחות.",
      items: [
        {
          kind: "write", key: ["סול", "minor"], rhythm: "h h | w", rn: "vii°43/V vii°7 i", given: "b", harmony: "labels",
          lines: { s: "C#5 C5 Bb4", a: "Bb4 A4 G4", t: "E4 Eb4 D4", b: "G3 F#3 G3" },
          prompt: "החליקו את כל האקורד הראשון חצי טון למטה.",
        },
        {
          kind: "write", key: ["רה", "minor"], rhythm: "h h | h h", rn: "iv vii°43 vii°7/V V", given: "b", harmony: "labels", open: true,
          lines: { s: "Bb4 Bb4 B4 A4", a: "D4 C#4 D4 C#4", t: "D3 E3 F3 E3", b: "G2 G2 G#2 A2" },
          prompt: "זוג המוקטנים היחיד שעולה: {4}, ואחריה {♯4}. גם הספטימה עולה איתם.",
        },
        {
          kind: "write", key: ["דו", "major"], rhythm: "h h | h h", rn: "I ♭VI III♯ I", given: "b", harmony: "labels", open: true,
          lines: { s: "C5 C5 B4 C5", a: "E4 Eb4 E4 E4", t: "G3 Ab3 G#3 G3", b: "C3 Ab2 E2 C3" },
          prompt: "בכל מעבר יש צליל משותף אחד. לה♭ וסול♯ הם אותו קליד בכתיב אחר.",
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h", rn: "V65 Ger65/ii ii64 vii°42", given: "sb", harmony: "labels", open: true,
          lines: { s: "D5 D#5 E5 F#5", a: "A4 A4 A4 A4", t: "C4 C4 C4 C4", b: "F#3 F3 E3 Eb3" },
          prompt: "הסופרן והבס פותחים מניפה. מצאו שני צלילים שיכולים לעמוד במקום כל הדרך.",
        },
        {
          kind: "write", key: ["פה", "major"], rhythm: "q q h | w", rn: "I V⁺6/ii II♯ V7", given: "b", harmony: "labels", open: true,
          lines: { s: "C5 D5 D5 E5", a: "A4 A#4 B4 Bb4", t: "F4 D4 D4 C4", b: "F3 F#3 G3 C3" },
          prompt: "במשולש המוגדל שני צלילים מובילים, פה♯ ולה♯. שניהם עולים.",
        },
        {
          kind: "write", key: ["לה", "major"], rhythm: "h h | h h | w", rn: "I V6/ii ii V65 I", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "I I6 ii ii6 V V6 V65 vi V6/ii V65/ii vii°7/ii IV", fixed: [0, 4], want: [uses(["V6/ii", "V65/ii", "vii°7/ii"], 1)],
          lines: { s: "E5 F#5 F#5 E5 E5", a: "C#5 C#5 B4 B4 A4", t: "E4 C#4 D4 D4 C#4", b: "A2 A#2 B2 G#2 A2" },
          prompt: "המנגינה תמימה. הוסיפו בבס צעד כרומטי אחד בדרך אל [ii].",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "כשהכול זז בחצאי טונים, קל לפספס קול שקפץ או צליל שהתבלבל בו הסימן.",
      items: [
        {
          kind: "hunt", key: ["מי", "minor"], rhythm: "h h | h h | h h", rn: "i V6 V42/iv IV6 iv6 V", plant: "leading-tone", open: true,
          lines: { s: "E4 F#4 G#4 E4 E4 D#4", a: "B3 B3 B3 A3 A3 B3", t: "G3 F#3 E3 E3 E3 F#3", b: "E3 D#3 D3 C#3 C3 B2" }, fix: { s: "E4 F#4 G#4 A4 E4 D#4" },
          why: "סול♯ בסופרן הוא צליל מוביל אל לה, גם אם רק לרגע. הבס יכול להחליק הלאה, המנגינה לא.",
        },
        {
          kind: "hunt", key: ["סול", "minor"], rhythm: "h h | h h", rn: "iv vii°43 vii°7/V V", plant: "melodic", open: true,
          lines: { s: "Eb4 F#4 G4 F#4", a: "Eb4 Eb4 E4 D4", t: "G3 A3 Bb3 A3", b: "C3 C3 C#3 D3" }, fix: { s: "G4 F#4 G4 F#4" },
          why: "מי♭–פה♯ בסופרן: סקונדה מוגדלת. מסול אפשר לרדת אל פה♯ בחצי טון, וכל השאר ממילא מחליק.",
        },
        {
          kind: "hunt", key: ["דו", "minor"], rhythm: "h h | h h", rn: "i vii°43/V vii°7 i", plant: "incomplete",
          lines: { s: "Eb5 Eb5 D5 C5", a: "C5 C5 Ab4 G4", t: "G4 F#4 F4 Eb4", b: "C4 C4 B3 C4" }, fix: { a: "C5 A4 Ab4 G4" },
          why: "בלי לה זה משולש מוקטן. ספטאקורד מוקטן צריך את כל ארבעת הצלילים, אחרת אין מה שיחליק.",
        },
        {
          kind: "hunt", key: ["רה", "major"], rhythm: "h h | h h", rn: "I ♭VI III♯ I", plant: "cross-relation", open: true,
          lines: { s: "A4 Bb4 A#4 F#4", a: "D4 D4 F#4 F#4", t: "F#3 F3 F#3 A3", b: "D3 Bb2 F#2 D3" }, fix: { s: "A4 Bb4 A#4 A4" },
          why: "לה♯ בסופרן ומיד לה טבעי בטנור. גם במסע רחוק, השינוי הכרומטי נשאר באותו קול.",
        },
        {
          kind: "hunt", key: ["פה♯", "minor"], rhythm: "h h | h h | h h", rn: "i V6 V42/iv IV6 iv6 V", plant: "parallel-octaves", open: true,
          lines: { s: "A4 G#4 A#4 B4 B4 C#5", a: "C#4 C#4 C#4 D#4 F#4 E#4", t: "A3 G#3 F#3 F#3 F#3 G#3", b: "F#3 E#3 E3 D#3 D3 C#3" }, fix: { s: "F#4 G#4 A#4 B4 B4 C#5" },
          why: "לה–סול♯ בסופרן ובטנור יחד. בקטע כרומטי קל להיסחף אחרי הבס, ולשכוח שהקולות העליונים צריכים חיים משלהם.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], rhythm: "h h | h h | h h", rn: "V65 Ger65/ii ii64 vii°42 V7 I", plant: null,
          lines: { s: "F4 F#4 G4 A4 A4 Bb4", a: "Eb4 Eb4 Eb4 Eb4 Eb4 D4", t: "C4 C4 C4 C4 C4 Bb3", b: "A3 Ab3 G3 Gb3 F3 Bb2" },
          why: "הסקסטה המוגדלת נפתחה אל סול, והקוורט־סקסט שאחריה הוא רק אקורד עובר. שני הקולות החיצוניים ממשיכים להתרחק עד [V7].",
        },
      ],
    },
    {
      id: "bass",
      title: "בס ממוספר",
      instructions: "כתבו קודם את הקול שנע הכי מעט. הוא ינהל את השאר.",
      items: [
        {
          kind: "write", key: ["לה", "minor"], rhythm: "h h | h h | h h | h h | w", rn: "i V6 V42/iv IV6 iv6 V i6 V7 i", given: "b", hints: { s: [0] }, harmony: "figures",
          lines: {
            s: "C5 B4 C#5 D5 D5 E5 E5 D5 C5",
            a: "A4 B4 A4 A4 A4 G#4 A4 G#4 E4",
            t: "E4 E4 E4 D4 D4 B3 C4 B3 A3",
            b: "A3 G#3 G3 F#3 F3 E3 C3 E3 A2",
          },
          prompt: "בס קינה בלה מינור, ואחריו קדנצה.",
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "q q q q | h h | h h | w", rn: "I V6/ii ii V6/iii iii IV Cad64 V7 I", given: "b", hints: { s: [0] }, harmony: "figures", sequence: [0, 4],
          lines: {
            s: "A4 B4 B4 C#5 C#5 B4 A4 G4 F#4",
            a: "F#4 F#4 G4 G#4 F#4 D4 F#4 E4 D4",
            t: "D4 B3 B3 G#3 A3 D4 D4 C#4 A3",
            b: "D3 D#3 E3 E#3 F#3 G3 A3 A2 D3",
          },
          prompt: "עלייה כרומטית מן הטוניקה עד [IV]. כל דיאז בבס הוא צליל מוביל לרגע.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "כשהמנגינה כרומטית, הבס יכול ללכת נגדה. כשהיא עומדת, הוא יכול לגלוש תחתיה.",
      items: [
        {
          kind: "write", key: ["דו", "minor"], rhythm: "h h | h h | h h | w", rn: "i V6 v6 IV6 iv6 V7 i", given: "s", hints: { b: [0] }, harmony: "choose",
          palette: "i i6 iv iv6 IV6 V V6 v6 V7 V42/iv ii°6 VI", fixed: [0, 6], want: [uses(["v6", "IV6", "V42/iv"], 1)],
          lines: {
            s: "G4 G4 G4 F4 F4 F4 Eb4",
            a: "Eb4 D4 D4 F4 F4 D4 C4",
            t: "C4 D4 D4 C4 C4 B3 G3",
            b: "C4 B3 Bb3 A3 Ab3 G3 C3",
          },
          prompt: "שני צלילים שחוזרים, ומתחתם יש מקום לבס שיורד בחצאי טונים.",
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | h h | h h | w", rn: "I ♭VI III♯ I ii6 V7 I", given: "s", harmony: "choose",
          palette: "I I6 iii III♯ ♭III IV ii6 V V7 vi ♭VI", fixed: [0, 6], want: [uses(["♭VI", "III♯", "♭III"], 1)],
          lines: {
            s: "Eb5 Eb5 D5 Eb5 F5 D5 Eb5",
            a: "G4 Gb4 G4 G4 Ab4 Ab4 G4",
            t: "Bb3 Cb4 B3 Bb3 C4 Bb3 Bb3",
            b: "Eb3 Cb3 G2 Eb3 Ab3 Bb3 Eb3",
          },
          prompt: "מי♭, רה, מי♭. אפשר לעבור דרך עולמות רחוקים ולחזור בזמן לקדנצה.",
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
          prompt: "קינה משלכם.",
          steps: [
            "כתבו בס שיורד בחצאי טונים מן הטוניקה אל הדומיננטה, וחזרו עליו פעמיים.",
            "בפעם הראשונה תנו לו הרמוניה כמעט דיאטונית, ובשנייה אקורד חדש לכל צליל.",
            "כתבו מעליו מנגינה שלא יורדת יחד איתו. מתי היא נשמעת הכי עצובה, כשהיא מתנגדת או כשהיא נכנעת?",
          ],
        },
      ],
    },
  ],
};
