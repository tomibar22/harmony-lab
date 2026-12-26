import type { Peeled } from "../lesson";

/** A dominant for a guest. */
export const APPLIED: Peeled[] = [
  { label: "בדרך אל V", start: 0, tonic: "F", sig: -1, meter: [4, 4], bpm: 76, s: "h A4 G4 | G4 F4", a: "h C4 F4 | E4 C4", t: "h A3 D4 | C4 A3", b: "h F3 B2 | C3 F2", deep: { s: "0 1 | 0 0", b: "0 1 | 0 0" }, roots: "0:I 1:V65/V 0:V 0:I", note: "סי בקר לא שייך לפה מז'ור. הוא הצליל המוביל של דו, והוא דוחף את הבס חצי טון למעלה, ישר אל V." },
  { label: "בדרך אל IV", start: 0, tonic: "D", sig: 2, meter: [4, 4], bpm: 76, s: "h F#5 F#5 | G5 E5 | w D5", a: "h A4 C5 | B4 A4 | w F#4", t: "h D4 D4 | D4 C#4 | w D4", b: "h D3 D3 | G2 A2 | w D3", deep: { s: "0 1 | 2 0 | 0", b: "0 1 | 1 0 | 0" }, roots: "0:I 1:V7/IV | 1:IV 0:V | 0:I", note: "דו בקר הופך את הבית עצמו לדומיננטה. I כבר לא יציב, והוא חייב ללכת אל IV." },
  { label: "בדרך אל vi", start: 0, tonic: "G", sig: 1, meter: [4, 4], bpm: 76, s: "q B4 B4 B4 A4 | h A4 G4", a: "q D4 F#4 G4 E4 | h F#4 D4", b: "q G3 D#3 E3 C3 | h D3 G2", deep: { s: "0 1 1 1 | 0 0", b: "0 2 1 1 | 0 0" }, roots: "0:I 2:V6/vi 1:vi 1:ii6 | 0:V 0:I", note: "רה♯ מכוון אל מי. לרגע מי מינור נשמע חשוב, ומיד ממשיכים אל הדומיננטה של הבית." },
];

/** Fifth after fifth. */
export const CHAINS: Peeled[] = [
  { label: "שרשרת בסולם", start: 1, ends: "free", tonic: "A", meter: [4, 4], bpm: 80, s: "q C5 C5 B4 B4 | A4 A4 h G#4 | w A4", a: "q E4 F4 F4 E4 | E4 D4 h D4 | w C4", b: "q A3 D3 G3 C3 | F3 B2 h E3 | w A2", deep: { s: "0 1 1 2 | 1 2 0 | 0", b: "0 2 1 2 | 1 2 0 | 0" }, roots: "0:i 2:iv7 1:VII7 2:III7 | 1:VI7 2:iiø7 0:V7 | 0:i", note: "הבס קופץ בקווינטות, אבל בפעמות החזקות הוא יורד בצעדים: לה, סול, פה, מי. שמונה אקורדים, והשלד הוא i, V, i." },
  { label: "שרשרת של דומיננטות", start: 0, ends: "free", tonic: "C", meter: [4, 4], bpm: 80, s: "q E5 D5 C#5 C5 | h B4 C5", a: "q G4 G#4 G4 F#4 | h F4 E4", b: "q C3 E3 A2 D3 | h G2 C3", deep: { s: "0 1 1 1 | 0 0", b: "0 1 1 1 | 0 0" }, roots: "0:I 1:V7/vi 1:V7/ii 1:V7/V | 0:V7 0:I", note: "כל אקורד הוא הדומיננטה של הבא אחריו. שני הקולות העליונים יורדים בחצאי טונים, והאוזן מחכה רק לסוף." },
];

export const HAYDN: Peeled[] = [
  {
    label: "היידן", credit: "י. היידן, הימנון הקיסר, בעיבוד לארבעה קולות מתוך ספר זמירות מ־1908", start: 1, ends: "free", tonic: "Eb", sig: -3, meter: [4, 4], bpm: 72, excerpt: true,
    s: "q Bb4 Ab4 q. G4 e G4 | q. A4 e A4 h Bb4", a: "q Bb3 e C4 D4 q. Eb4 e Eb4 | q. Eb4 e Eb4 h D4", t: "q G3 F3 q. Eb3 e Eb3 | q. F3 e C4 h Bb3", b: "q G2 e Ab2 Bb2 q. C3 e C3 | q. F3 e F3 h Bb2",
    deep: { s: "0 1 1 2 | 1 2 0", b: "0 2 2 1 2 | 1 2 0" }, roots: "0:I6 2:ii6 2:V7 1:vi . | 1:V7/V . 0:V",
    note: "לה בקר מכין את סי♭. בלעדיו היינו מגיעים אל אותו V, אבל בלי להרגיש שזה יעד.",
  },
];
