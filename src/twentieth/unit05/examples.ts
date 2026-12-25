import type { Example } from "../lesson";

/** The seven chords of a key, in three orders. */
export const ROWS: Example[] = [
  { label: "בקווינטות", meter: [4, 4], s: "q A4+C5+F5 B4+D5+F5 B4+E5+G5 A4+C5+E5 | A4+D5+F5 G4+B4+D5 h G4+C5+E5", b: "q F3 B2 E3 A2 | D3 G2 h C3", rn: "IV vii° iii vi | ii V I", bpm: 72, is: [{ rule: "roots", cycle: ["fifths", "tritone"] }, { rule: "scale", tonic: "C", scale: "ionian" }], note: "כל שורש יורד קווינטה. צליל משותף אחד בכל מעבר, והכיוון חד־משמעי." },
  { label: "בטרצות", meter: [4, 4], s: "q A4+C5+E5 A4+C5+F5 A4+D5+F5 B4+D5+F5 | B4+D5+G5 B4+E5+G5 h C5+E5+G5", b: "q A2 F2 D3 B2 | G2 E3 h C3", rn: "vi IV ii vii° | V iii I", bpm: 72, is: [{ rule: "roots", cycle: ["thirds"] }, { rule: "scale", tonic: "C", scale: "ionian" }], note: "שני צלילים משותפים בכל מעבר. רק קול אחד זז, ולכן התנועה רכה." },
  { label: "בסקונדות", meter: [4, 4], s: "q D4+F4+B4 E4+A4+C5 G4+B4+D5 A4+C5+F5 | B4+E5+G5 A4+D5+F5 h G4+C5+E5", b: "q B3 A3 G3 F3 | E3 D3 h C3", rn: "vii° vi V IV | iii ii I", bpm: 72, is: [{ rule: "roots", cycle: ["seconds"] }, { rule: "scale", tonic: "C", scale: "ionian" }], note: "אין צלילים משותפים. הבס יורד בסולם, והקולות העליונים עולים מולו." },
];

export const FREE: Example[] = [
  { label: "טרצות גדולות", meter: [4, 4], s: "h E4+G4+C5 Eb4+Ab4+C5 | E4+G#4+B4 E4+G4+C5", b: "h C3 Ab2 | E3 C3", bpm: 66, is: [{ rule: "chords", are: ["M"] }, { rule: "roots", cycle: ["thirds"] }], note: "דו, לה♭, מי, דו. בכל מעבר נשאר צליל אחד, והאחרים זזים בחצי טון." },
  { label: "טרצות קטנות", meter: [4, 4], s: "h E4+G4+C5 E4+A4+C#5 | F#4+A#4+C#5 G4+Bb4+Eb5 | w G4+C5+E5", b: "h C3 A2 | F#2 Eb3 | w C3", bpm: 66, is: [{ rule: "chords", are: ["M"] }, { rule: "roots", cycle: ["thirds"] }], note: "דו, לה, פה♯, מי♭, דו. ארבעה צבעים בהירים, ואף אחד מהם לא דומיננטה." },
  { label: "דרך מעורבת", meter: [4, 4], s: "h E4+G4+C5 F4+Bb4+Db5 | Gb4+Bb4+Db5 G4+B4+E5 | w G4+C5+E5", b: "h C3 Bb2 | Gb2 E3 | w C3", bpm: 66, is: [{ rule: "chords", are: ["Mm"] }, { rule: "roots", cycle: ["seconds", "thirds"] }], note: "אף סולם לא מחזיק את כולם. הקול העליון עולה בהדרגה, והוא שמוביל." },
];

export const ONE: Example[] = [
  { label: "סול, שש פעמים", meter: [4, 4], s: "q C4+E4+G4 C4+Eb4+G4 Bb3+Eb4+G4 B3+E4+G4 | B3+D4+G4 Bb3+D4+G4 h C4+E4+G4", b: "q C3 C3 Eb3 E3 | G2 G2 h C3", bpm: 60, is: [{ rule: "hold", notes: "G" }, { rule: "top", notes: "G" }, { rule: "chords", are: ["Mm"] }], note: "קווינטה של דו, טרצה של מי♭ ושל מי, שורש של סול. צליל אחד בקול העליון, ושישה אורות שונים." },
];

export const MOVING: Example[] = [
  { label: "הכול יחד", meter: [4, 4], s: "h C4+E4+G4 Db4+F4+Ab4 | Eb4+G4+Bb4 Db4+F4+Ab4 | w C4+E4+G4", b: "h C3 Db3 | Eb3 Db3 | w C3", bpm: 72, is: [{ rule: "chords", are: ["M"] }, { rule: "parallel" }], note: "קווינטות מקבילות, בכוונה. האקורד הוא צבע שזז כגוש אחד." },
  { label: "הבס נגד", meter: [4, 4], s: "h C4+E4+G4 Db4+F4+Ab4 | Eb4+G4+Bb4 Db4+F4+Ab4 | w C4+E4+G4", b: "h C3 Ab2 | G2 Ab2 | w C3", bpm: 72, is: [{ rule: "chords", are: ["M"] }, { rule: "contrary" }], note: "אותם אקורדים. הבס יורד כשהם עולים, וגם ההיפוכים מתחלפים. המקבילות כבר כמעט לא נשמעות." },
];

export const DVORAK: Example[] = [
  { label: "פתיחת הלארגו", credit: "דבוז'אק, סימפוניה מס׳ 9, פרק שני: סדר האקורדים. סידור הקולות שלנו", meter: [4, 4], s: "h G#4+B4+E5 F4+Bb4+D5 | G#4+B4+E5 F4+Ab4+Db5 | E4+A4+C#5 F#4+A4+C#5 | w F4+Ab4+Db5", b: "h E3 Bb2 | E3 Db3 | A2 F#2 | w Db3", excerpt: true, bpm: 52, is: [{ rule: "chords", are: ["Mm"] }, { rule: "rootline", notes: "E Bb E Db A F# Db" }], note: "מי, סי♭, מי, רה♭, ואז לה (בתווים: סי כפול במול), פה♯ מינור ורה♭. שבעה אקורדים, בלי דומיננטה אחת." },
];
