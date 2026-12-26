import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 13: one line that holds two voices. All original unless the text says otherwise. */
export const CP13: CpWorkbook = {
  unit: 13,
  title: "קווים שמתרחבים",
  lede: "קו אחד שיש בו כמה קולות: שומעים, מפרקים ובונים.",
  exercises: [
    {
      id: "ear", title: "כמה קולות?", instructions: "הקשיבו אם הצלילים הגבוהים והנמוכים ממשיכים כל אחד את עצמו.",
      items: [
        {kind: "ear", prompt: "האזינו לקו. כמה קולות אתם שומעים בו?", options: ["קול אחד", "שני קולות"], answer: 0, why: "קו אחד: הוא נע בצעדים ומשנה כיוון פעם אחת.", key: ["סול", "major"], voices: ["x G4q A4q B4q C5q | D5q. E5e D5q C5q | B4q A4q G4q F#4q | G4w"]},
        {kind: "ear", prompt: "האזינו לקו. כמה קולות אתם שומעים בו?", options: ["קול אחד", "שני קולות"], answer: 1, why: "למעלה סי–דו–סי–לה, למטה סול–לה–סול–פה♯. הקו קופץ ביניהם.", key: ["סול", "major"], voices: ["x B4e A4e B4q G4q B4q | C5e B4e C5q A4q C5q | B4e A4e B4q G4q B4q | A4e G4e A4q F#4q A4q | G4w"]},
        {kind: "ear", prompt: "האזינו לקו. כמה קולות אתם שומעים בו?", options: ["קול אחד", "שני קולות"], answer: 1, why: "הקול התחתון יורד בצעדים: לה, סול, פה, מי. העליון מאחר אחריו בהשהיות.", key: ["פה", "major"], voices: ["x A4q F5q A4q F5q | G4q F5q G4q E5q | F4q E5q F4q D5q | E4q D5q E4q C5q | F4q A4q C5h"]},
        {kind: "ear", prompt: "האזינו לקו. כמה קולות אתם שומעים בו?", options: ["קול אחד", "שני קולות"], answer: 0, why: "יש קפיצה אחת, אבל הצעדים ממשיכים ממנה. אין קול שני.", key: ["רה", "minor"], voices: ["x D4q F4q E4q D4q | A4q. Bb4e A4q G4q | F4q G4q E4q. D4e | D4w"]},
      ],
    },
    {
      id: "label", title: "מי שייך למי", instructions: "סמנו לאיזה קול שייך כל צליל.",
      items: [
        {kind: "label", prompt: "שני קולות מסתתרים בקו. סמנו לכל צליל ראשי לאיזה קול הוא שייך.", ask: "given", voice: 0, palette: ["עליון", "תחתון"], answers: ["עליון", "-", "עליון", "תחתון", "עליון", "-", "עליון", "תחתון", "עליון", "-", "עליון", "תחתון", "עליון", "תחתון"], why: "העליון: מי, רה, דו, סי. התחתון: סול, סול, מי, רה.", key: ["דו", "major"], voices: ["x E5e F5e E5q G4h | D5e E5e D5q G4h | C5e D5e C5q E4h | B4h D4h", "x C4w | B3w | A3w | G3w"]},
        {kind: "label", prompt: "כאן התחתון מגיע קודם. מי עליון ומי תחתון?", ask: "given", voice: 0, palette: ["עליון", "תחתון"], answers: ["תחתון", "עליון", "-", "עליון", "תחתון", "עליון", "-", "עליון", "תחתון", "עליון", "-", "עליון", "תחתון", "עליון"], why: "התחתון עולה: פה, סול, לה, סי♭. העליון: לה, סי♭, דו, רה. שניהם זזים יחד בצעדים.", key: ["פה", "major"], voices: ["x F4q A4e G4e A4h | G4q Bb4e A4e Bb4h | A4q C5e Bb4e C5h | Bb4h D5h", "x F3w | E3w | F3w | Bb3w"]},
      ],
    },
    {
      id: "tap", title: "מוצאים קול אחד", instructions: "הקישו על הצלילים של הקול שמבקשים.",
      items: [
        {kind: "tap", prompt: "הקישו רק על צלילי הקול התחתון. אחד בכל תיבה.", voice: 0, ask: "skeleton", why: "סול, פה♯, מי, רה: קו יורד בצעדים מתחת למלודיה.", key: ["סול", "major"], voices: ["x B4q C5q D5q G4q | A4q B4q C5q F#4q | G4q A4q B4q E4q | F#4q G4q A4q D4q | G4w"], bones: {key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 G4 F#4 E4 D4 G4"], of: [0]}},
        {kind: "tap", prompt: "ועכשיו רק את צלילי הקול העליון. אחד בכל תיבה.", voice: 0, ask: "skeleton", why: "סול, לה♭, סי♭, דו, סי♭. השאר שייכים לקול שמתחת.", key: ["מי♭", "major"], voices: ["x G4q Eb4q D4q Eb4q | Ab4q F4q Eb4q F4q | Bb4q G4q F4q G4q | C5q Ab4q G4q Ab4q | Bb4h G4h"], bones: {key: ["מי♭", "major"], starts: false, ends: false, light: true, voices: ["1 G4 Ab4 Bb4 C5 Bb4"], of: [0]}},
        {kind: "tap", prompt: "הקול העליון. כאן הוא מאחר: כל צליל חדש שלו מגיע רק בסוף התיבה.", voice: 0, ask: "skeleton", why: "דו יורד לסי, ללה ולסול♯, תמיד בסוף התיבה: שרשרת [7–6] בקו אחד.", key: ["לה", "minor"], voices: ["x E4q C5q A4q C5q | D4q C5q F4q B4q | C4q B4q E4q A4q | B3q A4q E4q G#4q | A4w"], bones: {key: ["לה", "minor"], starts: false, light: true, voices: ["4 r C5 | C5 B4 | B4 A4 | A4 G#4 | A4"], of: [0]}},
      ],
    },
    {
      id: "split", title: "מפרקים לשני קולות", instructions: "הקו למעלה, והקולות למטה.",
      items: [
        {kind: "write", prompt: "פרקו את הקו לשני קולות. צליל אחד בתיבה לכל קול.", open: [0, 1], key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 D5 C5 B4 A4 G4", "1 B4 A4 G4 F#4 G4"], over: {key: ["סול", "major"], voices: ["x D5e E5e D5q B4h | C5e D5e C5q A4h | B4e C5e B4q G4h | A4e B4e A4q F#4h | G4w"], of: [0, 0], under: "הקולות בנפרד"}, hints: {"0": [0], "1": [0]}, remark: "שני הקולות יורדים יחד בטרצות, ונפגשים בסוף"},
        {kind: "write", prompt: "הבס נתון. מצאו את שני הקולות שמסתתרים מעליו.", open: [0, 1], key: ["רה", "minor"], starts: false, ends: false, light: true, voices: ["1 F5 E5 F5 E5 F5", "1 A4 C#5 D5 C#5 D5", "cf D3 A2 D3 A3 D3"], over: {key: ["רה", "minor"], voices: ["x F5q D5q A4h | E5q A4q C#5h | F5q A4q D5h | E5q A4q C#5h | F5h D5h", "x D3h F3h | A2h C#3h | D3h F3h | A3h A2h | D3w"], of: [0, 0, 1], under: "הקולות בנפרד"}, hints: {"0": [0], "1": [0]}, remark: "הפנימי עולה מלה עד רה, והעליון מסתובב סביב פה"},
      ],
    },
    {
      id: "register", title: "חזרה לאוקטבה אחת", instructions: "הצלילים כבר בקטע. רק הגובה משתנה.",
      items: [
        {kind: "write", prompt: "המלודיה קופצת בין אוקטבות. כתבו את אותם צלילים עיקריים באוקטבה אחת, בלי קפיצה גדולה מטרצה.", open: [0], ask: {narrow: 3}, hints: {"0": [0]}, remark: "סולם יורד פשוט, שהתפזר על שתי אוקטבות", key: ["סי♭", "major"], starts: false, ends: false, light: true, voices: ["1 D5 C5 Bb4 A4 G4 F4", "cf Bb3 A3 G3 F3 Eb3 D3"], over: {key: ["סי♭", "major"], voices: ["x D5q. Eb5e D5q Bb4q | C6q. A5e F5q C5q | Bb4q. C5e Bb4q G4q | A5q. F5e C5q A4q | G4q. A4e G4q Eb4q | F5q. D5e Bb4h", "x Bb3h D4h | A3h F3h | G3h Bb3h | F3h A3h | Eb3h G3h | D3h F3h"]}},
        {kind: "write", prompt: "ואותו דבר עם הבס: צליל אחד לתיבה, באוקטבה אחת.", open: [1], ask: {}, hints: {"1": [0]}, remark: "הבס עולה בצעדים מתחת למלודיה", key: ["סול", "major"], starts: false, ends: false, light: true, voices: ["1 B4 C5 D5 E5 D5", "1 G3 A3 B3 C4 B3"], over: {key: ["סול", "major"], voices: ["x B4q G4q B4h | C5q A4q C5h | D5q B4q D5h | E5q C5q E5h | D5w", "x G3h D3h | A2h E3h | B3h G3h | C3h G3h | B2w"]}},
      ],
    },
    {
      id: "unfold", title: "מאחדים לקו אחד", instructions: "הכיוון ההפוך. צלילים נוספים שייכים לאקורד או ממשיכים בצעד.",
      items: [
        {kind: "write", prompt: "כתבו קו אחד ברבעים שנשמעים בו שני הקולות: בכל תיבה גם הצליל העליון וגם התחתון.", open: [0], ask: {unfold: {voices: ["1 E5 F5 E5 D5 E5", "1 G4 A4 G4 G4 C5"], chords: "CEG FAC CEG GBD CEG"}}, remark: "אפשר לקפוץ ביניהם, ואפשר למלא בצעדים", hints: {"0": [0]}, show: {key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 F5 E5 D5 E5", "1 G4 A4 G4 G4 C5"], caption: "שני הקולות"}, key: ["דו", "major"], voices: ["x E5q D5q C5q G4q | F5q C5q A4q C5q | E5q D5q C5q G4q | D5q C5q B4q G4q | E5h C5h", "x C4w | F3w | C4w | G3w | C4w"]},
        {kind: "write", prompt: "ועכשיו במינור.", open: [0], ask: {unfold: {voices: ["1 Bb4 A4 Bb4 C5 Bb4", "1 G4 F#4 D4 A4 G4"], chords: "GBD DF#A GBD DF#AC GBD"}}, remark: "ברוב התיבות הקו יורד מהקול העליון אל התחתון", hints: {"0": [0]}, show: {key: ["סול", "minor"], starts: false, ends: false, light: true, voices: ["1 Bb4 A4 Bb4 C5 Bb4", "1 G4 F#4 D4 A4 G4"], caption: "שני הקולות"}, key: ["סול", "minor"], voices: ["x Bb4q A4q G4q D4q | A4q G4q F#4q D4q | Bb4q A4q G4q D4q | C5q Bb4q A4q F#4q | Bb4h G4h", "x G3w | D3w | G3w | D3w | G2w"]},
      ],
    },
    {
      id: "hunt", title: "הפירוק לא מדויק", instructions: "מישהו פירק את הקו לקולות. מצאו מה לא נכון, אם יש.",
      items: [
        {kind: "hunt", plant: "stranger", why: "רה לא נשמע בתיבה 2. הצליל התחתון שם הוא סול.", key: ["פה", "major"], starts: false, ends: false, light: true, voices: ["1 A4 Bb4 A4 G4 F4", "1 F4 D4 F4 E4 F4"], over: {key: ["פה", "major"], voices: ["x A4e Bb4e A4q F4h | Bb4e C5e Bb4q G4h | A4e Bb4e A4q F4h | G4e A4e G4q E4h | F4w"], of: [0, 0], under: "הקולות בנפרד"}, fix: ["1 A4 Bb4 A4 G4 F4", "1 F4 G4 F4 E4 F4"]},
        {kind: "hunt", plant: null, why: "כל צליל נמצא בקטע, והקולות מתאימים. הפירוק נכון.", key: ["דו", "major"], starts: false, ends: false, light: true, voices: ["1 E5 F5 E5 D5 C5", "1 G4 A4 G4 G4 E4", "cf C4 F3 C4 G3 C4"], over: {key: ["דו", "major"], voices: ["x E5q G4q C5q E5q | F5q A4q C5q F5q | E5q G4q C5q E5q | D5q G4q B4q D5q | C5h E4h", "x C4h G3h | F3h A3h | C4h E3h | G3h B3h | C4w"], of: [0, 0, 1], under: "הקולות בנפרד"}},
        {kind: "hunt", plant: "parallel-octaves", why: "בתיבה 4 נבחר סי כקול פנימי, וככה הוא זז יחד עם הבס באוקטבות. סול♯ הוא הקול הפנימי האמיתי.", key: ["לה", "minor"], starts: false, ends: false, light: true, voices: ["1 C5 D5 E5 D5 C5", "1 E4 F4 A4 B4 A4", "cf A3 F3 C4 B3 A3"], over: {key: ["לה", "minor"], voices: ["x C5q A4q E4h | D5q A4q F4h | E5q C5q A4h | D5q B4q G#4h | C5h A4h", "x A3h C4h | F3h D3h | C4h A3h | B3h E3h | A3w"], of: [0, 0, 1], under: "הקולות בנפרד"}, fix: ["1 C5 D5 E5 D5 C5", "1 E4 F4 A4 G#4 A4", "cf A3 F3 C4 B3 A3"]},
        {kind: "hunt", plant: "stranger", why: "לה לא נשמע בתיבה 5. הקול הפנימי יורד שם לפה♯.", key: ["רה", "major"], starts: false, ends: false, light: true, voices: ["1 F#5 E5 D5 E5 D5", "1 A4 A4 B4 C#5 A4", "cf D3 C#3 B2 A2 D3"], over: {key: ["רה", "major"], voices: ["x F#5q D5q A4q D5q | E5q C#5q A4q C#5q | D5q B4q F#4q B4q | E5q C#5q G4q C#5q | D5h F#4h", "x D3h F#3h | C#3h A2h | B2h D3h | A2h C#3h | D3w"], of: [0, 0, 1], under: "הקולות בנפרד"}, fix: ["1 F#5 E5 D5 E5 D5", "1 A4 A4 B4 C#5 F#4", "cf D3 C#3 B2 A2 D3"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "כתבו קטע קצר לכלי שמנגן תו אחד בכל פעם, ששומעים בו שני קולות.", steps: ["כתבו שני קולות פשוטים, תו שלם לכל תיבה, ארבע עד שמונה תיבות.", "בחרו תבנית אחת של קפיצות ביניהם, ושמרו עליה.", "בתיבה אחת העבירו צליל לאוקטבה אחרת.", "נגנו, ובדקו ששומעים את שני הקולות גם בלי בס."]},
      ],
    },
  ],
};
