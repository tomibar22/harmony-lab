import type { TcWorkbook } from "../../twentieth/workbook/tasks";

const N = null;
const END = ["חזק", "חלש"];

export const BB17: TcWorkbook = {
  unit: 17,
  title: "זוגי ואי־זוגי",
  lede: "להסתובב, ללכת, ולדעת איפה נוחתים.",
  exercises: [
    {
      id: "ear",
      title: "לספור באוזן",
      instructions: "אפשר לנוע עם המוזיקה.",
      items: [
        { kind: "ear", prompt: "זוגי או אי־זוגי?", meter: [3, 4], s: "q G4 e Bb4 C5 q D5 | C5 Bb4 C5 | D5 e F5 D5 q C5 | h. G4", b: "h. G2+D3 | F2+C3 | G2+D3 | G2+D3", accents: [0, 4, 7, 11], bpm: 120, options: ["זוגי", "אי־זוגי"], answer: 1, is: [{ rule: "scale", tonic: "G", scale: "minorPentatonic" }], why: "שלוש פעמות בכל תיבה." },
        { kind: "ear", prompt: "איך מסתיימת המנגינה?", meter: [4, 4], s: "q E4 F#4 G4 A4 | B4 A4 G4 F#4 | h G4 q F#4 E4", b: "w E3+B3 | E3+B3 | E3+B3", accents: [0, 4, 8], bpm: 108, options: ["סיום חזק", "סיום חלש"], answer: 1, is: [{ rule: "scale", tonic: "E", scale: "aeolian" }], why: "הצליל האחרון, מי, נופל על הפעמה הרביעית." },
        { kind: "ear", prompt: "ואיך מתחלפות התיבות כאן?", meters: [[3, 4], [2, 4], [3, 4], [2, 4]], s: "q D5 E5 F5 | E5 D5 | D5 E5 F5 | h D5", b: "h. D3+A3 | h D3+A3 | h. D3+A3 | h D3+A3", accents: [0, 3, 5, 8], bpm: 104, options: ["שלוש, שתיים, שלוש, שתיים", "שתיים, שלוש, שתיים, שלוש", "כולן שוות"], answer: 0, is: [{ rule: "scale", tonic: "D", scale: "aeolian" }], why: "הבס משנה את אורכו: ארוך, קצר, ארוך, קצר." },
      ],
    },
    {
      id: "label",
      title: "איפה נוחתים?",
      instructions: "לכל צליל אחרון במשפט בחרו: פעמה חזקה או חלשה.",
      items: [
        { kind: "label", key: "ארבעה משפטים", prompt: "הסוגריים מסמנים את המשפטים. במשקל של ארבע, הפעמות 1 ו־3 חזקות, ו־2 ו־4 חלשות.", ask: { given: [N, N, "חזק", N, N, N, "חלש", N, N, N, N, "חזק", N, N, N, N, N, "חלש"] }, palette: END, brackets: [{ from: 0, to: 2, text: "1" }, { from: 3, to: 6, text: "2" }, { from: 7, to: 11, text: "3" }, { from: 12, to: 17, text: "4" }], meter: [4, 4], s: "q D5 E5 h A4 | q B4 D5 E5 D5 | B4 A4 G4 E4 | w G4 | q A4 B4 D5 E5 | h. D5 q B4", bpm: 100, why: "המשפטים הראשון והשלישי נוחתים. השני והרביעי נגמרים על הפעמה האחרונה של התיבה, ומשאירים פתח." },
      ],
    },
    {
      id: "tap",
      title: "הפעמה הראשונה",
      instructions: "הקישו על כל המקומות שמתאימים.",
      items: [
        { kind: "tap", key: "הנושא חוזר", prompt: "ארבעה צלילים פותחים את הנושא: מי, רה, סי, רה. הקישו על כל צליל שבו הנושא מתחיל, גם כשהמשקל שונה.", find: { cols: [0, 12] }, meters: [[2, 4], [2, 4], [2, 4], [3, 4], [3, 4], [3, 4]], s: "e E5 D5 B4 D5 | q E5 G5 | e F#5 E5 D5 B4 | q A4 B4 E5 | D5 B4 D5 | h. E5", b: "h A2+E3 | A2+E3 | D3+A3 | h. A2+E3 | A2+E3 | A2+E3", bpm: 112, why: "בהתחלה, ושוב בסוף התיבה הרביעית. הפעם הוא נכנס על פעמה חלשה, ולכן הוא נשמע כמו נושא אחר." },
      ],
    },
    {
      id: "write",
      title: "להעביר משקל",
      instructions: "המקצב כבר כתוב. בחרו את הצלילים.",
      items: [
        { kind: "write", key: "משניים לשלושה", prompt: "שתי התיבות הראשונות הן הנושא: סול, לה, דו, רה, מי, דו. כתבו אותו שוב, באותו סדר, בתיבות של שלוש.", open: ["s"], hints: { s: [0, 1, 2, 3, 4, 5] }, meters: [[2, 4], [2, 4], [3, 4], [3, 4], [3, 4]], s: "e G4 A4 C5 D5 | q E5 C5 | q G4 A4 C5 | h D5 q E5 | h. C5", b: "h C3+G3 | C3+G3 | h. C3+G3 | G2+D3 | C3+G3", bpm: 112, want: [{ rule: "line", notes: "G A C D E C G A C D E C", voices: ["s"] }], why: "בפעם הראשונה דו בא על פעמה חלשה. בפעם השנייה הוא נוחת על חזקה, והנושא נסגר." },
        { kind: "write", key: "סיום חזק", prompt: "השלימו מנגינה בסולם האקוסטי על סול, רק בצעדי סולם, בלי צליל שחוזר מיד. היא נוחתת על סול בפעמה החזקה של התיבה האחרונה.", open: ["s"], hints: { s: [0, 9] }, meter: [3, 4], s: "q A4 B4 C#5 | D5 E5 D5 | C#5 B4 A4 | h. G4", b: "h. G2+D3 | G2+D3 | G2+D3 | G2+D3", bpm: 116, want: [{ rule: "scale", tonic: "G", scale: "overtone", voices: ["s"] }, { rule: "leap", max: 2, voices: ["s"] }, { rule: "still", voices: ["s"] }], why: "למשל, עלייה וירידה פשוטה. דו♯ הוא הקוורטה הגבוהה של הסולם." },
      ],
    },
    {
      id: "hunt",
      title: "משהו זז מהמקום",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "אותו סדר", prompt: "התוכנית: הנושא רה, מי, סול, לה, סי, סול חוזר במשקל של שלוש, באותו סדר.", want: [{ rule: "line", notes: "D E G A B G D E G A B G" }], plant: "line", meters: [[2, 4], [2, 4], [3, 4], [3, 4]], s: "e D4 E4 G4 A4 | q B4 G4 | q D4 E4 G4 | A4 D5 G4", bpm: 104, fix: { s: "e D4 E4 G4 A4 | q B4 G4 | q D4 E4 G4 | A4 B4 G4" }, why: "בפעם הראשונה היה כאן סי. רה מתאים לסולם, אבל לא לנושא." },
        { kind: "hunt", key: "מסתובב", prompt: "התוכנית: מנגינה ב־9/8 סביב לה, צעדים של עד 2.", want: [{ rule: "leap", max: 2 }], plant: null, meter: [9, 8], s: "e A4 Bb4 A4 G#4 A4 B4 C5 B4 A4 | G4 F#4 G4 A4 Bb4 A4 G#4 A4 Bb4 | h. A4 q. -", bpm: 168, why: "הצעדים הם רק של 1 ו־2, וקבוצות השלוש מסתובבות איתם." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "איזו פתוחה?", prompt: "שתי גרסאות לאותו סוף. איזו משאירה את הדלת פתוחה?", scores: [{ meter: [2, 4], s: "e D5 E5 F#5 G5 | q F#5 E5 | h D5", b: "h D3+A3 | A2+E3 | D3+A3", accents: [0, 4, 6], bpm: 104 }, { meter: [2, 4], s: "e D5 E5 F#5 G5 | h F#5 | q E5 D5", b: "h D3+A3 | D3+A3 | D3+A3", accents: [0, 4, 5], bpm: 104 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "scale", tonic: "D", scale: "ionian" }], why: "בשנייה רה בא על הפעמה החלשה, אחרי מי." },
        { kind: "quiz", key: "לסדר", prompt: "אתם מלחינים פתיחה סגורה ומסתורית וסוף פתוח ומואר. מה תבחרו?", options: ["פתיחה ב־9/8, סוף ב־2/4", "פתיחה ב־2/4, סוף ב־9/8", "הכול ב־3/4"], answer: 0, why: "כך בנויה הסונטה לשני פסנתרים וכלי הקשה." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "קחו נושא שאתם אוהבים ושלחו אותו למשקל השני.",
          steps: [
            "כתבו שמונה עד שנים־עשר צלילים במשקל 2/4.",
            "סדרו אותם מחדש ב־3/4, באותו סדר בדיוק.",
            "לכל גרסה כתבו סיום חזק וסיום חלש.",
            "נגנו את ארבע הגרסאות. איזו פותחת קטע, ואיזו סוגרת אותו?",
          ],
        },
      ],
    },
  ],
};
