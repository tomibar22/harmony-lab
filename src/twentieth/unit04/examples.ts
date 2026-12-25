import type { Example } from "../lesson";

/** One pentatonic scale with four homes. */
export const FIVES: Example[] = [
  { label: "בית על דו", meter: [4, 4], s: "q E4 G4 A4 G4 | C5 A4 h G4 | q E4 D4 h C4", b: "w C3+G3 | C3+G3 | C3+G3", bpm: 96, is: [{ rule: "all", tonic: "C", scale: "pentatonic" }, { rule: "scale", tonic: "C", scale: "pentatonic" }], note: "דו–רה–מי–סול–לה. טרצה גדולה מעל הבית: מז'ורי." },
  { label: "בית על לה", meter: [4, 4], s: "q C5 D5 E5 D5 | C5 A4 h G4 | q E4 G4 h A4", b: "w A2+E3 | A2+E3 | A2+E3", bpm: 96, is: [{ rule: "all", tonic: "A", scale: "minorPentatonic" }, { rule: "scale", tonic: "C", scale: "pentatonic" }], note: "אותם צלילים, עם טרצה קטנה מעל הבית: הפנטטוני המינורי." },
  { label: "בית על רה", meter: [4, 4], s: "q A4 G4 E4 G4 | h A4 C5 | q G4 E4 h D4", b: "w D3+A3 | D3+A3 | D3+A3", bpm: 96, is: [{ rule: "all", tonic: "C", scale: "pentatonic" }, { rule: "scale", tonic: "C", scale: "pentatonic" }, { rule: "close", notes: "D A" }], note: "מעל רה אין טרצה בכלל. לא מז'ורי ולא מינורי." },
  { label: "בית על סול", meter: [4, 4], s: "q D5 C5 A4 C5 | h D5 E5 | q D5 A4 h G4", b: "w G2+D3 | G2+D3 | G2+D3", bpm: 96, is: [{ rule: "all", tonic: "C", scale: "pentatonic" }, { rule: "scale", tonic: "C", scale: "pentatonic" }, { rule: "close", notes: "G D" }], note: "גם כאן בלי טרצה, אבל עם סקסטה גדולה. פתוח ובהיר יותר." },
];

export const STATIC: Example[] = [
  { label: "חמישייה אחת", meter: [4, 4], s: "h E4+A4+D5 G4+C5+E5 | D4+G4+C5 E4+A4+D5 | w G4+C5+E5", b: "h C3+G3 A2+E3 | G2+D3 A2+E3 | w C3+G3", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "pentatonic" }, { rule: "without", tension: ["tritone", "sharp"] }], note: "כל אקורד אפשרי, ואף אחד לא דוחף הלאה. יפה, ואחרי דקה עומד במקום." },
  { label: "מתחלפת", meter: [4, 4], s: "h E4+A4+D5 G4+C5+E5 | G4+C5+F5 F4+Bb4+Eb5 | w G4+C5+E5", b: "h C3+G3 A2+E3 | Eb3+Bb3 Bb2+F3 | w C3+G3", bpm: 72, brackets: [{ from: 0, to: 1, text: "מדו" }, { from: 2, to: 3, text: "ממי♭" }], is: [{ rule: "scale", tonic: "C", scale: "pentatonic", cols: [0, 1, 4] }, { rule: "scale", tonic: "Eb", scale: "pentatonic", cols: [2, 3] }], note: "אותו סוג אקורדים, אבל החמישייה עלתה בטרצה קטנה וחזרה. עכשיו יש תנועה." },
];

export const DRESSED: Example[] = [
  { label: "מנגינה בלבד", meter: [4, 4], s: "h E5 D5 | C5 A4 | w G4", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "pentatonic" }], note: "ארבעה צלילים יורדים, מתוך דו פנטטוני." },
  { label: "עם אקורדים חופשיים", meter: [4, 4], s: "h E5 D5 | C5 A4 | w G4", a: "h A4+C#5 F4+Bb4 | Eb4+Ab4 C4+F4 | w C4+E4", b: "h A2 Bb2 | Ab2 F2 | w C3", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "pentatonic", voices: ["s"] }, { rule: "chords", are: ["M"] }], note: "כל צליל במנגינה הוא חלק ממשולש מז'ורי, והמשולשים הולכים למקומות שהסולם לא מכיר." },
];

export const WHOLE: Example[] = [
  { label: "כולם יחד", meter: [4, 4], s: "h E4+G#4+C5 F#4+A#4+D5 | G#4+C5+E5 F#4+A#4+D5 | w E4+G#4+C5", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "wholeTone" }, { rule: "chords", are: ["A"] }], note: "כל המשולשים מוגדלים, וכולם נשמעים אותו דבר. זו המגבלה של הסולם." },
  { label: "כיוונים הפוכים", meter: [4, 4], s: "q E4+G#4 F#4+A#4 G#4+C5 A#4+D5 | h C5+E5 G#4+C5", b: "q C4 A#3 G#3 F#3 | h E3 C3", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "wholeTone" }], note: "אותם צלילים, אבל הבס יורד כשהקולות העליונים עולים. המרחקים משתנים, ואיתם הצבע." },
  { label: "מתחלפים", meter: [4, 4], s: "h E4+G#4+C5 F4+A4+C#5 | F#4+A#4+D5 F4+A4+C#5 | w E4+G#4+C5", b: "h C3 G2 | F#2 G2 | w C3", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "wholeTone", cols: [0, 2, 4] }, { rule: "scale", tonic: "Db", scale: "wholeTone", cols: [1, 3] }], note: "יש רק שני סולמות כאלה. המעבר ביניהם מחדש את האוזן, וגם מחזיר צעד של חצי טון." },
];

export const TWELVE: Example[] = [
  { label: "קו כרומטי, הרמוניה פשוטה", meter: [4, 4], s: "e G4 G#4 A4 A#4 B4 C5 C#5 D5 | D#5 E5 D5 C#5 C5 B4 A#4 A4 | w G4", a: "w E4 | F4 | E4", b: "w C3 | F3 | C3", bpm: 84, is: [{ rule: "leap", max: 2, voices: ["s"] }], note: "למטה טוניקה, סובדומיננטה וחזרה. הקו הכרומטי מתלבש עליהן כמו בד." },
  { label: "קו פשוט, הרמוניה כרומטית", meter: [4, 4], s: "h G4 A4 | B4 C5 | w G4", a: "h Eb4 D4 | G#4 Ab4 | w E4", t: "h Bb3 F#3 | E4 Eb4 | w C4", b: "h Eb3 D3 | E3 Ab2 | w C3", bpm: 72, is: [{ rule: "scale", tonic: "C", scale: "ionian", voices: ["s"] }, { rule: "chords", are: ["M"] }], note: "המנגינה כולה מדו מז'ור. ההרמוניה עוברת במי♭, רה, מי ולה♭." },
  { label: "שניהם", meter: [4, 4], s: "q G4 Ab4 A4 Bb4 | h B4 C5 | w B4", a: "q E4 F4 F#4 G4 | h G#4 Ab4 | w G4", t: "q C4 Db4 D4 Eb4 | h E4 Eb4 | w D4", b: "q C3 Db3 D3 Eb3 | h E3 Ab2 | w G2", bpm: 66, is: [{ rule: "chords", are: ["Mm"] }], note: "ארבעה אקורדים מחליקים בחצאי טונים. כבר לא ברור איפה הבית, עד סול." },
];

export const REAL: Example[] = [
  { label: "דבוז'אק", credit: "דבוז'אק, סימפוניה מס׳ 9, פרק שני, תחילת הנושא", sig: -5, meter: [4, 4], s: "e. F4 s Ab4 q Ab4 e. F4 s Eb4 q Db4 | e. Eb4 s F4 e. Ab4 s F4 h Eb4", excerpt: true, bpm: 52, is: [{ rule: "scale", tonic: "Db", scale: "pentatonic" }], note: "ארבעה צלילים מתוך רה♭ פנטטוני. ההרמוניה המלאה מגיעה רק אחר כך." },
  { label: "דביסי", credit: "דביסי, הנערה בעלת שיער הפשתן, הפתיחה", sig: -6, meter: [3, 4], s: "q. Db5 s Bb4 Gb4 e Eb4 s Gb4 Bb4 | q. Db5 s Bb4 Gb4 e Eb4 s Gb4 Bb4", excerpt: true, bpm: 66, is: [{ rule: "scale", tonic: "Gb", scale: "pentatonic" }], note: "קו אחד בלי ליווי. בית על סול♭ או על מי♭? דביסי לא ממהר לגלות." },
];
