import type { Chord, Example } from "../lesson";

/** One seventh, four ways on. */
export const FATES: Example[] = [
  { label: "יורדת", meter: [4, 4], s: "h C5 B4 | w C5", a: "h F4+A4 F4+G4 | w E4+G4", b: "h D3 G2 | w C3", bpm: 66, is: [{ rule: "kinds", are: ["m7", "any", "M"] }], note: "הדרך הישנה: דו יורד לסי. עדיין עובד." },
  { label: "נשארת", meter: [4, 4], s: "h C5 C5 | w C5", a: "h F4+A4 Eb4+G4 | w F4+Ab4", b: "h D3 Ab2 | w Db3", bpm: 66, is: [{ rule: "chords", are: ["seventh"] }, { rule: "hold", notes: "C" }], note: "דו לא זז. הוא ספטימה של רה, טרצה של לה♭, ואז ספטימה גדולה של רה♭." },
  { label: "עולה", meter: [4, 4], s: "h C5 D5 | w E5", a: "h F4+A4 G4+B4 | w A4+C5", b: "h D3 E3 | w F3", bpm: 66, is: [{ rule: "chords", are: ["seventh"] }, { rule: "planing", tonic: "C", scale: "ionian" }], note: "כל הספטאקורד עולה בסולם כגוש אחד. אף אחד לא מחכה לפתרון." },
  { label: "קופצת", meter: [4, 4], s: "h C5 F5 | w D5", a: "h F4+A4 A4+D5 | w F4+Bb4", b: "h D3 Bb2 | w G2", bpm: 66, is: [{ rule: "chords", are: ["seventh"] }], note: "הספטימה קופצת קוורטה, וקול אחר ממשיך משם." },
];

export const TRITONE: Example[] = [
  { label: "אותו טריטון", meter: [4, 4], s: "h F4+B4+D5 F4+Ab4+Cb5 | w E4+G4+C5", b: "h G2 Db3 | w C3", bpm: 60, is: [{ rule: "kinds", are: ["7", "7", "M"] }], note: "פה וסי שייכים גם לסול7 וגם לרה♭7, ושם סי נכתב דו♭. לכן אחד יכול להחליף את השני." },
  { label: "מחליק", meter: [4, 4], s: "h G#4+D5 G4+C#5 | F#4+C5 F4+B4 | w E4+B4", b: "h E3+B3 A2+E3 | D3+A3 G2+D3 | w C3+G3", bpm: 60, is: [{ rule: "kinds", are: ["7", "7", "7", "7", "M7"] }, { rule: "roots", cycle: ["fifths"] }], note: "ארבע דומיננטות ברצף. השורשים יורדים בקווינטות, ולמעלה טריטון שמחליק בחצאי טונים." },
  { label: "מוסורגסקי", credit: "מוסורגסקי, בוריס גודונוב, סצנת ההכתרה: שני האקורדים. סידור הקולות שלנו", meter: [4, 4], s: "h Gb4+C5+Eb5 F#4+C5+D5 | Gb4+C5+Eb5 F#4+C5+D5", b: "h Ab2+Eb3 D3+A3 | Ab2+Eb3 D3+A3", excerpt: true, bpm: 66, is: [{ rule: "chords", are: ["7"] }, { rule: "roots", cycle: ["tritone"] }], note: "לה♭ ורה, הלוך ושוב. דו ופה♯ לא זזים. שתי דומיננטות, ואף אחת לא נפתרת." },
];

export const SATIE: Example[] = [
  { label: "ז'ימנופדי", credit: "סאטי, ז'ימנופדי מס׳ 1, תיבות 5–8", sig: 2, meter: [3, 4], s: "q - F#5 A5 | G5 F#5 C#5 | B4 C#5 D5 | h. A4", t: "q - h B3+D4+F#4 | q - h A3+C#4+F#4 | q - h B3+D4+F#4 | q - h A3+C#4+F#4", b: "h. G2 | D2 | G2 | D2", excerpt: true, bpm: 72, is: [{ rule: "scale", tonic: "D", scale: "ionian" }], note: "סול ורה, כל אחד עם ספטימה גדולה, בלי סוף. דיסוננס חריף שנשמע כמו מנוחה." },
];

export const NINTHS: Chord[] = [
  { label: "כל החמישה", notes: "C3 G3 E4 B4 D5", note: "שני משולשים עם צליל משותף: דו–מי–סול וסול–סי–רה." },
  { label: "בלי קווינטה", notes: "C3 E4 B4 D5", note: "הקווינטה היא הראשונה שאפשר לוותר עליה. כמעט לא מרגישים בחסרונה." },
  { label: "בלי טרצה", notes: "C3 G3 B4 D5", note: "חלול ופתוח יותר. עכשיו לא ברור אם האקורד מז'ורי או מינורי." },
  { label: "נונה בבס", notes: "D3 C4 E4 G4 B4", note: "ההיפוך הרביעי. הוא כבר נשמע כמו ספטאקורד על דו שמישהו הניח מתחתיו צליל זר." },
];

export const CHAINS: Example[] = [
  { label: "גוש", meter: [4, 4], s: "h E4+Bb4+D5 F#4+C5+E5 | G#4+D5+F#5 F#4+C5+E5 | w E4+Bb4+D5", b: "h C3+G3 D3+A3 | E3+B3 D3+A3 | w C3+G3", bpm: 66, is: [{ rule: "chords", are: ["ninth"] }, { rule: "parallel" }], note: "נונאקורדים דומיננטיים בזה אחר זה, בלי שום טוניקה. הצבע הוא העניין." },
  { label: "סול למעלה", meter: [4, 4], s: "h A4+E5+G5 F4+D5+G5 | Eb4+D5+G5 Bb4+C5+G5 | w E4+B4+D5+G5", b: "h F2+C3 Eb3+Bb3 | C3+Bb3 Ab2+Eb3 | w C3+G3", bpm: 60, is: [{ rule: "chords", are: ["ninth"] }, { rule: "top", notes: "G" }], note: "אותו סול הוא נונה, טרצה, קווינטה, ספטימה ושוב קווינטה. חמישה נונאקורדים סביב צליל אחד." },
];
