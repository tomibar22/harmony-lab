import type { Peeled } from "../lesson";

/** The road stops at 2, and begins again. */
export const CUT: Peeled[] = [
  {
    label: "במז'ור", start: 0, cut: [6], tonic: "Eb", sig: -3, meter: [4, 4], bpm: 84,
    s: "q G4 Ab4 G4 Eb4 | h F4 F4 | q G4 Ab4 G4 F4 | w Eb4", a: "q Eb4 Eb4 Eb4 Bb3 | h C4 D4 | q Eb4 Eb4 Eb4 D4 | w Bb3", b: "q Eb3 C3 Eb3 G3 | h Ab2 Bb2 | q Eb3 Ab2 Bb2 Bb2 | w Eb3",
    deep: { s: "0 2 1 2 | 1 0 | 0 2 1 0 | 0", b: "0 2 1 2 | 1 0 | 0 1 1 0 | 0" }, roots: "0:I 2:IV6 1:I 2:I6 | 1:ii6 0:V | 0:I 2:IV 1:I64 0:V | 0:I",
    note: "סול, פה, עצירה. סול, פה, מי♭. הקו הכפול בתרשים מסמן את המקום שבו השלד מפסיק ומתחיל מהתחלה.",
  },
  {
    label: "במינור", start: 0, cut: [5], tonic: "A", meter: [4, 4], bpm: 76,
    s: "q E5 D5 C5 C5 | w B4 | q E5 D5 C5 B4 | w A4", a: "q C5 G#4 A4 A4 | w G#4 | q C5 B4 A4 G#4 | w E4", b: "q A3 B3 C4 D3 | w E3 | q A2 D3 E3 E3 | w A2",
    deep: { s: "0 0 0 1 | 0 | 0 0 0 0 | 0", b: "0 1 1 1 | 0 | 0 1 1 0 | 0" }, roots: "0:i 1:vii°6 1:i6 1:iv7 | 0:V | 0:i 1:ii°6 1:i64 0:V | 0:i",
    note: "כאן השלד מתחיל מ־5. בפעם הראשונה הגענו עד 2, ובשנייה עד 1.",
  },
];

export const ODE: Peeled[] = [
  {
    label: "בטהובן", credit: "ל. ואן בטהובן, המנגינה של האודה לשמחה. הליווי שלנו", start: 1, cut: [15], tonic: "D", sig: 2, meter: [4, 4], bpm: 108,
    s: "q F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | q. F#4 e E4 h E4 | q F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | q. E4 e D4 h D4",
    t: "h A3 A3 | A3 q A3 C#4 | h F#3 q A3 A3 | q. D4 e C#4 h C#4 | h A3 A3 | A3 q A3 C#4 | h F#3 q A3 A3 | h G3 F#3",
    b: "h D3 D3 | C#3 q D3 A2 | h B2 q C#3 D3 | h A2 A2 | h D3 D3 | C#3 q D3 A2 | h B2 q C#3 D3 | h A2 D3",
    deep: { s: "0 2 2 1 | 2 2 1 2 | 1 2 2 1 | 1 0 1 | 0 2 2 1 | 2 2 1 2 | 1 2 2 1 | 0 1 0", b: "0 2 | 2 1 2 | 1 2 1 | 0 1 | 0 2 | 2 1 2 | 1 2 1 | 0 0" },
    roots: "0:I . . . | 2:V6 . 1:I 2:V | 1:vi . 2:V6 1:I | 1:I64 0:V . | 0:I . . . | 2:V6 . 1:I 2:V | 1:vi . 2:V6 1:I | 0:V7 . 0:I",
    note: "שבע תיבות זהות כמעט לגמרי. כל ההבדל הוא בסוף: בתיבה 4 נעצרנו על 2, ובתיבה 8 הלכנו צעד אחד נוסף.",
  },
];

export const MOZART: Peeled[] = [
  {
    label: "מוצרט", credit: "ו. א. מוצרט, סונטה בלה מז'ור, ק. 331, הנושא, תיבות 1–8", start: 1, cut: [19], tonic: "A", sig: 3, meter: [6, 8], bpm: 60, excerpt: true,
    s: "e. C#5 s D5 e C#5 q E5 e E5 | e. B4 s C#5 e B4 q D5 e D5 | q A4 e A4 q B4 e B4 | q C#5 s E5 D5 q C#5 e B4 | e. C#5 s D5 e C#5 q E5 e E5 | e. B4 s C#5 e B4 q D5 e D5 | q A4 e B4 q C#5 e D5 | q C#5 e B4 q A4 e -",
    a: "q. _ _ | _ _ | _ _ | q _ e B4 q A4 e G#4 | q. _ _ | _ _ | _ q _ e B4+F#4 | q A4+E4 e G#4+E4+D4 q E4+C#4 e _",
    t: "q E4 e E4 q E4 e E4 | q E4 e E4 q E4 e E4 | q E4 e E4 q E4 e E4 | q E4 e _ q. _ | q E4 e E4 q E4 e E4 | q E4 e E4 q E4 e E4 | q E4 e E4 q E4 e _ | q. _ _",
    b: "e. A3 s B3 e A3 q C#4 e C#4 | e. G#3 s A3 e G#3 q B3 e B3 | q F#3 e F#3 q G#3 e G#3 | q A3 e D3 q. E3 | e. A3 s B3 e A3 q C#4 e C#4 | e. G#3 s A3 e G#3 q B3 e B3 | q F#3 e G#3 q A3 e D3 | q E3 e E2 q A2 e -",
    deep: {
      s: "1a 3a 2a 0 2 | 1a 3a 2a 0 2 | 1a 3a 2a 3a | 0 3 3 1 0 | 1a 3a 2a 0 2 | 1a 3a 2a 0 2 | 1a 2a 0 2 | 1 0 0",
      b: "0 3 2 2 3 | 1 3 2 2 3 | 1 3 2 3 | 1 1 0 | 0 3 2 2 3 | 1 3 2 2 3 | 1 2 1 1 | 1 0 0",
    },
    roots: "0:I . . 2:I6 . | 1:V6 . . 2:V43 . | 1:vi7 . 2:V6 . | 1:I . 1:ii6 1:I64 0:V | 0:I . . 2:I6 . | 1:V6 . . 2:V43 . | 1:vi7 2:V6 1:I 1:ii6 | 1:I64 0:V7 0:I .",
    note: "הקו העליון יורד מי, רה, דו♯, סי, ונעצר. אחר כך שוב מי, רה, דו♯, סי, והפעם גם לה. מתחתיו זז קול שני, מדו♯. יש מי ששומעים דווקא אותו כשלד. נסו את שתי הדרכים.",
  },
];
