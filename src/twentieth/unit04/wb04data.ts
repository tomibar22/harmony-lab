import type { TcWorkbook } from "../workbook/tasks";

const KINDS4 = ["פנטטוני", "טונים שלמים", "כרומטי", "מז'ור רגיל"];
const N = null;

export const TC04: TcWorkbook = {
  unit: 4,
  title: "חמישה, שישה ושנים־עשר צלילים",
  lede: "סולמות קצרים מזהים מהר. השאלה היא מה עושים איתם.",
  exercises: [
    {
      id: "ear",
      title: "כמה צלילים יש כאן",
      instructions: "הקשיבו לצעדים: כולם שווים? יש רווחים? יש צליל מוביל?",
      items: [
        { kind: "ear", prompt: "איזה סולם נשמע?", meter: [4, 4], s: "q G4 B4 D5 E5 | D5 B4 h A4 | q G4 A4 h G4", bpm: 104, options: KINDS4, answer: 0, is: [{ rule: "all", tonic: "G", scale: "pentatonic" }, { rule: "scale", tonic: "G", scale: "pentatonic" }], why: "סול–לה–סי–רה–מי. אין אף חצי טון." },
        { kind: "ear", prompt: "איזה סולם נשמע?", meter: [4, 4], s: "q D4 F#4 G#4 A#4 | C5 A#4 h G#4 | q F#4 E4 h D4", bpm: 104, options: KINDS4, answer: 1, is: [{ rule: "all", tonic: "D", scale: "wholeTone" }, { rule: "scale", tonic: "D", scale: "wholeTone" }], why: "כל הצעדים שווים, ואין מקום שנשמע כמו בית." },
        { kind: "ear", prompt: "איזה סולם נשמע?", meter: [4, 4], s: "e D5 C#5 C5 B4 q A#4 B4 | e C5 B4 A#4 A4 h G#4 | w A4", bpm: 96, options: KINDS4, answer: 2, is: [{ rule: "leap", max: 2 }], why: "חצי טון אחרי חצי טון." },
        { kind: "ear", prompt: "איזה סולם נשמע?", meter: [4, 4], s: "q E4 F#4 G#4 B4 | C#5 A4 h G#4 | q F#4 D#4 h E4", bpm: 104, options: KINDS4, answer: 3, is: [{ rule: "scale", tonic: "E", scale: "ionian" }, { rule: "tell", tonic: "E", scale: "ionian" }], why: "רה♯ מוביל למי, ולה יורד לסול♯. שני חצאי הטון של המז'ור." },
      ],
    },
    {
      id: "out",
      title: "צליל זר",
      instructions: "הקישו על כל הצלילים שלא שייכים לסולם.",
      items: [
        { kind: "tap", key: "פה פנטטוני", sig: -1, prompt: "אילו צלילים לא מפה פנטטוני מז'ורי?", find: { out: ["F", "pentatonic"] }, meter: [4, 4], s: "q F4 G4 A4 C5 | Bb4 A4 G4 E4 | C4 D4 F4 G4 | w F4", bpm: 104, why: "סי♭ ומי, {4} ו־{7} של המז'ור." },
        { kind: "tap", key: "טונים שלמים מדו♯", prompt: "הסולם: דו♯, רה♯, פה, סול, לה, סי. מה לא שייך?", find: { out: ["Db", "wholeTone"] }, meter: [4, 4], s: "q F4 G4 A4 B4 | C5 B4 A4 G4 | F4 E4 D#4 C#4", bpm: 104, why: "דו ומי שייכים לסולם השני. שניהם יוצרים חצי טון." },
        { kind: "tap", key: "לה, היראג'ושי", prompt: "הסולם: לה, סי, דו, מי, פה. מה לא שייך?", find: { out: ["A", "hirajoshi"] }, meter: [4, 4], s: "q A4 B4 C5 E5 | F5 E5 D5 C5 | B4 G4 h A4", bpm: 96, why: "רה וסול. בלעדיהם נשמעים הרווחים הגדולים דו–מי ופה–לה." },
      ],
    },
    {
      id: "collection",
      title: "איזה סולם של טונים שלמים",
      instructions: "יש רק שניים: זה של דו וזה של דו♯. סמנו כל אקורד.",
      items: [
        { kind: "label", key: "שלושה קולות", prompt: "לאיזה סולם שייך כל אקורד?", ask: { given: ["דו", "דו♯", "דו", "דו♯", "דו♯", "דו"] }, palette: ["דו", "דו♯"], meter: [4, 4], s: "h D4+F#4+A#4 D#4+G4+B4 | E4+F#4+C5 F4+G4+C#5 | F4+A4+B4 G#4+A#4+E5", bpm: 72, why: "מספיק לבדוק צליל אחד: דו, רה, מי, פה♯, סול♯, לה♯ שייכים לסולם של דו." },
        { kind: "label", key: "שני קולות", prompt: "גם שני צלילים מספיקים.", ask: { given: ["דו", N, "דו♯", N, "דו♯", N, "דו", N] }, palette: ["דו", "דו♯"], meter: [4, 4], s: "h C4+E4 D4+F#4 | F4+A4 G4+B4 | A4+C#5 G4+B4 | A#4+D5 G#4+C5", bpm: 80, why: "כל עוד אין חצי טון, נשארים באותו סולם." },
      ],
    },
    {
      id: "build",
      title: "לבנות על המקלדת",
      instructions: "הקלידים האפורים כבר מוחזקים.",
      items: [
        { kind: "keys", key: "פנטטוני", prompt: "הוסיפו שני צלילים מתוך סול פנטטוני מז'ורי, כך שלא תהיה באקורד שום טרצה מעל הבס.", given: "A3", range: ["A3", "A5"], want: [{ rule: "scale", tonic: "G", scale: "pentatonic" }, { rule: "count", n: 3 }, { rule: "chords", are: ["fourths"] }], model: "A3 D4 G4", why: "לה–רה–סול: שתי קוורטות. האקורד הטבעי ביותר בפנטטוני." },
        { kind: "keys", key: "טונים שלמים", prompt: "הוסיפו שלושה צלילים מאותו סולם של טונים שלמים.", given: "C4", range: ["C4", "C6"], want: [{ rule: "scale", tonic: "C", scale: "wholeTone" }, { rule: "count", n: 4 }], model: "C4 E4 F#4 A#4", why: "למשל דו–מי–פה♯–לה♯, ספטאקורד דומיננטי עם קווינטה מוקטנת." },
        { kind: "keys", key: "הקסטוני סימטרי", prompt: "הסולם: דו, רה♭, מי, פה, סול♯, לה. בנו מתוכו משולש מז'ורי שלא מכיל את דו.", range: ["C4", "C6"], want: [{ rule: "scale", tonic: "C", scale: "hexaSymmetric" }, { rule: "chords", are: ["M"] }, { rule: "has", notes: "A E" }], model: "A4 C#5 E5", why: "לה–דו♯–מי. האחרים הם פה–לה–דו ורה♭–פה–לה♭." },
      ],
    },
    {
      id: "write",
      title: "לכתוב בסולם קצר",
      instructions: "כתבו את הקו החסר לפי ההוראות.",
      items: [
        { kind: "write", key: "מי פנטטוני מינורי", prompt: "כתבו מנגינה מעל הבורדון. חמשת הצלילים נשמעים, והסיום על מי.", open: ["s"], hints: { s: [0] }, meter: [4, 4], s: "q B4 D5 E5 D5 | B4 A4 h G4 | q B4 A4 G4 D4 | w E4", b: "w E3+B3 | E3+B3 | E3+B3 | E3+B3", bpm: 100, want: [{ rule: "scale", tonic: "E", scale: "minorPentatonic" }, { rule: "all", tonic: "E", scale: "minorPentatonic" }, { rule: "close", notes: "E", voices: ["s"] }, { rule: "leap", max: 7, voices: ["s"] }], why: "מי–סול–לה–סי–רה, בלי פה♯ ובלי דו." },
        { kind: "write", key: "טונים שלמים", prompt: "כתבו את הבס. הוא נשאר בסולם של דו, ותמיד זז הפוך מהקול העליון.", open: ["b"], hints: { b: [0] }, meter: [4, 4], s: "q E4+G#4 F#4+A#4 h G#4+C5 | q A#4+D5 G#4+C5 h F#4+A#4 | w E4+G#4", b: "q C4 A#3 h G#3 | q F#3 G#3 h A#3 | w C4", bpm: 72, want: [{ rule: "scale", tonic: "C", scale: "wholeTone" }, { rule: "contrary" }], why: "התנועה הנגדית היא שמחליפה את הצבעים." },
        { kind: "write", key: "להלביש", prompt: "המנגינה מרה פנטטוני. כתבו את הבס: מתחת לכל צליל שורש או טרצה, כך שיתקבל משולש שלם עם הקול האמצעי.", open: ["b"], meter: [4, 4], s: "h F#4 E4 | D4 B4 | w A4", a: "h Bb3+C#4 G3+B3 | F3+Bb3 E4+G#4 | w D4+F#4", b: "h F#3 E3 | Bb2 E3 | w D3", bpm: 66, want: [{ rule: "chords", are: ["Mm"] }], why: "פה♯ מז'ור, מי מינור, סי♭ מז'ור, מי מז'ור, רה מז'ור." },
      ],
    },
    {
      id: "hunt",
      title: "מי שבר את הסולם",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "סי♭ פנטטוני", sig: -2, prompt: "המנגינה הייתה אמורה להישאר בסי♭ פנטטוני מז'ורי ולהיסגר בבית.", want: [{ rule: "scale", tonic: "Bb", scale: "pentatonic" }, { rule: "close", notes: "Bb" }], plant: "scale", meter: [4, 4], s: "q D5 C5 Bb4 G4 | F4 G4 h Bb4 | q C5 Eb5 D5 C5 | w Bb4", bpm: 104, fix: { s: "q D5 C5 Bb4 G4 | F4 G4 h Bb4 | q C5 F5 D5 C5 | w Bb4" }, why: "מי♭ הוא {4} של המז'ור. בפנטטוני קופצים מעליו." },
        { kind: "hunt", key: "סול פנטטוני", sig: 1, prompt: "המנגינה הייתה אמורה להישאר בסול פנטטוני מז'ורי ולהיסגר בבית.", want: [{ rule: "scale", tonic: "G", scale: "pentatonic" }, { rule: "close", notes: "G" }], plant: "close", meter: [4, 4], s: "q D5 E5 D5 B4 | A4 B4 h G4 | q A4 B4 D5 A4 | w E4", bpm: 104, fix: { s: "q D5 E5 D5 B4 | A4 B4 h G4 | q A4 B4 D5 A4 | w G4" }, why: "מי הוא הבית של הפנטטוני המינורי עם אותם צלילים. סיום אחד מחליף הכול." },
        { kind: "hunt", key: "דו♯, טונים שלמים", prompt: "כל האקורדים היו אמורים להישאר בסולם של דו♯ ולהיסגר בו.", want: [{ rule: "scale", tonic: "Db", scale: "wholeTone" }, { rule: "close", notes: "Db F A" }], plant: null, meter: [4, 4], s: "h F4+A4+Db5 G4+B4+Eb5 | A4+B4+Eb5 G4+B4+Db5 | w F4+A4+Db5", bpm: 72, why: "גם הצירופים שאינם משולשים שייכים לסולם." },
      ],
    },
    {
      id: "quiz",
      title: "מה הצעד הבא",
      instructions: "נגנו, הסתכלו בתווים וענו.",
      items: [
        { kind: "quiz", key: "איפה הבית", prompt: "איפה הבית של הקטע?", music: { meter: [4, 4], s: "q F#4 G#4 A#4 C#5 | D#5 C#5 h A#4 | q G#4 F#4 h D#4", b: "w D#3+A#3 | D#3+A#3 | D#3+A#3", bpm: 96 }, options: ["רה♯", "פה♯", "אין בית"], answer: 0, is: [{ rule: "scale", tonic: "D#", scale: "minorPentatonic" }], why: "הקלידים השחורים שייכים גם לפה♯ מז'ורי. הבס והסיום בוחרים ברה♯." },
        { kind: "quiz", key: "חידוש", prompt: "באיזה אקורד נכנסים צלילים מהסולם השני?", music: { meter: [4, 4], s: "h E4+G#4+C5 D4+F#4+A#4 | F#4+A#4+C5 F4+G4+B4 | w E4+G#4+C5", words: ["1", "2", "3", "4", "5"], bpm: 72 }, options: ["2", "3", "4"], answer: 2, is: [{ rule: "scale", tonic: "Db", scale: "wholeTone", cols: [3] }], why: "פה, סול וסי. זה הרגע היחיד שבו יש חצי טון בין אקורד לאקורד." },
        { kind: "quiz", key: "איפה הכרומטיקה", prompt: "איפה הכרומטיקה בקטע?", music: { meter: [4, 4], s: "h D5 C5 | B4 A4 | w G4", a: "h A4+F4 G#4+Eb4 | G4+D4 F#4+C#4 | w D4+B3", b: "h D3 Ab2 | G2 F#2 | w G2", bpm: 66 }, options: ["בהרמוניה, לא במנגינה", "במנגינה, לא בהרמוניה", "בשתיהן"], answer: 0, is: [{ rule: "scale", tonic: "G", scale: "ionian", voices: ["s"] }], why: "המנגינה יורדת בצלילי סול מז'ור. למטה עוברים בלה♭ ובפה♯." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו פרלוד קצר שמתחיל על הקלידים השחורים ומסתיים על הלבנים.",
          steps: [
            "ארבע תיבות פנטטוניות על השחורים, עם דוושה.",
            "ארבע תיבות של טונים שלמים, בתנועה נגדית.",
            "קו כרומטי אחד שמחבר לדו.",
            "ארבע תיבות פנטטוניות על דו, הד של הפתיחה.",
          ],
        },
      ],
    },
  ],
};
