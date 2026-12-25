import type { Example } from "../lesson";
import type { ScaleId } from "../engine/scales";

const DRONE = "w D3+A3 | D3+A3 | D3+A3";

/** Seven white keys, four homes. */
export const WHITE: Example[] = [
  { label: "בית על רה", meter: [4, 4], s: "q D5 C5 B4 A4 | q F4 G4 h A4 | q G4 E4 h D4", b: DRONE, bpm: 92, is: [{ rule: "scale", tonic: "D", scale: "dorian" }, { rule: "tell", tonic: "D", scale: "dorian" }], note: "דורי: מינור עם סקסטה גדולה. הסי הוא שמבהיר אותו." },
  { label: "בית על מי", meter: [4, 4], s: "q B4 C5 B4 A4 | q G4 A4 h B4 | q G4 F4 h E4", b: "w E3+B3 | E3+B3 | E3+B3", bpm: 92, is: [{ rule: "scale", tonic: "E", scale: "phrygian" }, { rule: "tell", tonic: "E", scale: "phrygian" }], note: "פריגי: מינור עם סקונדה קטנה. הפה נשען על הבית מלמעלה." },
  { label: "בית על פה", meter: [4, 4], s: "q C5 B4 A4 G4 | q A4 B4 h C5 | q D5 B4 h C5", b: "w F3+C4 | F3+C4 | F3+C4", bpm: 92, is: [{ rule: "scale", tonic: "F", scale: "lydian" }, { rule: "tell", tonic: "F", scale: "lydian" }], note: "לידי: מז'ור עם קוורטה מוגדלת. המרחק פה–סי מאיר את כל הסולם." },
  { label: "בית על סול", meter: [4, 4], s: "q B4 C5 D5 E5 | q F5 E5 h D5 | q A4 F4 h G4", b: "w G2+D3 | G2+D3 | G2+D3", bpm: 92, is: [{ rule: "scale", tonic: "G", scale: "mixolydian" }, { rule: "tell", tonic: "G", scale: "mixolydian" }], note: "מיקסולידי: מז'ור עם ספטימה קטנה. אין צליל מוביל, והסיום רך." },
];

/** The two chords that hold the tell-tale note, and the tonic. */
export const CADENCES: Example[] = [
  { label: "דורי", meter: [4, 4], s: "h F4+A4+D5 G4+B4+D5 | G4+B4+E5 G4+B4+D5 | w F4+A4+D5", b: "h D3 G3 | E3 G3 | w D3", rn: "i IV | ii IV | i", bpm: 76, is: [{ rule: "scale", tonic: "D", scale: "dorian" }, { rule: "tell", tonic: "D", scale: "dorian", times: 3 }, { rule: "chords", are: ["Mm"] }], note: "הסי נמצא באקורד המז'ורי על {4} ובמינורי על {2}. שניהם לא קיימים במינור רגיל." },
  { label: "פריגי", meter: [4, 4], s: "h G4+B4+E5 F4+A4+C5 | F4+A4+D5 F4+A4+C5 | w E4+G4+B4", b: "h E3 F3 | D3 F3 | w E3", rn: "i II | vii II | i", bpm: 76, is: [{ rule: "scale", tonic: "E", scale: "phrygian" }, { rule: "chords", are: ["Mm"] }], note: "אקורד מז'ורי חצי טון מעל הבית. הוא תופס את מקומה של הדומיננטה." },
  { label: "לידי", meter: [4, 4], s: "h F4+A4+C5 G4+B4+D5 | G4+B4+E5 G4+B4+D5 | w F4+A4+C5", b: "h F3 G2 | E3 G2 | w F2", rn: "I II | vii II | I", bpm: 76, is: [{ rule: "scale", tonic: "F", scale: "lydian" }, { rule: "chords", are: ["Mm"] }], note: "שני אקורדים מז'וריים במרחק טון, על {1} ועל {2}. זה הסימן של הלידי." },
  { label: "מיקסולידי", meter: [4, 4], s: "h B4+D5+G5 A4+C5+F5 | A4+D5+F5 A4+C5+F5 | w B4+D5+G5", b: "h G2 A2 | D3 F2 | w G2", rn: "I VII6 | v VII | I", bpm: 76, is: [{ rule: "scale", tonic: "G", scale: "mixolydian" }, { rule: "chords", are: ["Mm"] }], note: "כאן {7} היא שורש של אקורד מז'ורי, והאקורד על {5} מינורי." },
];

export const ESCAPE: Example[] = [
  { label: "נשארים ברה", meter: [4, 4], s: "h F4+A4+D5 G4+B4+D5 | w F4+A4+D5", b: "h D3 G2 | w D3", bpm: 72, is: [{ rule: "close", notes: "D F A" }, { rule: "chords", are: ["Mm"] }], note: "האקורד על סול הוא משולש פשוט. אין בו פה, ולכן אין משיכה למקום אחר." },
  { label: "בורחים לדו", meter: [4, 4], s: "h F4+A4+D5 F4+B4+D5 | w E4+G4+C5", b: "h D3 G2 | w C3", bpm: 72, mark: [1], is: [{ rule: "chords", are: ["7"], cols: [1] }], note: "הוספנו פה, וסי–פה הוא טריטון. האוזן שומעת דומיננטה של דו מז'ור והבית מתחלף." },
];

const tune = (label: string, scale: ScaleId, sig: number, s: string, note: string): Example => ({ label, sig, meter: [4, 4], s, b: DRONE, bpm: 100, note, is: [{ rule: "scale", tonic: "D", scale }, { rule: "all", tonic: "D", scale }] });
/** One tune, from the brightest light to the darkest. */
export const SHADES: Example[] = [
  tune("לידי", "lydian", 3, "q D4 F#4 A4 B4 | A4 G#4 F#4 E4 | C#4 E4 h D4", "הבהיר ביותר. שלושה דיאזים."),
  tune("יוני", "ionian", 2, "q D4 F#4 A4 B4 | A4 G4 F#4 E4 | C#4 E4 h D4", "המז'ור הרגיל. {4} ירדה בחצי טון."),
  tune("מיקסולידי", "mixolydian", 1, "q D4 F#4 A4 B4 | A4 G4 F#4 E4 | C4 E4 h D4", "גם {7} ירדה. הסיום כבר לא דוחף."),
  tune("דורי", "dorian", 0, "q D4 F4 A4 B4 | A4 G4 F4 E4 | C4 E4 h D4", "הטרצה קטנה עכשיו. זה האמצע: הדורי הוא גם ההיפוך של עצמו."),
  tune("אאולי", "aeolian", -1, "q D4 F4 A4 Bb4 | A4 G4 F4 E4 | C4 E4 h D4", "המינור הטבעי. {6} ירדה."),
  tune("פריגי", "phrygian", -2, "q D4 F4 A4 Bb4 | A4 G4 F4 Eb4 | C4 Eb4 h D4", "הכהה מכל אלה. גם {2} ירדה."),
];

export const MOVING: Example[] = [
  { label: "מרכז חדש", meter: [4, 4], s: "q D5 B4 C5 A4 | h G4 A4 | q F5 D5 Eb5 C5 | h Bb4 C5", b: "w D3+A3 | D3+A3 | F3+C4 | F3+C4", bpm: 92, brackets: [{ from: 0, to: 5, text: "רה דורי" }, { from: 6, to: 11, text: "פה דורי" }], is: [{ rule: "scale", tonic: "D", scale: "dorian", cols: [0, 1, 2, 3, 4, 5] }, { rule: "scale", tonic: "F", scale: "dorian", cols: [6, 7, 8, 9, 10, 11] }], note: "*מודולציה מודלית:* אותו מודוס, בית אחר. כל המבנה עבר טרצה קטנה למעלה." },
  { label: "צבע חדש", meter: [4, 4], s: "q D5 B4 C5 A4 | h G4 A4 | q D5 B4 C#5 A4 | h G#4 A4", b: "w D3+A3 | D3+A3 | D3+A3 | D3+A3", bpm: 92, brackets: [{ from: 0, to: 5, text: "רה דורי" }, { from: 6, to: 11, text: "רה לידי" }], is: [{ rule: "scale", tonic: "D", scale: "dorian", cols: [0, 1, 2, 3, 4, 5] }, { rule: "scale", tonic: "D", scale: "lydian", cols: [6, 7, 8, 9, 10, 11] }], note: "*חילוף מודלי:* הבית נשאר, המודוס מתחלף. כמו לשנות תאורה באותו חדר." },
  { label: "שניהם יחד", meter: [4, 4], s: "q D5 C#5 B4 A4 | G#4 B4 h A4", b: "h D3 Eb3 | q F3 Eb3 h D3", bpm: 80, brackets: [{ from: 0, to: 6, text: "למעלה לידי, למטה פריגי" }], is: [{ rule: "scale", tonic: "D", scale: "lydian", voices: ["s"] }, { rule: "scale", tonic: "D", scale: "phrygian", voices: ["b"] }], note: "*פולימודליות:* שני מודוסים בבת אחת מעל אותו בית. רה מחזיק אותם יחד." },
];

export const LOCRIAN: Example[] = [
  { label: "בלי קווינטה", meter: [4, 4], s: "q B4 C5 D5 E5 | F5 D5 h C5 | q D5 C5 h B4", b: "w B2+D3 | A2+E3 | B2+D3", bpm: 84, is: [{ rule: "scale", tonic: "B", scale: "locrian" }, { rule: "tell", tonic: "B", scale: "locrian" }], note: "הקווינטה המוקטנת מופיעה רק בקו. באקורד של הבית נשארו שורש וטרצה." },
  { label: "על נקודת עוגב", meter: [4, 4], s: "h D5+F5 C5+E5 | D5+F5 C5+E5 | w B4+D5", b: "w B2+B3 | B2+B3 | B2+B3", bpm: 72, is: [{ rule: "scale", tonic: "B", scale: "locrian" }], note: "הבס חוזר על הבית עד שהאוזן מקבלת אותו, למרות הטריטון שמעליו." },
];

export const FOLK: Example[] = [
  { label: "שרוולים ירוקים", credit: "Greensleeves, שיר אנגלי מן המאה ה־16, תחילת הבית", sig: 1, meter: [3, 4], s: "q A4 | h C5 q D5 | q. E5 e F#5 q E5 | h D5 q B4 | q. G4 e A4 q B4 | h C5 q A4", excerpt: true, bpm: 126, mark: [4], is: [{ rule: "scale", tonic: "A", scale: "dorian" }, { rule: "tell", tonic: "A", scale: "dorian" }], note: "לה דורי. הפה♯ בשיא הקו הוא {6} גדולה. בגרסאות אחרות של השיר הוא פה, וזה כבר מינור טבעי." },
  { label: "המלח השיכור", credit: "Drunken Sailor, שיר מלחים, סוף הבית", meter: [4, 4], s: "q A4 e A4 A4 q A4 e A4 A4 | q A4 B4 C5 D5 | C5 A4 G4 E4 | h D4 D4", excerpt: true, bpm: 126, mark: [7], is: [{ rule: "scale", tonic: "D", scale: "dorian" }, { rule: "tell", tonic: "D", scale: "dorian" }, { rule: "close", notes: "D" }], note: "הסי עולה בכיוון הרה הגבוה, והסיום יורד בלי צליל מוביל: מי ואז רה." },
];
