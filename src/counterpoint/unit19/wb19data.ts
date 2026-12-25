import { CpWorkbook } from "../workbook/lineLogic";

/** Counterpoint, unit 19: two florid voices, and imitation between them. All original unless the text says otherwise. */
export const CP19: CpWorkbook = {
  unit: 19,
  title: "חיקוי בשני קווים פורחים",
  lede: "קול אחד אומר משהו, והשני חוזר אחריו.",
  exercises: [
    {
      id: "ear", title: "מה שומעים?", instructions: "נגנו, ובחרו.",
      items: [
        {kind: "ear", prompt: "מה שומעים?", options: ["חיקוי באוקטבה", "חיקוי בגובה אחר", "סקוונצה בקול אחד", "שני קווים שונים"], answer: 0, why: "הקול התחתון נכנס אחרי תיבה וחוזר על אותם צלילים, אוקטבה למטה.", key: ["סול", "minor"], voices: ["5 Bb4h D5h | D5q Eb5q F5q Eb5q | F5h A4h | A4q Bb4q C5q Bb4q | C5h Bb4h | Bb4h A4h | G4w", "5 rw | Bb3h D4h | D4q Eb4q F4q Eb4q | F4h A3h | A3q C4q D4q Eb4q | C4q D4q F#4h | G4w"]},
        {kind: "ear", prompt: "מה שומעים?", options: ["חיקוי באוקטבה", "חיקוי בגובה אחר", "סקוונצה בקול אחד", "שני קווים שונים"], answer: 2, why: "הרעיון חוזר צעד למעלה, אבל באותו קול. הבס רק מלווה.", key: ["פה", "major"], voices: ["x A4q Bb4e C5e D5q A4q | Bb4q C5e D5e E5q Bb4q | A4h G4h | F4w", "x F3h D3h | G3h C3h | F3h C3h | F3w"]},
        {kind: "ear", prompt: "מה שומעים?", options: ["חיקוי באוקטבה", "חיקוי בגובה אחר", "סקוונצה בקול אחד", "שני קווים שונים"], answer: 1, why: "הקול התחתון פותח, והעליון עונה קוורטה מעליו.", key: ["סול", "major"], voices: ["5 rw | E5h. B4q | C5q B4q A4h | A4q G4q F#4q G4q | F#4h G4h | G4q F#4q G4q F#4q | B4h A4h | G4w", "5 B4h. F#4q | G4q F#4q E4h | E4q G4q F#4q G4q | F#4h D4h | D4q C4q B3q C4q | B3h D4h | D4q E4q F#4h | G4w"]},
        {kind: "ear", prompt: "מה שומעים?", options: ["חיקוי באוקטבה", "חיקוי בגובה אחר", "סקוונצה בקול אחד", "שני קווים שונים"], answer: 3, why: "הקולות מתחילים כמעט יחד, וכל אחד בקו משלו. מה שמחבר ביניהם הוא רק המקצב המשלים.", key: ["סול", "major"], voices: ["5 rh B4h | B4q C5q D5q B4q | C5h. D5q | E5h D5h | D5q F#5q E5q D5q | E5h F#5h | G5w", "5 D5h G4q A4q | G4h F#4h | F#4q E4q F#4q A4q | B4h. C5q | B4h C5q D5q | C5q B4q C5h | B4w", "cf G3 B3 A3 G3 B3 A3 G3"]},
      ],
    },
    {
      id: "tap", title: "עד איפה זה נמשך?", instructions: "מתחילים מהכניסה של הקול השני.",
      items: [
        {kind: "tap", voice: 1, ask: "echo", prompt: "הקישו על כל צליל בקול השני שעדיין חוזר על הראשון.", why: "החיקוי נמשך עד תחילת התיבה הרביעית. אחר כך הקול הראשון יורד בטרצה, והשני עולה בצעד.", key: ["דו", "major"], voices: ["5 E5h. D5e C5e | B4h C5q B4q | D5h B4h | B4q C5q B4q A4q | G4h C5h | C5h B4h | C5w", "5 rw | E4h. D4e C4e | B3h C4q B3q | D4h E4h | E4q F4q E4q C4q | D4q E4q D4h | C4w"]},
        {kind: "tap", voice: 0, ask: "echo", prompt: "הקישו על כל צליל בקול השני שעדיין חוזר על הראשון.", why: "הקול התחתון מתחיל. העליון חוזר עליו קוורטה למעלה.", key: ["לה", "minor"], voices: ["5 rw | rh D5h | F5q E5q D5q C5q | D5h C5h | C5q D5q C5q B4q | C5h. D5q | C5h B4h | A4w", "5 rh A4h | C5q B4q A4q G4q | A4h B4h | B4q G4q A4q B4q | A4h. G4q | E4h F4h | F4q A4q G#4h | A4w"]},
        {kind: "tap", voice: 1, ask: "echo", prompt: "הקישו על כל צליל בקול השני שעדיין חוזר על הראשון.", why: "קווינטה למטה. הקאנטוס לא משתתף.", key: ["דו", "major"], voices: ["5 rh C5h | A4q B4q A4h | A4q C5q D5q E5q | D5h. B4q | A4h C5h | C5h B4h | C5w", "5 rw | rh F4h | D4q E4q D4h | D4q E4q F4q G4q | E4h F4q E4q | D4q F4q F4h | E4w", "cf C3 D3 F3 G3 A3 D3 C3"]},
      ],
    },
    {
      id: "kind", title: "איזה חיקוי?", instructions: "השוו את המרווחים בין הצלילים.",
      items: [
        {kind: "quiz", prompt: "איזה חיקוי זה?", options: ["מדויק", "חופשי", "תשובה טונלית"], answer: 0, why: "סי–פה♯ היא קוורטה, וגם מי–סי. חצי הטון פה♯–סול עונה לחצי הטון סי–דו.", piece: {key: ["סול", "major"], voices: ["5 rw | E5h. B4q | C5q B4q A4h | A4w", "5 B4h. F#4q | G4q F#4q E4h | E4q G4q F#4q G4q | F#4w"], starts: false, ends: false}},
        {kind: "quiz", prompt: "איזה חיקוי זה?", options: ["מדויק", "חופשי", "תשובה טונלית"], answer: 1, why: "דו–סי♭ הוא טון, ופה–מי חצי טון. אותם צעדים, גודל אחר.", piece: {key: ["רה", "minor"], voices: ["5 A4h G4q C5q | Bb4h C5h | C5q D5q Bb4q C5q | D5w", "5 rw | D4h C4q F4q | E4h F4h | F4w"], starts: false, ends: false}},
        {kind: "quiz", prompt: "איזה חיקוי זה?", options: ["מדויק", "חופשי", "תשובה טונלית"], answer: 2, why: "הנושא קופץ מ־{1} ל־{5}, קווינטה. התשובה קופצת מ־{5} ל־{1}, קוורטה.", piece: {key: ["פה", "major"], voices: ["x rw | C5q F5q E5q F5q | G5w", "x F3q C4q A3q Bb3q | C4q A3q C4q D4q | C4w"]}},
      ],
    },
    {
      id: "answer", title: "לענות", instructions: "הקול הראשון נתון. חזרו עליו לפחות עד הצליל שלפני הכניסה שלכם.",
      items: [
        {kind: "write", prompt: "הקול השני עונה לראשון קווינטה למטה. ההמשך כבר כתוב.", open: [1], key: ["רה", "minor"], voices: ["5 F4h E4q D4q | F4h G4h | G4q Bb4q A4q G4q | E4h. F4q | G4h F4h | F4h E4h | D4w", "5 rw | Bb3h A3q G3q | Bb3h C4h | C4q Bb3q A3q D4q | E4h D4q Bb3q | C4q D4q C#4h | D4w"], echo: {by: -4}, hints: {"1": [7, 8, 9, 10, 11, 12, 13, 14, 15, 16]}, remark: "מעתיקים קודם, ורק אחר כך בודקים"},
        {kind: "write", prompt: "עכשיו אוקטבה למטה, ואחרי החיקוי אתם ממשיכים לבד עד הסוף.", open: [1], key: ["לה", "minor"], voices: ["5 C5h E5h | E5q F5q G5q F5q | G5h B4h | B4q C5q D5q C5q | D5h C5h | C5h B4h | A4w", "5 rw | C4h E4h | E4q F4q G4q F4q | G4h B3h | B3q D4q E4q F4q | D4q E4q G#4h | A4w"], echo: {by: -7}, remark: "החיקוי נמשך שבעה צלילים, הרבה יותר ממה שחייבים"},
        {kind: "write", prompt: "הפעם הקול התחתון מתחיל. ענו לו קוורטה למעלה, והמשיכו.", open: [0], key: ["סול", "major"], voices: ["5 rw | G4h. D4q | E4q D4q C4h | C4q G4q F#4q G4q | F#4h G4h | G4q A4q G4q A4q | G4h F#4h | G4w", "5 D4h. A3q | B3q A3q G3h | G3q F#3q A3q B3q | C4h A3h | A3q B3q G3q F#3q | E3h B3h | B3q G3q A3h | G3w"], echo: {by: 3}, remark: "ההמשך בנוי מאותם צעדים של הרעיון"},
        {kind: "write", prompt: "חיקוי בקווינטה למטה, מעל קאנטוס.", open: [1], key: ["דו", "major"], voices: ["5 rh C5h | B4q D5q B4h | B4q C5q G4q A4q | B4h. A4q | B4h C5h | C5h B4h | C5w", "5 rw | rh F4h | E4q G4q E4h | E4q F4q G4q F4q | G4h A4q G4q | F4q D4q F4h | E4w", "cf C3 D3 E3 G3 E3 D3 C3"], echo: {by: -4}, remark: "הקאנטוס לא מפריע לחיקוי, כי הרעיון נבחר איתו"},
        {kind: "write", prompt: "קוורטה למעלה, מעל קאנטוס ארוך יותר.", open: [0], key: ["סול", "major"], voices: ["5 rw | C5h E5q C5q | B4h D5h | D5q E5q D5q E5q | D5h. E5q | F#5h D5h | D5h C5h | B4w", "5 G4h B4q G4q | F#4h A4h | A4q B4q G4q F#4q | G4h. B4q | A4h B4h | B4q A4q G4q D4q | F#4q G4q F#4h | G4w", "cf G3 A3 B3 G3 D4 B3 A3 G3"], echo: {by: 3}, remark: "החיקוי נמשך עוד תיבה אחרי הכניסה"},
      ],
    },
    {
      id: "rhythm", title: "מקצב משלים", instructions: "שני קווים פורחים, בלי חיקוי.",
      items: [
        {kind: "write", prompt: "כתבו את הקול האמצעי, ובחרו לו מקצב. כשהעליון עומד, הוא זז.", open: [1], key: ["פה", "major"], voices: ["5 rh A4h | A4q Bb4q C5q A4q | Bb4h. C5q | D5h C5h | C5q E5q D5q C5q | D5h E5h | F5w", "5 C5h F4q G4q | F4h E4h | E4q D4q E4q G4q | A4h. Bb4q | A4h Bb4q C5q | Bb4q A4q Bb4h | A4w", "cf F3 A3 G3 F3 A3 G3 F3"], rhythm: true, remark: "בתיבה 3 החצי המנוקדת למעלה והרבעים מתחתיה"},
        {kind: "write", prompt: "עכשיו הקול העליון. אפשר גם חצי מנוקד.", open: [0], key: ["דו", "major"], voices: ["5 rh C5h | B4q A4q G4q C5q | D5h F5h | F5q E5q D5q C5q | B4h. A4q | B4h C5h | C5h B4h | C5w", "5 G4h F4q G4q | E4h G4h | G4q A4q F4q E4q | F4h E4h | E4q D4q E4q F4q | E4h C5q G4q | A4q G4q F4h | E4w", "cf C3 E3 F3 A3 G3 E3 D3 C3"], rhythm: true, remark: "שני הקולות מתחלפים בתפקיד כמעט בכל תיבה"},
      ],
    },
    {
      id: "own", title: "שני הקולות שלכם", instructions: "קודם הרעיון, אחר כך ההעתק, ורק אז ההמשך.",
      items: [
        {kind: "write", prompt: "הפתיחה נתונה. כתבו את המשך הקול הראשון, ואת הקול שעונה לו אוקטבה למטה.", open: [0, 1], key: ["פה", "major"], voices: ["5 F4q A4q F4h | F4q G4q A4q Bb4q | A4h G4q A4q | C5h. D5q | G5h F5h | F5h E5h | F5w", "5 rh F3q A3q | F3h. G3q | A3q Bb3q C4h | C4q D4q E4q D4q | E4h D4q F4q | G4q F4q G4h | F4w"], echo: {by: -7}, hints: {"0": [0, 1, 2]}, remark: "הקול השני נכנס כבר באמצע התיבה הראשונה"},
        {kind: "write", prompt: "אותו דבר, אבל את מרחק החיקוי אתם בוחרים.", open: [0, 1], key: ["רה", "minor"], voices: ["5 A4h G4q C5q | Bb4h C5h | C5q D5q Bb4q C5q | D5h. E5q | D5h E5h | E5h C#5h | D5w", "5 rw | D4h C4q F4q | E4h F4h | F4q E4q F4q E4q | F4h E4q D4q | C#4q D4q E4h | D4w"], echo: {}, hints: {"0": [0, 1, 2]}, remark: "חיקוי בקווינטה למטה, ואחריו ארבע תיבות חופשיות"},
      ],
    },
    {
      id: "hunt", title: "מה לא מסתדר?", instructions: "לפעמים הכול תקין. אם יש חיקוי, בדקו גם אותו.",
      items: [
        {kind: "hunt", plant: "imitation", why: "הקול הראשון ירד בקווינטה, מרה לסול. החיקוי ירד רק בצעד, והרעיון כבר לא אותו רעיון.", key: ["סי♭", "major"], voices: ["5 D5h. G4q | Bb4q A4q Bb4h | Bb4q C5q Bb4q A4q | G4h F4h | F4q G4q F4q Bb4q | C5h A4h | Bb4w", "5 rw | D4h. C4q | Bb3q A3q Bb3h | Bb3q G3q Bb3q C4q | Bb3h. G3q | A3q Bb3q C4h | Bb3w"], echo: {by: -7}, fix: ["5 D5h. G4q | Bb4q A4q Bb4h | Bb4q C5q Bb4q A4q | G4h F4h | F4q G4q F4q Bb4q | C5h A4h | Bb4w", "5 rw | D4h. G3q | Bb3q A3q Bb3h | Bb3q G3q Bb3q C4q | Bb3h. G3q | A3q Bb3q C4h | Bb3w"]},
        {kind: "hunt", plant: "rhythm", why: "שני הקולות מחזיקים חצי מנוקד יחד. באמצע התיבה אף אחד לא זז.", fix: ["5 rh C5h | B4q A4q G4q C5q | D5h F5h | F5q E5q D5q C5q | B4h. A4q | B4h C5h | C5h B4h | C5w", "5 G4h F4q G4q | E4h G4h | G4q A4q F4q E4q | F4h E4h | E4q D4q E4q F4q | E4h C5q G4q | A4q G4q F4h | E4w", "cf C3 E3 F3 A3 G3 E3 D3 C3"], key: ["דו", "major"], voices: ["5 rh C5h | B4q A4q G4q C5q | D5h F5h | F5q E5q D5q C5q | B4h. A4q | B4h C5h | C5h B4h | C5w", "5 G4h F4q G4q | E4h G4h | G4q A4q F4q E4q | F4h E4h | E4h. F4q | E4h C5q G4q | A4q G4q F4h | E4w", "cf C3 E3 F3 A3 G3 E3 D3 C3"]},
        {kind: "hunt", plant: "dissonance", why: "סי ופה נכנסים יחד, וביניהם קוורטה מוגדלת. רבעים שזזים יחד צריכים להתאים זה לזה.", key: ["לה", "minor"], voices: ["5 rw | rh D5h | F5q E5q D5q C5q | D5h C5h | C5q D5q C5q B4q | C5h. D5q | C5h B4h | A4w", "5 rh A4h | C5q B4q A4q G4q | A4h B4h | B4q G4q A4q B4q | A4h. F4q | E4h F4h | F4q A4q G#4h | A4w"], echo: {by: 3}, fix: ["5 rw | rh D5h | F5q E5q D5q C5q | D5h C5h | C5q D5q C5q B4q | C5h. D5q | C5h B4h | A4w", "5 rh A4h | C5q B4q A4q G4q | A4h B4h | B4q G4q A4q B4q | A4h. G4q | E4h F4h | F4q A4q G#4h | A4w"]},
        {kind: "hunt", plant: null, why: "הכול תקין. החיקוי נמשך גם אחרי שהקול השני נכנס.", key: ["לה", "minor"], voices: ["5 A5h F5h | F5q E5q F5q G5q | F5h D5h | D5q F5q E5q D5q | A4h C5h | C5h B4h | A4w", "5 rw | A4h F4h | F4q E4q F4q G4q | F4h D4h | D4q F4q E4q F4q | G4q A4q G#4h | A4w"], echo: {by: -7}},
        {kind: "hunt", plant: "imitation", why: "הקול הראשון ירד בקווינטה, ממי ללה. החיקוי ירד רק בטרצה.", key: ["דו", "major"], voices: ["5 rh E5h | A4q B4q A4h | A4q G4q A4q G4q | A4h. B4q | A4h C5h | C5h B4h | C5w", "5 rw | rh A4h | F4q E4q D4h | D4q C4q E4q D4q | E4h D4q E4q | F4q A4q F4h | E4w", "cf C3 D3 F3 D3 C3 D3 C3"], echo: {by: -4}, fix: ["5 rh E5h | A4q B4q A4h | A4q G4q A4q G4q | A4h. B4q | A4h C5h | C5h B4h | C5w", "5 rw | rh A4h | D4q E4q D4h | D4q C4q E4q D4q | E4h D4q E4q | F4q A4q F4h | E4w", "cf C3 D3 F3 D3 C3 D3 C3"]},
      ],
    },
    {
      id: "notebook", title: "למחברת", instructions: "משימה פתוחה, בלי בדיקה.",
      items: [
        {kind: "open", prompt: "כתבו רעיון קצר של ארבעה או חמישה צלילים, עם מקצב שקל לזהות.", steps: ["חקו אותו באוקטבה.", "חקו אותו בקווינטה למטה, או בקוורטה למעלה.", "נסו כניסה מוקדמת יותר, אחרי חצי תיבה.", "בחרו את הגרסה שעובדת הכי טוב, והמשיכו אותה עד קדנצה."]},
      ],
    },
  ],
};
