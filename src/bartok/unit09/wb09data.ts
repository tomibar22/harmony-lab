import type { TcWorkbook } from "../../twentieth/workbook/tasks";

export const BB09: TcWorkbook = {
  unit: 9,
  title: "פנטטוניות",
  lede: "חמישה צלילים, ומה שאפשר לעשות איתם.",
  exercises: [
    {
      id: "ear",
      title: "חמישה או יותר?",
      instructions: "הקשיבו אם יש במנגינה חצי טון.",
      items: [
        { kind: "ear", prompt: "פנטטוני או לא?", meter: [4, 4], s: "q D5 F5 G5 A5 | C6 A5 G5 F5 | h D5 D5", bpm: 116, options: ["פנטטוני", "לא פנטטוני"], answer: 0, is: [{ rule: "scale", tonic: "D", scale: "minorPentatonic" }], why: "רה, פה, סול, לה, דו. אין אף חצי טון." },
        { kind: "ear", prompt: "פנטטוני או לא?", meter: [4, 4], s: "q D5 F5 G5 A5 | Bb5 A5 G5 E5 | h D5 D5", bpm: 116, options: ["פנטטוני", "לא פנטטוני"], answer: 1, why: "לה וסי♭ הם חצי טון, וגם מי מצטרף. זה כבר סולם של שבעה." },
        { kind: "ear", prompt: "שני משפטים. לאן זז השני?", meter: [2, 4], s: "e E5 D5 B4 D5 | q E5 B4 | e A4 G4 E4 G4 | q A4 E4", bpm: 92, options: ["קווינטה למטה", "אוקטבה למטה", "נשאר במקום"], answer: 0, is: [{ rule: "scale", tonic: "E", scale: "minorPentatonic" }], why: "מי הפך ללה. אותה מנגינה, חמש דרגות נמוך יותר." },
      ],
    },
    {
      id: "tap",
      title: "אורחים",
      instructions: "הקישו על כל צליל שלא שייך לסולם.",
      items: [
        { kind: "tap", key: "על לה", prompt: "הסולם: לה, דו, רה, מי, סול.", find: { out: ["A", "minorPentatonic"] }, meter: [4, 4], s: "q A4 C5 B4 D5 | E5 G5 F#5 E5 | D5 Bb4 h A4", bpm: 104, why: "סי, פה♯ וסי♭. כל אחד מהם יוצר חצי טון עם שכן." },
        { kind: "tap", key: "על דו♯", prompt: "הסולם: דו♯, מי, פה♯, סול♯, סי.", find: { out: ["C#", "minorPentatonic"] }, meter: [4, 4], s: "q C#5 B4 G#4 A4 | F#4 G4 E4 F#4 | G#4 B4 h C#5", bpm: 104, why: "לה וסול. שניהם ממלאים מקום שהסולם משאיר ריק." },
      ],
    },
    {
      id: "label",
      title: "אילו צעדים?",
      instructions: "בחרו כמה חצאי טונים יש מהצליל הקודם.",
      items: [
        { kind: "label", key: "פנטטוני על רה", prompt: "ארבעת התאים מופיעים כאן.", ask: "step", palette: ["2", "3", "5", "8"], meter: [4, 4], s: "q D5 C5 A4 F5 | D5 A4 G4 C5 | h A4 D5", bpm: 96, why: "2, 3, 8, 3, 5, 2, 5, 3, 5." },
      ],
    },
    {
      id: "keys",
      title: "לבנות סולם",
      instructions: "הצליל האפור הוא הבית. השלימו את הפנטטוני המינורי.",
      items: [
        { kind: "keys", key: "על סול", prompt: "ארבעה צלילים נוספים, מהבית ומעלה.", given: "G4", range: ["G4", "B5"], flats: true, want: [{ rule: "all", tonic: "G", scale: "minorPentatonic" }, { rule: "count", n: 5 }], model: "G4 Bb4 C5 D5 F5", why: "סול, סי♭, דו, רה, פה." },
        { kind: "keys", key: "הקוטב הנגדי", prompt: "הפנטטוני המינורי על סול לא חולק אף צליל עם זה שעל דו♯. בנו אותו.", given: "C#4", range: ["C4", "E5"], want: [{ rule: "all", tonic: "C#", scale: "minorPentatonic" }, { rule: "count", n: 5 }], model: "C#4 E4 F#4 G#4 B4", why: "דו♯, מי, פה♯, סול♯, סי." },
      ],
    },
    {
      id: "write",
      title: "להשלים שיר",
      instructions: "כתבו את הצלילים החסרים.",
      items: [
        { kind: "write", key: "קווינטה למטה", prompt: "המשפט הראשון נתון. כתבו את השני: אותה מנגינה, קווינטה זכה למטה.", open: ["s"], hints: { s: [0, 1, 2, 3, 4, 5, 6] }, meter: [4, 4], s: "q D5 F5 G5 F5 | D5 C5 h D5 | q G4 Bb4 C5 Bb4 | G4 F4 h G4", b: "w D3+A3 | D3+A3 | G2+D3 | G2+D3", bpm: 104, want: [{ rule: "line", notes: "D5 F5 G5 F5 D5 C5 D5 G4 Bb4 C5 Bb4 G4 F4 G4", voices: ["s"] }], why: "רה הפך לסול, פה לסי♭, סול לדו ודו לפה. כל השיר נשאר בסולם אחד כמעט." },
        { kind: "write", key: "קול שני", prompt: "כתבו מתחת למנגינה קול שנמצא תמיד קוורטה זכה נמוך ממנה.", open: ["b"], hints: { b: [0] }, clefs: ["treble", "treble"], meter: [4, 4], s: "q B4 D5 E5 G5 | E5 D5 h B4", b: "q F#4 A4 B4 D5 | B4 A4 h F#4", bpm: 96, want: [{ rule: "apart", semis: 5 }], why: "שני הקולות פנטטוניים: העליון לקוח מהסולם על מי, והתחתון מהסולם על סי." },
      ],
    },
    {
      id: "hunt",
      title: "צליל שלא מהכפר",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "על פה♯", prompt: "התוכנית: פנטטוני מינורי על פה♯.", want: [{ rule: "scale", tonic: "F#", scale: "minorPentatonic" }], plant: "scale", meter: [4, 4], s: "q F#5 E5 C#5 B4 | A4 C#5 B4 G#4 | A4 E4 h F#4", bpm: 108, fix: { s: "q F#5 E5 C#5 B4 | A4 C#5 B4 A4 | B4 E4 h F#4" }, why: "סול♯ לא שייך. הוא יוצר חצי טון עם לה." },
        { kind: "hunt", key: "על סי", prompt: "התוכנית: פנטטוני מינורי על סי, בשתי הידיים.", want: [{ rule: "scale", tonic: "B", scale: "minorPentatonic" }], plant: null, meter: [4, 4], s: "q B4 D5 E5 F#5 | A5 F#5 E5 D5 | h B4 B4", b: "w B2+F#3+A3 | B2+F#3+A3 | B2+F#3+A3", bpm: 108, why: "סי, רה, מי, פה♯, לה. גם האקורד לקוח משם." },
        { kind: "hunt", key: "קוורטות", prompt: "התוכנית: קול שני בקוורטה זכה לאורך כל הדרך.", want: [{ rule: "apart", semis: 5 }], plant: "apart", meter: [4, 4], s: "q E4+A4 G4+C5 A4+D5 B4+E5 | A4+D5 G4+B4 h E4+A4", bpm: 96, fix: { s: "q E4+A4 G4+C5 A4+D5 B4+E5 | A4+D5 G4+C5 h E4+A4" }, why: "סול וסי הם טרצה גדולה. היה צריך דו." },
      ],
    },
    {
      id: "quiz",
      title: "לחבר",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "איזה ליווי", prompt: "אותה מנגינה, שני ליוויים. באיזה מהם כל הצלילים לקוחים מהסולם של המנגינה?", scores: [{ meter: [4, 4], s: "q E5 D5 B4 A4 | h G4 E4", b: "w E3+B3+D4 | E3+B3+D4", bpm: 92 }, { meter: [4, 4], s: "q E5 D5 B4 A4 | h G4 E4", b: "w E3+G#3+B3 | E3+G#3+B3", bpm: 92 }], options: ["הראשון", "השני"], answer: 0, is: [{ rule: "scale", tonic: "E", scale: "minorPentatonic" }], why: "בשני יש סול♯, והוא מתנגש עם סול. גם זה יפה, וזה מז׳ור־מינור." },
        { kind: "quiz", key: "חסרים", prompt: "פנטטוני על לה ופנטטוני על רה♯ נותנים יחד עשרה צלילים. אילו שניים חסרים?", options: ["סי ופה", "דו וסול", "רה♯ ולה"], answer: 0, why: "סי ופה הם טריטון, ולכן גם הם קטבים." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "הקשיבו להקלטה של שיר עם שאתם אוהבים, ורשמו אותו כמו ברטוק.",
          steps: [
            "כתבו רק את הצלילים, בלי משקל. כמה צלילים שונים יש?",
            "סמנו את התאים: איפה 2, איפה 3, איפה 5.",
            "חפשו את הצורה. האם יש משפט שחוזר נמוך יותר?",
            "הוסיפו ליווי שכל צליליו לקוחים מהשיר עצמו.",
          ],
        },
      ],
    },
  ],
};
