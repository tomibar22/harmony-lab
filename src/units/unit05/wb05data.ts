import { WorkbookData } from "../../workbook/tasks";

/** Unit 5 - two-voice counterpoint, first and second species. The long cantus in D is
 *  Fux's (1725, public domain); every other cantus and every line are original. */

export const WB05: WorkbookData = {
  unit: 5,
  title: "קונטרפונקט – תרגול",
  lede: "קאנטוס אחד נתון, ואתם כותבים לו בן זוג. שני קווים שטוב לשיר כל אחד מהם לבד.",
  exercises: [
    {
      id: "ear",
      title: "לאן הולך כל קול?",
      instructions: "נגנו כל קול לבדו ואז את שניהם. השוו כיוון מול כיוון.",
      items: [
        {
          kind: "duo-ear", key: ["דו", "major"], species: 1, above: true, starts: false, ends: false,
          cantus: "C3 D3 E3", line: "E4 F4 G4",
          prompt: "איך זזים הקולות זה מול זה?", options: ["בתנועה מקבילה", "בתנועה נגדית", "בתנועה אלכסונית"], answer: 0,
          why: "שני הקולות עולים יחד, והמרווח נשאר דצימה. נעים לאוזן, אבל הקול השני רק מלווה.",
        },
        {
          kind: "duo-ear", key: ["דו", "major"], species: 1, above: true, starts: false, ends: false,
          cantus: "E3 D3 C3", line: "C4 D4 E4",
          prompt: "איך זזים הקולות זה מול זה?", options: ["בתנועה ישרה", "בתנועה אלכסונית", "בתנועה נגדית"], answer: 2,
          why: "אחד יורד והשני עולה, והמרווח נפתח: סקסטה, אוקטבה, דצימה. ככה נשמעים שני קולות עצמאיים.",
        },
        {
          kind: "duo-ear", key: ["סול", "major"], species: 1, above: true, starts: false, ends: false,
          cantus: "G3 G3 G3", line: "D4 E4 D4",
          prompt: "הקשיבו לקול התחתון.", options: ["בתנועה נגדית", "בתנועה אלכסונית", "בתנועה מקבילה"], answer: 1,
          why: "התחתון עומד על סול, ורק העליון זז.",
        },
        {
          kind: "duo-ear", key: ["פה", "major"], species: 1, above: true, starts: false, ends: false,
          cantus: "F3 A3", line: "C4 F4",
          prompt: "שני הקולות עולים. אותה תנועה בדיוק?", options: ["מקבילה: המרווח לא השתנה", "ישרה: אותו כיוון, מרווח אחר"], answer: 1,
          why: "התחתון עלה טרצה והעליון קוורטה, ולכן הקווינטה הפכה לסקסטה.",
        },
        {
          kind: "duo-ear", key: ["סול", "major"], species: 1, above: true, starts: false,
          cantus: "B3 A3 G3", line: "G4 F#4 G4",
          prompt: "איך הקולות נכנסים לסיום?", options: ["טרצה נסגרת לפרימה", "קווינטה נפתחת לאוקטבה", "סקסטה נפתחת לאוקטבה"], answer: 2,
          why: "למטה {2-1}, למעלה {7-1}, כל אחד בצעד ובכיוון הפוך. זו הנוסחה שכל קדנצה באה ממנה.",
        },
        {
          kind: "duo-ear", key: ["סול", "major"], species: 2, above: true, starts: false, ends: false,
          cantus: "G3 C4", line: "B4 A4 G4 E4", bpm: 84,
          prompt: "שני תווים מול כל תו. איך הקול העליון זז בתיבה הראשונה?", options: ["בצעד, דרך דיסוננס", "בקפיצה, בין שני קונסוננסים"], answer: 0,
          why: "לה מעל סול היא נונה, והיא רק בדרך מסי אל סול. בתיבה השנייה כבר יש קפיצה: קווינטה ואחריה טרצה.",
        },
      ],
    },
    {
      id: "read",
      title: "סופרים מרווחים",
      instructions: "לפני שכותבים קו, לומדים לראות את המרחק בין הקולות במבט אחד.",
      items: [
        {
          kind: "duo-label", key: ["סול", "major"], species: 1, above: true,
          cantus: "G3 C4 B3 A3 D4 B3 A3 G3", line: "G4 A4 D5 C5 B4 G4 F#4 G4",
          prompt: "כתבו את המספר של כל מרווח.", palette: "3 5 6 8 10", fixed: [0],
          why: "מרווחים זכים רק בקצוות. באמצע סקסטות ודצימות, והן שנותנות את הצבע.",
        },
        {
          kind: "duo-label", key: ["פה", "major"], species: 2, above: true, ends: false,
          cantus: "F3 E3 G3 F3", line: "F4 D4 G4 F4 E4 D4 F4 A4",
          prompt: "סוג שני. מרווח אחד כאן הוא דיסוננס. מצאו אותו תוך כדי ספירה.", palette: "3 5 6 7 8 9 10", fixed: [0],
          why: "פה מעל מי, נונה. היא עומדת על הפעמה החלשה, באה בצעד מסול וממשיכה בצעד אל מי: צליל עובר.",
        },
        {
          kind: "quiz",
          prompt: "הקאנטוס עומד על רה, ואתם כותבים מעליו בדו מז׳ור. אילו צלילים מותרים בסוג הראשון?",
          options: ["סול, לה, דו ורה", "פה, לה, סי ורה", "מי, פה, לה ודו"], answer: 1,
          why: "טרצה, קווינטה, סקסטה ואוקטבה. סול הוא קוורטה, דו ספטימה ומי סקונדה, וכולם דיסוננסים מול הבס.",
        },
        {
          kind: "duo-quiz", key: ["רה", "major"], species: 1, above: true, intervals: true,
          cantus: "D3 E3 F#3 D3 G3 F#3 E3 D3", line: "D4 C#4 A4 F#4 E4 D4 C#4 D4",
          prompt: "איפה השיא של כל קול?",
          options: ["שניהם בתיבה 5", "העליון בתיבה 3, הקאנטוס בתיבה 5", "העליון בתיבה 5, הקאנטוס בתיבה 3"], answer: 1,
          why: "לה למעלה, ורק שתי תיבות אחר כך סול למטה. אם שניהם היו מגיעים לשיא יחד, היינו שומעים קו אחד עבה.",
        },
        {
          kind: "quiz",
          prompt: "הקאנטוס ברה מינור ומסיים פה–מי–רה. מה יעמוד מעל המי?",
          options: ["דו", "סי♭", "דו♯"], answer: 2,
          why: "רק דו♯ עולה חצי טון אל רה. עד הקדנצה המינור נשאר טבעי, ושם מגביהים.",
        },
      ],
    },
    {
      id: "warmup",
      title: "חימום: התחלות וסיומים",
      instructions: "כתבו קודם את הסיום, ואז חזרו אחורה. כל מרווח חייב להיות קונסוננס.",
      items: [
        {
          kind: "duo-write", key: ["דו", "major"], species: 1, above: true, starts: false,
          cantus: "E3 D3 C3", line: "C4 B3 C4",
          prompt: "סיום. הקאנטוס מביא {2-1}, ולכם נשאר הצליל המוביל.",
        },
        {
          kind: "duo-write", key: ["לה", "minor"], species: 1, above: false, starts: false,
          cantus: "C5 B4 A4", line: "A3 G#3 A3",
          prompt: "סיום במינור, והפעם אתם למטה. אל תשכחו את סימן ההיתק.",
        },
        {
          kind: "duo-write", key: ["פה", "major"], species: 1, above: false, starts: false,
          cantus: "A4 G4 E4 F4", line: "A3 Bb3 G3 F3",
          prompt: "כאן הצליל המוביל אצל הקאנטוס. מה נשאר לכם?",
        },
        {
          kind: "duo-write", key: ["סול", "major"], species: 1, above: true, ends: false,
          cantus: "G3 B3 A3 C4", line: "G4 D4 F#4 E4",
          prompt: "פתיחה. הקאנטוס קופץ למעלה, לכו נגדו.",
        },
        {
          kind: "duo-write", key: ["רה", "major"], species: 1, above: true,
          cantus: "D3 F#3 E3 D3", line: "D4 D4 C#4 D4",
          prompt: "קאנטוס של ארבע תיבות, מההתחלה עד הסוף.",
        },
      ],
    },
    {
      id: "hunt",
      title: "ציד שגיאות",
      instructions: "בשני קולות אין לאן להתחבא. בכל קטע לכל היותר שגיאה אחת.",
      items: [
        {
          kind: "duo-hunt", key: ["סי♭", "major"], species: 1, above: true, plant: "parallel-fifths",
          cantus: "Bb2 D3 C3 Eb3 D3 C3 Bb2", line: "Bb3 Bb3 C4 Bb3 A3 A3 Bb3", fix: "Bb3 Bb3 C4 Bb3 D4 A3 Bb3",
          why: "סי♭ מעל מי♭ ואז לה מעל רה: שתי קווינטות, ושני הקולות יורדים יחד. אם העליון עולה אל רה, הוא חוזר להיות קול בפני עצמו.",
        },
        {
          kind: "duo-hunt", key: ["מי", "minor"], species: 1, above: false, plant: "dissonance",
          cantus: "E4 F#4 G4 E4 A4 G4 F#4 E4", line: "E3 D3 E3 B3 F#3 E3 D#3 E3", fix: "E3 D3 E3 G3 F#3 E3 D#3 E3",
          why: "סי מתחת למי היא קוורטה. בתוך אקורד מלא היא נעלמת, אבל בשני קולות היא חשופה, ונשמעת כמו משהו שמחכה לפתרון.",
        },
        {
          kind: "duo-hunt", key: ["דו", "minor"], species: 1, above: true, plant: "frame",
          cantus: "C3 Eb3 D3 F3 Eb3 D3 C3", line: "C4 G4 F4 D4 C4 Bb3 C4", fix: "C4 G4 F4 D4 C4 B3 C4",
          why: "לפני הסיום עומד סי♭, טון שלם מתחת לדו. בלי ההגבהה אין צליל מוביל, והסיום לא ננעל.",
        },
        {
          kind: "duo-hunt", key: ["לה", "major"], species: 1, above: true, plant: "direct",
          cantus: "A3 B3 C#4 A3 D4 C#4 B3 A3", line: "A4 G#4 C#5 C#5 B4 A4 G#4 A4", fix: "A4 G#4 E4 C#5 B4 A4 G#4 A4",
          why: "שני הקולות עולים אל דו♯, והאוקטבה נוחתת בבת אחת. בין שני קולות חשופים זה בולט כמעט כמו אוקטבות מקבילות.",
        },
        {
          kind: "duo-hunt", key: ["מי♭", "major"], species: 1, above: true, plant: null,
          cantus: "Eb3 F3 Ab3 G3 Bb3 Ab3 G3 F3 Eb3", line: "Eb4 D4 F4 Eb4 D4 C4 Bb3 D4 Eb4",
          why: "שלוש סקסטות ואחריהן שלוש טרצות. שלוש זה הגבול, והקו כאן מחליף מרווח בדיוק בזמן.",
        },
        {
          kind: "duo-hunt", key: ["סול", "major"], species: 2, above: true, plant: "parallel-octaves",
          cantus: "G3 C4 B3 A3 B3 A3 G3", line: "r G4 A4 E4 F#4 G4 A4 C5 B4 D4 E4 F#4 G4", fix: "r G4 A4 E4 F#4 G4 A4 C5 D5 D4 E4 F#4 G4",
          why: "לה מעל לה, ובתיבה הבאה סי מעל סי. האוזן מחברת פעמה חזקה לפעמה חזקה, והדו שביניהן לא מסתיר כלום.",
        },
        {
          kind: "duo-hunt", key: ["פה", "major"], species: 2, above: true, plant: "dissonance",
          cantus: "F3 G3 A3 F3 Bb3 A3 G3 F3", line: "r F4 E4 F4 C4 E4 F4 E4 D4 G4 A4 C4 D4 E4 F4", fix: "r F4 E4 D4 C4 E4 F4 E4 D4 G4 A4 C4 D4 E4 F4",
          why: "פה מעל סול היא ספטימה, והקו קופץ ממנה. דיסוננס על הפעמה החלשה מותר רק כשעוברים דרכו: מי–רה–דו.",
        },
      ],
    },
    {
      id: "first",
      title: "סוג ראשון: תו מול תו",
      instructions: "התחילו מהסיום ומההתחלה, בחרו שיא אחד, ורק אז מלאו את האמצע. תנועה נגדית, צעדים, מעט קפיצות.",
      items: [
        {
          kind: "duo-write", key: ["פה", "major"], species: 1, above: true,
          cantus: "F3 G3 A3 F3 Bb3 A3 G3 F3", line: "F4 E4 C4 A4 G4 F4 E4 F4",
          prompt: "כתבו קו מעל הקאנטוס.",
        },
        {
          kind: "duo-write", key: ["לה", "minor"], species: 1, above: false,
          cantus: "A4 B4 C5 A4 D5 C5 B4 A4", line: "A3 G3 A3 C4 B3 A3 G#3 A3",
          prompt: "מתחת לקאנטוס. פותחים בפרימה או באוקטבה, כדי שהטוניקה תהיה בבס.",
        },
        {
          kind: "duo-write", key: ["רה", "minor"], species: 1, above: true,
          cantus: "D3 F3 E3 D3 G3 F3 A3 G3 F3 E3 D3", line: "D4 C4 G4 F4 E4 D4 C4 E4 D4 C#4 D4",
          prompt: "הקאנטוס המפורסם של פוקס, מ־1725. מאות תלמידים כתבו מעליו. תורכם.",
        },
      ],
    },
    {
      id: "second",
      title: "סוג שני: שניים מול אחד",
      instructions: "על הפעמה החזקה תמיד קונסוננס. על החלשה מותר גם דיסוננס, אם עוברים דרכו בצעדים.",
      items: [
        {
          kind: "duo-write", key: ["סול", "major"], species: 2, above: true, starts: false, ends: false,
          cantus: "G3 C4 A3 B3", line: "B4 A4 G4 A4 C5 A4 G4 D4", hints: [0, 2, 4, 6, 7],
          prompt: "הפעמות החזקות כבר כתובות. השלימו את החלשות: פעם צליל עובר, פעם קפיצה בתוך ההרמוניה.",
        },
        {
          kind: "duo-write", key: ["סול", "minor"], species: 2, above: true, starts: false,
          cantus: "Bb3 A3 G3", line: "G4 D4 E4 F#4 G4", hints: [0],
          prompt: "סיום במינור. בדרך למעלה הסקסטה והספטימה מוגבהות יחד.",
        },
        {
          kind: "duo-write", key: ["סול", "major"], species: 2, above: true,
          cantus: "G3 A3 B3 G3 C4 B3 A3 G3", line: "r G4 F#4 E4 D4 F#4 G4 F#4 E4 A4 B4 D4 E4 F#4 G4",
          prompt: "קו שלם. ההפוגה בהתחלה היא חלק מהסגנון: הקול השני נכנס באיחור.",
        },
        {
          kind: "duo-write", key: ["רה", "minor"], species: 2, above: false,
          cantus: "D4 E4 F4 D4 G4 F4 E4 D4", line: "r D4 C4 C3 D3 E3 F3 D4 C4 E3 F3 G3 A3 C#4 D4",
          prompt: "ועכשיו מתחת לקאנטוס. קפיצת אוקטבה בתוך תיבה פותחת מרחב חדש.",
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
          prompt: "כתבו קאנטוס משלכם, ואז שני קווים שונים לגמרי מעליו.",
          steps: [
            "שמונה עד עשר תיבות בתווים שלמים: פותח ונגמר בטוניקה, שיא אחד, רוב התנועה בצעדים. שירו אותו לפני שממשיכים.",
            "קו ראשון בסוג ראשון, קו שני בסוג שני, מעל אותו קאנטוס.",
            "שירו אחד ונגנו את השני. איפה הקולות מפריעים זה לזה? שנו רק תו אחד בכל פעם.",
          ],
        },
      ],
    },
  ],
};
