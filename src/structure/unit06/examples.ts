import type { Peeled, Planted } from "../lesson";

/** One line that says two things. */
export const HIDDEN: Peeled[] = [
  { label: "שני קולות", start: 2, tonic: "C", meter: [4, 4], bpm: 88, s: "e E5 C5 E5 C5 F5 C5 F5 C5 | D5 B4 D5 B4 h C5", b: "h C3 F3 | G3 C3", deep: { s: "0 1a 2 2a 1 2a 2 2a | 0 1a 2 2a 0", b: "0 1 | 0 0" }, roots: "0:I . . . 1:IV . . . | 0:V . . . 0:I", note: "כל הצלילים האי־זוגיים הם קול אחד: מי, פה, רה, דו. הזוגיים הם קול שני, שכמעט לא זז." },
  { label: "קול פנימי שמציץ", start: 0, tonic: "A", sig: 3, meter: [4, 4], bpm: 88, s: "q C#5 E5 D5 C#5 | B4 E5 C#5 B4 | w A4", a: "h A4 q F#4 A4 | h G#4 q E4 D4 | w C#4", b: "h A3 q D3 A3 | h E3 E3 | w A2", deep: { s: "0 1a 2 1 | 0 1a 2 1 | 0", b: "0 1 1 | 0 1 | 0" }, roots: "0:I . 1:IV 1:I | 0:V . 1:I64 1:V7 | 0:I", note: "מי הוא הצליל הכי גבוה, ולא השלד. הוא קול פנימי שקפץ למעלה. הקו האמיתי הוא דו♯, סי, לה." },
  { label: "מעבר אוקטבה", start: 0, tonic: "F", sig: -1, meter: [3, 4], bpm: 88, s: "h. A4 | q G4 C5 G5 | h. F5", a: "h. F4 | E4 | A4", b: "h. F3 | C3 | F3", deep: { s: "0 | 0 2 1 | 0", b: "0 | 0 | 0" }, roots: "0:I | 0:V . . | 0:I", ends: "free", note: "לה, סול, פה. באמצע הקו עלה אוקטבה, אבל האוזן ממשיכה אותו כאילו לא קרה כלום." },
];

/** A cello alone. */
export const CELLO: Peeled[] = [
  {
    label: "באך", credit: "י. ס. באך, פרלוד מסוויטה לצ'לו בסול מז'ור, BWV 1007, תיבות 1–4", start: 1, ends: "free", tonic: "G", sig: 1, meter: [4, 4], bpm: 66, excerpt: true, clefs: ["bass", "bass"],
    s: "s G2 D3 B3 A3 B3 D3 B3 D3 G2 D3 B3 A3 B3 D3 B3 D3 | G2 E3 C4 B3 C4 E3 C4 E3 G2 E3 C4 B3 C4 E3 C4 E3 | G2 F#3 C4 B3 C4 F#3 C4 F#3 G2 F#3 C4 B3 C4 F#3 C4 F#3 | G2 G3 B3 A3 B3 G3 B3 G3 G2 G3 B3 A3 B3 G3 B3 F#3",
    deep: { s: "0b 1t 0 3 2 3t 3 3t 3b 3t 3 3 3 3t 3 3t | 3b 2t 1 3 2 3t 3 3t 3b 3t 3 3 3 3t 3 3t | 3b 2t 1 3 2 3t 3 3t 3b 3t 3 3 3 3t 3 3t | 0b 1t 0 3 2 3t 3 3t 3b 3t 3 3 3 3t 3 3t" },
    note: "תו אחד בכל רגע, ושלושה קולות. למטה סול עומד. באמצע רה, מי, פה♯, סול. למעלה סי, דו, דו, סי. בתרשים כל קול מקבל מקום משלו.",
  },
];

export const LEAPS: Planted[] = [
  { label: "רה מז'ור", tonic: "D", sig: 2, meter: [4, 4], bpm: 84, s: "h F#4 F#4 | E4 E4 | w D4", a: "h D4 D4 | B3 C#4 | w A3", b: "h D3 F#3 | G2 A2 | w D3", roots: "0:I 0:I6 0:ii6 0:V 0:I", ends: "free", note: "הוסיפו רק קפיצות באקורד. עוד מעט יופיע קול שני." },
];
