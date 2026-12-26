import type { StWorkbook } from "../workbook/tasks";

const WHERE = ["אקורד אחד שנמתח", "הגענו לאקורד חדש"];

export const ST05: StWorkbook = {
  unit: 5,
  title: "אקורד אחד, הרבה זמן",
  lede: "כמה הרמוניות באמת שומעים?",
  exercises: [
    {
      id: "ear",
      title: "יצאנו?",
      instructions: "השוו את האקורד הראשון לאחרון.",
      items: [
        { kind: "ear", prompt: "הגענו לאקורד חדש?", sig: 4, meter: [4, 4], bpm: 80, s: "q G#4 F#4 E4 F#4 | w G#4", a: "q B3 B3 B3 B3 | w B3", b: "q E3 F#3 G#3 F#3 | w E3", options: WHERE, answer: 0, why: "הבס עלה עד סול♯ וחזר. שני הקולות החליפו צלילים, פעמיים." },
        { kind: "ear", prompt: "הגענו לאקורד חדש?", sig: 4, meter: [4, 4], bpm: 80, s: "q G#4 G#4 F#4 F#4 | w F#4", a: "q E4 E4 E4 D#4 | w D#4", t: "q B3 C#4 C#4 B3 | w B3", b: "q E3 C#3 A2 B2 | w B2", options: WHERE, answer: 1, why: "הבס ירד עד לה ועלה לסי. נעצרנו על הדומיננטה." },
        { kind: "ear", prompt: "הגענו לאקורד חדש?", sig: 4, meter: [4, 4], bpm: 80, s: "q B4 C#5 B4 A4 | w B4", a: "q G#4 A4 G#4 F#4 | w G#4", t: "q E4 E4 E4 B3 | w E4", b: "q E3 E3 E3 D#3 | w E3", options: WHERE, answer: 0, why: "שכן עליון, ואחריו שכן תחתון. הכול סביב מי." },
      ],
    },
    {
      id: "swap",
      title: "חילופי קולות",
      instructions: "המנגינה נתונה. כתבו בס שמחליף איתה צלילים.",
      items: [
        { kind: "write", key: "פה מז׳ור", prompt: "לה, סול, פה למעלה. ולמטה?", open: ["b"], sig: -1, meter: [3, 4], bpm: 80, s: "h A4 q G4 | h. F4", a: "h C4 q E4 | h. C4", b: "h F3 q G3 | h. A3", want: [{ rule: "bass", notes: "F G A" }], why: "פה, סול, לה. מ־I אל I6." },
        { kind: "write", key: "רה מינור", prompt: "הפעם המנגינה עולה.", open: ["b"], sig: -1, meter: [3, 4], bpm: 80, s: "h D5 q E5 | h. F5", a: "h A4 q C#5 | h. A4", b: "h F3 q E3 | h. D3", want: [{ rule: "bass", notes: "F E D" }], why: "פה, מי, רה. מ־i6 בחזרה אל i." },
        { kind: "write", key: "סי♭ מז׳ור", prompt: "חילופים, ואז קדנצה: I6, ii6, V, I.", open: ["b"], hints: { b: [0] }, sig: -2, meter: [4, 4], bpm: 80, s: "q D5 C5 Bb4 C5 | h C5 Bb4", a: "q F4 A4 F4 G4 | h A4 F4", b: "q Bb2 C3 D3 Eb3 | h F3 Bb2", want: [{ rule: "bass", notes: "Bb C D Eb F Bb" }], why: "הבס עלה בצעדים מהבית עד הדומיננטה. שלושת הצלילים הראשונים עדיין I." },
      ],
    },
    {
      id: "peel",
      title: "לקלף את הבס",
      instructions: "ארבע תיבות עם הרבה אקורדים. הקישו על מה שביקשו.",
      items: [
        { kind: "peel", key: "סי♭ מז׳ור", prompt: "שלושת צלילי השלד של הבס.", voice: "b", find: { deep: 0 }, tonic: "Bb", sig: -2, meter: [4, 4], bpm: 84, s: "q D5 Eb5 D5 C5 | Bb4 C5 D5 Eb5 | C5 D5 C5 A4 | w Bb4", a: "q F4 F4 F4 A4 | F4 A4 F4 G4 | F4 F4 F4 Eb4 | w D4", b: "q Bb3 A3 Bb3 C4 | D4 C4 Bb3 Eb3 | F3 F3 F3 F2 | w Bb2", deep: { s: "0 2 1 2 | 1 2 1 2 | 0 2 1 1 | 0", b: "0 2 1 2 | 1 2 1 1 | 0 1 1 1 | 0" }, roots: "0:I 2:V65 1:I 2:V43 | 1:I6 2:V43 1:I 1:IV | 0:V 1:I64 1:V 1:V7 | 0:I", why: "סי♭, פה, סי♭. שתי תיבות שלמות הן רק I." },
        { kind: "peel", key: "סול מינור", prompt: "כל הצלילים של הבס ששייכים ל־i הראשון.", voice: "b", find: { notes: [0, 2] }, tonic: "G", sig: -2, meter: [3, 4], bpm: 84, s: "q D5 C5 Bb4 | A4 h Bb4 | h. A4 | G4", a: "q Bb4 F#4 G4 | Eb4 h G4 | h. F#4 | D4", b: "q G3 A3 Bb3 | C4 h D4 | h. D3 | G2", deep: { s: "1 2 0 | 2 1 | 0 | 0", b: "0 2 1 | 1 0 | 1 | 0" }, roots: "0:i 2:vii°6 1:i6 | 1:ii°6 1:i64 | 0:V | 0:i", ends: "free", why: "סול וסי♭. לה רק ממלא ביניהם." },
      ],
    },
    {
      id: "read",
      title: "לקרוא תרשים",
      instructions: "הפעם יש רק תרשים. נגנו אותו, ודמיינו את המוזיקה.",
      items: [
        { kind: "read", key: "מי מז׳ור", prompt: "איזו הרמוניה נמתחה הכי הרבה?", bare: true, tonic: "E", sig: 4, meter: [4, 4], bpm: 76, s: "h G#4 F#4 | F#4 F#4 | F#4 F#4 | w E4", a: "h E4 D#4 | E4 D#4 | E4 D#4 | w B3", b: "h E3 B2 | C#3 D#3 | A2 B2 | w E2", deep: { s: "0 0 | 1 1 | 1 1 | 0", b: "0 0 | 1 1 | 1 1 | 0" }, roots: "0:I 0:V | . 1:V6 | . 1:V | 0:I", ends: "free", options: ["V", "I", "IV"], answer: 0, why: "מסוף התיבה הראשונה ועד סוף השלישית אנחנו על הדומיננטה." },
      ],
    },
    {
      id: "skel",
      title: "איזה שלד מתחת?",
      instructions: "הקשיבו עד הסוף, ובחרו.",
      items: [
        { kind: "skel", prompt: "שימו לב מתי המנגינה עוזבת את הצליל הראשון.", tonic: "A", meter: [3, 4], bpm: 88, s: "q C5 D5 C5 | B4 C5 D5 | C5 B4 A4 | B4 C5 B4 | h. A4", b: "q A3 G#3 A3 | G#3 A3 B3 | C4 D4 A3 | E3 E3 E3 | h. A2", deep: { s: "0 2 1 | 2 1 2 | 1 2 2 | 0 1 1 | 0", b: "0 2 1 | 2 1 2 | 1 2 1 | 0 1 1 | 0" }, not: [{ s: "h C5 D5 C5 B4", b: "h A3 G#3 A3 E3" }, { s: "h E5 D5 C5", b: "h A3 E3 A2" }], answer: 1, why: "שלוש תיבות על דו, תיבה על סי, והביתה." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "ליד הפסנתר.",
      items: [{ kind: "open", prompt: "להחזיק אקורד חצי דקה.", steps: ["בחרו אקורד אחד, מז׳ורי או מינורי.", "נגנו אותו, ואז שכן מלמעלה ושכן מלמטה.", "הוסיפו חילופי קולות בין המנגינה לבס.", "חזרו לאקורד הראשון. עדיין מרגישים בבית?"] }],
    },
  ],
};
