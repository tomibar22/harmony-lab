import type { Example } from "../lesson";

export const MEET: Example[] = [
  { label: "צליל אחד מפריד", meter: [4, 4], s: "w G4+C5+Eb5 | G4+C5+E5 | Bb4+D5+F#5", b: "w E3 | C3 | C2+G2+E3", bpm: 60, is: [{ rule: "kinds", are: ["gamma", "M", "acoustic"] }], note: "אקורד גמא, משולש פשוט, אקורד אקוסטי, כולם על דו. מי♭ מול מי הוא כל ההבדל בין סגור לפתוח." },
  { label: "שיר עתיק, אקורד חדש", meter: [4, 4], s: "q E5 D5 B4 D5 | A4 G4 A4 B4 | h G4 E4 | w G4", b: "w G2+D3+B3 | G2+F3+B3 | G2+F3+C#4 | G2+D3+F3+B3", bpm: 84, is: [{ rule: "scale", tonic: "E", scale: "minorPentatonic", voices: ["s"] }, { rule: "scale", tonic: "G", scale: "overtone" }], note: "המנגינה פנטטונית, על מי. ההרמוניה אקוסטית, על סול. כל חמשת צלילי השיר נמצאים בתוך הסולם האקוסטי, ולכן שני העולמות מתלבשים זה על זה בלי מאמץ." },
];
