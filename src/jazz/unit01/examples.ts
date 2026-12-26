import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 72 };

export const KINDS: Example[] = [
  { label: "Cmaj7", ...C, s: "w E4+B4", b: "w C3", changes: "Cmaj7", is: [{ rule: "fits" }], note: "*מז'ור עם ספטימה גדולה.* הטרצה מי והספטימה סי. ביניהן קווינטה זכה, ולכן האקורד רגוע. כותבים אותו גם עם משולש קטן: C△." },
  { label: "Cm7", ...C, s: "w Eb4+Bb4", b: "w C3", changes: "Cm7", is: [{ rule: "fits" }], note: "*מינור עם ספטימה קטנה.* שני הצלילים ירדו בחצי טון, ושוב יש ביניהם קווינטה זכה. יש מי שכותב מינוס במקום m." },
  { label: "C7", ...C, s: "w E4+Bb4", b: "w C3", changes: "C7", is: [{ rule: "fits" }, { rule: "sizes", semis: [6], voices: ["s"] }], note: "*דומיננטה.* טרצה גדולה וספטימה קטנה. המרחק ביניהן הוא טריטון, וממנו בא הרצון לזוז." },
  { label: "Cm7♭5", ...C, s: "w Eb4+Gb4+Bb4", b: "w C3", changes: "Cm7b5", is: [{ rule: "fits" }], note: "*חצי מוקטן.* כאן צריך גם את הקווינטה המוקטנת, כי 3 ו־7 זהות לאלה של Cm7. הסימן המקוצר הוא עיגול עם קו: ø." },
];

export const MOVES: Example[] = [
  { label: "הספטימה למעלה", ...C, s: "h F4+C5 F4+B4 | w E4+B4", b: "h D3 G2 | w C3", changes: "Dm7 G7 | Cmaj7", is: [{ rule: "fits" }, { rule: "guide" }], note: "עקבו אחרי הקול העליון: דו, הספטימה של Dm7, יורד לסי, הטרצה של G7. אחר כך יורד הקול התחתון: פה, הספטימה של G7, אל מי." },
  { label: "הטרצה למעלה", ...C, s: "h C4+F4 B3+F4 | w B3+E4", b: "h D3 G2 | w C3", changes: "Dm7 G7 | Cmaj7", is: [{ rule: "fits" }, { rule: "guide" }], note: "אותם צלילים בסדר הפוך. עכשיו הקול התחתון יורד ראשון. שני המצבים טובים, ורוב הנגנים מכירים כל סולם בשניהם." },
  { label: "רק שני הקולות", ...C, s: "h F4+C5 F4+B4 | w E4+B4", changes: "Dm7 G7 | Cmaj7", is: [{ rule: "guide" }], note: "בלי בס. גם כך שומעים את המהלך, כי 3 ו־7 מספיקות כדי להבין איזה אקורד זה." },
  { label: "כשהספטימה לא יורדת", ...C, s: "h F4+C5 B4+F5 | w G4+B4", b: "h D3 G2 | w C3", changes: "Dm7 G7 | Cmaj7", is: [{ rule: "guide" }], breaks: "guide", mark: [2], note: "הספטימה פה קופצת במקום לרדת למי, והטרצה של Cmaj7 נעלמת. האקורדים נכונים, אבל הקווים נקטעים." },
];

export const CIRCLE: Example[] = [
  { label: "סולם אחד", ...C, sig: -2, s: "w Eb4+Bb4 | Eb4+A4 | D4+A4 | D4+G4 | C#4+G4 | C4+F#4 | Bb3+F4", b: "w C3 | F2 | Bb2 | Eb3 | A2 | D3 | G2", changes: "Cm7 | F7 | Bbmaj7 | Ebmaj7 | A7 | D7 | Gm7", bpm: 108, is: [{ rule: "fits" }, { rule: "guide" }], note: "שבעה אקורדים, והבס קופץ כל הזמן בקווינטה למטה או בקוורטה למעלה. למעלה כמעט אין תנועה: בכל תיבה זז קול אחד או שניים, תמיד בצעד." },
  { label: "רק דומיננטות", ...C, s: "h E4+Bb4 Eb4+A4 | D4+Ab4 Db4+G4 | C4+Gb4 B3+F4 | w Bb3+E4", b: "h C3 F2 | Bb2 Eb3 | Ab2 Db3 | w Gb2", changes: "C7 F7 | Bb7 Eb7 | Ab7 Db7 | Gb7", bpm: 88, is: [{ rule: "fits" }, { rule: "guide" }], note: "כשכל האקורדים הם דומיננטות, שני הקולות יורדים יחד בחצאי טונים. הטרצה הופכת לספטימה, הספטימה לטרצה, וחוזר חלילה." },
];
