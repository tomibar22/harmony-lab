import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const CELL = ["2", "3", "5", "8"];

export const BB07: TcWorkbook = {
  unit: 7,
  title: "תאים של 2, 3, 5 ו־8",
  lede: "לספור חצאי טונים, ולבנות מהם.",
  exercises: [
    {
      id: "ear",
      title: "איזו לבנה?",
      instructions: "כל מנגינה בנויה ממרווח אחד שחוזר.",
      items: [
        { kind: "ear", prompt: "איזה מרווח שמעתם?", meter: [4, 4], s: "q A4 D5 A4 E4 | A4 D5 h A4", bpm: 100, options: CELL, answer: 2, is: [{ rule: "moves", semis: [5] }], why: "קוורטה זכה למעלה וקוורטה זכה למטה." },
        { kind: "ear", prompt: "איזה מרווח שמעתם?", meter: [4, 4], s: "q G4 Bb4 C#5 Bb4 | G4 E4 h G4", bpm: 100, options: CELL, answer: 1, is: [{ rule: "moves", semis: [3] }], why: "טרצות קטנות. ברצף הן נותנות אקורד מוקטן." },
        { kind: "ear", prompt: "והפעם שני קולות. באיזה מרחק הם זזים?", meter: [4, 4], s: "q D4+Bb4 F4+Db5 G4+Eb5 A4+F5 | G4+Eb5 F4+Db5 h D4+Bb4", bpm: 88, options: CELL, answer: 3, is: [{ rule: "apart", semis: 8 }], why: "סקסטות קטנות לאורך כל הדרך." },
      ],
    },
    {
      id: "label",
      title: "כמה חצאי טונים?",
      instructions: "הקישו על צליל ובחרו כמה חצאי טונים יש מהצליל שלפניו.",
      items: [
        { kind: "label", key: "קרובים", prompt: "רק 2, 3 ו־5.", ask: "step", palette: CELL, meter: [4, 4], s: "q G4 A4 C5 G4 | F4 D4 E4 G4 | h D4 G4", bpm: 92, why: "2, 3, 5, 2, 3, 2, 3, 5, 5. כל הצלילים לבנים, ובכל זאת המנגינה בנויה רק מהתאים." },
        { kind: "label", key: "עם קפיצות", prompt: "כאן מופיע גם 8.", ask: "step", palette: CELL, meter: [4, 4], s: "q E4 C5 A4 F#4 | G#4 E5 B4 D5 | C5 E4 h A4", bpm: 84, why: "8, 3, 3, 2, 8, 5, 3, 2, 8, 5." },
      ],
    },
    {
      id: "tap",
      title: "מי לא מהמשפחה?",
      instructions: "הקישו על כל צליל שהגיעו אליו במרווח המבוקש, למעלה או למטה.",
      items: [
        { kind: "tap", key: "טרצה גדולה", prompt: "חפשו צעדים של 4.", find: { step: [4] }, meter: [4, 4], s: "q D4 F4 A4 C5 | B4 G4 E4 F#4 | A#4 B4 h E5", bpm: 92, why: "מפה ללה, מסי לסול, ומפה♯ ללה♯. שלוש טרצות גדולות." },
        { kind: "tap", key: "קווינטה וסקסטה", prompt: "חפשו צעדים של 7 או של 9.", find: { step: [7, 9] }, meter: [4, 4], s: "q C4 G4 Bb4 F4 | D5 C5 Eb5 G#4 | A4 D4 h B4", bpm: 92, why: "דו–סול, מי♭–סול♯ ולה–רה הם קווינטות, שתיים מהן בירידה. פה–רה ורה–סי הם סקסטות גדולות." },
      ],
    },
    {
      id: "keys",
      title: "להשלים ערימה",
      instructions: "הצליל האפור הוא התחתון. הוסיפו צלילים מעליו לפי המרחקים, מלמטה למעלה.",
      items: [
        { kind: "keys", key: "2+3+2", prompt: "מצאו שלושה צלילים מעל דו.", given: "C4", range: ["C4", "E5"], want: [{ rule: "stack", semis: [2, 3, 2] }], model: "C4 D4 F4 G4", why: "דו, רה, פה, סול. המסגרת היא קווינטה, והערימה סימטרית." },
        { kind: "keys", key: "5+3", prompt: "שני צלילים מעל מי.", given: "E4", range: ["C4", "E5"], want: [{ rule: "stack", semis: [5, 3] }], model: "E4 A4 C5", why: "לה מינור, עם מי בבס." },
        { kind: "keys", key: "3+5+3", prompt: "שלושה צלילים מעל פה♯.", given: "F#4", range: ["F4", "A5"], want: [{ rule: "stack", semis: [3, 5, 3] }], model: "F#4 A4 D5 F5", why: "רה מז׳ור ורה מינור באותו אקורד. עליו כל היחידה הבאה." },
      ],
    },
    {
      id: "write",
      title: "קול צמוד",
      instructions: "כתבו את הקול החסר.",
      items: [
        { kind: "write", key: "טרצה קטנה", prompt: "כתבו קול עליון, תמיד 3 חצאי טונים מעל הקול הנתון.", open: ["s"], hints: { s: [0] }, clefs: ["treble", "treble"], meter: [4, 4], s: "q F4 G4 Bb4 C5 | D5 C5 h G4", b: "q D4 E4 G4 A4 | B4 A4 h E4", bpm: 88, want: [{ rule: "apart", semis: 3 }], why: "כל זוג הוא טרצה קטנה, גם כשהסולם היה מבקש גדולה." },
        { kind: "write", key: "תאים", prompt: "השלימו מנגינה מצעדים של 2, 3 ו־5 בלבד, שמסתיימת בלה.", open: ["s"], hints: { s: [0, 1, 6] }, meter: [4, 4], s: "q A4 C5 G4 A4 | E4 G4 h A4", b: "w A2+E3 | A2+E3", bpm: 92, want: [{ rule: "moves", semis: [2, 3, 5], voices: ["s"] }, { rule: "scale", tonic: "A", scale: "minorPentatonic", voices: ["s"] }], why: "בסולם הפנטטוני אפשר להגיע כמעט לכל שכן באחד משלושת הצעדים האלה." },
      ],
    },
    {
      id: "hunt",
      title: "לבנה זרה",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "מנגינה", prompt: "התוכנית: רק צעדים של 2, 3, 5 ו־8.", want: [{ rule: "moves", semis: [2, 3, 5, 8] }], plant: "moves", meter: [4, 4], s: "q B3 E4 D4 F4 | C5 Bb4 G4 A4 | E4 F#4 h E4", bpm: 92, fix: { s: "q B3 E4 D4 F4 | Bb4 C5 G4 A4 | E4 F#4 h E4" }, why: "מפה לדו יש 7 חצאי טונים. סי♭ היה נותן קוורטה." },
        { kind: "hunt", key: "הכפלה", prompt: "התוכנית: קוורטות זכות מקבילות.", want: [{ rule: "apart", semis: 5 }], plant: "apart", meter: [4, 4], s: "q G4+C5 A4+D5 C5+F5 B4+F5 | A4+D5 E4+A4 h G4+C5", bpm: 88, fix: { s: "q G4+C5 A4+D5 C5+F5 B4+E5 | A4+D5 E4+A4 h G4+C5" }, why: "סי ופה הם טריטון, 6 חצאי טונים." },
        { kind: "hunt", key: "ערימות", prompt: "התוכנית: כל אקורד הוא 3+5, מלמטה למעלה.", want: [{ rule: "stack", semis: [3, 5] }], plant: null, s: "h A3+C4+F4 B3+D4+G4 D4+F4+Bb4 C#4+E4+A4 A3+C4+F4", bpm: 72, why: "כולם משולשים מז׳וריים בהיפוך ראשון, ולכן כולם 3+5." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו קטע קצר שכל המרווחים בו, במנגינה ובאקורדים, באים מהסדרה.",
          steps: [
            "בחרו ערימה אחת בת ארבעה צלילים מהמעבדה. היא האקורד היחיד שלכם.",
            "כתבו מנגינה מהצלילים שלה, ואחר כך הרחיבו אותה בצעדים של 2 ו־3.",
            "הכפילו משפט אחד בקוורטות או בטרצות קטנות.",
            "לקראת הסוף הכניסו טרצה גדולה אחת. מה היא עושה לאוויר?",
          ],
        },
      ],
    },
  ],
};
