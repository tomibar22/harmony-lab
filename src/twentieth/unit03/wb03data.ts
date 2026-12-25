import type { TcWorkbook } from "../workbook/tasks";

const THREE = ["הרמוני כפול", "הונגרי מינורי", "סולם העיליים"];
const HALF = ["מז'ורי", "מינורי", "פריגי", "הרמוני"];
const N = null;

export const TC03: TcWorkbook = {
  unit: 3,
  title: "סולמות סינתטיים",
  lede: "מפרקים סולמות לחצאים, מקשיבים לרווחים, ובונים מהם אקורדים וקווים.",
  exercises: [
    {
      id: "ear",
      title: "איזה סולם זה",
      instructions: "הטרצה גדולה או קטנה? ואיפה הרווחים הגדולים?",
      items: [
        { kind: "ear", prompt: "איזה סולם נשמע?", meter: [4, 4], s: "q D5 C5 B4 A4 | G#4 F#4 h E4 | q F#4 E4 h D4", b: "w D3+A3 | D3+A3 | D3+A3", bpm: 96, options: THREE, answer: 2, is: [{ rule: "all", tonic: "D", scale: "overtone" }, { rule: "scale", tonic: "D", scale: "overtone" }], why: "טרצה גדולה, סול♯ ודו רגיל. אין אף רווח של טון וחצי." },
        { kind: "ear", prompt: "איזה סולם נשמע?", meter: [4, 4], s: "q A4 Bb4 A4 G#4 | F4 G#4 h A4 | q C#5 Bb4 A4 F4 | h E4 D4", b: "w D3+A3 | D3+A3 | D3+A3 | D3+A3", bpm: 96, options: THREE, answer: 1, is: [{ rule: "all", tonic: "D", scale: "hungarianMinor" }, { rule: "scale", tonic: "D", scale: "hungarianMinor" }], why: "טרצה קטנה, וסול♯ מתחת ללה." },
        { kind: "ear", prompt: "איזה סולם נשמע?", meter: [4, 4], s: "q D4 Eb4 F#4 G4 | A4 Bb4 h A4 | q C#5 Bb4 A4 F#4 | h Eb4 D4", b: "w D3+A3 | D3+A3 | D3+A3 | D3+A3", bpm: 96, options: THREE, answer: 0, is: [{ rule: "all", tonic: "D", scale: "doubleHarmonic" }, { rule: "scale", tonic: "D", scale: "doubleHarmonic" }], why: "טרצה גדולה, וחצי טון מעל הבית. שני רווחים של טון וחצי." },
        { kind: "ear", prompt: "איזה טטראקורד נשמע?", s: "q E4 F4 G#4 A4 h E4", bpm: 96, options: HALF, answer: 3, why: "חצי טון, טון וחצי, חצי טון." },
      ],
    },
    {
      id: "halves",
      title: "חצאי סולמות",
      instructions: "כל תיבה היא טטראקורד. סמנו את סוגו מתחת לצליל הראשון.",
      items: [
        { kind: "label", key: "ארבעה מאותו צליל", prompt: "ארבעה חצאים ממי.", ask: { given: ["מינורי", N, N, N, "מז'ורי", N, N, N, "פריגי", N, N, N, "הרמוני", N, N, N] }, palette: HALF, meter: [4, 4], s: "q E4 F#4 G4 A4 | E4 F#4 G#4 A4 | E4 F4 G4 A4 | E4 F4 G#4 A4", bpm: 120, why: "בכולם הקצוות זהים, מי ולה. רק שני הצלילים הפנימיים זזים." },
        { kind: "label", key: "שני סולמות", prompt: "שתי תיבות הן סולם שלם. מה החצאים?", ask: { given: ["מינורי", N, N, N, "הרמוני", N, N, N, "פריגי", N, N, N, "פריגי", N, N, N] }, palette: HALF, meter: [4, 4], s: "q G4 A4 Bb4 C5 | D5 Eb5 F#5 G5 | A4 Bb4 C5 D5 | E5 F5 G5 A5", bpm: 120, brackets: [{ from: 0, to: 7, text: "סול" }, { from: 8, to: 15, text: "לה" }], why: "הראשון הוא סול מינור הרמוני, והשני לה פריגי." },
        { kind: "label", key: "יורדים", prompt: "עכשיו מלמעלה למטה. קראו את התיבה מהסוף להתחלה.", ask: { given: ["הרמוני", N, N, N, "מז'ורי", N, N, N, "מינורי", N, N, N] }, palette: HALF, meter: [4, 4], s: "q D5 C#5 Bb4 A4 | C5 B4 A4 G4 | G4 F4 E4 D4", bpm: 120, why: "לה–סי♭–דו♯–רה, סול–לה–סי–דו, רה–מי–פה–סול." },
      ],
    },
    {
      id: "degree",
      title: "אקורדים מתוך הסולם",
      instructions: "כתבו דרגה לכל משולש. אות גדולה למז'ורי, קטנה למינורי.",
      items: [
        { kind: "label", key: "מי, הרמוני כפול", prompt: "הבית הוא מי.", ask: { degree: ["E", "doubleHarmonic"] }, palette: ["I", "II", "iii", "iv", "vii"], meter: [4, 4], s: "h G#4+B4+E5 A4+C5+F5 | B4+D#5+G#5 A4+C5+E5 | w G#4+B4+E5", b: "h E3 F3 | G#2 A2 | w E3", bpm: 76, why: "I ו־II, שני מז'וריים צמודים, הם לב הסולם." },
        { kind: "label", key: "רה, סולם העיליים", prompt: "הבית הוא רה.", ask: { degree: ["D", "overtone"] }, palette: ["I", "II", "iii", "v", "vi"], meter: [4, 4], s: "h F#4+A4+D5 G#4+B4+E5 | A4+C5+E5 F#4+B4+D5 | G#4+B4+E5 F#4+A4+D5", b: "h D3 E3 | A2 B2 | E3 D3", bpm: 76, why: "II מביא את סול♯ ו־v מביא את דו." },
        { kind: "label", key: "לה, הונגרי מינורי", prompt: "הבית הוא לה.", ask: { degree: ["A", "hungarianMinor"] }, palette: ["i", "iv", "V", "VI", "vii"], meter: [4, 4], s: "h C5+E5+A5 C5+F5+A5 | B4+E5+G#5 B4+D#5+G#5 | w C5+E5+A5", b: "h A2 F2 | E3 G#2 | w A2", bpm: 76, why: "V ו־vii חולקים את סול♯ וסי. רק vii מביא את רה♯." },
      ],
    },
    {
      id: "build",
      title: "לבנות אקורד יסוד",
      instructions: "כל הצלילים מתוך הסולם. אפשר כל היפוך.",
      items: [
        { kind: "keys", key: "פה, סולם העיליים", prompt: "משולש מז'ורי שמכיל את סי.", range: ["C4", "C6"], want: [{ rule: "scale", tonic: "F", scale: "overtone" }, { rule: "has", notes: "B" }, { rule: "chords", are: ["M"] }], model: "G4 B4 D5", why: "סול מז'ור, II של פה בסולם העיליים." },
        { kind: "keys", key: "לה, הרמוני כפול", prompt: "משולש מז'ורי שמכיל את סי♭.", range: ["C4", "C6"], flats: true, want: [{ rule: "scale", tonic: "A", scale: "doubleHarmonic" }, { rule: "has", notes: "Bb" }, { rule: "chords", are: ["M"] }], model: "Bb4 D5 F5", why: "סי♭ מז'ור, חצי טון מעל הבית." },
        { kind: "keys", key: "סול, הונגרי מינורי", prompt: "אקורד בלי טרצות: שתי קוורטות זו מעל זו, אחת מהן מוגדלת.", range: ["C4", "C6"], want: [{ rule: "scale", tonic: "G", scale: "hungarianMinor" }, { rule: "chords", are: ["PA", "AP"] }], model: "G4 C#5 F#5", why: "למשל סול–דו♯–פה♯. גם אקורד כזה מציג את הסולם." },
      ],
    },
    {
      id: "write",
      title: "לכתוב בסולם בנוי",
      instructions: "כתבו את הקו החסר לפי ההוראות.",
      items: [
        { kind: "write", key: "סול, הרמוני כפול", prompt: "כתבו מנגינה מעל הבורדון. כל שבעת צלילי הסולם צריכים להישמע, והסיום על סול.", open: ["s"], hints: { s: [0] }, meter: [4, 4], s: "q G4 Ab4 B4 C5 | D5 Eb5 h D5 | q F#5 Eb5 D5 B4 | h Ab4 G4", b: "w G2+D3 | G2+D3 | G2+D3 | G2+D3", bpm: 96, want: [{ rule: "scale", tonic: "G", scale: "doubleHarmonic" }, { rule: "all", tonic: "G", scale: "doubleHarmonic" }, { rule: "close", notes: "G", voices: ["s"] }, { rule: "leap", max: 7, voices: ["s"] }], why: "הרווחים הגדולים, לה♭–סי ומי♭–פה♯, נשמעים בבירור." },
        { kind: "write", key: "פה, סולם העיליים", prompt: "הקול העליון חסר. השלימו כל אקורד למשולש, בלי לחזור פעמיים ברצף על אותו צליל.", open: ["s"], meter: [4, 4], rn: "I II | v II | I", s: "h C5 B4 | C5 B4 | w C5", a: "h A4 G4 | G4 G4 | w A4", b: "h F3+C4 G3+D4 | C3+Eb4 G3+D4 | w F3+C4", bpm: 72, want: [{ rule: "scale", tonic: "F", scale: "overtone" }, { rule: "chords", are: ["Mm"] }, { rule: "still", voices: ["s"] }, { rule: "leap", max: 7, voices: ["s"] }], why: "סי ב־II ומי♭ ב־v: שני הצלילים שמבדילים את הסולם." },
        { kind: "write", key: "מראה", prompt: "כתבו את הקול התחתון כמראה של העליון סביב רה: כמה שהוא עולה, אתם יורדים.", open: ["b"], hints: { b: [0] }, meter: [4, 4], s: "q D4 Eb4 F#4 G4 | A4 F#4 Eb4 D4", b: "q D4 C#4 Bb3 A3 | G3 Bb3 C#4 D4", bpm: 88, want: [{ rule: "mirror", axis: "D4" }], why: "שני הקולות בהרמוני כפול על רה. הוא המראה של עצמו." },
      ],
    },
    {
      id: "hunt",
      title: "משהו לא מסתדר",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין. אם חסר צליל, מספיק לבחור מה קרה.",
      items: [
        { kind: "hunt", key: "סול, הונגרי מינורי", prompt: "המנגינה הייתה אמורה להישאר בסולם ולהשמיע את כולו.", want: [{ rule: "scale", tonic: "G", scale: "hungarianMinor" }, { rule: "all", tonic: "G", scale: "hungarianMinor" }], plant: "scale", meter: [4, 4], s: "q G4 A4 Bb4 C#5 | D5 Eb5 h D5 | q F#5 Eb5 D5 C5 | h Bb4 G4", bpm: 100, fix: { s: "q G4 A4 Bb4 C#5 | D5 Eb5 h D5 | q F#5 Eb5 D5 C#5 | h Bb4 G4" }, why: "בפעם הראשונה דו♯, ובשנייה דו. דו שייך למינור ההרמוני." },
        { kind: "hunt", key: "רה, סולם העיליים", prompt: "המנגינה הייתה אמורה להישאר בסולם ולהשמיע את כולו.", want: [{ rule: "scale", tonic: "D", scale: "overtone" }, { rule: "all", tonic: "D", scale: "overtone" }], plant: "all", meter: [4, 4], s: "q D4 E4 F#4 G#4 | A4 B4 h A4 | q G#4 F#4 E4 F#4 | w D4", bpm: 100, fix: { s: "q D4 E4 F#4 G#4 | A4 B4 h C5 | q G#4 F#4 E4 F#4 | w D4" }, why: "בלי דו זה עדיין לידי. רק הספטימה הקטנה הופכת אותו לסולם העיליים." },
        { kind: "hunt", key: "דו, נפוליטני מז'ורי", prompt: "המנגינה הייתה אמורה להישאר בסולם ולהשמיע את כולו.", want: [{ rule: "scale", tonic: "C", scale: "neapolitanMajor" }, { rule: "all", tonic: "C", scale: "neapolitanMajor" }], plant: null, meter: [4, 4], s: "q C5 B4 A4 G4 | F4 Eb4 h Db4 | q F4 G4 A4 B4 | w C5", bpm: 100, why: "רה♭ ומי♭ למטה, לה וסי למעלה. הכול במקום." },
      ],
    },
    {
      id: "quiz",
      title: "לחשוב סולמות",
      instructions: "ענו, ואז נגנו כדי לבדוק את עצמכם.",
      items: [
        { kind: "quiz", key: "בית אחר", prompt: "מנגנים הונגרי מינורי על דו, אבל הבס מחזיק סול. איזה סולם שומעים?", music: { meter: [4, 4], s: "q G4 Ab4 B4 C5 | D5 Eb5 F#5 D5 | w G4", b: "w G2+D3 | G2+D3 | G2+D3", bpm: 96 }, options: ["הרמוני כפול על סול", "נפוליטני מינורי על סול", "הונגרי מינורי על סול"], answer: 0, is: [{ rule: "all", tonic: "G", scale: "doubleHarmonic" }, { rule: "scale", tonic: "C", scale: "hungarianMinor" }], why: "סול–לה♭–סי–דו ורה–מי♭–פה♯–סול: שני טטראקורדים הרמוניים." },
        { kind: "quiz", key: "מה מגלה", prompt: "איזו מנגינה מגלה שהסולם הוא הרמוני כפול על לה?", scores: [{ meter: [4, 4], s: "q A4 C#5 D5 E5 | D5 C#5 h A4", bpm: 100 }, { meter: [4, 4], s: "q A4 Bb4 C#5 E5 | F5 G#5 h A5", bpm: 100 }, { meter: [4, 4], s: "q E5 D5 E5 C#5 | D5 E5 h A4", bpm: 100 }], options: ["הראשונה", "השנייה", "השלישית"], answer: 1, is: [{ rule: "has", notes: "Bb F G#" }], why: "רק בה יש סי♭–דו♯ ופה–סול♯. האחרות יכולות להיות גם לה מז'ור." },
        { kind: "quiz", key: "סימטרי", prompt: "מזיזים את הסולם הסימטרי, חצי טון וטון לסירוגין, טרצה קטנה למעלה. מה מתקבל?", options: ["אותם צלילים בדיוק", "סולם שכולו חדש", "אותו סולם עם צליל אחד שונה"], answer: 0, why: "הדגם חוזר כל טרצה קטנה. לכן יש רק שלושה סולמות כאלה בסך הכול." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "המציאו סולם וכתבו עליו שמונה תיבות.",
          steps: [
            "בחרו שני טטראקורדים, או סדרו שבעה רווחים כרצונכם. ודאו שהסולם לא מז'ור ולא מינור.",
            "כתבו את המשולש על כל דרגה, וסמנו שניים שמציגים את הצלילים המיוחדים.",
            "כתבו מנגינה שהרווחים המיוחדים נשמעים בה כבר בשתי התיבות הראשונות.",
            "לוו אותה בטוניקה ובשני האקורדים שבחרתם.",
          ],
        },
      ],
    },
  ],
};
