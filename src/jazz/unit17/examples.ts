import type { Example } from "../lesson";

const SW = { meter: [4, 4] as [number, number], bpm: 126, swing: true as const, click: true as const, count: true as const };
const BO = { meter: [4, 4] as [number, number], bpm: 132, count: true as const };
const TOP = ["s" as const];
const [GM, C7, F] = ["Bb3+D4+F4+A4", "Bb3+D4+E4+A4", "A3+C4+E4+G4"];
const WALK = "q G2 Bb2 D3 Db3 | C3 E3 G3 E3 | F3 C3 A2 F2";
const CH = "Gm7 | C7 | Fmaj7";

export const PLACE: Example[] = [
  { label: "על הפעמה", ...SW, sig: -1, s: `h ${GM} ${GM} | ${C7} ${C7} | w ${F}`, b: WALK, changes: CH, is: [{ rule: "strikes", at: [[1, 3], [1, 3], [1]], voices: TOP }], note: "כל אקורד על 1 ועל 3. נכון, ברור, וקצת כבד. הבס כבר מסמן את הפעמות, ולא צריך לסמן אותן שוב." },
  { label: "צ'רלסטון", ...SW, sig: -1, s: `q. ${GM} e ${GM} h - | q. ${C7} e ${C7} h - | q. ${F} e ${F} h -`, b: WALK, changes: CH, is: [{ rule: "strikes", at: [[1, 2.5]], voices: TOP }], note: "אקורד על 1, ועוד אחד אחרי 2. חצי מהתיבה ריקה, ובכל זאת זה רוקד." },
  { label: "הקדמה", ...SW, sig: -1, s: `q ${GM} q - q - e - ${C7}~ | q ${C7} q - q - e - ${F}~ | h ${F} -`, b: WALK, changes: CH, is: [{ rule: "strikes", at: [[1, 4.5], [4.5], []], voices: TOP }, { rule: "fits", loose: true, voices: TOP }], note: "כל אקורד מגיע חצי פעמה לפני התיבה שלו. האוזן מקבלת את ההרמוניה החדשה לפני הבס, וזה מושך קדימה." },
];

export const BOSSA: Example[] = [
  { label: "הקלאבה", ...BO, sig: -3, s: "q Ab3+C4+Eb4+G4 e - Ab3+C4+Eb4+G4~ Ab3+C4+Eb4+G4 e - q Ab3+C4+Eb4+G4 | q - Ab3+C4+D4+G4 e - q Ab3+C4+D4+G4 e - | q G3+Bb3+D4+F4 e - G3+Bb3+D4+F4~ G3+Bb3+D4+F4 e - q G3+Bb3+D4+F4 | q - G3+Bb3+D4+F4 e - q G3+Bb3+D4+F4 e -", b: "q. F2 e C3 q. C3 e F2 | q. Bb2 e F3 q. F3 e Bb2 | q. Eb2 e Bb2 q. Bb2 e Eb2 | q. Eb2 e Bb2 q. Bb2 e Eb2", changes: "Fm7 | Bb7 | Ebmaj9 | .", is: [{ rule: "strikes", at: [[1, 2.5, 4], [2, 3.5]], voices: TOP }], note: "שלוש נגיעות בתיבה אחת, שתיים בשנייה. השמיניות ישרות. הבס פשוט: שורש, וקווינטה שמקדימה את 3." },
];

export const SING: Example[] = [
  { label: "קול עליון קבוע", ...SW, sig: -1, s: "q. Bb3+F4+A4 e Bb3+F4+A4 h - | q. Bb3+E4+A4 e Bb3+E4+A4 h - | h A3+E4+A4 -", b: WALK, changes: CH, is: [{ rule: "fits", loose: true, voices: TOP }], note: "שלושה אקורדים נכונים, ולמעלה תמיד לה. אפשר, אבל אחרי שמונה תיבות מתעייפים." },
  { label: "קול עליון ששר", ...SW, sig: -1, s: "q. Bb3+F4+A4 e Bb3+F4+C5 h - | q. Bb3+E4+D5 e Bb3+E4+C5 h - | h A3+E4+A4 -", b: WALK, changes: CH, is: [{ rule: "fits", loose: true, voices: TOP }], note: "אותו קצב ואותה הרמוניה, והפעם למעלה יש מנגינה קטנה: לה, דו, רה, דו, לה. ליווי טוב אפשר לזמזם." },
];

const SOLO = "e - D4 F4 A4 C5 A4 F4 E4 | D4 F4 A4 G4 h F4 | w E4";
export const UNDER: Example[] = [
  { label: "בתוך הסולו", ...SW, s: SOLO, b: "q. C4+E4+F4+A4 e C4+E4+F4+A4 h - | q. B3+E4+F4+A4 e B3+E4+F4+A4 h - | w B3+D4+E4+G4", clefs: ["treble", "treble"], changes: "Dm7 | G7 | Cmaj7", breaks: "clear", is: [{ rule: "clear", min: 1 }], note: "הסולן מנגן באמצע המקלדת, והאקורד יושב לו על הראש." },
  { label: "מתחתיו", ...SW, s: SOLO, b: "q. D3+C4 e D3+C4 h - | q. F3+B3 e F3+B3 h - | w E3+B3", changes: "Dm7 | G7 | Cmaj7", is: [{ rule: "clear", min: 2 }, { rule: "fits", loose: true, voices: ["b"] }], note: "אותו קצב, שני צלילים, נמוך יותר. עכשיו שומעים את הקו." },
];
