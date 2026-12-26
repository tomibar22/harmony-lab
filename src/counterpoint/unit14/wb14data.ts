import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 14: motion inside one chord. All original unless the text says otherwise. */
export const CP14: CpWorkbook = {
  unit: 14,
  title: "קונטרפונקט בתוך אקורד",
  lede: "אקורד אחד, הרבה תנועה: מזהים, מאריכים ובודקים.",
  exercises: [
    {
      id: "ear", title: "מה קורה באמצע?", instructions: "שלושה אקורדים. הראשון והאחרון שייכים לאותה הרמוניה.",
      items: [
        {kind: "ear", prompt: "שלושה אקורדים, והראשון והאחרון הם אותו אקורד. הקשיבו לבס: מה עושה האקורד באמצע?", options: ["אקורד עובר", "אקורד שכן", "אקורד מקשט בקפיצה"], answer: 1, why: "הבס יורד חצי טון וחוזר.", key: ["פה", "major"], starts: false, ends: false, light: true, voices: ["1 C5 C5 C5", "1 A4 G4 A4", "cf F3 E3 F3"]},
        {kind: "ear", prompt: "שלושה אקורדים, והראשון והאחרון הם אותו אקורד. הקשיבו לבס: מה עושה האקורד באמצע?", options: ["אקורד עובר", "אקורד שכן", "אקורד מקשט בקפיצה"], answer: 0, why: "הבס הולך בצעדים מסול לסי, והסופרן עושה את הדרך ההפוכה.", key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 B4 A4 G4", "1 D4 C4 D4", "cf G3 A3 B3"]},
        {kind: "ear", prompt: "שלושה אקורדים, והראשון והאחרון הם אותו אקורד. הקשיבו לבס: מה עושה האקורד באמצע?", options: ["אקורד עובר", "אקורד שכן", "אקורד מקשט בקפיצה"], answer: 2, why: "הבס קופץ קווינטה למטה וחוזר, והקולות העליונים זזים רק צעד.", key: ["רה", "major"], starts: false, ends: false, light: true, voices: ["1 F#5 G5 F#5", "1 A4 B4 A4", "cf D4 G3 D4"]},
        {kind: "ear", prompt: "ובמינור?", options: ["אקורד עובר", "אקורד שכן", "אקורד מקשט בקפיצה"], answer: 0, why: "הבס יורד מדו אל לה דרך סי, והסופרן עולה מולו מלה לדו.", key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["1 A4 B4 C5", "1 E4 D4 E4", "cf C4 B3 A3"]},
      ],
    },
    {
      id: "label", title: "עיקרי, עובר, שכן", instructions: "סמנו את תפקיד האקורד מתחת לבס.",
      items: [
        {kind: "label", prompt: "מה התפקיד של כל אקורד? סמנו לפי הבס.", ask: "given", voice: 2, palette: ["עיקרי", "עובר", "שכן"], answers: ["עיקרי", "עובר", "עיקרי", "עובר", "עיקרי"], why: "הבס עולה ויורד בין דו למי. אלה שתי צורות של דו מז׳ור.", key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 D5 C5 B4 C5", "1 G4 F4 G4 F4 G4", "cf C4 D4 E4 D4 C4"]},
        {kind: "label", prompt: "ועכשיו עם אקורד שכן.", ask: "given", voice: 2, palette: ["עיקרי", "עובר", "שכן"], answers: ["עיקרי", "עובר", "עיקרי", "עובר", "עיקרי", "שכן", "עיקרי"], why: "סול–לה–סי♭ וחזרה: אקורדים עוברים. פה♯ הוא שכן של סול.", key: ["סול", "minor"], starts: false, ends: false, light: true, voices: ["1 Bb4 A4 G4 A4 Bb4 A4 Bb4", "1 D4 C4 D4 C4 D4 D4 D4", "cf G3 A3 Bb3 A3 G3 F#3 G3"]},
        {kind: "label", prompt: "שבע תיבות, אקורד אחד.", ask: "given", voice: 2, palette: ["עיקרי", "עובר", "שכן"], answers: ["עיקרי", "שכן", "עיקרי", "עובר", "עיקרי", "שכן", "עיקרי"], why: "הבס מתחיל בשכן תחתון, עובר אל סול, ומקשט אותו בשכן עליון.", key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["1 G4 F4 G4 Ab4 Bb4 C5 Bb4", "1 Bb3 Bb3 Bb3 D4 Eb4 Eb4 Eb4", "cf Eb3 D3 Eb3 F3 G3 Ab3 G3"]},
      ],
    },
    {
      id: "exchange", title: "חילופי קולות", instructions: "קול אחד יורד, השני עולה, והם מגיעים אל הצלילים זה של זה.",
      items: [
        {kind: "write", prompt: "הסופרן יורד מ־{3} ל־{1} וחוזר. כתבו בס שעושה בדיוק את ההפך, בצעדים.", open: [2], ask: {must: {"1": "C", "3": "E", "5": "C"}, narrow: 2}, key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 D5 C5 D5 E5", "1 G4 F4 G4 F4 G4", "1 C4 D4 E4 D4 C4"], hints: {"2": [0]}, remark: "הבס והסופרן מחליפים מקומות פעמיים"},
        {kind: "write", prompt: "הקול האמצעי נתון. כתבו למעלה ולמטה חילופי קולות בין סול לסי.", open: [0, 2], ask: {must: {"1": "B", "3": "G", "5": "B"}, narrow: 2}, key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 B4 A4 G4 A4 B4", "1 D4 C4 D4 C4 D4", "1 G3 A3 B3 A3 G3"], hints: {"0": [0], "2": [0]}, remark: "אפשר גם להתחיל את החזרה דרך אקורד אחר"},
        {kind: "write", prompt: "במינור: הבס נתון. כתבו סופרן שמתחלף איתו ואז מגיע לצליל המוביל.", open: [0], ask: {must: {"1": "C", "3": "A", "4": "G#", "5": "A"}, narrow: 2}, key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["1 C5 B4 A4 G#4 A4", "1 E4 D4 E4 D4 E4", "1 A3 B3 C4 B3 A3"], hints: {"0": [0]}, remark: "החילופים מסתיימים בתיבה 3, ואז בא השכן"},
      ],
    },
    {
      id: "bass", title: "כותבים בס", instructions: "הקולות העליונים נתונים. הבס מאריך את האקורד.",
      items: [
        {kind: "write", prompt: "המשיכו את פה מז׳ור חמש תיבות. בתיבה 2 כתבו שכן, ובתיבה 4 אקורד עובר.", open: [2], ask: {must: {"1": "F", "3": "F", "5": "A"}, narrow: 2}, key: ["פה", "major"], starts: false, ends: false, light: true, voices: ["1 A4 G4 A4 Bb4 C5", "1 C4 C4 C4 E4 F4", "1 F3 E3 F3 G3 A3"], hints: {"2": [0]}, remark: "הבס כולו בצעדים"},
        {kind: "write", prompt: "הסופרן והקול האמצעי נתונים. בתיבות 2 ו־4 כתבו אקורדים שמקשטים את סול מינור, ובתיבה 6 את {5} בבס.", open: [2], ask: {must: {"1": "G", "3": "G", "5": "G", "6": "D", "7": "G"}}, key: ["סול", "minor"], starts: false, ends: false, light: true, voices: ["1 Bb4 A4 Bb4 C5 Bb4 A4 G4", "1 G4 F#4 G4 G4 G4 F#4 G4", "1 G3 D3 G3 Eb3 G3 D3 G3"], hints: {"2": [0, 6]}, remark: "בתיבה 6 הבס קופץ אל {5}, ולכן היא נשמעת כמו קדנצה ולא כמו שכן"},
      ],
    },
    {
      id: "tap", title: "מוצאים את התחנות", instructions: "לא כל אקורד הוא תחנה.",
      items: [
        {kind: "tap", prompt: "הקישו בבס על התחנות: סול מז׳ור מופיע פעמיים בהתחלה, אז סמנו רק את הפעם הראשונה.", voice: 2, ask: [0, 3, 4, 5], why: "סול, דו, רה, סול. פה♯ רק שכן, והסול שאחריו הוא חזרה על התחנה הראשונה.", key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 B4 A4 B4 C5 A4 G4", "1 D4 D4 D4 A4 F#4 G4", "cf G3 F#3 G3 C4 D4 G3"]},
        {kind: "tap", prompt: "הקישו על ארבע התחנות של הבס. אקורד שנמשך מסמנים פעם אחת, בתחילתו.", voice: 2, ask: [0, 3, 4, 6], why: "דו נמשך שלוש תיבות, אז פה, סול, ובסוף דו. בתיבה 6 הבס רק ירד אוקטבה.", key: ["דו", "minor"], starts: false, ends: false, light: true, voices: ["1 Eb5 D5 C5 C5 B4 B4 C5", "1 G4 F4 G4 Ab4 G4 G4 G4", "cf C3 D3 Eb3 F3 G3 G2 C3"]},
      ],
    },
    {
      id: "fifths", title: "קווינטות: קישוט או שלד", instructions: "נגנו והקשיבו לצלילים המסומנים.",
      items: [
        {kind: "quiz", prompt: "יש כאן קווינטות מקבילות. איפה הן?", options: ["רק בקישוט, זה בסדר", "בשלד, צריך לתקן"], answer: 0, why: "דו–רה–דו ופה–סול–פה הם שני שכנים שנפגשו. הקולות עצמם עומדים.", marks: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], piece: {key: ["פה", "major"], voices: ["x C5e D5e C5h. | C5e D5e C5h. | C5w", "x F4e G4e F4h. | E4w | F4w", "x F3w | C3w | F3w"]}},
        {kind: "quiz", prompt: "יש כאן קווינטות מקבילות. איפה הן?", options: ["רק בקישוט, זה בסדר", "בשלד, צריך לתקן"], answer: 1, why: "בתחילת כל תיבה הקול העליון קווינטה מעל הבס, ושניהם יורדים יחד. הקישוט באמצע התיבה לא עוזר.", marks: [[0, 0], [0, 4], [1, 0], [1, 2]], piece: {key: ["סול", "major"], voices: ["x D5q G5e D5e D5h | C5q E5e C5e C5h | B4q G4e B4e B4h | A4w", "x G3h B3h | F#3h A3h | E3h G3h | D3w"]}},
        {kind: "quiz", prompt: "קווינטה בתחילת כל תיבה. האם זאת בעיה?", options: ["לא, יש סקסטות באמצע", "כן, צריך לתקן"], answer: 0, why: "בכל תיבה יש סקסטה לפני הקווינטה הבאה, והקווינטה מגיעה כשהקול העליון עומד. התנועה המקבילה נשברה.", marks: [[0, 0], [0, 2], [1, 0], [1, 1]], piece: {key: ["מי♭", "major"], voices: ["x Bb4h C5h | C5h D5h | D5h Eb5h | Eb5w", "x Eb4w | F4w | G4w | Ab4w"]}},
      ],
    },
    {
      id: "hunt", title: "מה לא מסתדר?", instructions: "בכל קטע שגיאה אחת לכל היותר.",
      items: [
        {kind: "hunt", plant: "dissonance", why: "בתיבה 2 סול הוא קוורטה מעל רה. האקורד העובר צריך פה.", key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 D5 C5 D5 E5", "1 G4 G4 G4 F4 G4", "cf C4 D4 E4 D4 C4"], fix: ["1 E5 D5 C5 D5 E5", "1 G4 F4 G4 F4 G4", "cf C4 D4 E4 D4 C4"]},
        {kind: "hunt", plant: "parallel-fifths", why: "רה–מי מעל סול–לה: קווינטות מקבילות בין האמצעי לבס. פה♯ במקום מי פותר את זה.", key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 B4 C5 D5 C5 B4", "1 D4 E4 G4 F#4 G4", "cf G3 A3 B3 A3 G3"], fix: ["1 B4 C5 D5 C5 B4", "1 D4 F#4 G4 F#4 G4", "cf G3 A3 B3 A3 G3"]},
        {kind: "hunt", plant: null, why: "הכול תקין. הבס והסופרן עולים ויורדים יחד בדצימות, והקול האמצעי כמעט לא זז.", key: ["פה", "major"], starts: false, ends: false, light: true, voices: ["1 A4 Bb4 C5 Bb4 A4", "1 F4 E4 F4 E4 F4", "cf F3 G3 A3 G3 F3"]},
        {kind: "hunt", plant: "dissonance", why: "מי בתיבה 4 הוא קוורטה מעל סי. באקורד העובר הקול האמצעי יורד לרה.", key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["1 A4 B4 C5 B4 A4", "1 E4 D4 E4 E4 E4", "cf C4 B3 A3 B3 C4"], fix: ["1 A4 B4 C5 B4 A4", "1 E4 D4 E4 D4 E4", "cf C4 B3 A3 B3 C4"]},
        {kind: "hunt", plant: "parallel-octaves", why: "האמצעי והבס יורדים יחד מסי♭ ללה. האמצעי יכול להתחיל על פה ולהישאר שם.", key: ["סי♭", "major"], starts: false, ends: false, light: true, voices: ["1 D5 C5 D5 Eb5 D5", "1 Bb4 A4 F4 A4 Bb4", "cf Bb3 A3 Bb3 C4 D4"], fix: ["1 D5 C5 D5 Eb5 D5", "1 F4 F4 F4 A4 Bb4", "cf Bb3 A3 Bb3 C4 D4"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "כתבו שמונה תיבות שרק אקורד אחד נמשך בהן, בשלושה קולות.", steps: ["התחילו בחילופי קולות בין הסופרן לבס, ארבע תיבות.", "המשיכו עם אקורד שכן.", "קשטו את הסופרן בשמיניות.", "נגנו. האם זה עדיין נשמע כמו אקורד אחד?"]},
      ],
    },
  ],
};
