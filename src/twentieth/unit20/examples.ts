import type { Example } from "../lesson";

const M = "M" as const, m = "m" as const, P4 = "P4" as const, D7 = "°7" as const;

export const GATES: Example[] = [
  { label: "אוניסון", meter: [4, 4], s: "h E4+G4+C5 F4+A4+C5 | q C5 D5 G5 A5 | h G4+C5+F5 A4+D5+G5 | w G4+C5+F5", b: "h C3 F2 | q C3 D3 G3 A3 | h A2+D3 B2+E3 | w A2+D3", bpm: 72, mark: [2, 3, 4, 5], is: [{ rule: "apart", semis: 0, cols: [2, 3, 4, 5] }, { rule: "kinds", are: [M, M, undefined as never, undefined as never, undefined as never, undefined as never, P4, P4, P4] }], note: "שתי הידיים מנגנות אותו דבר. לרגע אין הרמוניה בכלל, ואחריו כל אקורד יכול לבוא." },
  { label: "קישוט", meter: [4, 4], s: "q F5 E5 D5 E5 | D5 C5 B4 C5 | w D4+E4+F4", b: "w C3+G3 | w A2+E3 | w C3", bpm: 76, mark: [0, 2, 4, 6, 8], is: [{ rule: "kinds", are: ["seconds"], cols: [8] }], note: "בכל רבע שני צליל זר נוגע בצליל של האקורד, חצי טון או טון ממנו. בסוף הם נשמעים יחד, והסקונדות הופכות לאקורד." },
  { label: "אקורד שווה", meter: [4, 4], s: "h E4+G4+C5 E4+G4+Bb4 | F4+Ab4+B4 G4+A4+D5 | w F4+Bb4+Eb5", b: "h C3 C#3 | D3 E3 | w C3", bpm: 66, mark: [1, 2], is: [{ rule: "kinds", are: [M, D7, D7, P4, P4] }], note: "ספטאקורד מוקטן מחלק את האוקטבה לארבעה חלקים שווים. אין לו שורש, ולכן הוא מחליק בחצאי טונים לכל מקום." },
];

export const FEWER: Example[] = [
  { label: "אשכול מתדלל", meter: [4, 4], s: "h C4+D4+E4+F4+G4 C4+D4+E4+G4 | w C4+E4+G4", b: "h C3 C3 | w C3", bpm: 60, is: [{ rule: "kinds", are: ["seconds", "add2", M] }, { rule: "curve", shape: "down" }], note: "פה יוצא, ואז רה. מה שנשאר היה שם כל הזמן." },
  { label: "משולש מתאדה", meter: [4, 4], s: "h F#4+A#4+C#5 A#4+C#5 | C#5 -", b: "h C3+E3+G3 C3+E3+G3 | C3+E3+G3 C3+E3+G3", bpm: 60, is: [{ rule: "kinds", are: ["poly"], cols: [0] }, { rule: "close", notes: "C E G", bass: "C" }], note: "פוליאקורד של דו ופה♯. המשולש העליון נעלם צליל אחרי צליל, ודו מז'ור נשאר לבד." },
  { label: "לדלל מנגינה", meter: [4, 4], s: "e D5 F5 A5 G5 E5 C5 D5 F5 | q D5 G5 h C5 | w G4+C5", b: "w D3+A3 | w - | w A2+D3", bpm: 84, is: [{ rule: "kinds", are: [P4], cols: [11] }], note: "בתיבה הראשונה שומעים רה מינור. בשנייה נשארו רק רה, סול ודו, והם בדיוק האקורד הבא." },
];

export const SHAPES: Example[] = [
  { label: "מי מוותר", meter: [4, 4], s: "h E4+G4+C5 F4+B4+E5 | F4+A4+C5 F4+B4+D5 | w E4+G4+C5", b: "h C3 C#3+G3 | F2 G2 | w C3", bpm: 66, mark: [1, 3], is: [{ rule: "kinds", are: [M, "both", M, "7", M] }], note: "אקורד חריף מתפרץ, חוזר מרוכך, ואחר כך לא חוזר. גם זה סיפור." },
  { label: "להאט ולהאיר", meter: [4, 4], s: "e Db4+F4 C4+Eb4 Db4+F4 C4+Eb4 q Db4+F4 C4+Eb4 | q D4+G4 E4+A4 F#4+B4 G4+C5 | h A4+D5+F#5 B4+E5+G#5 | w C#5+E5+A5", b: "h Bb2 Ab2 | h G2 A2 | h D3 E3 | w A2+E3", bpm: 100, is: [{ rule: "chords", are: [M], cols: [10, 11, 12] }], level: false, note: "מתחילים נמוך, כהה ומהיר. ככל שהצלילים ארוכים יותר, ההרמוניה בהירה וגבוהה יותר." },
  { label: "קשת", meter: [4, 4], s: "h D4+A4 D4+G4 | Eb4+A4 D4+G4 | w D4+A4", b: "h D3 C3 | B2+F3 C3 | w D3", bpm: 60, is: [{ rule: "curve", shape: "arch" }], note: "המתח עולה לשיא אחד באמצע ויורד בחזרה. הצורה הפשוטה ביותר, והיא עובדת גם בלי טונליות." },
];

export const FINALE: Example[] = [
  {
    label: "הקטע כולו", meter: [4, 4], bpm: 72,
    s: "q F4+A4+D5 G4+C5+E5 C5+F5+A5 B4+D5+G5 | h A4+C5+E5 F4+A4+D5 | q E4+A4+D5 F#4+B4+E5 B4+E5+A5 A4+D5+G5 | h F#4+B4+E5 E4+A4+D5 | h D4+E4 D4+E4+F4 | w C4+D4+E4+F4 | h F#4+A4+D5 G#4+B4+E5 | w C#5+E5+A5 | q A5 G5 D5 E5 | w F4+A4+D5",
    b: "q D3 C3 F2 G2 | h A2 D3 | q B2 C#3 F#3 E3 | h C#3 B2 | h D3 C3 | w C3 | h C3+E3+G3 D3+F#3+A3 | w G2+B2+D3 | q A3 G3 D3 E3 | w D3",
    brackets: [{ from: 0, to: 5, text: "משולשים" }, { from: 6, to: 11, text: "קוורטות" }, { from: 12, to: 14, text: "סקונדות" }, { from: 15, to: 17, text: "פוליאקורדים" }, { from: 18, to: 21, text: "אוניסון" }, { from: 22, to: 22, text: "הביתה" }],
    is: [
      { rule: "kinds", are: [m, M, M, M, m, m, P4, P4, P4, P4, P4, P4] },
      { rule: "kinds", are: ["seconds"], cols: [13, 14] },
      { rule: "kinds", are: ["poly"], cols: [15, 16, 17] },
      { rule: "apart", semis: 0, cols: [18, 19, 20, 21] },
      { rule: "close", notes: "D F A", bass: "D" },
    ],
    note: "הגרעין הוא רה, מי, לה. הוא פותח את המשולשים, את הקוורטות ואת הפוליאקורדים. באשכולות נשארת ממנו רק הסקונדה, ובאוניסון הוא מתהפך: לה, סול, רה.",
  },
];
