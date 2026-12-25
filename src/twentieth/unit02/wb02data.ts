import type { TcWorkbook } from "../workbook/tasks";

const NAMES = ["דורי", "פריגי", "לידי", "מיקסולידי"];

export const TC02: TcWorkbook = {
  unit: 2,
  title: "המודוסים",
  lede: "קודם שומעים את הצליל שמגלה את המודוס, אחר כך כותבים איתו.",
  exercises: [
    {
      id: "ear",
      title: "איזה מודוס זה",
      instructions: "הבס מחזיק את הבית. הקשיבו: מז'ורי או מינורי? ואז חפשו את הצליל המיוחד.",
      items: [
        { kind: "ear", prompt: "איזה מודוס נשמע?", meter: [4, 4], s: "q G4 A4 B4 C#5 | D5 C#5 h B4 | q A4 F#4 h G4", b: "w G2+D3 | G2+D3 | G2+D3", bpm: 96, options: NAMES, answer: 2, is: [{ rule: "scale", tonic: "G", scale: "lydian" }, { rule: "tell", tonic: "G", scale: "lydian" }], why: "מז'ורי, וקוורטה מוגדלת: דו♯." },
        { kind: "ear", prompt: "איזה מודוס נשמע?", meter: [4, 4], s: "q A4 Bb4 C5 A4 | G4 A4 h E4 | q G4 Bb4 h A4", b: "w A2+E3 | A2+E3 | A2+E3", bpm: 96, options: NAMES, answer: 1, is: [{ rule: "scale", tonic: "A", scale: "phrygian" }, { rule: "tell", tonic: "A", scale: "phrygian" }], why: "מינורי, וחצי טון מעל הבית: סי♭." },
        { kind: "ear", prompt: "איזה מודוס נשמע?", meter: [4, 4], s: "q C5 G4 A4 Eb4 | F4 G4 h A4 | q Bb4 G4 h C5", b: "w C3+G3 | C3+G3 | C3+G3", bpm: 96, options: NAMES, answer: 0, is: [{ rule: "scale", tonic: "C", scale: "dorian" }, { rule: "tell", tonic: "C", scale: "dorian" }], why: "מי♭ נותן מינור, ולה מבהיר אותו." },
        { kind: "ear", prompt: "איזה מודוס נשמע?", meter: [4, 4], s: "q A4 C#5 E5 F#5 | G5 F#5 h E5 | q D5 B4 h A4", b: "w A2+E3 | A2+E3 | A2+E3", bpm: 96, options: NAMES, answer: 3, is: [{ rule: "scale", tonic: "A", scale: "mixolydian" }, { rule: "tell", tonic: "A", scale: "mixolydian" }], why: "מז'ורי, עם סול במקום סול♯." },
      ],
    },
    {
      id: "tell",
      title: "הצליל שמגלה",
      instructions: "הקישו על כל המקומות שבהם נשמע הצליל האופייני של המודוס.",
      items: [
        { kind: "tap", key: "מי דורי", sig: 2, prompt: "איפה הצליל האופייני?", find: { tell: ["E", "dorian"] }, meter: [4, 4], s: "q E4 G4 A4 B4 | C#5 B4 h A4 | q B4 C#5 D5 B4 | w E4", bpm: 100, why: "דו♯, {6} גדולה. במי מינור הוא היה דו." },
        { kind: "tap", key: "רה לידי", sig: 3, prompt: "איפה הצליל האופייני?", find: { tell: ["D", "lydian"] }, meter: [3, 4], s: "q D5 A4 G#4 | h F#4 q E4 | F#4 G#4 A4 | h. D4", bpm: 112, why: "סול♯, {4} מוגדלת." },
        { kind: "tap", key: "סול פריגי", sig: -3, prompt: "איפה הצליל האופייני?", find: { tell: ["G", "phrygian"] }, meter: [4, 4], s: "q G4 Bb4 C5 D5 | Eb5 C5 h Ab4 | q Bb4 Ab4 F4 Ab4 | w G4", bpm: 100, why: "לה♭, {2} קטנה. היא נשענת על הבית מלמעלה." },
      ],
    },
    {
      id: "degree",
      title: "אקורדים במודוס",
      instructions: "כתבו דרגה לכל אקורד. אות גדולה למז'ורי, קטנה למינורי.",
      items: [
        { kind: "label", key: "לה דורי", sig: 1, prompt: "הבית הוא לה. מה הדרגות?", ask: { degree: ["A", "dorian"] }, palette: ["i", "ii", "III", "IV", "v", "VII"], meter: [4, 4], s: "h C5+E5+A5 A4+D5+F#5 | B4+D5+F#5 B4+D5+G5 | w C5+E5+A5", b: "h A2 D3 | B2 G2 | w A2", bpm: 76, why: "IV ו־ii הם אקורדי היסוד: בשניהם יש פה♯." },
        { kind: "label", key: "דו לידי", sig: 1, prompt: "הבית הוא דו. מה הדרגות?", ask: { degree: ["C", "lydian"] }, palette: ["I", "II", "iii", "V", "vi", "vii"], meter: [4, 4], s: "h E4+G4+C5 F#4+A4+D5 | G4+B4+E5 F#4+B4+D5 | A4+D5+F#5 G4+C5+E5", b: "h C3 D3 | E3 B2 | D3 C3", bpm: 76, why: "II ו־vii מכילים את פה♯." },
        { kind: "label", key: "סי פריגי", sig: 1, prompt: "הבית הוא סי. מה הדרגות?", ask: { degree: ["B", "phrygian"] }, palette: ["i", "II", "III", "iv", "VI", "vii"], meter: [4, 4], s: "h D4+F#4+B4 E4+G4+C5 | E4+G4+B4 E4+A4+C5 | E4+G4+C5 D4+F#4+B4", b: "h B2 C3 | E3 A2 | C3 B2", bpm: 76, why: "II ו־vii מחליפים את הדומיננטה. שניהם מכילים את דו." },
      ],
    },
    {
      id: "build",
      title: "לבנות אקורד יסוד",
      instructions: "בנו על המקלדת משולש מז'ורי או מינורי שמכיל את הצליל האופייני. הוא לא האקורד של הבית.",
      items: [
        { kind: "keys", key: "סול דורי", prompt: "משולש עם הצליל האופייני של סול דורי.", range: ["C4", "C6"], flats: true, want: [{ rule: "scale", tonic: "G", scale: "dorian" }, { rule: "tell", tonic: "G", scale: "dorian" }, { rule: "chords", are: ["Mm"] }], model: "C4 E4 G4", why: "דו מז'ור ולה מינור, שניהם עם מי." },
        { kind: "keys", key: "פה מיקסולידי", prompt: "משולש עם הצליל האופייני של פה מיקסולידי.", range: ["C4", "C6"], flats: true, want: [{ rule: "scale", tonic: "F", scale: "mixolydian" }, { rule: "tell", tonic: "F", scale: "mixolydian" }, { rule: "chords", are: ["Mm"] }], model: "Eb4 G4 Bb4", why: "מי♭ מז'ור ודו מינור, שניהם עם מי♭." },
        { kind: "keys", key: "רה פריגי", prompt: "משולש עם הצליל האופייני של רה פריגי.", range: ["C4", "C6"], flats: true, want: [{ rule: "scale", tonic: "D", scale: "phrygian" }, { rule: "tell", tonic: "D", scale: "phrygian" }, { rule: "chords", are: ["Mm"] }], model: "Eb4 G4 Bb4", why: "מי♭ מז'ור ודו מינור. אותם אקורדים כמו בשאלה הקודמת, ובית אחר." },
      ],
    },
    {
      id: "write",
      title: "לכתוב במודוס",
      instructions: "כתבו את הקו החסר. כל הצלילים מתוך המודוס, והצליל האופייני צריך להישמע.",
      items: [
        { kind: "write", key: "מי פריגי", prompt: "כתבו מנגינה מעל הבורדון. התחילו ממי וסיימו בו, בלי קפיצה גדולה מקווינטה.", open: ["s"], hints: { s: [0] }, meter: [4, 4], s: "q E5 D5 C5 B4 | A4 C5 h B4 | q G4 F4 h E4", b: "w E3+B3 | E3+B3 | E3+B3", bpm: 92, want: [{ rule: "scale", tonic: "E", scale: "phrygian", voices: ["s"] }, { rule: "tell", tonic: "E", scale: "phrygian", voices: ["s"] }, { rule: "leap", max: 7, voices: ["s"] }, { rule: "close", notes: "E", voices: ["s"] }], why: "הפה נשמע, והמי נשאר בית." },
        { kind: "write", key: "פה לידי", prompt: "הקול העליון חסר. בחרו לכל אקורד צליל מתוכו, בלי לחזור פעמיים ברצף על אותו צליל.", open: ["s"], meter: [4, 4], rn: "I II | vii II | I", s: "h C5 B4 | G4 B4 | w A4", a: "h A4 G4 | E4 G4 | w F4", b: "h F3+C4 G3+D4 | E3+B3 D3+G3 | w F3+C4", bpm: 76, want: [{ rule: "chords", are: ["Mm"] }, { rule: "tell", tonic: "F", scale: "lydian", voices: ["s"] }, { rule: "still", voices: ["s"] }, { rule: "leap", max: 7, voices: ["s"] }], why: "הסי בקול העליון, ולכן הלידי ברור." },
        { kind: "write", key: "דורי, מודולציה", prompt: "שתי התיבות הראשונות ברה דורי. המשיכו במי דורי, וסיימו במי.", open: ["s"], hints: { s: [0, 1, 2, 3, 4, 5] }, meter: [4, 4], s: "q A4 B4 C5 A4 | h G4 A4 | q B4 C#5 D5 B4 | h F#4 E4", b: "w D3+A3 | D3+A3 | E3+B3 | E3+B3", brackets: [{ from: 0, to: 5, text: "רה דורי" }, { from: 6, to: 11, text: "מי דורי" }], bpm: 92, want: [{ rule: "scale", tonic: "E", scale: "dorian", cols: [6, 7, 8, 9, 10, 11] }, { rule: "tell", tonic: "E", scale: "dorian", cols: [6, 7, 8, 9, 10, 11] }, { rule: "close", notes: "E", voices: ["s"] }, { rule: "leap", max: 7, voices: ["s"] }], why: "הדו♯ מכריז על הבית החדש: זה כבר לא רה דורי." },
      ],
    },
    {
      id: "hunt",
      title: "מישהו יצא מהמודוס",
      instructions: "הקישו על המקום שבו קרה משהו, או קבעו שהכול תקין.",
      items: [
        { kind: "hunt", key: "דו דורי", sig: -2, prompt: "המנגינה הייתה אמורה להישאר בדו דורי ולהיסגר בבית.", want: [{ rule: "scale", tonic: "C", scale: "dorian" }, { rule: "tell", tonic: "C", scale: "dorian" }, { rule: "close", notes: "C" }], plant: "scale", meter: [4, 4], s: "q C5 Bb4 A4 G4 | Eb4 F4 h G4 | q Ab4 G4 F4 D4 | w C4", bpm: 100, fix: { s: "q C5 Bb4 A4 G4 | Eb4 F4 h G4 | q A4 G4 F4 D4 | w C4" }, why: "לה♭ שייך לדו מינור טבעי. בדורי {6} גדולה." },
        { kind: "hunt", key: "לה מיקסולידי", sig: 2, prompt: "המנגינה הייתה אמורה להישאר בלה מיקסולידי ולהיסגר בבית.", want: [{ rule: "scale", tonic: "A", scale: "mixolydian" }, { rule: "tell", tonic: "A", scale: "mixolydian" }, { rule: "close", notes: "A" }], plant: "close", meter: [4, 4], s: "q A4 C#5 E5 F#5 | G5 E5 h F#5 | q E5 D5 C#5 B4 | w D5", bpm: 100, fix: { s: "q A4 C#5 E5 F#5 | G5 E5 h F#5 | q E5 D5 C#5 B4 | w A4" }, why: "כל הצלילים נכונים, אבל הסיום על רה הופך את רה לבית. עכשיו זה רה מז'ור." },
        { kind: "hunt", key: "סי♭ לידי", sig: -1, prompt: "המנגינה הייתה אמורה להישאר בסי♭ לידי ולהיסגר בבית.", want: [{ rule: "scale", tonic: "Bb", scale: "lydian" }, { rule: "tell", tonic: "Bb", scale: "lydian" }, { rule: "close", notes: "Bb" }], plant: null, meter: [4, 4], s: "q F4 E4 D4 F4 | G4 A4 h F4 | q E4 G4 A4 C5 | w Bb4", bpm: 100, why: "מי הוא הצליל האופייני, והוא נשמע פעמיים." },
      ],
    },
    {
      id: "quiz",
      title: "להבדיל בין השניים",
      instructions: "נגנו, הסתכלו בתווים וענו.",
      items: [
        { kind: "quiz", key: "מה השתנה", prompt: "מה קורה באמצע הקטע?", music: { meter: [4, 4], s: "q G4 A4 B4 D5 | h C5 B4 | q G4 Ab4 Bb4 D5 | h C5 Bb4", b: "w G2+D3 | G2+D3 | G2+D3 | G2+D3", bpm: 96 }, options: ["הבית נשאר והמודוס מתחלף", "הבית זז והמודוס נשאר", "שום דבר לא משתנה"], answer: 0, why: "הבס לא זז. סי ולה הפכו לסי♭ ולה♭: ממז'ורי לפריגי." },
        { kind: "quiz", key: "דורי ומסביב", prompt: "אחד האקורדים מושך את האוזן אל מחוץ לרה דורי. איזה?", music: { meter: [4, 4], s: "h F4+A4+D5 E4+G4+B4 | F4+A4+C5 F4+B4+D5 | w F4+A4+D5", b: "h D3 E3 | F3 G2 | w D3", words: ["1", "2", "3", "4", "5"], bpm: 76 }, options: ["2", "3", "4"], answer: 2, is: [{ rule: "chords", are: ["7"], cols: [3] }], why: "סול עם פה הוא ספטאקורד דומיננטי. הסיום ברה נשמע כמו הפתעה." },
        { kind: "quiz", key: "חתימה", prompt: "כמה סימני היתק יש במי לידי?", options: ["חמישה דיאזים", "ארבעה דיאזים", "שלושה דיאזים"], answer: 0, why: "במי מז'ור ארבעה, ובלידי מתווסף לה♯." },
      ],
    },
    {
      id: "open",
      title: "למחברת",
      instructions: "בלי בדיקה. ליד הפסנתר.",
      items: [
        {
          kind: "open",
          prompt: "בחרו שיר ילדים במז'ור והעבירו אותו בין המודוסים.",
          steps: [
            "כתבו את המנגינה מדו, ואז שוב בלידי, במיקסולידי, בדורי ובפריגי, תמיד מדו.",
            "בכל גרסה סמנו את הצליל האופייני. אם הוא לא מופיע במנגינה, הוסיפו אותו באקורד.",
            "לוו כל גרסה באקורד הבית ובאקורד יסוד אחד.",
            "נגנו את כולן ברצף, מהבהירה לכהה.",
          ],
        },
      ],
    },
  ],
};
