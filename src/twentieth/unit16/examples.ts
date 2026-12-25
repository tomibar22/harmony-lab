import type { Example } from "../lesson";

const C_LINE = { rule: "scale", tonic: "C", scale: "ionian" } as const;
const X = "chord" as const;
const WHITE = "w C3+E3+G3 | w A2+E3+C4";

export const SMALL: Example[] = [
  { label: "עובר", meter: [4, 4], s: "q C5 D5 E5 G5 | A5 B5 h C6", b: WHITE, bpm: 92, markIn: "s", mark: [1, 5], is: [{ rule: "ornaments", are: [X, "passing", X, X, X, "passing", X] }], note: "נכנסים בצעד וממשיכים באותו כיוון. גשר בין שני צלילים של האקורד." },
  { label: "שכן", meter: [4, 4], s: "q E5 F5 E5 G5 | A5 G#5 h A5", b: WHITE, bpm: 92, markIn: "s", mark: [1, 5], is: [{ rule: "ornaments", are: [X, "neighbor", X, X, X, "neighbor", X] }], note: "צעד החוצה וחזרה הביתה. סול♯ בא מחוץ לסולם, וזה רק מוסיף חן." },
  { label: "בורח", meter: [4, 4], s: "q E5 F5 C5 G5 | e A5 B5 q E5 h C5", b: WHITE, bpm: 92, markIn: "s", mark: [1, 5], is: [{ rule: "ornaments", are: [X, "escape", X, X, X, "escape", X, X] }], note: "נכנסים בצעד ועוזבים בקפיצה. רמז לכיוון אחד, והליכה לאחר." },
  { label: "אפוג'טורה", meter: [4, 4], s: "h F#5 G5 | q B4 C5 h E5", b: WHITE, bpm: 80, markIn: "s", mark: [0, 2], is: [{ rule: "ornaments", are: ["appoggiatura", X, "appoggiatura", X, X] }], note: "נוחתים בקפיצה על צליל זר, ונשענים ממנו פנימה בצעד. הקישוט הכי רגשי." },
  { label: "עיכוב", meter: [4, 4], s: "h E5 G5~ | G5 F5~ | F5 E5", b: "w C3+E3+G3 | w F3+A3+C4 | w C3+E3+G3", bpm: 80, markIn: "s", mark: [2, 4], is: [{ rule: "ornaments", are: [X, X, "suspension", X, "suspension", X] }], note: "האקורד כבר התחלף, והצליל עוד לא. הוא יורד רגע אחרי כולם." },
  { label: "אנטיציפציה", meter: [4, 4], s: "h. E5 q F5 | h. F5 q G5 | w G5", b: "w C3+E3+G3 | w F3+A3+C4 | w C3+E3+G3", bpm: 92, markIn: "s", mark: [1, 3], is: [{ rule: "ornaments", are: [X, "anticipation", X, "anticipation", X] }], note: "ההפך מעיכוב. הצליל מגיע לפני האקורד שלו." },
  { label: "חופשי", meter: [4, 4], s: "q G5 C#5 E5 C5 | A5 D#5 h C5", b: WHITE, bpm: 92, markIn: "s", mark: [1, 5], is: [{ rule: "ornaments", are: [X, "free", X, X, X, "free", X] }], note: "קופצים אליו וקופצים ממנו. הוא לא שייך לאף אחד, והוא צבע נקי." },
];

export const LARGE: Example[] = [
  { label: "אקורד עובר", meter: [4, 4], s: "h E4+G4+C5 F4+A4+D5 | w G4+B4+E5", b: "w C3+G3 | w C3+G3", bpm: 66, mark: [1], is: [{ rule: "planing", tonic: "C", scale: "ionian", voices: ["s"] }], note: "שלושה צלילים עוברים יחד. היד נעה, והבס מחכה." },
  { label: "אקורד שכן", meter: [4, 4], s: "h E4+G4+C5 F4+Ab4+Db5 | w E4+G4+C5", b: "w C3+G3 | w C3+G3", bpm: 66, mark: [1], is: [{ rule: "parallel", voices: ["s"] }], note: "חצי טון למעלה וחזרה, בכל הקולות. לרגע נשמעים שני משולשים." },
  { label: "אקורד נשען", meter: [4, 4], s: "h D#4+F#4+B4 E4+G4+C5", b: "w C3+G3", bpm: 60, markIn: "s", mark: [0], is: [{ rule: "parallel", voices: ["s"] }], note: "סי מז'ור על דו, ואז הביתה. אפוג'טורה בשלושה קולות." },
  { label: "אקורד מעוכב", meter: [4, 4], s: "w F4+A4+D5~ | h F4+A4+D5 E4+G4+C5", b: "w D3+A3 | w C3+G3", bpm: 66, markIn: "s", mark: [1], is: [{ rule: "planing", tonic: "C", scale: "ionian", voices: ["s"] }], note: "הבס כבר בדו, והיד למעלה עוד ברה מינור." },
  { label: "בלי פתרון", meter: [4, 4], s: "h E4+G4+C5 E4+G4+D5 | w E4+A4+D5", b: "w C3+G3 | w B2", bpm: 66, mark: [1], is: [{ rule: "chords", are: ["M"], cols: [0] }, { rule: "chords", are: ["P4"], cols: [2] }], note: "רה נכנס כקישוט ולא חוזר. הוא מושך את כולם איתו, ופתאום אנחנו באקורד של קוורטות." },
];

export const LOCAL: Example[] = [
  { label: "כל שורש הוא טוניקה", meter: [4, 4], s: "e E5 F#5 G5 B5 q A5 G5 | e G5 A5 Bb5 D5 q C5 Bb4 | e F5 G5 Ab5 C5 q Bb4 Ab4 | w G4", b: "w C3+E3+G3 | w Eb3+G3+Bb3 | w Db3+F3+Ab3 | w C3+E3+G3", bpm: 92, is: [{ rule: "scale", tonic: "C", scale: "lydian", cols: [0, 1, 2, 3, 4, 5] }, { rule: "scale", tonic: "Eb", scale: "lydian", cols: [6, 7, 8, 9, 10, 11] }, { rule: "scale", tonic: "Db", scale: "lydian", cols: [12, 13, 14, 15, 16, 17] }], note: "מעל כל אקורד מנגנים סולם שמתחיל מהשורש שלו. המנגינה מתחלפת בצבע יחד עם הבס." },
  { label: "מטונליות אחרת", meter: [4, 4], s: "q G4 C5 e C#5 D#5 F#5 D#5 | h C5 G4", b: "w C3+E3+G3 | w C3+E3+G3", bpm: 92, mark: [2, 3, 4, 5], is: [{ rule: "scale", tonic: "F#", scale: "pentatonic", voices: ["s"], cols: [2, 3, 4, 5] }], note: "הקישוט כולו בא מפה♯ מז'ור, והאקורד נשאר דו. ביקור קצר בעולם אחר." },
];

export const SEQ: Example[] = [
  { label: "סקוונצה עולה", meter: [4, 4], s: "e C5 D5 q E5 h C5 | e D5 E5 q F5 h D5 | e E5 F5 q G5 h E5", b: "w C3+G3 | w D3+A3 | w E3+B3", brackets: [{ from: 0, to: 3, text: "רעיון" }, { from: 4, to: 7, text: "צעד למעלה" }, { from: 8, to: 11, text: "ועוד צעד" }], bpm: 100, is: [C_LINE], note: "אותו רעיון, כל פעם גבוה יותר. המתח עולה איתו." },
  { label: "סקוונצה יורדת", meter: [4, 4], s: "e G5 A5 q B5 h G5 | e F5 G5 q A5 h F5 | e E5 F5 q G5 h E5", b: "w E3+B3 | w D3+A3 | w C3+G3", brackets: [{ from: 0, to: 3, text: "רעיון" }, { from: 4, to: 7, text: "צעד למטה" }, { from: 8, to: 11, text: "ועוד צעד" }], bpm: 100, is: [C_LINE], note: "אותו דבר בכיוון ההפוך, והתנועה נרגעת." },
  { label: "לפרק", meter: [4, 4], s: "e C5 D5 q E5 h C5 | e C5 D5 q E5 e C5 D5 q E5 | e D5 E5 D5 E5 h D5", b: "w A2+E3 | w F2+C3 | w G2+D3", bpm: 100, is: [C_LINE], note: "קודם הרעיון כולו, אחר כך רק ההתחלה שלו, ובסוף שני צלילים. ככל שהוא מתקצר הוא דוחף יותר." },
];

export const FOLLOW: Example[] = [
  { label: "לאט פי שניים", meter: [4, 4], s: "q D5 E5 F5 A5 | G5 E5 h D5 | B4 G4 | w A4", b: "h D3 E3 | F3 A3 | G3 E3 | w D3", bpm: 92, is: [{ rule: "line", notes: "D E F A G E D", voices: ["b"] }, { rule: "line", notes: "D E F A G E D", voices: ["s"] }], note: "הבס מנגן את אותה מנגינה בחצי המהירות. הוא נשמע כמו צל ארוך." },
  { label: "בהיפוך", meter: [4, 4], s: "q D5 E5 G5 A5 | h G5 E5 | w D5~ | w D5", b: "w - | q D4 C4 A3 G3 | h A3 C4 | w D4", bpm: 92, is: [{ rule: "line", notes: "D E G A G E D", voices: ["s"] }, { rule: "line", notes: "D C A G A C D", voices: ["b"] }], note: "הראשון עולה, והשני עונה לו בירידה. אותם גדלים, בכיוון ההפוך." },
];

export const ALTER: Example[] = [
  { label: "להעלות", meter: [4, 4], s: "h E4+G4+C5 E4+G#4+C5 | w F4+A4+C5", b: "h C3 C3 | w F2", bpm: 66, mark: [1], is: [{ rule: "kinds", are: ["M", "A", "M"] }], note: "סול עולה לסול♯. התפקיד של האקורד לא השתנה, אבל עכשיו הוא דוחף למעלה." },
  { label: "להוריד", meter: [4, 4], s: "h F4+A4+C5 F4+Ab4+C5 | w E4+G4+C5", b: "h F2 F2 | w C3", bpm: 66, mark: [1], is: [{ rule: "kinds", are: ["M", "m", "M"] }], note: "לה יורד ללה♭, והמתח נרגע. צל עובר על האקורד." },
  { label: "הצלבה", meter: [4, 4], s: "h G4+C5+E5 Bb4+Eb5+G5 | w C5+E5+G5", b: "h C3 Eb3 | w C3", bpm: 66, mark: [1], is: [{ rule: "kinds", are: ["M", "M", "M"] }], note: "מי למעלה, ומיד מי♭ למטה. ההתנגשות בין שני קולות שונים נשמעת בבירור." },
  { label: "שניהם יחד", meter: [4, 4], s: "q G5 F5 Eb5 C5 | w E5", b: "w C3+E3+G3 | w C3+E3+G3", bpm: 80, mark: [2], is: [{ rule: "has", notes: "E Eb", cols: [2] }], note: "מי באקורד ומי♭ במנגינה, באותו רגע. טעם חריף, כמו בבלוז." },
];

const OST = "e C3 G3 Bb3 G3 C3 G3 Bb3 G3";
export const FIXED: Example[] = [
  { label: "עוגב למטה", meter: [4, 4], s: "h E4+G4+C5 F4+A4+C5 | Gb4+Bb4+Db5 F4+Ab4+B4 | w E4+G4+C5", b: "w C3 | w C3 | w C3", bpm: 69, is: [{ rule: "hold", notes: "C" }], note: "דו נשאר, גם כשהאקורד מעליו כבר בסול♭ מז'ור. ככל שמתרחקים, הבית מושך חזק יותר." },
  { label: "עוגב למעלה", meter: [4, 4], s: "q G5 G5 G5 G5 | G5 G5 G5 G5 | w G5", b: "h C3+E3+G3 F2+C3+A3 | Eb3+G3+Bb3 Ab2+Eb3+C4 | w C3+E3+G3", bpm: 84, is: [{ rule: "top", notes: "G" }], note: "אותו צליל, ובכל אקורד הוא משהו אחר: קווינטה, נונה, טרצה, ספטימה." },
  { label: "אוסטינטו בבס", meter: [4, 4], s: "h D5 Eb5 | q F5 G5 h C5 | q A4 C5 h D5", b: `${OST} | ${OST.slice(2)} | ${OST.slice(2)}`, bpm: 96, is: [{ rule: "line", notes: Array(6).fill("C G Bb G").join(" "), voices: ["b"] }], note: "ארבעה צלילים שחוזרים בלי סוף. הפשטות שלהם נותנת למנגינה חופש מלא." },
  { label: "שניים יחד", meter: [4, 4], s: "q G5 F5 D5 G5 | F5 D5 G5 F5 | D5 G5 F5 D5", b: `${OST} | ${OST.slice(2)} | ${OST.slice(2)}`, bpm: 96, is: [{ rule: "line", notes: Array(4).fill("G F D").join(" "), voices: ["s"] }, { rule: "line", notes: Array(6).fill("C G Bb G").join(" "), voices: ["b"] }], note: "שלושה צלילים למעלה, ארבעה למטה. כל אחד עקשן בקצב שלו." },
];

export const UNISON: Example[] = [
  { label: "קריאה", meter: [4, 4], s: "q. D4 e A4 q D5 C5 | e Bb4 C5 q A4 h D5", b: "q. D3 e A3 q D4 C4 | e Bb3 C4 q A3 h D4", dyn: "f . . . . . . .", bpm: 96, is: [{ rule: "apart", semis: 0 }], note: "כולם יחד, חזק. פתיחה שאי אפשר לפספס." },
  { label: "מרחוק", meter: [4, 4], s: "q E5 B4 C#5 G#4 | F#4 B4 h E4", b: "q E3 B2 C#3 G#2 | F#2 B2 h E2", dyn: "p . . . . . .", bpm: 69, is: [{ rule: "apart", semis: 0 }], note: "אותה מנגינה, שתי אוקטבות זו מזו, בשקט. האמצע הריק נותן מרחב." },
  { label: "אקורד שבור", meter: [4, 4], s: "e C4 E4 G4 B4 Bb4 F4 Db4 F4 | w E4", b: "e C3 E3 G3 B3 Bb3 F3 Db3 F3 | w E3", bpm: 100, is: [{ rule: "apart", semis: 0 }], note: "קו אחד, והאוזן משלימה לבד שני אקורדים: דו מז'ור עם סי, ואז סי♭ מינור." },
  { label: "ניגוד", meter: [4, 4], s: "h E4+G4+B4+D5 F4+A4+C5+E5 | q D4 G4 h A4", b: "h C3+G3 D3+A3 | q D3 G3 h A3", bpm: 84, is: [{ rule: "apart", semis: 0, cols: [2, 3, 4] }], note: "אחרי שני אקורדים מלאים, קו אחד חשוף. השינוי במרקם הוא האירוע." },
];
