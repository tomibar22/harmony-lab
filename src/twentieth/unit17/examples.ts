import type { Example } from "../lesson";

const M = "M" as const, m = "m" as const;

export const HOUSES: Example[] = [
  { label: "על סף הבית", meter: [4, 4], s: "h E4+G4+C5 F4+A4+C5 | D4+G4+B4 E4+G4+C5", b: "h C3 F2 | G2 C3", bpm: 76, mark: [2], is: [{ rule: "kinds", are: [M, M, M, M] }, { rule: "scale", tonic: "C", scale: "ionian" }], note: "כאן סול מז'ור הוא הדומיננטה של דו. הוא רוצה ללכת." },
  { label: "הבית", meter: [4, 4], s: "h D4+G4+B4 E4+G4+C5 | D4+F#4+A4 D4+G4+B4", b: "h G2 C3 | D3 G2", bpm: 76, mark: [3], is: [{ rule: "kinds", are: [M, M, M, M] }, { rule: "scale", tonic: "G", scale: "ionian" }], note: "אותו אקורד בדיוק, ועכשיו הוא המנוחה." },
  { label: "חדר צדדי", meter: [4, 4], s: "h E4+G4+B4 D4+G4+B4 | D#4+F#4+B4 E4+G4+B4", b: "h E3 G2 | B2 E3", bpm: 76, mark: [1], is: [{ rule: "kinds", are: [m, M, M, m] }], note: "במי מינור הוא המדיאנטה. צבע בהיר, ותפקיד קטן." },
  { label: "אורח", meter: [4, 4], s: "h C#4+F#4+A4 D4+G4+B4 | E#4+G#4+C#5 F#4+A4+C#5", b: "h F#2 G2 | C#3 F#2", bpm: 76, mark: [1], is: [{ rule: "kinds", are: [m, M, M, m] }], note: "בפה♯ מינור הוא יושב חצי טון מעל הטוניקה, ונשמע דרמטי וזר." },
];

export const INSIST: Example[] = [
  { label: "אקורד עקשן", meter: [4, 4], s: "q E4+B4+F#5 E4+B4+F#5 F4+A4+D5 E4+B4+F#5 | E4+B4+F#5 Db4+F4+Bb4 E4+B4+F#5 E4+B4+F#5", b: "q C3+G3 C3+G3 D3+A3 C3+G3 | C3+G3 Bb2+F3 C3+G3 C3+G3", bpm: 92, mark: [2, 5], is: [{ rule: "open", notes: "C E G B F#" }, { rule: "close", notes: "C E G B F#", bass: "C" }], note: "אקורד חריף אחד שמסרב להתחלף. אקורדים פשוטים מנסים להזיז אותו, ודווקא הוא הבית." },
  { label: "צליל שחוזר", meter: [4, 4], s: "q E5 G5 F#5 E5 | C#5 D#5 E5 A#4 | q B4 F5 h E5", bpm: 88, mark: [0, 3, 6, 10], is: [{ rule: "line", notes: "E G F# E C# D# E A# B F E" }], note: "אין סולם ואין אקורדים. מי חוזר ברגעים החשובים, וזה מספיק." },
  { label: "לחפש ולמצוא", meter: [4, 4], s: "h C#4+F#4+A#4 C#4+E4+A4 | Bb3+Eb4+G4 A3+C4+F4 | C4+D4+G4 B3+D4+G4 | w C4+E4+G4", b: "h F#2 A2 | Eb3 F2 | G2 G2 | w C3", bpm: 76, is: [{ rule: "kinds", are: [M, M, M, M, undefined as never, M, M] }, { rule: "close", notes: "C E G", bass: "C" }], note: "מתחילים בערפל. רק בשלושת האקורדים האחרונים מתברר איפה גרים." },
];

const LOW_HOME = "h E4+G4+C5 F4+A4+C5";
export const ROADS: Example[] = [
  { label: "גשר", meter: [4, 4], s: `${LOW_HOME} | E4+G4+C5 E4+G4+B4 | E4+A4+C#5 F#4+A4+D5 | G4+B4+D5 E4+A4+C#5 | w F#4+A4+D5`, b: "h C3 F2 | C3 E3 | A2 D3 | G2 A2 | w D3", bpm: 84, mark: [3], is: [{ rule: "scale", tonic: "C", scale: "ionian", cols: [0, 1, 2, 3] }, { rule: "scale", tonic: "D", scale: "ionian", cols: [3, 4, 5, 6, 7, 8] }], note: "מי מינור שייך גם לדו מז'ור וגם לרה מז'ור. נכנסים אליו בטונליות אחת ויוצאים באחרת." },
  { label: "גלישה", meter: [4, 4], s: `${LOW_HOME} | D4+G4+B4 E4+G4+C5 | F4+Ab4+Db5 Gb4+Bb4+Db5 | Eb4+Ab4+C5 F4+Ab4+Db5`, b: "h C3 F2 | G2 C3 | Db3 Gb2 | Ab2 Db3", bpm: 84, mark: [4], is: [{ rule: "parallel", cols: [3, 4] }, { rule: "scale", tonic: "Db", scale: "ionian", cols: [4, 5, 6, 7] }], note: "האקורד כולו עולה בחצי טון, בלי הסבר. אחר כך עוד שלושה אקורדים מייצבים את הבית החדש." },
  { label: "מרווח מפתיע", meter: [4, 4], s: "q C4+E4+G4 D4+F4+A4 E4+G4+B4 F4+A4+C5 | A4+C#5+E5 B4+D5+F#5 C#5+E5+G#5 D5+F#5+A5 | w A4+C#5+E5", b: "q C3 D3 E3 F3 | A2 B2 C#3 D3 | w A2", bpm: 96, mark: [4], is: [{ rule: "planing", tonic: "C", scale: "ionian", cols: [0, 1, 2, 3] }, { rule: "planing", tonic: "A", scale: "ionian", cols: [4, 5, 6, 7, 8] }], note: "כל השורשים זזים בסקונדות, ופתאום טרצה. השבירה של ההרגל היא הדלת." },
  { label: "רגיסטר חדש", meter: [4, 4], s: "w - | h B4+E5+G#5 C#5+E5+A5 | w B4+E5+G#5", b: "h C2+G2+E3 F2+C3+A3 | h E3 A2 | w E3", bpm: 69, mark: [2], is: [{ rule: "chords", are: [M] }], note: "המרכז עובר מדו למי, והכול קופץ למעלה באותו רגע. כאילו נדלק אור." },
];

export const LOOSE: Example[] = [
  { label: "שורשים חדשים", meter: [4, 4], s: "h E4+G4+C5 E4+G4+C5 | E4+G4+C5 E4+G4+C5 | w F4+A4+C5", b: "h C3 A2 | D3 Bb2 | w F2", bpm: 69, is: [{ rule: "hold", notes: "E G C", cols: [0, 1, 2, 3] }, { rule: "close", notes: "F A C", bass: "F" }], note: "היד למעלה לא זזה. הבס נותן לה שורש אחר בכל פעם, והאחיזה של דו נחלשת עד שפה לוקח את המקום." },
  { label: "להתעקש על החדש", meter: [4, 4], s: "w G4+C5+E5 | q G#4+B4+E5 B4+E5+G#5 E5+G#5+B5 B4+E5+G#5 | w G#4+B4+E5", b: "w C3 | q E3 E2 E3 B2 | w E2+B2", bpm: 92, is: [{ rule: "chords", are: [M] }], note: "מי מז'ור חוזר שוב ושוב, כל פעם בגובה אחר. אחרי כמה מכות כבר שכחנו את דו." },
  { label: "בלי לנחות", meter: [4, 4], s: "q D4+G4+B4 E4+G4+C5 C4+F4+A4 D4+F4+Bb4 | Bb3+Eb4+G4 C4+Eb4+Ab4 Ab3+Db4+F4 Bb3+Db4+Gb4", b: "q G2 C3 F2 Bb2 | Eb3 Ab2 Db3 Gb2", bpm: 80, is: [{ rule: "roots", cycle: ["fifths"] }, { rule: "chords", are: [M] }], note: "כל אקורד מציע בית חדש, ואף אחד לא נשאר מספיק זמן. זו כבר לא מודולציה, אלא נדידה." },
];
