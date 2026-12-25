import type { Example } from "../lesson";

export const BOTH: Example[] = [
  { label: "מז'ור", s: "w E4+G4+C5+E5", b: "w C3", bpm: 72, is: [{ rule: "kinds", are: ["M"] }], note: "טרצה גדולה: מי." },
  { label: "מינור", s: "w Eb4+G4+C5+Eb5", b: "w C3", bpm: 72, is: [{ rule: "kinds", are: ["m"] }], note: "טרצה קטנה: מי♭." },
  { label: "שניהם", s: "w E4+G4+C5+Eb5", b: "w C3", bpm: 72, is: [{ rule: "kinds", are: ["majmin"] }], note: "מי למטה, מי♭ למעלה, ושורש אחד לשניהם. מלמטה למעלה: 3, 5, 3." },
  { label: "עם ספטימה", s: "w E4+Bb4+Eb5", b: "w C3+G3", bpm: 72, is: [{ rule: "kinds", are: ["majmin"] }], note: "מוסיפים סי♭, והאקורד נעשה מתוח יותר. נגני בלוז וג'ז כותבים אותו C7♯9." },
];

export const SPACE: Example[] = [
  { label: "מז'ור למטה", s: "q E4 G4 C5 Eb5 w E4+G4+C5+Eb5", bpm: 92, is: [{ rule: "stack", semis: [3, 5, 3], cols: [4] }], note: "3+5+3. הטרצה הגדולה בפנים והקטנה בקצה. כך ברטוק כותב אותו כמעט תמיד." },
  { label: "מינור למטה", s: "q Eb4 G4 C5 E5 w Eb4+G4+C5+E5", bpm: 92, is: [{ rule: "stack", semis: [4, 5, 4], cols: [4] }], note: "4+5+4. אותם ארבעה צלילים, ואופי אחר. המסגרת היא 13, והיא חורקת." },
  { label: "צפוף", s: "q C4 Eb4 E4 G4 w C4+Eb4+E4+G4", bpm: 92, is: [{ rule: "kinds", are: ["majmin"], cols: [4] }], note: "כששתי הטרצות צמודות, שומעים צביר ולא שני צבעים. צריך מרחק כדי להפריד ביניהן." },
];

const V = { meter: [4, 4] as [number, number], bpm: 88 };
export const FAMILY: Example[] = [
  { label: "בטא", ...V, s: "e C#4 E4 G4 Bb4 h C5 | w C#4+E4+G4+Bb4+C5", is: [{ rule: "kinds", are: ["beta"], cols: [5] }], note: "דו♯ מוקטן, ומעליו דו. הבית יושב על אקורד שמושך אליו." },
  { label: "גמא", ...V, s: "e E4 G4 Bb4 C5 h Eb5 | w E4+G4+Bb4+C5+Eb5", is: [{ rule: "kinds", are: ["gamma"], cols: [5] }], note: "זה המז'ור־מינור שלנו, עם הספטימה באמצע." },
  { label: "דלתא", ...V, s: "e G4 Bb4 C5 Eb5 h F#5 | w G4+Bb4+C5+Eb5+F#5", is: [{ rule: "kinds", are: ["delta"], cols: [5] }], note: "דו מינור עם ספטימה, ומעליו פה♯, הקוטב הנגדי." },
  { label: "אפסילון", ...V, s: "e Bb4 C5 Eb5 F#5 h A5 | w Bb4+C5+Eb5+F#5+A5", is: [{ rule: "kinds", are: ["epsilon"], cols: [5] }], note: "כל ציר הטוניקה, ומתחתיו סי♭." },
  { label: "אלפא", ...V, clefs: ["treble", "treble"], s: "w - | C5+Eb5+F#5+A5", b: "w C#4+E4+G4+Bb4 | C#4+E4+G4+Bb4", is: [{ rule: "kinds", are: ["alpha"], cols: [1] }], note: "קודם השכבה התחתונה, ואז שתיהן. שמונה צלילים, וכל האקורדים האחרים נמצאים בתוכם." },
];

export const USE: Example[] = [
  { label: "מינור מעל מז'ור", meter: [4, 4], s: "q Eb5 C5 Bb4 C5 | G4 Bb4 C5 G4 | Ab4 C5 Bb4 Ab4 | h G4 Eb4", b: "h C3+E3+G3 C3+E3+G3 | C3+E3+G3 C3+E3+G3 | F2+C3+A3 F2+C3+A3 | w C3+E3+G3", bpm: 92, is: [{ rule: "kinds", are: ["majmin"], cols: [0, 8, 13] }], note: "המנגינה במינור, והאקורדים שמתחתיה במז'ור. ככה עובד הבלוז, וככה ברטוק מלווה לא מעט מנגינות עם." },
  { label: "קדנצה", meter: [4, 4], s: "h A3+C4+F4+Ab4 B3+D4+G4+Bb4 | w E4+G4+C5+Eb5", b: "h F2 G2 | w C3", bpm: 60, words: ["S", "D", "T"], is: [{ rule: "kinds", are: ["majmin", "majmin", "majmin"] }, { rule: "fn", tonic: "C", are: ["S", "D", "T"] }], note: "פה, סול, דו, וכולם מז'ור־מינור. התפקידים ברורים כמו תמיד, וכל אקורד זוהר." },
  { label: "מהמתח אל הבית", meter: [4, 4], s: "w C4+Eb4+F#4+A4 | C4+E4+G4", b: "w C#3+E3+G3+Bb3 | C3+G3", bpm: 60, is: [{ rule: "kinds", are: ["alpha", "M"] }], note: "אלפא, ואחריו דו מז'ור. השכבה התחתונה היא ציר הדומיננטה והעליונה ציר הטוניקה, כך שהפתרון כבר נמצא בתוך האקורד." },
];

export const CHASE: Example[] = [
  {
    label: "המרדף",
    credit: "בלה ברטוק, בחוץ (1926), המרדף, תיבות 14–16. יד שמאל מנגנת במקור את חמשת הצלילים בזה אחר זה.",
    meter: [6, 8],
    excerpt: true,
    s: "e - F3 G3 A3 B3 C#4 | D#4 D#4 D#4 - D#4 D#4 | D#4 D#4 D#4 - D#4 D#4",
    b: "h. F2+G#2+B2+C#3+E3 | F2+G#2+B2+C#3+E3 | F2+G#2+B2+C#3+E3",
    clefs: ["bass", "bass"],
    bpm: 160,
    is: [{ rule: "kinds", are: ["gamma"], cols: [0] }],
    note: "חמישה צלילים שמסתובבים בלי הפסקה: פה, סול♯, סי, דו♯ ומי. כתבו את פה כמי♯, ותראו דו♯ מז'ור עם ספטימה, וגם את הטרצה הקטנה מי. גמא על דו♯. המנגינה מעליו עולה רק בטונים שלמים.",
  },
];
