import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const CHAIN = ["טונים", "טרצות קטנות", "קוורטות", "סקסטות קטנות"];

export const BB11: TcWorkbook = {
  unit: 11,
  title: "מרווחים שווים",
  lede: "אותו צעד, שוב ושוב.",
  exercises: [
    {
      id: "ear",
      title: "איזו שרשרת?",
      instructions: "כל דוגמה חוזרת על מרווח אחד.",
      items: [
        { kind: "ear", prompt: "באיזה צעד עולים?", meter: [4, 4], s: "q E4 F#4 G#4 A#4 | C5 D5 h E5", bpm: 104, options: CHAIN, answer: 0, is: [{ rule: "moves", semis: [2] }], why: "טונים שלמים, ממי עד מי." },
        { kind: "ear", prompt: "באיזה צעד עולים?", meter: [4, 4], s: "q B3 E4 A4 D5 | w B3+E4+A4+D5", bpm: 92, options: CHAIN, answer: 2, is: [{ rule: "stack", semis: [5, 5, 5], cols: [4] }], why: "סי, מי, לה, רה." },
        { kind: "ear", prompt: "באיזה צעד עולים?", meter: [4, 4], s: "q F4 Db5 A5 Db5 | w F4+Db5+A5", bpm: 92, options: CHAIN, answer: 3, is: [{ rule: "stack", semis: [8, 8], cols: [4] }], why: "פה, רה♭, לה. משולש מוגדל פרוש." },
      ],
    },
    {
      id: "label",
      title: "מאיזו צורה?",
      instructions: "הקישו על אקורד ובחרו מאיזו שרשרת הוא בנוי.",
      items: [
        { kind: "label", key: "אקורדים", prompt: "אם יש חצי מהטונים השלמים ועוד צליל, זה כבר לא משולש מוגדל.", ask: { given: ["קוורטות", "מוגדל", "מוקטן", "קוורטות", "טונים", "מוקטן", "מוגדל"] }, palette: ["טונים", "מוקטן", "קוורטות", "מוגדל"], s: "h C#4+F#4+B4 D4+F#4+A#4 F4+Ab4+B4+D5 Eb4+Ab4+Db5 C4+D4+F#4+G#4 E4+G4+Bb4+Db5 F4+A4+C#5", bpm: 66, why: "ספרו חצאי טונים בין שכנים: 5, 4, 3, 5, מעורב, 3, 4." },
      ],
    },
    {
      id: "tap",
      title: "מה לא שייך?",
      instructions: "הקישו לפי ההוראה.",
      items: [
        { kind: "tap", key: "טונים שלמים", prompt: "הקישו על צלילים שמחוץ לסולם הטונים השלמים על דו.", find: { out: ["C", "wholeTone"] }, meter: [4, 4], s: "q C5 D5 E5 F5 | F#5 E5 D5 B4 | A#4 G4 h G#4", bpm: 96, why: "פה, סי וסול. כל השלושה שייכים לסולם השני." },
        { kind: "tap", key: "מגדלים", prompt: "הקישו על כל אקורד שבנוי רק מקוורטות זכות.", find: { is: "P4" }, meter: [4, 4], s: "h C4+F4+Bb4 C4+E4+G4 | E4+A4+D5 D4+F#4+B4 | F4+Bb4+Eb5 G4+C5+F5", bpm: 72, why: "הראשון, השלישי והשניים האחרונים. השאר הם משולשים." },
      ],
    },
    {
      id: "keys",
      title: "לבנות צורה",
      instructions: "הצליל האפור הוא הראשון. המשיכו ממנו למעלה.",
      items: [
        { kind: "keys", key: "קוורטות", prompt: "מגדל של ארבעה צלילים בקוורטות זכות.", given: "A3", range: ["A3", "E5"], want: [{ rule: "stack", semis: [5, 5, 5] }], model: "A3 D4 G4 C5", why: "לה, רה, סול, דו." },
        { kind: "keys", key: "טונים", prompt: "כל סולם הטונים השלמים.", given: "Eb4", range: ["D4", "E5"], flats: true, want: [{ rule: "all", tonic: "Eb", scale: "wholeTone" }, { rule: "count", n: 6 }], model: "Eb4 F4 G4 A4 B4 Db5", why: "מי♭, פה, סול, לה, סי, רה♭." },
        { kind: "keys", key: "מוגדל", prompt: "משולש מוגדל צפוף.", given: "F#4", range: ["F4", "F5"], want: [{ rule: "stack", semis: [4, 4] }], model: "F#4 A#4 D5", why: "פה♯, לה♯, רה." },
      ],
    },
    {
      id: "write",
      title: "למלא",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "קול אמצעי", prompt: "כתבו את הקול האמצעי, כך שכל אקורד יהיה שתי קוורטות זכות.", open: ["a"], hints: { a: [0] }, clefs: ["treble", "treble"], meter: [4, 4], s: "q G4 Bb4 C5 Bb4 | A4 G4 h G4", a: "q D4 F4 G4 F4 | E4 D4 h D4", b: "q A3 C4 D4 C4 | B3 A3 h A3", bpm: 84, want: [{ rule: "chords", are: ["PP"] }], why: "הקול האמצעי נמצא תמיד קוורטה מתחת לעליון." },
        { kind: "write", key: "גשר", prompt: "מתחו גשר של טונים שלמים מסול לסול.", open: ["s"], hints: { s: [0, 6] }, meter: [4, 4], s: "q G4 A4 B4 C#5 | D#5 F5 h G5", b: "w G2+B2+D#3 | G2+B2+D#3", bpm: 96, want: [{ rule: "moves", semis: [2], voices: ["s"] }], why: "סול, לה, סי, דו♯, רה♯, פה, סול. שישה צעדים שווים." },
      ],
    },
    {
      id: "hunt",
      title: "צעד לא שווה",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "טונים", prompt: "התוכנית: סולם הטונים השלמים על רה.", want: [{ rule: "scale", tonic: "D", scale: "wholeTone" }], plant: "scale", meter: [4, 4], s: "q D4 E4 F#4 G#4 | A4 C5 D5 E5 | h D5 D5", bpm: 100, fix: { s: "q D4 E4 F#4 G#4 | A#4 C5 D5 E5 | h D5 D5" }, why: "מסול♯ ללה יש חצי טון. היה צריך לה♯." },
        { kind: "hunt", key: "מגדל", prompt: "התוכנית: כל אקורד הוא 5+5.", want: [{ rule: "stack", semis: [5, 5] }], plant: "stack", meter: [4, 4], s: "h B3+E4+A4 D4+G4+C5 | E4+A4+D5 F#4+B4+E5 | w G4+C5+F#5", bpm: 80, fix: { s: "h B3+E4+A4 D4+G4+C5 | E4+A4+D5 F#4+B4+E5 | w G4+C5+F5" }, why: "מדו עד פה♯ יש 6 חצאי טונים, טריטון." },
        { kind: "hunt", key: "מוגדלים", prompt: "התוכנית: רק משולשים מוגדלים.", want: [{ rule: "chords", are: ["A"] }], plant: null, meter: [4, 4], s: "h C4+E4+G#4 D4+F#4+A#4 | Eb4+G4+B4 E4+G#4+C5 | w F4+A4+C#5", bpm: 80, why: "הרביעי הוא הראשון בהיפוך, אותם שלושה צלילים." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "ענו, ואחר כך בדקו בפסנתר.",
      items: [
        { kind: "quiz", key: "שיא", prompt: "שתי תיבות ואחריהן אותו אקורד. באיזו גרסה הקרקע נעלמת לפני הסוף?", scores: [{ meter: [4, 4], s: "q D4 E4 F#4 G#4 | A#4 C5 D5 E5 | w F#5", b: "w D3+F#3+A#3 | D3+F#3+A#3 | B2+F#3+D#4", bpm: 104 }, { meter: [4, 4], s: "q C#4 D#4 E4 F#4 | G#4 A#4 C#5 D#5 | w F#5", b: "w F#2+C#3+A#3 | F#2+C#3+A#3 | B2+F#3+D#4", bpm: 104 }], options: ["הראשונה", "השנייה"], answer: 0, is: [{ rule: "scale", tonic: "D", scale: "wholeTone", cols: [0, 1, 2, 3, 4, 5, 6, 7] }], why: "בראשונה טונים שלמים. בשנייה דומיננטה רגילה, שמצביעה על סי מהרגע הראשון." },
        { kind: "quiz", key: "גורם משותף", prompt: "חמש קוורטות זכות ברצף מדו: דו, פה, סי♭, מי♭, לה♭. איזה סולם מתקבל אם מסדרים אותן?", options: ["פנטטוני", "טונים שלמים", "מודל 1:3"], answer: 0, why: "דו, מי♭, פה, לה♭, סי♭. אלה צלילי הפנטטוני המינורי על פה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו מעבר: תחנה, המסה, ונחיתה.",
          steps: [
            "פתחו בשתי תיבות של מנגינה בסולם ברור.",
            "המשיכו בתיבה אחת או שתיים של צעדים שווים, 2 או 3, שעולים.",
            "נחתו על אקורד מז׳ורי שלא ציפו לו.",
            "נסו את אותה נחיתה בלי ההמסה. כמה ממנה נשאר?",
          ],
        },
      ],
    },
  ],
};
