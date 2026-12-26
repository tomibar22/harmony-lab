import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const SIDE = ["סגור", "פתוח"];

export const BB18: TcWorkbook = {
  unit: 18,
  title: "סינתזה",
  lede: "כל הכלים, על שולחן אחד.",
  exercises: [
    {
      id: "ear",
      title: "איזה עולם?",
      instructions: "הקשיבו לצלילים, לאקורד ולמשקל יחד.",
      items: [
        { kind: "ear", prompt: "סגור או פתוח?", meter: [3, 4], s: "e A4 C5 Bb4 C#5 q C5 | h G4 q Bb4 | h. A4", b: "h. C#3+E3+A3+C4 | C#3+E3+A3+C4 | C#3+E3+A3+C4", bpm: 92, options: SIDE, answer: 0, is: [{ rule: "scale", tonic: "A", scale: "octatonic" }], why: "מודל 1:2 מלה, אקורד גמא, שלוש פעמות וסיום חזק." },
        { kind: "ear", prompt: "סגור או פתוח?", meter: [2, 4], s: "e D5 B4 C#5 D5 | q E5 D5 | A4 G4", b: "h G2+D3+B3 | G2+D3+B3 | G2+D3+B3", bpm: 104, options: SIDE, answer: 1, is: [{ rule: "scale", tonic: "G", scale: "overtone" }], why: "הסולם האקוסטי על סול, משולש מז׳ורי, שתי פעמות וסיום חלש." },
        { kind: "ear", prompt: "שתי תיבות. מה התחלף בשנייה?", meter: [4, 4], s: "q C5 E5 C5 G4 | C5 E5 C5 G4", b: "w E3+G3+Eb4 | C3+G3+Bb3", bpm: 88, options: ["האקורד", "המנגינה", "המשקל"], answer: 0, is: [{ rule: "top", notes: "C E C G C E C G" }], why: "אותה מנגינה. קודם אקורד גמא על דו, ואחריו אקורד מהצלילים העיליים." },
      ],
    },
    {
      id: "label",
      title: "מפה♯ אל דו",
      instructions: "הבית הוא דו. לכל אקורד בחרו תפקיד: T לטוניקה, S לסובדומיננטה, D לדומיננטה.",
      items: [
        { kind: "label", key: "שישה אקורדים", prompt: "חפשו לכל שורש את הציר שלו.", ask: { fn: "C" }, palette: ["T", "S", "D"], meter: [4, 4], s: "h F#4+A#4+C#5 E4+G#4+B4 | A4+C#5+E5 F#4+A4+D5 | F4+Ab4+Db5 E4+G4+C5", b: "h F#2 E2 | A2 D3 | Db3 C3", bpm: 66, why: "פה♯, לה ודו על ציר הטוניקה. מי ורה♭ על ציר הדומיננטה. רה על ציר הסובדומיננטה." },
      ],
    },
    {
      id: "tap",
      title: "לסמן",
      instructions: "הקישו על כל המקומות שמתאימים.",
      items: [
        { kind: "tap", key: "אורחים", prompt: "המנגינה במודל 1:2 מפה♯. אילו צלילים באו מהעולם השני?", find: { out: ["F#", "octatonic"] }, meter: [4, 4], s: "q F#4 A4 G4 Bb4 | C5 D5 C5 Eb5 | E5 B4 C5 F#4", bpm: 92, why: "רה וסי. כל השאר: פה♯, סול, לה, סי♭, דו, מי♭, מי." },
        { kind: "tap", key: "אקורדים אקוסטיים", prompt: "איפה נשמע אקורד אקוסטי?", find: { is: "acoustic" }, meter: [4, 4], s: "h F4+A4+C#5 G4+Bb4 | Db4+F4+A4 B4+D5+G5", b: "h G2+D3+B3 B2+D3 | Eb2+Bb2+G3 G2+D3", bpm: 60, why: "על סול ועל מי♭. השני הוא גמא על סול, והאחרון משולש פשוט." },
      ],
    },
    {
      id: "keys",
      title: "שני קצוות",
      instructions: "הצלילים האפורים נתונים.",
      items: [
        { kind: "keys", key: "ציר", prompt: "בנו מסי את ארבעת הקטבים של הציר שלו, מלמטה למעלה.", given: "B3", range: ["A3", "C5"], want: [{ rule: "stack", semis: [3, 3, 3] }], model: "B3 D4 F4 G#4", why: "סי, רה, פה, סול♯. ארבע נקודות במרחקים שווים." },
        { kind: "keys", key: "אקוסטי", prompt: "מי♭, סי♭ וסול נתונים. הוסיפו את הספטימה הקטנה, הנונה והקוורטה המוגדלת, כדי לקבל אקורד אקוסטי מלא.", given: "Eb3 Bb3 G4", range: ["D3", "B5"], flats: true, want: [{ rule: "scale", tonic: "Eb", scale: "overtone" }, { rule: "has", notes: "Db F A" }, { rule: "count", n: 6 }], model: "Eb3 Bb3 G4 Db5 F5 A5", why: "רה♭, פה ולה. הצלילים העיליים 7, 9 ו־11." },
      ],
    },
    {
      id: "write",
      title: "לעבור",
      instructions: "כתבו את הצלילים החסרים.",
      items: [
        { kind: "write", key: "מהחושך אל האור", prompt: "שתי תיבות סגורות על לה נתונות. כתבו שתי תיבות בסולם האקוסטי על מי♭, בקפיצות של עד 4, בלי צליל שחוזר מיד, ועם פה לפחות פעם אחת.", open: ["s"], hints: { s: [0, 1, 2, 3, 4, 5, 12] }, meter: [3, 4], s: "q A4 Bb4 G4 | Bb4 C5 Db5 | C5 Db5 F5 | G5 F5 Db5 | h. Eb5", b: "h. A2+E3 | A2+E3 | Eb3+Bb3 | Eb3+Bb3 | Eb2+Bb2", bpm: 96, want: [{ rule: "scale", tonic: "Eb", scale: "overtone", voices: ["s"], cols: [6, 7, 8, 9, 10, 11, 12] }, { rule: "leap", max: 4, voices: ["s"] }, { rule: "still", voices: ["s"] }, { rule: "has", notes: "F", voices: ["s"], cols: [6, 7, 8, 9, 10, 11] }], why: "פה לא היה במודל של לה, ולכן הוא מסמן את הדלת. לה ומי♭ הם קטבים, והבית לא באמת השתנה." },
        { kind: "write", key: "בס של שישה צעדים", prompt: "הבס יורד מפה♯ אל דו בצעדים שווים. התפקידים באים לפי הסדר: טוניקה, סובדומיננטה, דומיננטה, וחוזר חלילה.", open: ["b"], hints: { b: [0] }, meter: [4, 4], s: "h C#5 C5 | B4 Bb4 | A4 Ab4 | w G4", b: "h F#3 F3 | E3 Eb3 | D3 Db3 | w C3", bpm: 69, want: [{ rule: "fn", tonic: "C", are: ["T", "S", "D", "T", "S", "D", "T"], voices: ["b"] }, { rule: "moves", semis: [1], voices: ["b"] }], why: "כל חצי טון למטה הוא הציר הבא בתור. אחרי שישה צעדים מגיעים לקוטב הנגדי, שוב טוניקה." },
      ],
    },
    {
      id: "hunt",
      title: "בדיקה אחרונה",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "מודל", prompt: "התוכנית: רק צלילים של מודל 1:2 מדו.", want: [{ rule: "scale", tonic: "C", scale: "octatonic" }], plant: "scale", meter: [3, 4], s: "e C5 Eb5 Db5 E5 q Eb5 | F#5 G5 A5 | Bb5 G5 F5 | h. E5", bpm: 100, fix: { s: "e C5 Eb5 Db5 E5 q Eb5 | F#5 G5 A5 | Bb5 G5 F#5 | h. E5" }, why: "פה לא שייך למודל. פה♯ כן, והוא הקוטב הנגדי של דו." },
        { kind: "hunt", key: "ציר אחד", prompt: "התוכנית: הבית הוא סול, וכל האקורדים על ציר הטוניקה שלו.", want: [{ rule: "fn", tonic: "G", are: ["T", "T", "T", "T", "T"] }], plant: "fn", meter: [4, 4], s: "h G4+B4+D5 G#4+B4+E5 | F4+Bb4+D5 E4+G4+C5 | w G4+B4+D5", b: "h G2 E2 | Bb2 C3 | w G2", bpm: 69, fix: { s: "h G4+B4+D5 G#4+B4+E5 | F4+Bb4+D5 F4+G#4+C#5 | w G4+B4+D5", b: "h G2 E2 | Bb2 C#3 | w G2" }, why: "דו שייך לסובדומיננטה. דו♯ הוא הקוטב הנגדי של סול." },
        { kind: "hunt", key: "חתך", prompt: "התוכנית: 13 רבעים בסולם האקוסטי על דו, והשיא אחרי החלק הארוך.", want: [{ rule: "golden", sign: "+", within: 0.5 }, { rule: "scale", tonic: "C", scale: "overtone" }], plant: null, meters: [[5, 4], [3, 4], [5, 4]], s: "q C5 D5 E5 D5 E5 | F#5 E5 F#5 | G5 F#5 E5 D5 C5", bpm: 100, why: "סול בא אחרי 8 רבעים, ונשארים 5 איתו." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "מאותו עולם", prompt: "אותה מנגינה, שני אקורדים. באיזו גרסה המנגינה והאקורד באים מאותו עולם?", scores: [{ meter: [4, 4], s: "q D5 F5 Eb5 F#5 | w D5", b: "w D3+A3+C4+E4 | D3+A3+C4+E4", bpm: 80 }, { meter: [4, 4], s: "q D5 F5 Eb5 F#5 | w D5", b: "w F#3+A3+D4+F4 | F#3+A3+D4+F4", bpm: 80 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "scale", tonic: "D", scale: "octatonic" }], why: "אקורד גמא על רה, וכל הצלילים במודל 1:2 מרה. בראשונה מי בא מהעולם הפתוח." },
        { kind: "quiz", key: "הפוגה", prompt: "הפוגה ב״מוזיקה לכלי מיתר, כלי הקשה וצ׳לסטה״ מתחילה בלה, והשיא שלה על מי♭. מה הקשר ביניהם?", options: ["קטבים על ציר אחד", "דומיננטה וטוניקה", "שכנים בסולם"], answer: 0, why: "טריטון, חצי הדרך סביב מעגל הקווינטות. משם הפוגה חוזרת ללה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו יצירה קצרה לפסנתר, מהחושך אל האור.",
          steps: [
            "בחרו שני קטבים. מתחילים באחד ומסיימים בשני.",
            "קבעו אורך של 21 או 34 רבעים, וסמנו את חתך הזהב.",
            "לפני החתך: מודל 1:2, תיבות של שלוש, מנגינה שמסתובבת.",
            "אחרי החתך: סולם אקוסטי, תיבות של שתיים, מנגינה שהולכת.",
            "נגנו אותה למישהו בלי להסביר כלום. שאלו איפה משהו קרה.",
          ],
        },
      ],
    },
  ],
};
