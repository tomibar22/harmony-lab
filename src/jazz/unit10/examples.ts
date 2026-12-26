import type { Example } from "../lesson";

const C = { meter: [4, 4] as [number, number], bpm: 76 };
const SW = { meter: [4, 4] as [number, number], bpm: 126, swing: true as const, click: true as const, count: true as const };
const TOP = ["s" as const];
const PENTA = (tonic: string, cols?: number[]) => ({ rule: "scale" as const, tonic, scale: "pentatonic" as const, voices: TOP, ...(cols && { cols }) });

export const TOWERS: Example[] = [
  { label: "חמישה צלילים", ...C, s: "h C4+F4+A4 C4+F4+A4 | w C4+F4+A4", b: "h D3+G3 D3+G3 | w D3+G3", changes: "Dm11 | .", is: [{ rule: "fits" }, { rule: "stack", semis: [5, 5, 5, 4] }], note: "שלוש קוורטות, ומעליהן טרצה גדולה. ביל אוונס ניגן אותה ב־Kind of Blue, ומאז כל פסנתרן מכיר אותה." },
  { label: "שלושה צלילים, ארבעה שמות", ...C, s: "h G4+C5+F5 G4+C5+F5 | G4+C5+F5 G4+C5+F5", b: "h D3 Eb3 | G2 Db3", changes: "Dm11 Eb69 | G7sus Dbmaj7#11", is: [{ rule: "fits" }, { rule: "chords", are: ["PP"], voices: TOP }], note: "שתי קוורטות הן אקורד בלי זהות משלו. כל בס נותן להן שם, ולכן הן טובות כמעט לכל דבר." },
];

export const PLANES: Example[] = [
  { label: "עם המנגינה", ...SW, s: "q B3+E4+A4 C4+F4+B4 h D4+G4+C5 | q C4+F4+B4 B3+E4+A4 h A3+D4+G4", b: "w D2+A2 | D2+A2", changes: "Dm7 | .", is: [{ rule: "planing", tonic: "D", scale: "dorian", voices: TOP }], note: "כל צליל במנגינה מקבל שתי קוורטות מתחתיו. היד לא משנה צורה, רק נוסעת על הקלידים הלבנים." },
  { label: "לצאת ולחזור", ...SW, s: "q. A3+D4+G4 e B3+E4+A4 q Bb3+Eb4+Ab4 B3+E4+A4 | h A3+D4+G4 -", b: "w D2+A2 | D2+A2", changes: "Dm7 | .", mark: [2], markIn: "s", is: [{ rule: "parallel", voices: TOP }], note: "אקורד אחד החליק חצי טון החוצה, ומיד חזר. זה עובד כי הצורה זהה, וכי הוא לא נשאר שם." },
];

export const PENTAS: Example[] = [
  { label: "פנטטוני של דו", ...SW, s: "e G4 A4 C5 D5 E5 D5 C5 A4 | w G4", b: "w C3+E3+B3 | C3+E3+B3", changes: "Cmaj7 | .", is: [{ rule: "inside", voices: TOP }, PENTA("C")], note: "דו, רה, מי, סול, לה. יציב ופשוט, כמעט שיר עם." },
  { label: "פנטטוני של סול", ...SW, s: "e G4 A4 B4 D5 E5 D5 B4 A4 | w B4", b: "w C3+E3+B3 | C3+E3+B3", changes: "Cmaj7 | .", is: [{ rule: "inside", voices: TOP }, PENTA("G")], note: "אותה צורה מהדרגה החמישית. עכשיו יש סי, 7, ואין דו. האקורד נפתח." },
  { label: "פנטטוני של רה", ...SW, s: "e F#4 A4 B4 D5 E5 D5 B4 A4 | w F#4", b: "w C3+E3+B3 | C3+E3+B3", changes: "Cmaj7#11 | .", is: [{ rule: "inside", voices: TOP }, PENTA("D")], note: "עוד קווינטה למעלה, ומגיע פה♯. זה כל הצבע הלידי בחמישה צלילים." },
];

export const ONE: Example[] = [
  { label: "אחד לכל המהלך", ...SW, s: "e G4 A4 B4 D5 E5 D5 B4 A4 | G4 B4 A4 D5 B4 E5 D5 B4 | w G4", b: "w D3+F3+C4 | G2+F3+B3 | C3+E3+B3", changes: "Dm7 | G7 | Cmaj7", is: [{ rule: "inside", voices: TOP }, PENTA("G")], note: "הפנטטוני של V, סול, מכסה את שלושת האקורדים. אין בו דו ואין בו פה, ואלה בדיוק שני הצלילים שהתנגשו ביחידה 6." },
  { label: "חצי טון החוצה", ...SW, s: "e D4 F4 G4 A4 C5 A4 G4 F4 | Eb4 Gb4 Ab4 Bb4 Db5 Bb4 Ab4 Gb4 | F4 G4 A4 C5 h D5", b: "w D3+F3+C4 | D3+F3+C4 | D3+F3+C4", changes: "Dm7 | . | .", is: [PENTA("F", [0, 1, 2, 3, 4, 5, 6, 7]), PENTA("Gb", [8, 9, 10, 11, 12, 13, 14, 15]), PENTA("F", [16, 17, 18, 19, 20])], note: "תיבה בפנים, תיבה חצי טון למעלה, וחזרה. המוטיב ברור, ולכן האוזן מוכנה ללכת איתו החוצה." },
  { label: "גוון יפני", ...SW, s: "e E4 F4 A4 B4 D5 E5 F5 E5 | D5 B4 A4 F4 h E4", b: "w E2+A3+D4 | E2+A3+D4", changes: "Esusb9 | .", is: [{ rule: "inside", voices: TOP }, { rule: "scale", tonic: "E", scale: "inSen", voices: TOP }], note: "מי, פה, לה, סי, רה. גם זה סולם של חמישה צלילים, אבל עם חצי טון אחד. הוא יושב יפה על sus♭9." },
];
