import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 15: chromatic motion and the chords it makes. All original unless the text says otherwise. */
export const CP15: CpWorkbook = {
  unit: 15,
  title: "כרומטיקה ואקורדי צליל מוביל",
  lede: "צלילים שמחוץ לסולם, ומאיפה הם מגיעים.",
  exercises: [
    {
      id: "ear", title: "מה שומעים?", instructions: "האזינו לקו שעליו שואלים.",
      items: [
        {kind: "ear", prompt: "הקשיבו לבס. איך הוא יורד?", options: ["בצעדי הסולם", "בחצאי טונים", "בקפיצות"], answer: 1, why: "רה, דו♯, דו, סי, סי♭, לה: כל הזמן חצי טון.", key: ["רה", "minor"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 D4 E4 E4 D4 D4 C#4 D4", "1 F3 E3 E3 F#3 G3 A3 A3", "cf D3 C#3 C3 B2 Bb2 A2 D3"]},
        {kind: "ear", prompt: "הקשיבו לבס. איך הוא יורד?", options: ["בצעדי הסולם", "בחצאי טונים", "בקפיצות"], answer: 0, why: "רה, דו, סי♭, לה. ירידה רגילה בסולם.", key: ["רה", "minor"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 F4 E4 D4 C#4 D4", "1 F3 G3 G3 A3 A3", "cf D3 C3 Bb2 A2 D3"]},
        {kind: "ear", prompt: "מה קורה במלודיה בתחילת תיבות 2 ו־4?", options: ["השהיה", "אפוג׳טורה", "אנטיציפציה"], answer: 1, why: "צליל זר נכנס בקפיצה על הפעמה החזקה, ואז יורד בצעד.", key: ["סול", "major"], voices: ["x B4q D5q G5h | E5q. D5e B4h | C5q E5q A5h | F#5q. E5e C5h | A4q. B4e A4q F#4q | G4w", "x G3h B3h | G3w | A3h C4h | A3w | D3w | G3w"]},
        {kind: "ear", prompt: "אותו קטע פעמיים ברצף, עם צליל אחד שונה. מה השתנה בפעם השנייה?", options: ["המלודיה ירדה לצליל מהמינור", "הבס קפץ", "הקצב השתנה"], answer: 0, why: "לה ירד ללה♭. זה צליל מושאל מדו מינור.", key: ["דו", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 G4 A4 G4 G4 Ab4 G4", "1 E4 F4 E4 E4 F4 E4", "cf C4 F3 C4 C4 F3 C4"]},
      ],
    },
    {
      id: "label", title: "מאיפה הגיע הצליל", instructions: "סמנו רק צלילים שלא שייכים לאקורד.",
      items: [
        {kind: "label", prompt: "מאיפה הגיע כל צליל שלא שייך לאקורד?", ask: "given", voice: 0, palette: ["עובר", "שכן", "אפוג׳טורה", "אנטיציפציה", "השהיה"], answers: ["-", "שכן", "-", "-", "אפוג׳טורה", "-", "עובר", "-", "-", "שכן", "-", "-", "-"], why: "רה ולה מקשטים את הצליל שלפניהם וחוזרים אליו. סי♭ מגיע על פעמה חזקה ויורד. סול מחבר את לה לפה.", key: ["פה", "major"], voices: ["x C5q D5q C5q A4q | Bb4q A4q G4q F4q | G4q A4q G4q E4q | F4w", "x F3h A3h | F3h A3h | C4h C3h | F3w"]},
        {kind: "label", prompt: "מאיפה הגיע כל צליל שלא שייך לאקורד?", ask: "given", voice: 0, palette: ["עובר", "שכן", "אפוג׳טורה", "אנטיציפציה", "השהיה"], answers: ["-", "שכן", "-", "-", "-", "-", "-", "השהיה", "-", "עובר", "-", "-", "אנטיציפציה", "-"], why: "דו נשאר מהתיבה הקודמת ומאחר לרדת לסי. בתיבה 4 הסול מגיע לפני האקורד שלו.", key: ["סול", "major"], voices: ["x B4q C5q B4q G4q | C5q A4q C5h~ | C5q B4q A4q G4q | A4h. G4q | G4w", "x G3w | A3w | G3w | D3w | G2w"]},
        {kind: "label", prompt: "מאיפה הגיע כל צליל שלא שייך לאקורד?", ask: "given", voice: 0, palette: ["עובר", "שכן", "אפוג׳טורה", "אנטיציפציה", "השהיה"], answers: ["-", "עובר", "עובר", "-", "אפוג׳טורה", "-", "-", "-", "-", "עובר", "-", "-", "-", "עובר", "-", "אנטיציפציה", "-"], why: "פה ופה♯ שניהם בדרך ממי לסול. רה♯ מחבר את רה למי.", key: ["דו", "major"], voices: ["x E5q F5q F#5q G5q | A5q. G5e E5q C5q | D5q D#5q E5q C5q | D5q C5q B4q C5q | C5w", "x C4w | C4h E4h | G3h C4h | G3w | C4w"]},
      ],
    },
    {
      id: "tap", title: "מה נשאר בלי הקישוט", instructions: "מצאו את צלילי השלד.",
      items: [
        {kind: "tap", prompt: "הקו מלא חצאי טונים. הקישו על צלילי השלד: אחד לכל תיבה, בתחילתה או במקום שבו הדיסוננס נפתר.", voice: 0, ask: "skeleton", why: "סי, דו, רה, מי, רה. כל השאר בדרך.", key: ["סול", "major"], voices: ["x B4q A#4q B4q D5q | C5q C#5q D5q C5q | E5q. D5e B4q D5q | E5q Eb5q D5q C5q | D5h B4h", "x G3h B3h | A3w | B3w | C4h F#3h | G3w"], bones: {key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 B4 C5 D5 E5 D5"], of: [0]}},
        {kind: "tap", prompt: "ועכשיו בבס. צליל אחד לכל תיבה.", voice: 1, ask: "skeleton", why: "דו, סי♭, לה♭, סול: הבס של הקינה, הפעם בקישוט.", key: ["דו", "minor"], voices: ["x G4h C5h | G4h D5h | F4h Ab4h | F4h D4h | Eb4w", "x C4q G3q C4q B3q | Bb3q G3q Bb3q A3q | Ab3q F3q Ab3q F3q | G3q A3q B3q G3q | C4w"], bones: {key: ["דו", "minor"], starts: false, ends: false, light: true, voices: ["1 C4 Bb3 Ab3 G3 C4"], of: [1]}},
      ],
    },
    {
      id: "chromatic", title: "מוסיפים כרומטיקה", instructions: "התווים בתחילת כל תיבה כבר כתובים.",
      items: [
        {kind: "write", prompt: "הקו עולה בצעדים. מלאו את החצאים החסרים, ולפחות פעמיים בצליל כרומטי.", open: [0], ask: {chromatic: 2}, key: ["דו", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["2 G4 G#4 | A4 A#4 | B4 D5 | C5", "cf E4 F4 D4 E4"], hints: {"0": [0, 2, 4, 6]}, remark: "אחרי צליל עם דיאז ממשיכים למעלה"},
        {kind: "write", prompt: "ועכשיו בירידה. לפחות שני צלילים כרומטיים.", open: [0], ask: {chromatic: 2}, key: ["פה", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["2 A4 Ab4 | G4 Gb4 | F4 D4 | E4 G4 | F4", "cf F3 E3 D3 C3 F3"], hints: {"0": [0, 2, 4, 6, 8]}, remark: "בירידה כותבים במולים"},
        {kind: "write", prompt: "במינור, והפעם בבס. לפחות שני צלילים כרומטיים.", open: [1], ask: {chromatic: 2}, key: ["רה", "minor"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 F4 A4 G4 E4 F4", "2 D4 C#4 | C4 B3 | Bb3 G3 | A3 C#4 | D4"], hints: {"1": [0, 2, 4, 6, 8]}, remark: "דו♯ יכול לרדת לדו, כי הוא חלק מירידה בחצאי טונים"},
      ],
    },
    {
      id: "leading", title: "אקורדי צליל מוביל", instructions: "קול אחד חסר. הצלילים הכרומטיים בבס מובילים אל האקורד הבא.",
      items: [
        {kind: "write", prompt: "השלימו את הבס. לפחות צליל אחד הוא כרומטי ומוביל בחצי טון אל הבא אחריו.", open: [2], ask: {chromatic: 1}, key: ["דו", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 G4 A4 A4 B4 C5", "1 E4 E4 F4 D4 E4", "1 C3 C#3 D3 G2 C3"], hints: {"2": [0, 4]}, remark: "דו♯ הוא הצליל המוביל של רה"},
        {kind: "write", prompt: "הבס מגיע אל {5} בתיבה 4. הובילו אליו בחצאי טונים.", open: [2], ask: {chromatic: 1}, key: ["סי♭", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 D5 C5 C5 C5 D5", "1 F4 G4 G4 A4 Bb4", "1 Bb3 Eb3 E3 F3 Bb2"], hints: {"2": [0, 4]}, remark: "מי♭ עולה למי, ומי עולה לפה"},
        {kind: "write", prompt: "בס שיורד מ־{1} ל־{5}. לפחות צליל אחד מחוץ לסולם.", open: [2], ask: {chromatic: 1}, key: ["סול", "minor"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 Bb4 A4 A4 G4 F#4 G4", "1 D4 D4 C4 C4 D4 Bb3", "1 G3 F#3 F3 Eb3 D3 G2"], hints: {"2": [0, 5]}, remark: "פה♯ ואחריו פה, באותו קול"},
        {kind: "write", prompt: "הבס עולה בחצאי טונים. כתבו סופרן שמשלים כל אקורד.", open: [0], ask: {}, key: ["דו", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 G4 A4 A4 B4 B4", "1 E4 E4 F4 F#4 G4", "1 C3 C#3 D3 D#3 E3"], hints: {"0": [0]}, remark: "הסופרן עולה לאט, צעד בכל שני אקורדים"},
        {kind: "write", prompt: "הפעם חסר הקול הפנימי.", open: [1], ask: {}, key: ["פה", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 A4 A4 Bb4 C5 A4", "1 C4 D4 D4 E4 F4", "1 F3 F#3 G3 C3 F3"], hints: {"1": [0]}, remark: "הקול הפנימי עולה בצעדים, מדו עד פה"},
      ],
    },
    {
      id: "skeleton", title: "איזה שלד מתאים?", instructions: "הקישו השמעה, ואז השוו.",
      items: [
        {kind: "quiz", prompt: "איזה שלד מתאים לקטע?", options: ["א", "ב", "ג"], answer: 1, why: "רה, דו, סי, לה, סול. דו♯ וסי♭ הם צלילים עוברים.", piece: {key: ["סול", "major"], voices: ["x D5q C#5q C5h | B4q Bb4q A4h | G4w", "x G3h A3h | G3h D3h | G3w"]}, scores: [{key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["2 D5 B4 | B4 G4 | G4", "2 G3 G3 | G3 E3 | G3"]}, {key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["2 D5 C5 | B4 A4 | G4", "2 G3 A3 | G3 D3 | G3"]}, {key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["2 D5 A4 | B4 C5 | B4", "2 G3 F#3 | G3 A3 | G3"]}]},
        {kind: "quiz", prompt: "ולקטע הזה?", options: ["א", "ב", "ג"], answer: 0, why: "מי עולה לסול ולה, וחוזר לסול. לה♭ רק מכוון חזרה.", piece: {key: ["דו", "major"], voices: ["x E5h F5q F#5q | G5h. G#5q | A5h. Ab5q | G5w", "x C4w | E4w | F4w | C4w"]}, scores: [{key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 G5 A5 G5", "cf C4 E4 F4 C4"]}, {key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 F5 G5 E5", "cf C4 D4 E4 C4"]}, {key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 G5 F5 E5", "cf C4 E4 D4 C4"]}]},
      ],
    },
    {
      id: "hunt", title: "מה לא מסתדר?", instructions: "לפעמים הכול תקין.",
      items: [
        {kind: "hunt", plant: "cross-relation", why: "דו בסופרן ומיד דו♯ בבס. אם גם הבס מתחיל בדו, הוא זה שעולה לדו♯, והכול חלק.", key: ["דו", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 C5 A4 A4 B4 C5", "1 G4 E4 F4 D4 E4", "cf E3 C#3 D3 G2 C3"], fix: ["1 C5 A4 A4 B4 C5", "1 G4 E4 F4 D4 E4", "cf C3 C#3 D3 G2 C3"]},
        {kind: "hunt", plant: "chromatic-tone", why: "דו♯ נמשך לרה, והקו ירד לסי.", key: ["סול", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["2 B4 D5 | C5 C#5 | B4 A4 | G4", "cf G3 A3 G3 G3"], fix: ["2 B4 D5 | C5 A4 | B4 D5 | G4", "cf G3 A3 G3 G3"]},
        {kind: "hunt", plant: null, why: "הכול תקין. רה♭ ודו♭ ממשיכים למטה בחצי טון.", key: ["סי♭", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["2 D5 Db5 | C5 Cb5 | Bb4 G4 | A4 C5 | Bb4", "cf Bb3 A3 G3 F3 Bb3"]},
        {kind: "hunt", plant: "parallel-fifths", why: "סול–רה ומיד לה–מי בין הבס לקול הפנימי. הכרומטיקה שלפני זה בסדר גמור.", key: ["פה", "major"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 A4 A4 Bb4 C5 D5", "1 C4 D4 D4 E4 F4", "cf F3 F#3 G3 A3 D3"], fix: ["1 A4 A4 Bb4 C5 D5", "1 C4 D4 D4 F4 F4", "cf F3 F#3 G3 A3 D3"]},
        {kind: "hunt", plant: "dissonance", why: "בתיבה 4 מי הוא ספטימה מעל פה♯. הקול הפנימי צריך להישאר על רה.", key: ["לה", "minor"], starts: false, ends: false, light: true, chromatic: true, voices: ["1 C5 B4 B4 A4 A4 G#4", "1 E4 E4 D4 E4 A3 B3", "cf A3 G#3 G3 F#3 F3 E3"], fix: ["1 C5 B4 B4 A4 A4 G#4", "1 E4 E4 D4 D4 A3 B3", "cf A3 G#3 G3 F#3 F3 E3"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "קחו ארבע תיבות פשוטות שכבר כתבתם, והוסיפו להן כרומטיקה.", steps: ["מצאו שני מקומות שבהם קול עולה או יורד בטון שלם, והוסיפו שם צליל עובר כרומטי.", "במקום אחד בנו אקורד שלם על צליל כרומטי בבס.", "הוסיפו אפוג׳טורה אחת למלודיה.", "נגנו את שתי הגרסאות. האם היעד עדיין ברור?"]},
      ],
    },
  ],
};
