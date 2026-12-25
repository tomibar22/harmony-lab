import type { Chord, Example } from "../lesson";

const D4 = "w C3+G3 | C3+G3 | C3+G3 | C3+G3";

/** Two tunes from one scale: only one of them lets it be heard. */
export const SHAPES: Example[] = [
  { label: "בלי הרווחים", meter: [4, 4], s: "q G4 F4 E4 G4 | h C5 G4 | q F4 E4 G4 E4 | w C4", b: D4, bpm: 96, is: [{ rule: "scale", tonic: "C", scale: "doubleHarmonic" }, { rule: "scale", tonic: "C", scale: "ionian" }], note: "כל הצלילים שייכים להרמוני כפול, אבל גם לדו מז'ור. אי אפשר לדעת איזה סולם זה." },
  { label: "עם הרווחים", meter: [4, 4], s: "q G4 Ab4 B4 C5 | B4 Ab4 h G4 | q F4 E4 Db4 E4 | h Db4 C4", b: D4, bpm: 96, is: [{ rule: "all", tonic: "C", scale: "doubleHarmonic" }, { rule: "scale", tonic: "C", scale: "doubleHarmonic" }], note: "לה♭–סי ורה♭–מי: שני רווחים של טון וחצי. עכשיו הסולם ברור." },
];

export const TUNES: Example[] = [
  { label: "הונגרי מינורי", meter: [4, 4], s: "q C5 B4 Ab4 G4 | q. F#4 e G4 h Eb4 | q D4 Eb4 F#4 G4 | h D4 C4", b: D4, bpm: 92, is: [{ rule: "all", tonic: "C", scale: "hungarianMinor" }, { rule: "scale", tonic: "C", scale: "hungarianMinor" }], note: "הקוורטה מוגבהת, ולסול יש חצי טון מכל צד: פה♯ ולה♭." },
  { label: "סולם העיליים", meter: [4, 4], s: "q. E4 e F#4 h G4 | q A4 Bb4 A4 G4 | F#4 E4 D4 E4 | w C4", b: D4, bpm: 92, is: [{ rule: "all", tonic: "C", scale: "overtone" }, { rule: "scale", tonic: "C", scale: "overtone" }], note: "למטה לידי, למעלה מיקסולידי. קרוב לעיליים הראשונים של דו." },
  { label: "נפוליטני מינורי", meter: [4, 4], s: "q G4 Ab4 G4 F4 | Eb4 F4 h G4 | q Ab4 G4 Eb4 Db4 | h B3 C4", b: D4, bpm: 92, is: [{ rule: "all", tonic: "C", scale: "neapolitanMinor" }, { rule: "scale", tonic: "C", scale: "neapolitanMinor" }], note: "לבית מגיעים משני צדדים, בחצי טון מלמעלה ומלמטה." },
];

export const CADENCES: Example[] = [
  { label: "הרמוני כפול", meter: [4, 4], s: "h E4+G4+C5 F4+Ab4+Db5 | F4+Ab4+C5 F4+Ab4+Db5 | w E4+G4+C5", b: "h C3 Db3 | F2 Db3 | w C3", rn: "I II | iv II | I", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "doubleHarmonic" }, { rule: "chords", are: ["Mm"] }], note: "שני משולשים מז'וריים במרחק חצי טון. יחד יש בהם כבר חמישה מצלילי הסולם." },
  { label: "סולם העיליים", meter: [4, 4], s: "h E4+G4+C5 F#4+A4+D5 | D4+G4+Bb4 F#4+A4+D5 | w E4+G4+C5", b: "h C3 D3 | G2 D3 | w C3", rn: "I II | v II | I", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "overtone" }, { rule: "chords", are: ["Mm"] }], note: "II מביא את פה♯, ו־v מביא את סי♭. שניהם יחד הם הסולם." },
  { label: "הונגרי מינורי", meter: [4, 4], s: "h Eb4+G4+C5 Eb4+Ab4+C5 | D4+F#4+B4 D4+G4+B4 | w Eb4+G4+C5", b: "h C3 Ab2 | B2 G2 | w C3", rn: "i VI | vii V | i", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "hungarianMinor" }, { rule: "chords", are: ["Mm"] }], note: "המשולש על {7} מינורי, עם פה♯. אקורד כזה לא קיים בשום מז'ור או מינור." },
];

/** Chords from one scale that are not triads. */
export const FREE: Chord[] = [
  { label: "משולש", notes: "C4 Eb4 G4", note: "דרגה, ועליה כל צליל שני. כך רגילים לבנות." },
  { label: "קוורטות", notes: "C4 F#4 B4", note: "אותו סולם, כל צליל רביעי. דו–פה♯ טריטון, ומעליו קוורטה." },
  { label: "חמישה", notes: "C3 G3 D4 F#4 B4", note: "פתוח למטה, צבעוני למעלה. פה♯ וסי עושים כאן את כל העבודה." },
];

/** The same notes with another home. */
export const HOMES: Example[] = [
  { label: "בית על דו", meter: [4, 4], s: "q C5 B4 Ab4 G4 | F4 E4 Db4 E4 | w C4", b: "w C3+G3 | C3+G3 | C3+G3", bpm: 96, is: [{ rule: "all", tonic: "C", scale: "doubleHarmonic" }, { rule: "scale", tonic: "C", scale: "doubleHarmonic" }], note: "הרמוני כפול על דו." },
  { label: "בית על פה", meter: [4, 4], s: "q F4 E4 F4 G4 | Ab4 B4 C5 Db5 | C5 B4 Ab4 G4 | w F4", b: "w F3+C4 | F3+C4 | F3+C4 | F3+C4", bpm: 96, is: [{ rule: "all", tonic: "F", scale: "hungarianMinor" }, { rule: "scale", tonic: "C", scale: "doubleHarmonic" }], note: "אותם שבעה צלילים בדיוק. מפה הם נשמעים הונגרי מינורי." },
];

export const MIRRORS: Example[] = [
  { label: "הרמוני כפול", meter: [4, 4], s: "q C4 Db4 E4 F4 | G4 Ab4 B4 C5", b: "q C4 B3 Ab3 G3 | F3 E3 Db3 C3", bpm: 84, is: [{ rule: "mirror", axis: "C4" }, { rule: "scale", tonic: "C", scale: "doubleHarmonic" }], note: "למטה כל מרווח הפוך, ובכל זאת התקבל אותו סולם. הוא המראה של עצמו." },
  { label: "מינור הרמוני", meter: [4, 4], s: "q C4 D4 Eb4 F4 | G4 Ab4 B4 C5", b: "q C4 Bb3 A3 G3 | F3 E3 Db3 C3", bpm: 84, is: [{ rule: "mirror", axis: "C4" }, { rule: "scale", tonic: "C", scale: "harmonicMinor", voices: ["s"] }], note: "כאן למטה התקבל סולם אחר, עם מי ורה♭. שני סולמות מרעיון אחד." },
];

export const EIGHT: Example[] = [
  { label: "הסולם", meter: [4, 4], s: "q C4 Db4 Eb4 E4 | F#4 G4 A4 Bb4 | w C5", bpm: 120, is: [{ rule: "all", tonic: "C", scale: "octatonic" }, { rule: "scale", tonic: "C", scale: "octatonic" }], note: "חצי טון, טון, חצי טון, טון. אחרי כל טרצה קטנה הדגם מתחיל מחדש." },
  { label: "ארבעה בתים", meter: [4, 4], s: "h E4+G4+C5 G4+Bb4+Eb5 | F#4+A#4+C#5 E4+A4+C#5 | w E4+G4+C5", b: "h C3 Eb3 | F#3 A2 | w C3", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "octatonic" }, { rule: "chords", are: ["M"] }, { rule: "roots", cycle: ["thirds"] }], note: "דו, מי♭, פה♯ ולה, כולם מז'וריים, כולם מהסולם הזה. אף אחד מהם לא יותר בית מהאחרים." },
];

export const VERDI: Example[] = [
  { label: "עולה", credit: "ורדי, הסולם האניגמטי מתוך Ave Maria", meter: [4, 4], s: "q C4 Db4 E4 F#4 | G#4 A#4 B4 C5", bpm: 100, is: [{ rule: "all", tonic: "C", scale: "enigmatic" }, { rule: "scale", tonic: "C", scale: "enigmatic" }], note: "חצי טון, טון וחצי, שלושה טונים שלמים, ושני חצאי טון בסוף." },
  { label: "יורד", credit: "ורדי, הסולם האניגמטי מתוך Ave Maria", meter: [4, 4], s: "q C5 B4 A#4 G#4 | F4 E4 Db4 C4", bpm: 100, is: [{ rule: "close", notes: "C" }], note: "בירידה פה♯ הופך לפה. גם סולם מומצא יכול להתנהג אחרת בכל כיוון, כמו המינור המלודי." },
];
