import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 12: species inside real textures. All original unless the text says otherwise. */
export const CP12: CpWorkbook = {
  unit: 12,
  title: "הסוגים בתוך יצירה",
  lede: "מוצאים את השלד, ובונים ממנו מוזיקה.",
  exercises: [
    {
      id: "ear", title: "איזה סוג?", instructions: "הקשיבו לצלילים החשובים, לא לקישוטים.",
      items: [
        {kind: "ear", prompt: "האזינו לקטע. איזה סוג מסתתר בקול העליון?", options: ["סוג ראשון", "סוג שני", "סוג שלישי", "סוג רביעי"], answer: 1, why: "שני צלילים חשובים בכל תיבה: סול–לה, סי–דו. לה ודו הם צלילים עוברים.", key: ["סול", "major"], voices: ["x G4q B4e G4e A4q G4e A4e | B4q G4e B4e C5q B4e C5e | D5q. E5e D5q B4q | C5q E5e C5e B4q A4q | G4w", "x G3h D3h | G3h B3h | B3h G3h | A3h D3h | G3w"]},
        {kind: "ear", prompt: "האזינו לקטע. איזה סוג מסתתר בקול העליון?", options: ["סוג ראשון", "סוג שני", "סוג שלישי", "סוג רביעי"], answer: 0, why: "צליל אחד בתיבה: פה♯, סול, לה, סול, פה♯. כל השאר מסתובב סביבו.", key: ["רה", "major"], voices: ["x F#4q D4e F#4e A4q | G4q E4e G4e B4q | A4q F#4e A4e D5q | G4q E4e F#4e G4q | F#4h.", "x D3h F#3q | E3h G3q | F#3h D3q | A3h C#4q | D4h."], meter: [3, 4], bpm: 104},
        {kind: "ear", prompt: "האזינו לקטע. איזה סוג מסתתר בקול העליון?", options: ["סוג ראשון", "סוג שני", "סוג שלישי", "סוג רביעי"], answer: 3, why: "הקו מגיע מאוחר אל כל תיבה, ויורד בצעד: שרשרת [7–6].", key: ["פה", "major"], voices: ["x rq D5h.~ | D5q E5e D5e C5h~ | C5q D5e C5e Bb4h~ | Bb4q C5e Bb4e A4h~ | A4q Bb4e A4e G4q E4q | F4w", "x F4q D4q A3q D4q | E4h C4h | D4h Bb3h | C4h F3h | C4h C3h | F3w"]},
        {kind: "ear", prompt: "האזינו לקטע. איזה סוג מסתתר בקול העליון?", options: ["סוג ראשון", "סוג שני", "סוג שלישי", "סוג רביעי"], answer: 2, why: "ארבעה צלילים בתיבה, בצעדים. המקצב המנוקד לא משנה את זה.", key: ["דו", "major"], voices: ["x E5q. F5e E5q. D5e | C5q. D5e E5q. F5e | G5q. A5e G5q. F5e | E5w", "x C4h G3h | A3h E3h | E4h C4h | C4w"]},
      ],
    },
    {
      id: "match", title: "מאיזה שלד?", instructions: "שלושה שלדים, ורק אחד מהם נמצא בקטע. נגנו והשוו.",
      items: [
        {kind: "quiz", prompt: "מאיזה שלד נבנה הקטע?", options: ["שלד א", "שלד ב", "שלד ג"], answer: 1, why: "הצליל שפותח כל תיבה חוזר אחרי השכן שלו, ולכן הוא העיקרי.", piece: {key: ["פה", "major"], voices: ["x A4q Bb4e A4e C5q A4q | C5q F5e C5e A4q C5q | Bb4q. C5e Bb4q G4q | G4q Bb4e G4e E4q E4q | F4w", "x F3h A3h | A3h F3h | G3h Bb3h | C4h C3h | F3w"]}, scores: [{key: ["פה", "major"], starts: false, ends: false, light: true, voices: ["1 F4 A4 D5 E4 F4", "cf F3 F3 G3 C4 F3"]}, {key: ["פה", "major"], starts: false, ends: false, light: true, voices: ["1 A4 C5 Bb4 G4 F4", "cf F3 A3 G3 C4 F3"]}, {key: ["פה", "major"], starts: false, ends: false, light: true, voices: ["1 A4 Bb4 C5 G4 F4", "cf F3 G3 A3 C4 F3"]}]},
        {kind: "quiz", prompt: "ומאיזה שלד נבנה הקטע הזה?", options: ["שלד א", "שלד ב", "שלד ג"], answer: 0, why: "ירידה בצעדים מרה עד סול. הקפיצות למעלה רק מקשטות.", piece: {key: ["סול", "minor"], voices: ["x D5q G5e D5e Bb4q D5q | C5e D5e C5q Eb5q C5q | Bb4q. C5e Bb4q G4q | A4e Bb4e A4q F#4q A4q | G4w", "x G3h Bb3h | A3h C4h | Bb3h G3h | D3h F#3h | G3w"]}, scores: [{key: ["סול", "minor"], starts: false, ends: false, light: true, voices: ["1 D5 C5 Bb4 A4 G4", "cf G3 A3 Bb3 D3 G3"]}, {key: ["סול", "minor"], starts: false, ends: false, light: true, voices: ["1 D5 Eb5 D5 A4 G4", "cf G3 C4 Bb3 D3 G3"]}, {key: ["סול", "minor"], starts: false, ends: false, light: true, voices: ["1 Bb4 A4 G4 F#4 G4", "cf G3 D3 Eb3 D3 G3"]}]},
        {kind: "quiz", prompt: "ושוב: מה השלד?", options: ["שלד א", "שלד ב", "שלד ג"], answer: 2, why: "כל תיבה מתחילה צעד גבוה יותר, ושני הקולות עולים יחד בדצימות.", piece: {key: ["מי♭", "major"], voices: ["x G4q Eb4e G4e Bb4h | Ab4q F4e Ab4e C5h | Bb4q G4e Bb4e Eb5h | C5q Ab4q Eb4q Ab4q | F4q G4e F4e D4h | Eb4w", "x Eb3h G3h | F3h Ab3h | G3h Bb3h | Ab3h Eb3h | Bb3h Bb2h | Eb3w"]}, scores: [{key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["1 Bb4 C5 Bb4 Ab4 F4 Eb4", "cf Eb3 Ab3 G3 F3 Bb3 Eb3"]}, {key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["1 G4 F4 Eb4 C4 D4 Eb4", "cf Eb3 D3 C3 Ab3 Bb3 Eb3"]}, {key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["1 G4 Ab4 Bb4 C5 F4 Eb4", "cf Eb3 F3 G3 Ab3 Bb3 Eb3"]}]},
      ],
    },
    {
      id: "tap", title: "מוצאים את השלד", instructions: "הקישו רק על הצלילים העיקריים של הקול העליון.",
      items: [
        {kind: "tap", prompt: "בכל תיבה צליל עיקרי אחד, ויחד הם קו אחד ברור. הקישו עליהם.", voice: 0, ask: "skeleton", why: "הצליל הראשון בכל תיבה. הקו יורד בצעדים מפה עד סי♭.", key: ["סי♭", "major"], voices: ["x F5q G5e F5e D5q F5q | Eb5q F5e Eb5e C5q Eb5q | D5q Eb5e D5e Bb4q D5q | C5q D5e C5e A4q A4q | Bb4w", "x D4h Bb3h | C4h Bb3h | Bb3h D4h | F3h A3h | Bb3w"], bones: {key: ["סי♭", "major"], starts: false, ends: false, light: true, voices: ["1 F5 Eb5 D5 C5 Bb4", "cf D4 C4 Bb3 F3 Bb3"]}},
        {kind: "tap", prompt: "כאן הצליל העיקרי לא תמיד ראשון בתיבה. חפשו קו שנע בצעדים.", voice: 0, ask: "skeleton", why: "הפעם הצליל העיקרי מגיע אחרי צליל שנשען עליו מלמעלה. הקו עצמו בצעדים: לה סי לה סול פה♯ מי רה.", key: ["רה", "major"], voices: ["x B4q A4q D5q A4q | C#5q B4q D5q B4q | D5e B4e A4q F#4q A4q | A4q G4q E4q G4q | A4q F#4e G4e F#4h | F#4q E4q C#4q C#4q | D4w", "x F#3h D3h | G3h B3h | D3h F#3h | E3h G3h | D3h F#3h | A3h A2h | D3w"], bones: {key: ["רה", "major"], starts: false, ends: false, light: true, voices: ["1 A4 B4 A4 G4 F#4 E4 D4", "cf F#3 G3 D3 E3 D3 A3 D3"]}},
        {kind: "tap", prompt: "ועוד אחד. לאן כל תיבה מגיעה?", voice: 0, ask: "skeleton", why: "כל תיבה מתחילה מצליל אחר של האקורד, ונוחתת על העיקרי.", key: ["לה", "minor"], voices: ["x E5q C5e B4e C5h | E5q B4e A4e B4h | E5q C5e B4e C5h | F5q D5e C5e D5h | E5q B4e A4e B4h | A4w", "x A3h C4h | G3h B3h | A3h C4h | F3h A3h | G#3h B3h | A3w"], bones: {key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["1 C5 B4 C5 D5 B4 A4", "cf A3 G3 A3 F3 G#3 A3"]}},
      ],
    },
    {
      id: "reduce", title: "כותבים את השלד", instructions: "הקטע למעלה, והשלד למטה. מתקבל כל קו שנמצא בקטע ונשמע טוב עם הקול השני.",
      items: [
        {kind: "write", prompt: "כתבו את השלד של הקול העליון: צליל אחד לכל תיבה, מתוך הקטע.", open: [0], key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 G4 A4 G4 F4 E4 D4 C4", "cf E3 F3 C3 D3 C3 G3 C3"], over: {key: ["דו", "major"], voices: ["x G4q A4e G4e C5q G4q | A4q B4e A4e C5q A4q | G4q A4e G4e E4h | F4q G4e F4e D4h | E4q F4e E4e C4h | D4q E4e D4e B3h | C4w", "x E3h G3h | F3h A3h | C3h E3h | D3h F3h | C3h E3h | G3h G2h | C3w"]}, hints: {"0": [0]}, remark: "קו בצעדים, שעולה פעם אחת ויורד עד הבית"},
        {kind: "write", prompt: "הפעם השלד של הבס.", open: [1], key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 D5 E5 D5 C5 A4 G4", "1 B3 C4 B3 A3 F#3 G3"], over: {key: ["סול", "major"], voices: ["x D5q. E5e D5q B4q | E5q. F#5e E5q C5q | D5q B4e D5e G5q D5q | C5q A4e C5e E5q C5q | A4q B4e A4e C5q F#4q | G4w", "x B3q G3q B3q D4q | C4q G3q C4q E4q | B3q G3q B3q D4q | A3q E3q A3q C4q | F#3q D3q F#3q A3q | G3w"]}, hints: {"1": [0]}, remark: "הבס הולך עם הסופרן בדצימות, ולקראת הסוף יורד אל הצליל המוביל"},
        {kind: "write", prompt: "ועכשיו שני הקולות. בדקו שהם נשמעים טוב יחד, ושכל צליל באמת נמצא בתיבה שלו.", open: [0, 1], key: ["סול", "minor"], starts: false, ends: false, light: true, voices: ["1 D5 C5 Bb4 C5 A4 G4", "1 Bb3 A3 G3 A3 F#3 G3"], over: {key: ["סול", "minor"], voices: ["x D5q Eb5e D5e Bb4q D5q | C5q D5e C5e A4q C5q | Bb4q C5e Bb4e G4q Bb4q | C5q D5e C5e Eb5q C5q | A4q Bb4e A4e F#4q F#4q | G4w", "x Bb3h D4h | A3h C4h | G3h Bb3h | A3h C4h | F#3h A3h | G3w"]}, hints: {"0": [0], "1": [0]}, remark: "הבס פונה אל הצליל המוביל רגע לפני הסיום"},
      ],
    },
    {
      id: "decorate", title: "מקשטים שלד", instructions: "עכשיו בכיוון ההפוך.",
      items: [
        {kind: "write", rhythm: true, key: ["פה", "major"], starts: false, light: true, voices: ["5 A4q G4e A4e Bb4h | C5q A4q Bb4q C5q | D5q C5q Bb4q A4q | Bb4q A4q Bb4q G4q | E4q F4q G4q E4q | F4w", "cf F3 A3 Bb3 G3 C4 F3"], open: [0], start: {"0": "5 A4w | C5w | D5w | Bb4w | E4w | F4w"}, ask: {passing: 2, keep: ["A4", "C5", "D5", "Bb4", "E4", "-"]}, prompt: "השלד כתוב. בחרו מקצב לכל תיבה והוסיפו תנועה, כולל שני צלילים עוברים דיסוננטיים. צלילי השלד נשארים.", remark: "צליל השלד יכול להופיע גם באמצע התיבה"},
        {kind: "write", rhythm: true, key: ["לה", "minor"], starts: false, light: true, voices: ["5 C5q D5q C5q A4q | B4q C5q D5q B4q | C5q D5e C5e B4q C5q | D5q C5q B4q A4q | G#4q A4q B4q G#4q | A4w", "cf A3 G3 A3 F3 E3 A3"], open: [0], start: {"0": "5 C5w | B4w | C5w | D5w | G#4w | A4w"}, ask: {passing: 1, neighbour: 1, keep: ["C5", "B4", "C5", "D5", "G#4", "-"]}, prompt: "אותו דבר במינור: לפחות צליל עובר אחד ושכן אחד, שניהם דיסוננטיים.", remark: "רוב התנועה בצעדים, והשלד עדיין נשמע"},
      ],
    },
    {
      id: "hunt", title: "השלד לא מדויק", instructions: "מישהו כתב שלד לקטע. מצאו את הצליל הלא נכון, אם יש.",
      items: [
        {kind: "hunt", plant: "stranger", why: "מי לא נשמע בסופרן בתיבה 2. הצליל העיקרי שם הוא סול.", key: ["רה", "major"], starts: false, ends: false, light: true, voices: ["1 F#4 E4 A4 E4 F#4", "cf D3 E3 F#3 A3 D3"], over: {key: ["רה", "major"], voices: ["x F#4q A4e F#4e E4q F#4q | G4q B4e G4e F#4q G4q | A4q D5e A4e G4q A4q | E4q F#4e E4e G4q E4q | F#4w", "x D3h F#3h | E3h G3h | F#3h A3h | A3h A2h | D3w"]}, fix: ["1 F#4 G4 A4 E4 F#4", "cf D3 E3 F#3 A3 D3"]},
        {kind: "hunt", plant: "dissonance", why: "סול בתיבה 2 הוא רק שכן של פה, והוא דיסוננס מעל לה. בשלד נשאר פה.", key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 G5 E5 D5 C5", "cf C4 A3 G3 B3 C4"], over: {key: ["דו", "major"], voices: ["x E5q F5e E5e C5q E5q | F5q G5e F5e C5q F5q | E5q F5e E5e C5q E5q | D5q E5e D5e B4q D5q | C5w", "x C4h G3h | A3h C4h | G3h E3h | B3h G3h | C4w"]}, fix: ["1 E5 F5 E5 D5 C5", "cf C4 A3 G3 B3 C4"]},
        {kind: "hunt", plant: null, why: "כל צליל נמצא במקומו, וכל מרווח קונסוננטי. השלד נכון.", key: ["מי", "minor"], starts: false, ends: false, light: true, voices: ["1 G4 F#4 G4 A4 F#4 E4", "cf E3 D3 E3 A2 B2 E3"], over: {key: ["מי", "minor"], voices: ["x G4q A4e G4e B4q G4q | F#4q G4e F#4e B4q F#4q | G4q A4e G4e B4q G4q | A4q B4e A4e C5q A4q | F#4q G4e F#4e D#4q F#4q | E4w", "x E3h G3h | D3h F#3h | E3h G3h | A2h C3h | B2h B3h | E3w"]}},
        {kind: "hunt", plant: "stranger", why: "רה לא נשמע בבס בתיבה 3. שם הבס הוא סול.", key: ["סי♭", "major"], starts: false, ends: false, light: true, voices: ["1 D5 C5 D5 C5 Bb4", "cf Bb3 A3 D3 A3 Bb3"], over: {key: ["סי♭", "major"], voices: ["x D5q Eb5e D5e Bb4q D5q | C5q D5e C5e A4q C5q | D5q Eb5e D5e Bb4q D5q | C5q D5e C5e A4q C5q | Bb4w", "x Bb3h D4h | A3h C4h | G3h Bb3h | A3h C4h | Bb3w"]}, fix: ["1 D5 C5 D5 C5 Bb4", "cf Bb3 A3 G3 A3 Bb3"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "מצאו את השלד של שמונה תיבות מיצירה שאתם מנגנים.", steps: ["כתבו את הבס: צליל אחד לתיבה.", "בחרו מעליו צליל אחד לתיבה בסופרן. חפשו קו בצעדים.", "נגנו רק את השניים. אם משהו נשמע לא הגיוני, נסו צליל אחר מאותה תיבה.", "סמנו איפה הצליל העיקרי לא ראשון בתיבה."]},
      ],
    },
  ],
};
