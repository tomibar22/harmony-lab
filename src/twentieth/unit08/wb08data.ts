import type { TcWorkbook } from "../workbook/tasks";

const TWO = ["הראשון", "השני"];
const FORMS = ["זכה וזכה", "זכה ומוגדלת", "מוגדלת וזכה"];

export const TC08: TcWorkbook = {
  unit: 8,
  title: "אקורדים בקוורטות",
  lede: "אוזן, עין ויד. להכיר צליל אחד פתוח מכל הצדדים.",
  exercises: [
    {
      id: "ear",
      title: "טרצות או קוורטות",
      instructions: "הקשיבו אם יש באקורד מז'ור או מינור. אם אין, אלה כנראה קוורטות.",
      items: [
        { kind: "ear", prompt: "ממה בנוי האקורד?", s: "w D4+G4+C5", bpm: 60, options: ["מטרצות", "מקוורטות"], answer: 1, is: [{ rule: "chords", are: ["PP"] }], why: "רה–סול–דו. פתוח, לא שמח ולא עצוב." },
        { kind: "ear", prompt: "באיזה אקורד יש טריטון?", s: "w G4+C5+F5 G4+C5+F#5", bpm: 60, options: TWO, answer: 1, is: [{ rule: "kinds", are: ["PP", "PA"] }], why: "דו–פה♯. הקוורטה העליונה התרחבה בחצי טון." },
        { kind: "ear", prompt: "האקורד זז. האם המבנה שלו נשאר אותו דבר?", meter: [4, 4], s: "q F4+Bb4+Eb5 G4+C5+F5 A4+D5+G5 G4+C5+F5", bpm: 84, options: ["כן, בדיוק", "לא, הוא משתנה"], answer: 0, is: [{ rule: "parallel" }, { rule: "chords", are: ["PP"] }], why: "קוורטות זכות לאורך כל הדרך." },
        { kind: "ear", prompt: "ומה קורה כאן?", meter: [4, 4], s: "q E4+A4+D5 F4+B4+E5 G4+C5+F5 F4+B4+E5", bpm: 84, options: ["המבנה קבוע", "המבנה משתנה עם הסולם"], answer: 1, is: [{ rule: "planing", tonic: "C", scale: "ionian" }], why: "על פה הקוורטה התחתונה מוגדלת. הכול נשאר בקלידים הלבנים." },
      ],
    },
    {
      id: "label",
      title: "איזו ערימה",
      instructions: "הקישו על אקורד ובחרו. תמיד קוראים מלמטה למעלה.",
      items: [
        { kind: "label", key: "פרוש", prompt: "הערימות עומדות כמו שהן.", ask: "fourths", palette: FORMS, meter: [4, 4], s: "h E4+A4+D5 F4+Bb4+E5 | G4+C#5+F#5 D4+G4+C5 | w F4+B4+E5", bpm: 60, why: "מי, פה, סול, רה, פה. סופרים חצאי טונים: חמישה הם קוורטה זכה, שישה מוגדלת." },
        { kind: "label", key: "הפוך", prompt: "עכשיו צליל אחד עבר אוקטבה. סדרו אותו בראש בחזרה.", ask: "fourths", palette: FORMS, meter: [4, 4], s: "h D4+E4+A4 E4+F4+Bb4 | F#4+G4+C#5 G4+C5+D5 | w B4+C5+F5", bpm: 60, why: "מי–לה–רה, פה–סי♭–מי, סול–דו♯–פה♯, רה–סול–דו, דו–פה–סי." },
      ],
    },
    {
      id: "tap",
      title: "למצוא",
      instructions: "הקישו על כל האקורדים שמתאימים.",
      items: [
        { kind: "tap", key: "זכות בלבד", prompt: "אילו אקורדים אפשר לסדר בקוורטות זכות בלבד?", find: { is: "P4" }, meter: [4, 4], s: "h F4+C5 E4+B4 | G4+C5 A4+D5 | w F#4+B4", b: "h G3 C3 | D3+F3 F3+B3 | w C#3+G#3", bpm: 60, why: "סול–דו–פה, רה–סול–דו–פה, ודו♯–פה♯–סי–סול♯ שמסתדר מסול♯. בשני יש טרצה וספטימה גדולה, וברביעי טריטון." },
        { kind: "tap", key: "מתח", prompt: "איפה יש טריטון?", find: { holds: "tritone" }, meter: [4, 4], s: "h Bb4+Eb5 B4+E5 | A4+D5 G4+C#5 | w A4+D5", b: "h F3+C4 F3+C4 | E3+B3 D3+A3 | w E3+B3", bpm: 60, why: "פה–סי בשני, סול–דו♯ ברביעי. השאר זכות לכל האורך." },
      ],
    },
    {
      id: "build",
      title: "לבנות",
      instructions: "הקלידים האפורים כבר מוחזקים.",
      items: [
        { kind: "keys", key: "מסביב", prompt: "רה הוא הצליל האמצעי בערימה של שתי קוורטות זכות. הוסיפו את השניים האחרים.", given: "D4", range: ["G3", "C5"], want: [{ rule: "chords", are: ["PP"] }, { rule: "bass", notes: "A" }], model: "A3 D4 G4", why: "לה למטה, סול למעלה." },
        { kind: "keys", key: "חמישה", prompt: "המשיכו את הערימה בקוורטות זכות עד שיהיו חמישה צלילים.", given: "B3 E4", range: ["B3", "A5"], want: [{ rule: "chords", are: ["P4"] }, { rule: "count", n: 5 }], model: "B3 E4 A4 D5 G5", why: "סי–מי–לה–רה–סול: כל הצלילים של סול פנטטוני." },
        { kind: "keys", key: "טריטון למעלה", prompt: "הוסיפו צליל אחד, כך שהטריטון יהיה החלק העליון של הערימה.", given: "F4 B4", range: ["B3", "F5"], want: [{ rule: "chords", are: ["PA"] }], model: "C4 F4 B4", why: "דו, קוורטה מתחת לפה. מי למעלה היה הופך את הסדר." },
      ],
    },
    {
      id: "write",
      title: "למלא ערימות",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "האמצעי", prompt: "כתבו את הקול האמצעי. בכל אקורד שתי קוורטות זכות.", open: ["a"], meter: [4, 4], s: "h C5 D5 | Bb4 A4 | w G4", a: "h G4 A4 | F4 E4 | w D4", b: "h D3 E3 | C3 B2 | w A2", bpm: 72, want: [{ rule: "chords", are: ["PP"] }], why: "הבס והקול העליון זזים יחד, והקול שביניהם מצטרף אליהם." },
        { kind: "write", key: "נגד הזרם", prompt: "הערימה עולה. כתבו בס שיורד בכל צעד, וכל אקורד יישאר בקוורטות זכות.", open: ["b"], meter: [4, 4], s: "h A4 B4 | C5 D5 | w E5", a: "h B3+E4 C#4+F#4 | D4+G4 E4+A4 | w F#4+B4", b: "h B3 F#3 | D3 B2 | w A2", bpm: 72, want: [{ rule: "contrary" }, { rule: "chords", are: ["P4"] }], why: "הבס יכול להכפיל צליל מהערימה, או להוסיף קוורטה בקצה שלה." },
        { kind: "write", key: "אל משולש", prompt: "כתבו את הקול העליון. ארבעה אקורדים בקוורטות זכות, ובסוף רה מז'ור שלם.", open: ["s"], meter: [4, 4], s: "h G4 F4 | Bb4 G4 | w A4", a: "h A3+D4 G3+C4 | C4+F4 D4+E4 | w D4+F#4", b: "h E3 D3 | G3 A2 | w D3", bpm: 72, want: [{ rule: "kinds", are: ["P4", "P4", "P4", "P4", "M"] }, { rule: "close", notes: "D F# A", bass: "D" }, { rule: "leap", max: 7, voices: ["s"] }], why: "הטרצה הראשונה בכל הקטע היא פה♯ של הסוף. לכן היא נשמעת כמו הגעה." },
      ],
    },
    {
      id: "hunt",
      title: "קוורטה שהתקלקלה",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "קוורטות זכות", prompt: "כל האקורדים היו אמורים להיות שתי קוורטות זכות.", want: [{ rule: "chords", are: ["PP"] }], plant: "chords", meter: [4, 4], s: "h C5 Bb4 | D5 C5 | w A4", a: "h D4+G4 C4+F4 | F4+A4 D4+G4 | w B3+E4", bpm: 72, fix: { s: "h C5 Bb4 | D5 C5 | w A4", a: "h D4+G4 C4+F4 | E4+A4 D4+G4 | w B3+E4" }, why: "פה–לה–רה הוא משולש. חצי טון אחד הספיק כדי להחזיר מינור לתוך הקטע." },
        { kind: "hunt", key: "סול מיקסולידי", prompt: "הקוורטות היו אמורות להישאר בסול מיקסולידי.", want: [{ rule: "scale", tonic: "G", scale: "mixolydian" }, { rule: "chords", are: ["fourths"] }], plant: "scale", meter: [4, 4], s: "h D5 C5 | F5 E5 | w D5", a: "h E4+A4 D4+G4 | G4+C5 F#4+B4 | w E4+A4", bpm: 72, fix: { s: "h D5 C5 | F5 E5 | w D5", a: "h E4+A4 D4+G4 | G4+C5 F4+B4 | w E4+A4" }, why: "פה♯ שמר על קוורטה זכה, ובדרך יצא מהסולם. במיקסולידי הקוורטה הזאת מוגדלת." },
        { kind: "hunt", key: "בלי טריטון", prompt: "ארבעה קולות, רק קוורטות זכות, ובלי שום טריטון.", want: [{ rule: "without", tension: ["tritone"] }, { rule: "chords", are: ["P4"] }], plant: null, meter: [4, 4], s: "h E4+A4+D5 D4+G4+C5 | F4+Bb4+Eb5 E4+A4+D5 | w D4+G4+C5", b: "h B2 A2 | C3 G2 | w D3", bpm: 72, why: "לפעמים הבס מוסיף קוורטה למטה, לפעמים למעלה, ובסוף הוא מכפיל." },
      ],
    },
    {
      id: "quiz",
      title: "מה שומעים",
      instructions: "נגנו, הסתכלו וענו.",
      items: [
        { kind: "quiz", key: "שורש", prompt: "מה השורש של האקורד הזה?", music: { s: "w E4+A4", b: "w B3" }, options: ["אין שורש ברור", "סי", "לה"], answer: 0, is: [{ rule: "chords", are: ["PP"] }], why: "שני רווחים שווים. אם יתווסף בס, הוא יחליט." },
        { kind: "quiz", key: "פנטטוני", prompt: "באיזה אקורד כל הצלילים שייכים לסולם פנטטוני אחד?", scores: [{ s: "w F#4+B4", b: "w G#3+C#4" }, { s: "w F4+B4", b: "w G3+C4" }, { s: "w F#4+B4", b: "w G3+C#4" }], options: TWO.concat("השלישי"), answer: 0, is: [{ rule: "chords", are: ["P4"] }], why: "רק בו כל הקוורטות זכות. טריטון לא קיים בסולם הפנטטוני הזה." },
        { kind: "quiz", key: "שני שמות", prompt: "אפשר לשמוע את האקורד הזה כדומיננטה על סול בלי טרצה. מה עוד הוא?", music: { b: "w G2+D3", s: "w F4+C5" }, options: ["ארבעה צלילים בקוורטות", "נונאקורד", "משולש מוקטן"], answer: 0, is: [{ rule: "chords", are: ["P4"] }], why: "רה–סול–דו–פה. ההקשר מחליט אם הוא צבע או מתח." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "קחו מנגינה פנטטונית של ארבע תיבות, שלכם או מוכרת, ועבו אותה בקוורטות.",
          steps: [
            "פעם אחת הקוורטות מתחת למנגינה זכות תמיד.",
            "פעם שנייה הן נשארות בסולם. סמנו איפה נוצר טריטון.",
            "הוסיפו בס שזז לאט, ולא יחד עם המנגינה.",
            "בחרו מקום אחד, ושימו בו משולש רגיל.",
          ],
        },
      ],
    },
  ],
};
