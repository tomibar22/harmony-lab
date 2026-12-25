import type { Chord, Example } from "../lesson";

/** The same interval in two surroundings. */
export const DEPENDS: Example[] = [
  {
    label: "קוורטה יציבה", meter: [4, 4], s: "h D4+G4+C5 E4+A4+D5 | w C4+F4+Bb4", bpm: 60,
    is: [{ rule: "chords", are: ["PP"] }],
    note: "כשכל האקורדים בנויים מקוורטות, אף אחת מהן לא מבקשת לזוז.",
  },
  {
    label: "קוורטה שרוצה לרדת", meter: [4, 4], s: "w C5 | C5", a: "w F4 | E4", b: "w C3+G3 | C3+G3", bpm: 84, mark: [0],
    is: [{ rule: "chords", are: ["M"], cols: [1] }],
    note: "מעל דו בבס, האוזן מצפה לטרצה. הפה נשמע כמו צליל שמעכב את המי.",
  },
  {
    label: "טריטון בסולם", meter: [4, 4], s: "h F5 E5", a: "h B4 C5", b: "h G3 C3", bpm: 60, mark: [0],
    note: "בדו מז'ור, סי עולה לדו ופה יורד למי. הטריטון חסר מנוחה.",
  },
  {
    label: "טריטון בין טריטונים", meter: [4, 4], s: "q F5 E5 Eb5 D5 | w Db5", a: "q B4 Bb4 A4 Ab4 | w G4", bpm: 76,
    is: [{ rule: "path", tension: ["tritone", "tritone", "tritone", "tritone", "tritone"] }],
    note: "כאן אין סולם שיגיד לו לאן ללכת. הטריטון הופך לצבע ניטרלי.",
  },
];

/** Two voices whose tension draws a line. */
export const CURVES: Example[] = [
  {
    label: "עולה", meter: [4, 4], s: "h G4 A4 | Bb4 C5", a: "h C4 C4 | C4 Db4", bpm: 66,
    is: [{ rule: "curve", shape: "up" }],
    note: "קווינטה, סקסטה, ספטימה קטנה, ספטימה גדולה. כל מרווח מתוח מקודמו.",
  },
  {
    label: "יורד", meter: [4, 4], s: "h E5 F5 | E5 D5", a: "h F4 G4 | G4 G4", bpm: 66,
    is: [{ rule: "curve", shape: "down" }],
    note: "מתחילים בנשיכה ומסיימים בקווינטה. אף צליל לא נפתר בדרך הישנה, ובכל זאת שומעים הרפיה.",
  },
  {
    label: "קשת", meter: [4, 4], s: "q D5 E5 F5 G5 | F5 E5 h D5", a: "q G4 G4 G4 Ab4 | G4 G4 h G4", bpm: 66,
    is: [{ rule: "curve", shape: "arch" }],
    note: "השיא של הקו העליון הוא גם שיא המתח. שני הדברים לא חייבים לקרות יחד.",
  },
  {
    label: "נגד הדינמיקה", meter: [4, 4], s: "h C5 D5 | E5 E5", a: "h Db4 E4 | G4 A4", dyn: "p mp mf f", bpm: 66,
    is: [{ rule: "curve", shape: "down" }],
    note: "המתח יורד בזמן שהעוצמה עולה. הסוף חזק ורגוע יחד.",
  },
];

/** How many intervals live in one chord. */
export const INSIDE: Chord[] = [
  { label: "שלושה צלילים", notes: "C4 E4 G4", note: "שלושה צלילים הם שלושה מרווחים, וכולם כאן קונסוננסים. יש רק עוד חמש דרכים להגיע לתוצאה כזאת: המשולש המינורי וההיפוכים." },
  { label: "ארבעה", notes: "C4 E4 G4 B4", note: "צליל אחד נוסף, וכבר יש שישה מרווחים. אחד מהם חריף: דו מול סי." },
  { label: "חמישה", notes: "C4 E4 G4 B4 D5", note: "עשרה מרווחים. האקורד עדיין רך, כי רוב הזוגות בו רכים או פתוחים." },
];

export const DRAWERS: Chord[] = [
  { label: "בלי שניהם", notes: "D4 G4 A4", note: "קוורטה, קווינטה וסקונדה גדולה. צליל פתוח שאפשר להישאר עליו." },
  { label: "רק טריטון", notes: "C4 E4 Bb4", note: "אין כאן שום דבר חריף, ועדיין משהו לא נח: מי מול סי♭." },
  { label: "רק חריף", notes: "C4 G4 B4", note: "דו מול סי. קשה, אבל יציב." },
  { label: "שניהם", notes: "C4 F#4 B4", note: "גם טריטון וגם ספטימה גדולה. זו המגירה המתוחה ביותר." },
];

export const SPACING: Chord[] = [
  { label: "צפוף", notes: "B3 C4 D4 E4", note: "ארבעה צלילים בתוך קוורטה. סי ודו צמודים, והמרווח חד." },
  { label: "מפוזר", notes: "C3 B3 E4 D5", note: "אותם ארבעה צלילים. דו וסי הפכו לספטימה גדולה, והאקורד נפתח." },
  { label: "צפוף בבס", notes: "C2 E2 G2 C3", note: "משולש פשוט, אבל כל כך נמוך הוא נשמע עכור." },
  { label: "רווח בבס", notes: "C2 G2 E3 C4", note: "רווח גדול למטה ורווחים קטנים למעלה. כך מסודרים גם העיליים, ולכן זה מהדהד." },
];

export const SERIES: Example[] = [
  {
    label: "הסדרה", b: "q C2 C3 G3 _ _ _ _ _ _ _ _", s: "q _ _ _ C4 E4 G4 Bb4 C5 D5 E5 F#5", words: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"], bpm: 112, tight: true,
    note: "כל צליל של כלי מכיל בתוכו את כל אלה. ככל שעולים, המרווחים קטנים. צלילים 7 ו־11 נמוכים מעט מאלה שבפסנתר.",
  },
  {
    label: "1 עד 5", b: "w C2+C3+G3", s: "w C4+E4", bpm: 60, is: [{ rule: "chords", are: ["M"] }],
    note: "המשולש המז'ורי יושב בתחתית הסדרה. מכאן ההדהוד שלו.",
  },
  {
    label: "עד 9", b: "w C2+C3+G3", s: "w C4+E4+G4+Bb4+D5", bpm: 60, is: [{ rule: "chords", are: ["ninth"] }],
    note: "עוד שתי טרצות, ומגיעים לספטימה ולנונה.",
  },
  {
    label: "7 עד 11", s: "w Bb4+C5+D5+E5+F#5", bpm: 60, is: [{ rule: "chords", are: ["seconds"] }],
    note: "למעלה הסדרה נשמעת כמו סולם של טונים שלמים.",
  },
];
