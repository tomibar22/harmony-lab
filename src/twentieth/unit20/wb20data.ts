import type { TcWorkbook } from "../workbook/tasks";

const N = null;
const M = "M" as const, PP = "PP" as const, MM = "MM" as const;

export const TC20: TcWorkbook = {
  unit: 20,
  title: "סינתזה",
  lede: "כל החומרים, והמעברים שביניהם.",
  exercises: [
    {
      id: "ear",
      title: "לשמוע מעבר",
      instructions: "הקשיבו למה שלפני ולמה שאחרי, וענו.",
      items: [
        { kind: "ear", prompt: "ממה למה עברנו?", meter: [4, 4], s: "q E4+G4+C5 F4+A4+C5 D4+G4+B4 E4+G4+C5 | F4+Bb4+Eb5 Eb4+Ab4+Db5 h F4+Bb4+Eb5", b: "q C3 F2 G2 C3 | C3 Bb2 h C3", bpm: 76, options: ["ממשולשים לקוורטות", "מקוורטות למשולשים", "ממשולשים לסקונדות"], answer: 0, is: [{ rule: "kinds", are: ["M", "M", "M", "M", "P4", "P4", "P4"] }], why: "דו, פה, סול ודו מז'ור, ואז ערימות של קוורטות. דו נשאר בבס לאורך התפר." },
        { kind: "ear", prompt: "מה היה השער באמצע?", meter: [4, 4], s: "h F4+A4+D5 G4+Bb4+D5 | q D5 C5 A4 G4 | w G4+A4+B4", b: "h D3 G2 | q D3 C3 A2 G2 | w G2", bpm: 76, options: ["אוניסון", "אקורד מוקטן", "נקודת עוגב"], answer: 0, is: [{ rule: "apart", semis: 0, cols: [2, 3, 4, 5] }, { rule: "kinds", are: ["MM"], cols: [6] }], why: "תיבה שלמה בלי הרמוניה, שתי הידיים יחד. אחריה האשכול נשמע טבעי." },
        { kind: "ear", prompt: "מה קרה בסוף?", meter: [4, 4], s: "h E4+G#4+B4 G#4+B4 | w -", b: "h Bb2+D3+F3 Bb2+D3+F3 | w Bb2+D3+F3", bpm: 60, options: ["המשולש העליון נעלם", "המשולש התחתון נעלם", "שניהם נשארו"], answer: 0, is: [{ rule: "hold", notes: "Bb D F", voices: ["b"] }, { rule: "close", notes: "Bb D F", bass: "Bb" }], why: "מי מז'ור התאדה, וסי♭ מז'ור נשאר לבד." },
        { kind: "ear", prompt: "לאן הולך המתח?", meter: [4, 4], s: "h F#4+B4 A4+B4 | w A4+C5", b: "h F2+E3 F2+D3 | w F2+C3", bpm: 60, options: ["נרגע", "מתחזק"], answer: 0, is: [{ rule: "curve", shape: "down" }], why: "בהתחלה חיכוכים של חצי טון, אחר כך טריטון, ובסוף פה מז'ור." },
      ],
    },
    {
      id: "label",
      title: "לתת שמות",
      instructions: "הקישו על המקומות המסומנים ובחרו תשובה.",
      items: [
        { kind: "label", key: "חומרים", prompt: "ממה בנוי כל אקורד?", ask: "family", palette: ["טרצות", "קוורטות", "סקונדות", "משולש עם צליל מוסף"], meter: [4, 4], s: "h F4+A4+C5 D4+G4 | w G4+B4+E5 | h C4+D4+E4 F4+Bb4+Eb5", b: "h D3 E3+A3 | w G2+A2 | h C3 C3", bpm: 60, why: "ספטאקורד, קוורטות, משולש שלידו עוד צליל, אשכול, ושוב קוורטות." },
        { kind: "label", key: "שערים", prompt: "שלושה שערים שונים. איזה שער בכל מקום?", ask: { given: [N, "אקורד שווה", N, "אוניסון", "קישוט", N, N] }, palette: ["אוניסון", "אקורד שווה", "קישוט"], meter: [4, 4], s: "h F4+A4+C5 F#4+A4+C5 | G4+Bb4+D5 D5 | q D5 C5 h C5", a: "w _ | w _ | w F4+A4", b: "h F2 Eb3 | G2 D3 | w F2", bpm: 66, why: "ספטאקורד מוקטן, רה בשתי הידיים, ורה שנשען על דו." },
      ],
    },
    {
      id: "tap",
      title: "למצוא את הדלת",
      instructions: "הקישו על כל המקומות שמתאימים.",
      items: [
        { kind: "tap", key: "אקורד שווה", prompt: "סמנו את האקורדים שכל המרווחים בהם שווים.", find: { is: "°7" }, meter: [4, 4], s: "h E4+G4+C5 E4+G4+Bb4 | F4+A4+D5 F4+Ab4+B4 | w E4+G4+C5", b: "h C3 C#3 | D3 D3 | w C3", bpm: 66, why: "שני ספטאקורדים מוקטנים. כל אחד מהם יכול היה להמשיך גם למקום אחר לגמרי." },
        { kind: "tap", key: "קוורטה מסתתרת", prompt: "סמנו את האקורדים שבהם שני הקולות העליונים יוצרים קוורטה זכה.", find: { cols: [0, 2, 4] }, meter: [4, 4], s: "h G4+C5 F4+A4 | A4+D5 G4+B4 | w F4+Bb4", b: "h E3 D3 | F3 E3 | w D3", bpm: 66, why: "סול–דו, לה–רה, פה–סי♭. כשהקוורטות כבר באוזן, המעבר לאקורדי קוורטות נשמע כמו המשך." },
      ],
    },
    {
      id: "keys",
      title: "לבנות את האמצע",
      instructions: "הקישו על הקלידים ובנו את האקורד.",
      items: [
        { kind: "keys", key: "אל הסקונדות", prompt: "בנו את רה מינור עם ספטימה קטנה, כך שדו בבס ורה צמוד אליו.", range: ["C4", "C6"], want: [{ rule: "chords", are: ["m7"] }, { rule: "rootline", notes: "D" }, { rule: "bass", notes: "C" }], model: "C4 D4 F4 A4", why: "הספטימה רה–דו התהפכה לסקונדה. מכאן קצרה הדרך לאשכול." },
        { kind: "keys", key: "אל הקוורטות", prompt: "רה וסול כבר נשמעים. בנו סביבם אקורד של ארבעה צלילים בקוורטות זכות.", given: "D4 G4", range: ["E3", "E5"], want: [{ rule: "chords", are: ["P4"] }, { rule: "count", n: 4 }, { rule: "has", notes: "D G" }], model: "A3 D4 G4 C5", why: "אפשר לטפס למעלה, לרדת למטה, או גם וגם. שלוש תשובות, וכולן אותו צבע." },
      ],
    },
    {
      id: "write",
      title: "לכתוב תפר",
      instructions: "המקצב כבר כתוב. בחרו את הצלילים.",
      items: [
        { kind: "write", key: "שער של אוניסון", prompt: "כתבו את הבס: פה וסול מתחת למשולשים, אוניסון עם המנגינה בתיבה השנייה, ומי בסוף.", open: ["b"], meter: [4, 4], s: "h F4+A4+C5 G4+Bb4+D5 | q D5 F5 E5 A4 | w A4+D5+G5", b: "h F2 G2 | q D3 F3 E3 A2 | w E3", bpm: 72, want: [{ rule: "bass", notes: "F G D F E A E" }], why: "אחרי האוניסון מגיעה ערימת קוורטות: מי, לה, רה, סול. היא לא צריכה שום הסבר." },
        { kind: "write", key: "שלושה עולמות", prompt: "משולש, קוורטות, סקונדות, ושוב משולש. כתבו מנגינה שמשתמשת בכל תיבה רק בצלילי האקורד שמתחתיה.", open: ["s"], meter: [4, 4], s: "h E5 G5 | F5 Bb4 | D5 E5 | w G5", b: "w C3+E3+G3 | w C3+F3+Bb3 | w C3+D3+E3 | w C3+E3+G3", bpm: 72, want: [{ rule: "kinds", are: [M, M, PP, PP, MM, MM, M] }, { rule: "leap", max: 9, voices: ["s"] }], why: "דו משותף לכל האקורדים. המנגינה מספרת איך העולם סביבו מתחלף." },
      ],
    },
    {
      id: "hunt",
      title: "מה לא התחבר",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "קוורטות באמצע", prompt: "שני משולשים, שני אקורדים בקוורטות, ומשולש לסיום.", want: [{ rule: "kinds", are: [M, M, PP, PP, M] }], plant: "kinds", meter: [4, 4], s: "h F#4+A4 E4+C#5 | A4+D5 B4+D#5 | w A4+F#5", b: "h D3 A2 | E3 F#3 | w D3", bpm: 66, fix: { s: "h F#4+A4 E4+C#5 | A4+D5 B4+E5 | w A4+F#5", b: "h D3 A2 | E3 F#3 | w D3" }, why: "רה♯ הפך את האקורד לסי מז'ור. עם מי יוצאות שתי קוורטות, והמרקם נשמר." },
        { kind: "hunt", key: "משולש מתאדה", prompt: "המשולש העליון נעלם לאט. התחתון, מי♭ מז'ור, נשאר עד הסוף.", want: [{ rule: "hold", notes: "Eb G Bb" }], plant: "hold", meter: [4, 4], s: "h F4+A4+C5 F4+C5 | C5 -", b: "h Eb3+G3+Bb3 Eb3+G3+Bb3 | Eb3+Gb3+Bb3 Eb3+G3+Bb3", bpm: 60, fix: { s: "h F4+A4+C5 F4+C5 | C5 -", b: "h Eb3+G3+Bb3 Eb3+G3+Bb3 | Eb3+G3+Bb3 Eb3+G3+Bb3" }, why: "סול♭ במקום סול. מה שאמור להישאר צריך להישאר בלי לזוז, אחרת אין על מה להישען." },
        { kind: "hunt", key: "אשכול מתדלל", prompt: "אשכול, אחריו משולש עם סקונדה מוספת, ובסוף משולש לבד.", want: [{ rule: "kinds", are: ["seconds", "add2", M] }], plant: null, meter: [4, 4], s: "h G4+A4+B4+C5+D5 G4+A4+B4+D5 | w G4+B4+D5", b: "h G2 G2 | w G2", bpm: 60, why: "דו יוצא, אחריו לה, וסול מז'ור נשאר נקי." },
      ],
    },
    {
      id: "quiz",
      title: "לבחור מעבר",
      instructions: "נגנו, השוו וענו.",
      items: [
        { kind: "quiz", key: "תפר", prompt: "באיזו גרסה התפר בין המשולש לקוורטות חלק יותר?", scores: [{ meter: [4, 4], s: "h E4+G4+C5 F4+Bb4", b: "h C3 G2+C3", bpm: 60 }, { meter: [4, 4], s: "h E4+G4+C5 B4+E5", b: "h C3 C#3+F#3", bpm: 60 }], options: ["הראשונה", "השנייה"], answer: 0, is: [{ rule: "kinds", are: ["M", "P4"] }], why: "בראשונה דו וסול נשארים. בשנייה רק מי משותף, והבס זז בחצי טון. גם זה אפשרי, אם רוצים הפתעה." },
        { kind: "quiz", key: "היפוך", prompt: "בין שני הקולות הנמוכים של היד העליונה יש סקונדה. איזה מרווח של הספטאקורד התהפך?", music: { meter: [4, 4], s: "h A4+C5+E5 E4+F4+A4", b: "h F3 C3", bpm: 60 }, options: ["הספטימה", "הקווינטה", "הטרצה"], answer: 0, is: [{ rule: "chords", are: ["M7"] }], why: "פה–מי היא ספטימה גדולה. כשמי יורד מתחת לפה, היא נעשית סקונדה קטנה." },
        { kind: "quiz", key: "צורה", prompt: "איזו גרסה בנויה כקשת?", scores: [{ meter: [4, 4], s: "h E4+B4 E4+A4 | w F4+B4", b: "h E3 D3 | w E3+Bb3", bpm: 60 }, { meter: [4, 4], s: "h E4+B4 E4+A4 | F4+B4 E4+A4 | w E4+B4", b: "h E3 D3 | E3+Bb3 D3 | w E3", bpm: 60 }], options: ["הראשונה", "השנייה"], answer: 1, is: [{ rule: "curve", shape: "arch" }], why: "השנייה עולה לשיא באמצע ויורדת חזרה לקווינטה. הראשונה נעצרת בשיא." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "כתבו קטע שלם, 16 עד 24 תיבות, מגרעין אחד של שלושה צלילים.",
          steps: [
            "בחרו גרעין, ונגנו אותו כמנגינה, כאקורד, בהיפוך ומהסוף להתחלה.",
            "בחרו שלושה מרקמים מהספר. לכל אחד ארבע עד שמונה תיבות.",
            "תכננו כל תפר: דלת, אוניסון, קישוט, אקורד שווה או חיסור.",
            "ציירו את קו המתח של הקטע לפני שאתם כותבים, ובדקו אחר כך אם הוא באמת שם.",
          ],
        },
      ],
    },
  ],
};
