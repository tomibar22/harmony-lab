import { sequential, uses } from "../../workbook/constraints";
import { WorkbookData } from "../../workbook/tasks";

/** Unit 15 - diatonic sequences. All passages are original. */

export const WB15: WorkbookData = {
  unit: 15,
  title: "סקוונצות דיאטוניות – תרגול",
  lede: "מודל קצר, והעתקים שלו בגובה אחר. לומדים לזהות את התבנית, להמשיך אותה בדיוק, ולצאת ממנה בזמן.",
  exercises: [
    {
      id: "pattern-ear",
      title: "איזו תבנית?",
      instructions: "אל תרדפו אחרי כל אקורד. הקשיבו לבס בזוגות: איזו תנועה חוזרת, ולאן היא זזה?",
      items: [
        {
          kind: "ear", key: ["סי♭", "major"], rhythm: "h h | h h | h h | h h", rn: "I IV vii° iii vi ii V I", sequence: [1, 6],
          lines: { s: "D5 Eb5 C5 D5 Bb4 C5 A4 Bb4", a: "Bb4 Bb4 A4 A4 G4 G4 F4 F4", t: "F4 G4 Eb4 F4 D4 Eb4 C4 D4", b: "Bb2 Eb3 A2 D3 G2 C3 F2 Bb2" },
          prompt: "שמונה אקורדים. איזו תבנית?", options: ["[I IV vii° iii vi ii V I]", "[I V6 vi iii6 IV I6 V I]", "[I vi6 ii vii°6 iii ii6 V I]"], answer: 0,
          why: "הבס קופץ קוורטה למעלה וקווינטה למטה, שוב ושוב: שרשרת קווינטות יורדות שעוברת בכל הסולם.",
        },
        {
          kind: "ear", key: ["לה", "major"], rhythm: "h h | h h | w", rn: "I vi6 ii vii°6 iii", sequence: [1, 4], open: true,
          lines: { s: "A4 C#5 B4 D5 C#5", a: "E4 F#4 F#4 G#4 G#4", t: "C#4 C#4 D4 D4 E4", b: "A2 A2 B2 B2 C#3" },
          prompt: "חמישה אקורדים. איזו תבנית?", options: ["[I IV ii V iii]", "[I V43 I6 IV V]", "[I vi6 ii vii°6 iii]"], answer: 2,
          why: "כל צליל בבס נשמע פעמיים, ומעליו הקווינטה מתחלפת בסקסטה. כך מטפסים בצעדים בלי קווינטות מקבילות.",
        },
        {
          kind: "ear", key: ["מי♭", "major"], rhythm: "h h | h h | h h", rn: "I V6 vi iii6 IV I6", sequence: [1, 5], open: true,
          lines: { s: "G5 F5 Eb5 D5 C5 Bb4", a: "Bb4 Bb4 G4 G4 Eb4 Eb4", t: "Eb4 F4 C4 D4 Ab3 Bb3", b: "Eb3 D3 C3 Bb2 Ab2 G2" },
          prompt: "הבס יורד בצעדים. כל כמה אקורדים התבנית חוזרת?", options: ["[I V6 vi iii6 IV I6]", "[I IV vii° iii vi ii]", "[I iii IV ii6 V I]"], answer: 0,
          why: "כל שני אקורדים, טרצה למטה: I–V6, ‏vi–iii6, ‏IV–I6. הסופרן והבס יורדים יחד בדצימות.",
        },
        {
          kind: "ear", key: ["רה", "minor"], rhythm: "h h | h h | h h | h h", rn: "i iv VII III VI ii° V i", sequence: [1, 6],
          lines: { s: "D5 D5 C5 C5 Bb4 Bb4 A4 A4", a: "A4 Bb4 G4 A4 F4 G4 E4 F4", t: "F4 G4 E4 F4 D4 E4 C#4 D4", b: "D3 G3 C3 F3 Bb2 E3 A2 D3" },
          prompt: "במינור. באמצע הדרך נדמה שאנחנו בסולם אחר.", options: ["[i III iv V VI iv V i]", "[i iv VII III VI ii° V i]", "[i VI iv ii° V VI iv V]"], answer: 1,
          why: "‏VII–III הם דו מז׳ור ופה מז׳ור, הדומיננטה והטוניקה של הסולם הרלטיבי. דו♯ חוזר רק ב־V.",
        },
        {
          kind: "ear", key: ["סול", "major"], rhythm: "h h | h h | h h | w", rn: "I IV vii° iii ii6 V I", sequence: [1, 3],
          lines: {
            s: "D5 E5 C5 D5 E5 D5 B4",
            a: "B4 C5 A4 B4 A4 A4 G4",
            t: "G4 G4 F#4 F#4 E4 F#4 D4",
            b: "G3 C3 F#3 B2 C3 D3 G2",
          },
          prompt: "התבנית נשברת באמצע. היכן?", options: ["[I IV vii° iii vi ii V]", "[I IV vii° iii ii6 V I]", "[I IV ii65 V vi ii V]"], answer: 1,
          why: "אחרי iii הבס עולה בצעד במקום לקפוץ. הסקוונצה נגמרה, וההכנה הרגילה לקדנצה לקחה פיקוד.",
        },
      ],
    },
    {
      id: "read",
      title: "קוראים את התבנית",
      instructions: "סקוונצה מגדירים בשלושה דברים: מה המודל, לאן הוא זז, ואיפה הוא נעצר.",
      items: [
        {
          kind: "quiz",
          prompt: "כמה פעמים מופיע המודל, כולל הפעם הראשונה?",
          music: {
            key: ["פה", "major"], rhythm: "h h | h h | h h | w", rn: "I V6 vi iii6 IV ii65 V", showRn: true, open: true, sequence: [1, 4], brackets: [{ from: 0, to: 1, text: "מודל" }],
            lines: {
            s: "A4 G4 F4 E4 D4 D4 C4",
            a: "C4 C4 A3 A3 Bb3 G3 G3",
            t: "F3 G3 A3 A3 F3 F3 E3",
            b: "F3 E3 D3 C3 Bb2 Bb2 C3",
          },
          },
          options: ["פעמיים, ואז יציאה אל הקדנצה", "שלוש פעמים", "פעם אחת בלבד"], answer: 0,
          why: "‏I–V6 ואז vi–iii6. החוליה השלישית רק מתחילה, ב־IV, ומיד הופכת להכנה.",
        },
        {
          kind: "quiz",
          prompt: "באיזה אקורד אחד הקולות עוזב את התבנית?",
          music: {
            key: ["סול", "major"], rhythm: "h h | h h | h h | h h", rn: "I IV vii° iii vi ii V I", showRn: true, sequence: [1, 6],
            lines: { s: "B4 C5 A4 F#4 G4 A4 F#4 G4", a: "G4 G4 F#4 D4 E4 E4 D4 D4", t: "D4 E4 C4 B3 B3 C4 A3 B3", b: "G2 C3 F#2 B2 E3 A2 D3 G2" },
          },
          options: ["באקורד 6, ‏ii", "באקורד 3, ‏vii°", "באקורד 4, ‏iii"], answer: 2,
          why: "בכל חוליה הסופרן עולה בצעד בתוך הזוג: סי–דו, סול–לה. רק ב־vii°–iii הוא קופץ למטה, לה–פה♯.",
        },
        {
          kind: "quiz",
          prompt: "למה vii° במצב יסודי מתקבל בתוך סקוונצה?",
          options: ["כי האוזן עוקבת אחרי התבנית ולא אחרי האקורד הבודד", "כי הקווינטה שלו זכה שם", "כי הוא תמיד מתקבל"], answer: 0,
          why: "המודל נותן רישיון, והוא פג ברגע שהסקוונצה נגמרת.",
        },
        {
          kind: "label", key: ["מי", "minor"], rhythm: "h h | h h | h h | w", rn: "i iv VII III VI iiø65 V", sequence: [1, 4], open: true,
          lines: {
            s: "G4 A4 F#4 G4 E4 E4 D#4",
            a: "E4 E4 D4 D4 C4 C4 B3",
            t: "B3 C4 A3 B3 G3 F#3 F#3",
            b: "E3 A2 D3 G2 C3 A2 B2",
          },
          prompt: "במינור. סמנו דרגות עד הסוף.", palette: "i iv iiø65 III V VI VII", fixed: [0],
          why: "ארבע קפיצות של קווינטות, ואז לה בבס פותחת את הקדנצה. רה טבעי ב־VII, רה♯ ב־V.",
        },
        {
          kind: "quiz",
          prompt: "איך מטפסים מ־I אל ii במשולשים יסודיים בלי קווינטות מקבילות?",
          options: ["מחליפים קווינטה בסקסטה לפני שהבס זז", "מכפילים את הקווינטה", "משמיטים את הטרצה"], answer: 0,
          why: "‏5–6: מעל אותו בס I הופך ל־vi6, והקווינטה כבר איננה כשהבס עולה.",
        },
      ],
    },
    {
      id: "warmup",
      title: "ממשיכים את התבנית",
      instructions: "החוליה הראשונה כתובה. העתיקו אותה בדיוק, קול אחר קול, במרחק שהבס מכתיב.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h", rn: "I IV vii° iii", given: "b", hints: { s: [0, 1], a: [0, 1], t: [0, 1] }, harmony: "labels", sequence: [1, 3], open: true,
          lines: { s: "C5 D5 Bb4 C5", a: "A4 Bb4 G4 A4", t: "F4 F4 E4 E4", b: "F3 Bb2 E3 A2" },
          prompt: "קווינטות יורדות: כל זוג צעד אחד נמוך יותר.",
          want: [sequential(0, 2, 2, -1)],
        },
        {
          kind: "write", key: ["סול", "major"], rhythm: "h h | h h | w", rn: "I vi6 ii vii°6 iii", given: "b", hints: { s: [0, 1], a: [0, 1], t: [0, 1] }, harmony: "figures", sequence: [1, 4], open: true,
          lines: { s: "G4 B4 A4 C5 B4", a: "D4 E4 E4 F#4 F#4", t: "B3 B3 C4 C4 D4", b: "G2 G2 A2 A2 B2" },
          prompt: "‏5–6 בעלייה: כל זוג צעד אחד גבוה יותר.",
          want: [sequential(0, 2, 2, 1)],
        },
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h | h h", rn: "I V6 vi iii6 IV I6", given: "b", hints: { s: [0, 1], a: [0, 1], t: [0, 1] }, harmony: "figures", sequence: [1, 5], open: true,
          lines: { s: "F#5 E5 D5 C#5 B4 A4", a: "A4 A4 F#4 F#4 D4 D4", t: "D4 E4 B3 C#4 G3 A3", b: "D3 C#3 B2 A2 G2 F#2" },
          prompt: "הבס יורד בצעדים, והמודל כולו זז בטרצות.",
          want: [sequential(0, 2, 3, -2)],
        },
        {
          kind: "write", key: ["לה", "minor"], rhythm: "h h | h h | h h", rn: "i iv VII III VI ii°", given: "b", hints: { s: [0, 1], a: [0, 1], t: [0, 1] }, harmony: "labels", sequence: [1, 5], open: true,
          lines: { s: "C5 D5 B4 C5 A4 B4", a: "A4 A4 G4 G4 F4 F4", t: "E4 F4 D4 E4 C4 D4", b: "A2 D3 G2 C3 F2 B2" },
          prompt: "במינור, בלי שום הגבהה: סול נשאר טבעי לכל אורך הדרך.",
          want: [sequential(0, 2, 3, -1)],
        },
        {
          kind: "write", key: ["מי♭", "major"], rhythm: "h h | h h | h h | w", rn: "I IV vii° iii IV V7 I", given: "b", hints: { s: [0, 1, 2, 3], a: [0, 1, 2, 3], t: [0, 1, 2, 3] }, harmony: "figures", sequence: [1, 3],
          lines: { s: "G4 Ab4 F4 G4 Eb4 D4 Eb4", a: "Eb4 Eb4 D4 D4 C4 Bb3 Bb3", t: "Bb3 C4 Ab3 Bb3 Ab3 Ab3 G3", b: "Eb3 Ab2 D3 G2 Ab2 Bb2 Eb3" },
          prompt: "הסקוונצה כבר כתובה. כתבו את היציאה: מכאן חוזרים הכללים הרגילים.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בתוך הסקוונצה הצליל המוביל חופשי, אבל מקבילות אסורות תמיד. בכל קטע לכל היותר שגיאה אחת.",
      items: [
        {
          kind: "hunt", key: ["פה", "major"], sequence: [1, 4], rhythm: "h h | h h | w", rn: "I vi6 ii vii°6 iii", plant: "parallel-octaves", open: true,
          lines: { s: "F4 F4 G4 Bb4 A4", a: "C4 D4 D4 E4 E4", t: "A3 A3 Bb3 Bb3 C4", b: "F2 F2 G2 G2 A2" }, fix: { s: "F4 A4 G4 Bb4 A4" },
          why: "הסופרן מחזיק את פה כמו הבס, ואז שניהם עולים אל סול. בחוליה השנייה הוא דווקא קופץ בטרצה: זה המודל הנכון, וגם הראשונה צריכה להיראות כך.",
        },
        {
          kind: "hunt", key: ["לה", "major"], sequence: [1, 6], rhythm: "h h | h h | h h | h h", rn: "I IV vii° iii vi ii V I", plant: null,
          lines: { s: "C#5 D5 B4 C#5 A4 B4 G#4 A4", a: "A4 A4 G#4 G#4 F#4 F#4 E4 E4", t: "E4 F#4 D4 E4 C#4 D4 B3 C#4", b: "A2 D3 G#2 C#3 F#2 B2 E2 A2" },
          why: "‏vii° במצב יסודי, וסול♯ בבס שלא נפתר בצעד. בתוך התבנית שניהם מותרים, והיציאה אל V–I מסודרת.",
        },
        {
          kind: "hunt", key: ["דו", "major"], sequence: [1, 5], rhythm: "h h | h h | h h", rn: "I V6 vi iii6 IV I6", plant: "parallel-octaves", open: true,
          lines: { s: "E5 D5 C5 B4 A4 G4", a: "G4 G4 E4 E4 C4 C4", t: "C4 D4 A3 B3 F3 E3", b: "C3 B2 A2 G2 F2 E2" }, fix: { t: "C4 D4 A3 B3 F3 G3" },
          why: "בשתי החוליות הראשונות הטנור עולה בצעד נגד הבס. בשלישית הוא יורד איתו, פה–מי, והתבנית נשברת יחד עם הכלל.",
        },
        {
          kind: "hunt", key: ["סי♭", "major"], sequence: [1, 6], rhythm: "h h | h h | h h | h h", rn: "I IV vii° iii vi ii V I", plant: "leading-tone",
          lines: { s: "D5 Eb5 C5 D5 Bb4 C5 A4 D5", a: "Bb4 Bb4 A4 A4 G4 G4 F4 F4", t: "F4 G4 Eb4 F4 D4 Eb4 C4 D4", b: "Bb2 Eb3 A2 D3 G2 C3 F2 Bb2" }, fix: { s: "D5 Eb5 C5 D5 Bb4 C5 A4 Bb4" },
          why: "לה בסופרן קופץ אל רה. באמצע הסקוונצה הוא היה חופשי, אבל V–I בסוף הוא כבר קדנצה, והצליל המוביל חוזר לתפקידו.",
        },
        {
          kind: "hunt", key: ["דו", "minor"], sequence: [1, 4], rhythm: "h h | h h | h h | h h", rn: "i iv VII III VI iv V i", plant: "melodic",
          lines: { s: "G4 Ab4 Bb4 Bb4 C5 Ab4 B4 C5", a: "Eb4 F4 F4 G4 Ab4 Ab4 G4 G4", t: "C4 C4 D4 Eb4 Eb4 F4 D4 Eb4", b: "C3 F3 Bb2 Eb3 Ab3 F3 G3 C3" }, fix: { s: "G4 Ab4 Bb4 Bb4 C5 C5 B4 C5" },
          why: "אחרי הסקוונצה חוזר סי בקר, והסופרן עולה אליו מלה♭: סקונדה מוגדלת. מגיעים אליו מדו, מלמעלה.",
        },
      ],
    },
    {
      id: "figured",
      title: "בס ממוספר",
      instructions: "מצאו קודם את הסקוונצה בבס. פתרו היטב חוליה אחת, והשאר ייכתב מעצמו.",
      items: [
        {
          kind: "write", key: ["רה", "major"], rhythm: "h h | h h | h h | w", rn: "I IV6 vii° iii6 vi ii6 V", given: "b", hints: { s: [0] }, harmony: "figures", sequence: [1, 5], open: true,
          lines: {
            s: "F#4 G4 E4 F#4 D4 E4 C#4",
            a: "D4 D4 C#4 C#4 B3 B3 A3",
            t: "A3 G3 G3 F#3 F#3 E3 E3",
            b: "D3 B2 C#3 A2 B2 G2 A2",
          },
          prompt: "קווינטות יורדות, אבל כל אקורד שני בהיפוך: הבס נעשה קו זיגזג יורד.",
        },
        {
          kind: "write", key: ["סול", "minor"], meter: [3, 4], rhythm: "h q | h q | h q | h q | h.", rn: "i iv VII III VI iiø65 Cad64 V7 i", given: "b", harmony: "figures", sequence: [1, 4],
          lines: {
            s: "Bb4 C5 A4 Bb4 G4 G4 G4 F#4 G4",
            a: "G4 G4 F4 F4 Eb4 Eb4 D4 C4 Bb3",
            t: "D4 Eb4 C4 D4 Bb3 A3 Bb3 A3 G3",
            b: "G3 C3 F3 Bb2 Eb3 C3 D3 D3 G2",
          },
          prompt: "במינור. הסקוונצה נגמרת כשהבס מפסיק לקפוץ. שם תופיע גם ההגבהה הראשונה.",
        },
      ],
    },
    {
      id: "melody",
      title: "הרמוניזציה של סופרן",
      instructions: "מנגינה שמעתיקה את עצמה מבקשת הרמוניה שמעתיקה את עצמה.",
      items: [
        {
          kind: "write", key: ["פה", "major"], rhythm: "h h | h h | h h | h h", rn: "I IV vii° iii vi ii V I", given: "s", harmony: "choose", sequence: [1, 6],
          palette: "I I6 ii ii6 iii iii6 IV IV6 V V6 V7 vi vi6 vii° vii°6", fixed: [0, 7],
          lines: {
            s: "A4 Bb4 G4 A4 F4 G4 E4 F4",
            a: "F4 F4 E4 E4 D4 D4 C4 C4",
            t: "C4 D4 Bb3 C4 A3 Bb3 G3 A3",
            b: "F3 Bb2 E3 A2 D3 G2 C3 F2",
          },
          prompt: "ארבעה זוגות, צעד אחד למטה בכל פעם. מצאו מודל שעובד, והעתיקו את כל הקולות.",
          want: [sequential(0, 2, 4, -1)],
        },
        {
          kind: "write", key: ["דו", "major"], rhythm: "h h | h h | h h | h h | w", rn: "I vi6 ii vii°6 iii IV ii65 V7 I", given: "s", harmony: "choose", sequence: [1, 4],
          palette: "I I6 ii ii6 ii65 iii iii6 IV IV6 V V6 V7 vi vi6 vii°6 Cad64", fixed: [0, 8],
          lines: {
            s: "C5 E5 D5 F5 E5 C5 C5 B4 C5",
            a: "G4 A4 A4 B4 B4 A4 A4 G4 G4",
            t: "E4 E4 F4 F4 G4 F4 D4 F4 E4",
            b: "C3 C3 D3 D3 E3 F3 F3 G3 C3",
          },
          prompt: "עלייה בצעדים, ואז קדנצה. השתמשו בחילופי 5–6.",
          want: [sequential(0, 2, 2, 1), uses(["vi6"])],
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
          prompt: "כתבו שמונה תיבות שבהן סקוונצה מובילה מן הבית אל הקדנצה.",
          steps: [
            "שתי תיבות פתיחה רגילות, ואז מודל קצר עם רעיון ריתמי ברור.",
            "העתיקו אותו פעמיים, לא יותר, וצאו בחוליה השלישית אל אקורד הכנה.",
            "כתבו שתי גרסאות: פעם בקווינטות יורדות, ופעם בעלייה של 5–6. מה כל אחת עושה למתח?",
          ],
        },
      ],
    },
  ],
};
