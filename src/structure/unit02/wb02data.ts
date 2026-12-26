import type { StWorkbook } from "../workbook/tasks";

const KINDS = ["עובר", "שכן", "קפיצה באקורד"];

export const ST02: StWorkbook = {
  unit: 2,
  title: "הקו שבתוך המנגינה",
  lede: "כל צליל עושה משהו. השאלה היא מה.",
  exercises: [
    {
      id: "ear",
      title: "מה עשה הצליל שבאמצע?",
      instructions: "שלושה צלילים מעל אקורד אחד. זמזמו אותם לפני שעונים.",
      items: [
        { kind: "ear", prompt: "מה היה הצליל השני?", sig: -3, meter: [3, 4], bpm: 80, s: "h G4 q F4 | h. Eb4", b: "h. Eb3 | Eb3", options: KINDS, answer: 0, why: "סול, פה, מי♭. ירידה ישרה." },
        { kind: "ear", prompt: "מה היה הצליל השני?", sig: -3, meter: [3, 4], bpm: 80, s: "h G4 q Ab4 | h. G4", b: "h. Eb3 | Eb3", options: KINDS, answer: 1, why: "סול, לה♭, סול. יצא וחזר." },
        { kind: "ear", prompt: "מה היה הצליל השני?", sig: -3, meter: [3, 4], bpm: 80, s: "h Eb4 q G4 | h. Bb4", b: "h. Eb3 | Eb3", options: KINDS, answer: 2, why: "מי♭, סול, סי♭: האקורד עצמו, צליל אחרי צליל." },
        { kind: "ear", prompt: "מה היה הצליל השני?", sig: -3, meter: [3, 4], bpm: 80, s: "h Bb4 q Ab4 | h. Bb4", b: "h. Eb3 | Eb3", options: KINDS, answer: 1, why: "שכן תחתון. גם הוא חזר לאן שהתחיל." },
      ],
    },
    {
      id: "name",
      title: "לתת שמות",
      instructions: "הקישו על כל צליל מסומן, ובחרו מה הוא עושה.",
      items: [
        { kind: "name", key: "סול מז׳ור", prompt: "השלד הוא סי, לה, סול.", at: [1, 2, 5, 7], tonic: "G", sig: 1, meter: [4, 4], bpm: 84, s: "q B4 C5 D5 B4 | A4 B4 A4 F#4 | w G4", a: "w D4 | h D4 C4 | w B3", b: "w G3 | h D3 D3 | w G2", deep: { s: "0 2 1 1 | 0 2 1 1 | 0", b: "0 | 0 1 | 0" }, roots: "0:I . . . | 0:V . 1:V7 . | 0:I", why: "דו עובר לרה, רה הוא קפיצה מסי, סי שכן של לה, ופה♯ נוחת על סול." },
        { kind: "name", key: "לה מינור", prompt: "השלד הוא דו, סי, לה.", at: [1, 2, 7, 9], tonic: "A", meter: [3, 4], bpm: 76, s: "e C5 D5 E5 D5 C5 D5 | q B4 C5 e B4 G#4 | h. A4", a: "h. E4 | h E4 q D4 | h. C4", b: "h. A3 | h E3 q E3 | h. A2", deep: { s: "0 2 1 2 1 2 | 0 2 1 1 | 0", b: "0 | 0 1 | 0" }, roots: "0:i . . . . . | 0:V . 1:V7 . | 0:i", why: "רה עובר בדרך למי. מי עדיין באקורד. בתיבה השנייה דו שכן של סי, וסול♯ דוחף ללה." },
      ],
    },
    {
      id: "peel",
      title: "לקלף",
      instructions: "הקישו על הצלילים שעונים לשאלה.",
      items: [
        { kind: "peel", key: "רה מז׳ור", prompt: "חמישה צלילי שלד, מלה עד רה.", find: { deep: 0 }, tonic: "D", sig: 2, meter: [4, 4], bpm: 104, s: "q A4 B4 A4 F#4 | G4 A4 G4 E4 | F#4 G4 F#4 D4 | E4 F#4 E4 C#4 | w D4", t: "w F#3 | B3 | A3 | G3 | F#3", b: "w D3 | G2 | D3 | A2 | D3", deep: { s: "0 2 1 1 | 0 2 1 1 | 0 2 1 1 | 0 2 1 1 | 0", b: "0 | 1 | 1 | 0 | 0" }, roots: "0:I . . . | 1:ii6 . . . | 1:I . . . | 0:V7 . . . | 0:I", why: "לה, סול, פה♯, מי, רה. צליל אחד לכל תיבה." },
        { kind: "peel", key: "פה מז׳ור", prompt: "כל השכנים.", find: { role: "N" }, tonic: "F", sig: -1, meter: [3, 4], bpm: 92, s: "q A4 Bb4 A4 | A4 G4 A4 | G4 A4 G4 | h. F4", a: "h. C4 | C4 | Bb3 | A3", b: "h. F3 | F3 | C3 | F3", deep: { s: "0 2 1 | 1 2 1 | 0 2 1 | 0", b: "0 | 1 | 0 | 0" }, roots: "0:I . . | 1:I . . | 0:V7 . . | 0:I", why: "סי♭, סול ולה. כל אחד יוצא מצליל וחוזר אליו." },
        { kind: "peel", key: "דו מינור", prompt: "כל הצלילים העוברים.", find: { role: "P" }, tonic: "C", sig: -3, meter: [3, 4], bpm: 84, s: "e Eb5 F5 G5 F5 Eb5 C5 | q D5 C5 B4 | h. C5", a: "h. G4 | F4 | Eb4", b: "h. C3 | G2 | C3", deep: { s: "0 2 1 2 1 1 | 0 2 1 | 0", b: "0 | 0 | 0" }, roots: "0:i . . . . . | 0:V7 . . | 0:i", why: "פה בדרך לסול, פה בדרך חזרה, ודו בין רה לסי. סי עצמו כבר שייך לדומיננטה." },
      ],
    },
    {
      id: "skel",
      title: "איזה שלד שמעתם?",
      instructions: "הקשיבו למנגינה, ובחרו.",
      items: [
        { kind: "skel", prompt: "שלוש מדרגות, או חמש?", tonic: "Bb", sig: -2, meter: [4, 4], bpm: 96, s: "q F5 D5 F5 G5 | Eb5 F5 D5 Eb5 | C5 D5 C5 A4 | w Bb4", a: "w Bb4 | h G4 F4 | w F4 | F4", b: "w Bb2 | h Eb3 Bb2 | w F2 | Bb2", deep: { s: "0 1 1 2 | 0 1 0 1 | 0 1 1 1 | 0", b: "0 | 1 1 | 0 | 0" }, roots: "0:I . . . | 1:IV . 1:I . | 0:V . . . | 0:I", not: [{ s: "h D5 C5 Bb4", b: "h Bb2 F2 Bb2" }, { s: "h F5 G5 F5 D5", b: "h Bb2 Eb3 Bb2 Bb2" }], answer: 0, why: "פה, מי♭, רה, דו, סי♭. חמש מדרגות עד הבית." },
      ],
    },
    {
      id: "grow",
      title: "להצמיח",
      instructions: "הקישו על צליל, ובחרו מה יבוא אחריו.",
      items: [
        { kind: "grow", key: "רה מז׳ור", prompt: "קפצו פעם אחת באקורד, ומלאו מקום בשני צלילים עוברים.", need: { A: 1, P: 2 }, seed: { tonic: "D", sig: 2, meter: [4, 4], bpm: 80, s: "w F#5 | E5 | D5", a: "w A4 | A4 | F#4", b: "w D3 | A2 | D3", roots: "0:I 0:V 0:I" }, why: "קודם קופצים, אחר כך ממלאים את הדרך. כך נולדות רוב המנגינות." },
        { kind: "grow", key: "מי מינור", prompt: "לפחות עשרה צלילים, ובהם שכן אחד ושכן חלקי אחד.", need: { notes: 10, N: 1, I: 1 }, seed: { tonic: "E", sig: 1, mode: "minor", meter: [3, 4], bpm: 84, s: "h. B4 | A4 | G4 | F#4 | E4", a: "h. G4 | E4 | E4 | D#4 | B3", b: "h. E3 | A2 | E3 | B2 | E3", roots: "0:i 0:iv 0:i 0:V 0:i" }, why: "נגנו עכשיו רק את השלד, ואז הכול. זו אותה דרך." },
      ],
    },
    {
      id: "open",
      title: "במחברת",
      instructions: "מנגינה שאתם אוהבים, שמונה תיבות.",
      items: [{ kind: "open", prompt: "לצייר לה שכבות.", steps: ["כתבו את המנגינה, ומתחתיה את הבס.", "סמנו שכנים ועוברים בראשים בלי קו.", "חפשו קו שיורד בצעדים, וכתבו אותו בראשים פתוחים.", "נגנו רק אותו מעל הבס. עדיין מזהים?"] }],
    },
  ],
};
