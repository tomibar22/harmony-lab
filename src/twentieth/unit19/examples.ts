import type { Example } from "../lesson";

const CELL = "C Eb E C# D F F# A Bb B G# G";
const PP = "PP" as const, A = "A" as const;

export const HOME: Example[] = [
  { label: "עם בית", meter: [4, 4], s: "q E4 G4 B4 C5 | A4 F4 h B4 | w C5", bpm: 92, is: [{ rule: "scale", tonic: "C", scale: "ionian" }, { rule: "close", notes: "C" }], note: "סי מושך לדו, והאוזן יודעת בדיוק איפה הסוף." },
  { label: "בלי בית", meter: [4, 4], s: "q. C5 e Eb5 h E5 | e C#5 D5 h. F5 | q F#5 h A5 q Bb5 | q. B5 e G#5 h G5", bpm: 80, brackets: [{ from: 0, to: 2, text: "תא" }, { from: 3, to: 5, text: "תא" }, { from: 6, to: 8, text: "תא" }, { from: 9, to: 11, text: "תא" }], is: [{ rule: "row", notes: CELL }, { rule: "once" }], note: "שנים־עשר צלילים, ואף אחד לא חוזר. אין מי שימשוך. מה שמחזיק את המנגינה הוא תא של שלושה צלילים, שנולד שוב ושוב." },
  { label: "התא כאקורד", meter: [4, 4], s: "h E4+Eb5 F4+C#5 | A4+F#5 B4+G#5", b: "h C3 D3 | Bb2 G2", bpm: 60, is: [{ rule: "once" }, { rule: "count", n: 3 }], note: "אותם ארבעה תאים, כל אחד בבת אחת. המנגינה וההרמוניה עשויות מאותו חומר." },
];

export const HANDS: Example[] = [
  { label: "שורה לכל יד", meter: [3, 4], s: "q C5 Eb5 E5 | C#5 D5 F5 | F#5 A5 Bb5 | B5 G#5 G5", b: "h. G2+B2+G#3 | F#2+A2+Bb3 | F2+D3+C#4 | C3+E3+Eb4", bpm: 92, is: [{ rule: "row", notes: CELL, voices: ["s"] }, { rule: "once", voices: ["b"] }], note: "המנגינה הולכת מההתחלה לסוף, והאקורדים מהסוף להתחלה. כל יד משלימה שנים־עשר בעצמה." },
  { label: "שורה אחת לשתיהן", meter: [4, 4], s: "q - B4 D5 F5 | - G#4 A#4 F#5 | - E5 G5 Bb5 | - C#5 D#5 B4", b: "w C3+Eb3+G3 | A2+E3+C#4 | F2+C3+Ab3 | D3+F#3+A3", bpm: 84, is: [{ rule: "once" }], note: "שלושה צלילים לליווי, שלושה למנגינה. אחרי שתי תיבות הכול נשמע, והשורה עוברת למקום חדש." },
  { label: "אקורדים בלבד", meter: [4, 4], s: "h F4+E5 Gb4+Eb5 | w C5+B5", b: "h Db3+G3 D3+Ab3 | w Bb2+A3", bpm: 56, is: [{ rule: "once" }, { rule: "count", n: 4 }], note: "השורה של שנברג בשלושה אקורדים. כל אחד צפוף אחרת, והצירופים לא דומים לשום דבר שבנינו עד עכשיו." },
];

export const FREE: Example[] = [
  { label: "קפיצות", meter: [4, 4], s: "q E5 F4 G5 Db5 | Gb4 Eb5 Ab4 D5 | B5 C5 A4 Bb5", bpm: 100, is: [{ rule: "row", notes: "E F G Db Gb Eb Ab D B C A Bb" }], note: "רק הסדר קבוע. כל צליל יכול להופיע בכל אוקטבה, ואותה שורה נשמעת אחרת לגמרי." },
  { label: "חזרות", meter: [4, 4], s: "e C5 C5 q Eb5 e Eb5 E5 q E5 | e C#5 C#5 D5 C#5 q D5 F5 | e F#5 A5 F#5 A5 h Bb5 | e B5 B5 G#5 B5 h G5", bpm: 100, is: [{ rule: "line", notes: "C C Eb Eb E E C# C# D C# D F F# A F# A Bb B B G# B G" }], note: "מותר להתעכב: לחזור על צליל, או על זוג צלילים, ורק אז להמשיך. המוטיב חשוב מהחשבון." },
  { label: "אוסטינטו", meter: [3, 4], s: "h. - | h C#5 q D5 | F5 F#5 A5 | Bb5 B5 G#5 | h. G5", b: "q C3 Eb3 E3 | C3 Eb3 E3 | C3 Eb3 E3 | C3 Eb3 E3 | C3 Eb3 E3", bpm: 108, is: [{ rule: "line", notes: "C# D F F# A Bb B G# G", voices: ["s"] }], note: "שלושת הצלילים הראשונים נשארים בבס וחוזרים. תשעת האחרים שרים מעליהם." },
];

export const PLACES: Example[] = [
  { label: "להעתיק", meter: [4, 4], s: "h F4+Bb4 A4+D5 | C#4+F#4 D#4+G4 | F#4+B4 Bb4+Eb5 | D4+G4 E4+G#4", b: "h C3 E3 | G#2 B2 | C#3 F3 | A2 C3", bpm: 72, is: [{ rule: "kinds", are: [PP, PP, PP, A, PP, PP, PP, A] }, { rule: "once" }], note: "שורת הקוורטות בארבעה אקורדים, ואז הכול חצי טון גבוה יותר. זו המודולציה של העולם הזה." },
  { label: "צליל משותף", meter: [4, 4], s: "e C5 Eb5 E5 C#5 D5 F5 F#5 A5 | Bb5 B5 q G#5 h G5 | e E5 Eb5 F#5 F5 D5 Db5 Bb4 A4 | Ab4 B4 h. C5", bpm: 96, mark: [11], is: [{ rule: "line", notes: "C Eb E C# D F F# A Bb B G# G E Eb F# F D Db Bb A Ab B C" }], note: "סול הוא הצליל האחרון של המקור והראשון של ההיפוך. עוברים דרכו, והדרך נגמרת בצליל שבו התחילה." },
  { label: "קדנצה", meter: [4, 4], s: "h F4+E5 Gb4+Eb5 | C5+B5 Bb4+B5 | C5+A5 Gb4+F5 | w F4+E5", b: "h Db3+G3 D3+Ab3 | Bb2+A3 Db3+G3 | Ab2+D3 E2+Eb3 | w Db3+G3", bpm: 60, mark: [0, 6], is: [{ rule: "open", notes: "Db G F E" }, { rule: "close", notes: "Db G F E", bass: "Db" }], note: "האקורד הראשון חוזר, באותו גובה ובאותו סידור. אין טוניקה, אבל יש חזרה, וזה מספיק כדי לסגור." },
];
