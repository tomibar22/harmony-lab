import type { TcWorkbook } from "../../twentieth/workbook/tasks";

export const BB15: TcWorkbook = {
  unit: 15,
  title: "מתח והשלמה",
  lede: "רחוק באוזן, קרוב ביד.",
  exercises: [
    {
      id: "ear",
      title: "קרוב או משלים?",
      instructions: "אקורד מינורי, אחריו מז׳ורי, וחזרה. האם נשאר צליל משותף?",
      items: [
        { kind: "ear", prompt: "מה היה האקורד השני?", meter: [4, 4], s: "h E4+G4+B4 Eb4+Ab4+C5 | w E4+G4+B4", b: "h E3 Ab2 | w E3", bpm: 66, options: ["המז׳ור המשלים", "המז׳ור המקביל"], answer: 0, is: [{ rule: "kinds", are: ["m", "M", "m"] }, { rule: "rootline", notes: "E Ab E" }], why: "מי מינור ולה♭ מז׳ור. כל הצלילים התחלפו." },
        { kind: "ear", prompt: "מה היה האקורד השני?", meter: [4, 4], s: "h E4+G4+B4 D4+G4+B4 | w E4+G4+B4", b: "h E3 G2 | w E3", bpm: 66, options: ["המז׳ור המשלים", "המז׳ור המקביל"], answer: 1, is: [{ rule: "rootline", notes: "E G E" }], why: "מי מינור וסול מז׳ור. סול וסי נשארו במקום." },
        { kind: "ear", prompt: "איך מסתיימת המנגינה?", meter: [4, 4], s: "q G4 E4 D4 E4 | h E4 B3", b: "w E3 | E3", bpm: 88, options: ["פלגלי, פנימה", "אותנטי, החוצה"], answer: 0, is: [{ rule: "scale", tonic: "E", scale: "minorPentatonic" }], why: "מהבית, מי, קוורטה למטה אל סי." },
      ],
    },
    {
      id: "label",
      title: "מי התאום?",
      instructions: "לכל אקורד מינורי בחרו את שורש המז׳ור שמשלים אותו.",
      items: [
        { kind: "label", key: "מינורים", prompt: "טרצה גדולה מעל השורש.", ask: { given: ["פה♯", "סי", "מי♭", "מי", "דו♯"] }, palette: ["דו♯", "מי♭", "מי", "פה♯", "סי"], s: "h D4+F4+A4 G4+Bb4+D5 B3+D4+F#4 C4+Eb4+G4 A3+C4+E4", bpm: 60, why: "רה ופה♯, סול וסי, סי ומי♭ (רה♯), דו ומי, לה ודו♯." },
      ],
    },
    {
      id: "tap",
      title: "מחוץ לזוג",
      instructions: "הזוג הוא פה מינור ולה מז׳ור. יחד: דו, רה♭, מי, פה, לה♭, לה.",
      items: [
        { kind: "tap", key: "אקורדים", prompt: "הקישו על אקורדים שיש בהם צליל מחוץ לשישה.", find: { out: ["C", "hexaSymmetric"] }, meter: [4, 4], s: "h F4+A4+C5 C4+E4+G4 | C#4+E4+G#4 A3+C4+E4 | D4+F4+A4 F4+Ab4+C5", bpm: 66, why: "דו מז׳ור, בגלל סול, ורה מינור, בגלל רה. כל האחרים נמצאים בפנים, על השורשים פה, לה ודו♯." },
        { kind: "tap", key: "מנגינה", prompt: "ועכשיו צלילים בודדים.", find: { out: ["C", "hexaSymmetric"] }, meter: [4, 4], s: "q C5 Ab4 F4 E4 | A4 B4 C#5 E5 | F5 Eb5 C5 A4", bpm: 92, why: "סי ומי♭." },
      ],
    },
    {
      id: "keys",
      title: "להוסיף את התאום",
      instructions: "אקורד אחד נתון באפור. הוסיפו לו את שלושת הצלילים של המשלים.",
      items: [
        { kind: "keys", key: "דו מינור", prompt: "המשלים הוא מי מז׳ור.", given: "C4 Eb4 G4", range: ["C4", "F5"], want: [{ rule: "all", tonic: "B", scale: "hexaSymmetric" }, { rule: "count", n: 6 }], model: "C4 Eb4 G4 G#4 B4 E5", why: "סול♯, סי ומי. שישה צלילים שונים." },
        { kind: "keys", key: "רה מז׳ור", prompt: "מצאו בעצמכם את המינור המשלים, טרצה גדולה מתחת.", given: "D4 F#4 A4", range: ["C4", "F5"], flats: true, want: [{ rule: "all", tonic: "A", scale: "hexaSymmetric" }, { rule: "count", n: 6 }], model: "D4 F#4 A4 Bb4 Db5 F5", why: "סי♭ מינור: סי♭, רה♭, פה." },
      ],
    },
    {
      id: "write",
      title: "חצי טון לכל קול",
      instructions: "כתבו את הצלילים החסרים.",
      items: [
        { kind: "write", key: "לעבור לתאום", prompt: "בכל תיבה אקורד מינורי נתון. כתבו אחריו את המשלים שלו, כשכל קול זז חצי טון.", open: ["s", "a", "b"], hints: { s: [0, 2, 4], a: [0, 2, 4], b: [0, 2, 4] }, meter: [4, 4], s: "h A4 A#4 | D5 D#5 | G4 G#4", a: "h F4 F#4 | Bb4 B4 | Eb4 E4", b: "h D3 C#3 | G3 F#3 | C3 B2", bpm: 66, want: [{ rule: "kinds", are: ["m", "M", "m", "M", "m", "M"] }, { rule: "rootline", notes: "D F# G B C E" }], why: "רה מינור ופה♯ מז׳ור, סול מינור וסי מז׳ור, דו מינור ומי מז׳ור. השורש יורד, ושני הקולות האחרים עולים." },
        { kind: "write", key: "פנימה", prompt: "השלימו מנגינה פנטטונית על מי, שמסתיימת בקפיצה ממי אל סי שמתחתיו.", open: ["s"], hints: { s: [0, 6] }, meter: [4, 4], s: "q G4 A4 G4 E4 | D4 E4 h B3", b: "w E3 | E3", bpm: 88, want: [{ rule: "scale", tonic: "E", scale: "minorPentatonic", voices: ["s"] }, { rule: "moves", semis: [2, 3, 5], voices: ["s"] }, { rule: "moves", semis: [5], voices: ["s"], cols: [5, 6] }], why: "מי, סול, לה, סי, רה, והסיום הפלגלי מי–סי." },
      ],
    },
    {
      id: "hunt",
      title: "צליל שנשאר מאחור",
      instructions: "הקישו על המקום שבו התוכנית נשברה, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "שישה צלילים", prompt: "התוכנית: רק הצלילים של פה מינור ולה מז׳ור.", want: [{ rule: "scale", tonic: "C", scale: "hexaSymmetric" }], plant: "scale", meter: [4, 4], s: "h F4+Ab4+C5 E4+A4+C#5 | F4+Ab4+C5 E4+A4+D5 | w F4+Ab4+C5", b: "h F2 A2 | F2 A2 | w F2", bpm: 66, fix: { s: "h F4+Ab4+C5 E4+A4+C#5 | F4+Ab4+C5 E4+A4+C#5 | w F4+Ab4+C5", b: "h F2 A2 | F2 A2 | w F2" }, why: "רה לא שייך. דו♯ היה משלים את לה מז׳ור." },
        { kind: "hunt", key: "חצאי טונים", prompt: "התוכנית: כל קול זז תמיד חצי טון.", want: [{ rule: "moves", semis: [1] }], plant: "moves", meter: [4, 4], s: "h E5 F5 | E5 F5", a: "h C5 C#5 | C5 D5", b: "h A3 G#3 | A3 G#3", bpm: 66, fix: { s: "h E5 F5 | E5 F5", a: "h C5 C#5 | C5 C#5", b: "h A3 G#3 | A3 G#3" }, why: "הקול האמצעי עלה טון, ויצא אקורד מוקטן במקום דו♯ מז׳ור." },
        { kind: "hunt", key: "פלגלי", prompt: "התוכנית: פנטטוני על לה, רק בצעדים של 2, 3 ו־5.", want: [{ rule: "scale", tonic: "A", scale: "minorPentatonic" }, { rule: "moves", semis: [2, 3, 5] }], plant: null, meter: [4, 4], s: "q A4 C5 D5 C5 | A4 G4 A4 C5 | h A4 E4", bpm: 92, why: "הסוף, לה–מי, הוא 5 למטה." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב על זה",
      instructions: "נגנו וענו.",
      items: [
        { kind: "quiz", key: "שני מעברים", prompt: "באיזה מעבר אין אף צליל משותף?", scores: [{ meter: [4, 4], s: "h D4+F#4+A4 C#4+E4+A4 | w D4+F#4+A4", bpm: 66 }, { meter: [4, 4], s: "h D4+F#4+A4 Db4+F4+Bb4 | w D4+F#4+A4", bpm: 66 }], options: ["הראשון", "השני"], answer: 1, is: [{ rule: "scale", tonic: "A", scale: "hexaSymmetric" }], why: "רה מז׳ור וסי♭ מינור. בראשון לה נשאר, וזו דומיננטה רגילה." },
        { kind: "quiz", key: "כמה זוגות", prompt: "כמה סולמות 1:3 שונים קיימים?", options: ["ארבעה", "שלושה", "שנים־עשר"], answer: 0, why: "כל אחד חוזר על עצמו כל טרצה גדולה, 4 חצאי טונים. בכל אחד יש שלושה זוגות, וביחד 12." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו רגע אחד של הפתעה בעזרת האקורד המשלים.",
          steps: [
            "כתבו משפט רגיל במינור, ארבע תיבות, עם ליווי פשוט.",
            "במקום האקורד האחרון, עברו למשלים. כל קול זז חצי טון.",
            "המשיכו את המנגינה במודל 1:3, ואז חזרו.",
            "נסו לסיים באקורד אקוסטי. מה הוא משחרר?",
          ],
        },
      ],
    },
  ],
};
