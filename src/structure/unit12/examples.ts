import type { Peeled } from "../lesson";

/** The prelude, bar by bar: the bass, the second note of the left hand, and three of the right. */
const BARS = [
  "C4 E4 G4 C5 E5", "C4 D4 A4 D5 F5", "B3 D4 G4 D5 F5", "C4 E4 G4 C5 E5", "C4 E4 A4 E5 A5", "C4 D4 F#4 A4 D5", "B3 D4 G4 D5 G5", "B3 C4 E4 G4 C5", "A3 C4 E4 G4 C5",
  "D3 A3 D4 F#4 C5", "G3 B3 D4 G4 B4", "G3 Bb3 E4 G4 C#5", "F3 A3 D4 A4 D5", "F3 Ab3 D4 F4 B4", "E3 G3 C4 G4 C5", "E3 F3 A3 C4 F4", "D3 F3 A3 C4 F4", "G2 D3 G3 B3 F4", "C3 E3 G3 C4 E4",
  "C3 G3 Bb3 C4 E4", "F2 F3 A3 C4 E4", "F#2 C3 A3 C4 Eb4", "Ab2 F3 B3 C4 D4", "G2 F3 G3 B3 D4", "G2 E3 G3 C4 E4", "G2 D3 G3 C4 F4", "G2 D3 G3 B3 F4", "G2 Eb3 A3 C4 F#4", "G2 E3 G3 C4 G4",
  "G2 D3 G3 C4 F4", "G2 D3 G3 B3 F4", "C2 C3 G3 Bb3 E4", "C2 C3 F3+A3 C4 F4", "C2 B2 G4+B4 D5 F5", "C2 C3 E4 G4 C5",
].map((x) => x.split(" "));

/** Some bars of it, each drawn together into one chord. */
export function bars(from: number, to: number) {
  const own = BARS.slice(from - 1, to);
  const line = (pick: (x: string[]) => string) => own.map((x, i) => `${i ? "" : "w "}${pick(x)}`).join(" | ");
  return { s: line((x) => x[4]), a: line((x) => `${x[3]}+${x[2].split("+").reverse().join("+")}`), t: line((x) => x[1]), b: line((x) => x[0]) };
}

const WHO = "י. ס. באך, פרלוד בדו מז׳ור מתוך הפסנתר המושווה, ספר ראשון, BWV 846";
const common = { tonic: "C", meter: [4, 4], excerpt: true, ends: "free" } as const;

export const OPENING: Peeled[] = [
  {
    ...common, label: "כמו שכתוב", credit: `${WHO}, תיבות 1–4`, start: 1, meter: [4, 4], bpm: 66,
    s: ["G4 C5 E5", "A4 D5 F5", "G4 D5 F5", "G4 C5 E5"].map((x) => `e - s ${x} ${x} e - s ${x} ${x}`).join(" | "),
    t: "s - e. E4~ q E4 s - e. E4~ q E4 | s - e. D4~ q D4 s - e. D4~ q D4 | s - e. D4~ q D4 s - e. D4~ q D4 | s - e. E4~ q E4 s - e. E4~ q E4",
    b: "h C4 C4 | C4 C4 | B3 B3 | C4 C4",
    deep: { s: "1a 1c 0 3a 3c 3 3a 3c 3 3a 3c 3 | 1a 1c 1 3a 3c 3 3a 3c 3 3a 3c 3 | 1a 1c 2 3a 3c 3 3a 3c 3 3a 3c 3 | 1a 1c 0 3a 3c 3 3a 3c 3 3a 3c 3", t: "1 3 | 1 3 | 2 3 | 1 3", b: "0 3 | 1 3 | 1 3 | 0 3" },
    note: "שישה עשר תווים בכל תיבה, ובכל זאת אקורד אחד. למעלה: מי, פה, פה, מי. למטה: דו, דו, סי, דו.",
  },
];

export const WHOLE: Peeled[] = [
  {
    ...common, ...bars(1, 35), pedal: [23, 34], label: "כל היצירה", credit: `${WHO}. כל תיבה מצומצמת לאקורד אחד`, start: 0, meter: [4, 4], bpm: 160,
    deep: {
      s: "0 | 2 | 3 | 1 | 3 | 2 | 3 | 2 | 3 | 3 | 1 | 3 | 2 | 3 | 2 | 3 | 2 | 3 | 1 | 2 | 3 | 3 | 3 | 0 | 2 | 3 | 2 | 3 | 1 | 3 | 2 | 1 | 2 | 3 | 0",
      b: "0 | 3 | 3 | 1 | 3 | 3 | 2 | 3 | 2 | 3 | 1 | 3 | 2 | 3 | 2 | 3 | 2 | 3 | 1 | 2 | 2 | 3 | 3 | 0 | 2 | 3 | 2 | 3 | 2 | 3 | 2 | 1 | 2 | 3 | 0",
    },
    roots: "0:I | 3:ii42 | 3:V65 | 1:I | 3:vi6 | 3:V42/V | 2:V6 | 3:I42 | 2:vi7 | 3:V7/V | 1:V | 3:vii°43/ii | 2:ii6 | 3:vii°43 | 2:I6 | 3:IV42 | 2:ii7 | 3:V7 | 1:I | 2:V7/IV | 2:IV7 | 3:vii°7/V | 3:vii°42 | 0:V7 | 2:I64 | 3:V7 | 2:V7 | 3:vii°7/V | 2:I64 | 3:V7 | 2:V7 | 1:V7/IV | 2:IV64 | 3:V7 | 0:I",
    note: "שלושים וחמש תיבות, ובשלד שלושה אקורדים: I, V, I. כל השאר הוא הדרך. {2} כתוב אוקטבה נמוך יותר, כי עד תיבה 19 כל המנגינה ירדה אוקטבה. רק התיבה האחרונה מחזירה אותה למעלה.",
  },
  {
    ...common, ...bars(1, 19), label: "תיבות 1–19", credit: `${WHO}, תיבות 1–19, אקורד לתיבה`, start: 1, meter: [4, 4], bpm: 132,
    deep: { s: "0 | 1 | 2 | 1 | 2 | 1P | 2 | 1 | 2 | 2 | 1 | 2 | 1N | 2 | 1 | 2 | 1 | 2 | 0", b: "0 | 2 | 2 | 1 | 2 | 2 | 1 | 2 | 1 | 2 | 1 | 2 | 1 | 2 | 1 | 2 | 1 | 2 | 0" },
    roots: "0:I | 2:ii42 | 2:V65 | 1:I | 2:vi6 | 2:V42/V | 1:V6 | 2:I42 | 1:vi7 | 2:V7/V | 1:V | 2:vii°43/ii | 1:ii6 | 2:vii°43 | 1:I6 | 2:IV42 | 1:ii7 | 2:V7 | 0:I",
    note: "הסתכלו רק על הבס: דו, סי, לה, סול, פה, מי, רה, דו. סולם יורד אחד, אוקטבה שלמה. גם המנגינה ירדה אוקטבה, ממי אל מי.",
  },
  {
    ...common, ...bars(24, 35), pedal: [0, 11], label: "תיבות 24–35", credit: `${WHO}, תיבות 24–35, אקורד לתיבה`, start: 1, meter: [4, 4], bpm: 116,
    deep: { s: "0 | 1 | 2 | 1 | 2 | 1 | 2 | 1 | 1 | 1 | 2 | 0", b: "0 | 1 | 2 | 1 | 2 | 1 | 2 | 1 | 1 | 1 | 2 | 0" },
    roots: "0:V7 | 1:I64 | 2:V7 | 1:V7 | 2:vii°7/V | 1:I64 | 2:V7 | 1:V7 | 1:V7/IV | 1:IV64 | 2:V7 | 0:I",
    note: "שמונה תיבות על סול אחד. בתיבות 26 ו־30 דו מעכב את סי, ורק בתיבה שאחריהן האקורד מתיישב. מעליו המנגינה מטפסת מרה עד סול, וחוזרת. ואז דו עמוק מתחת לכול, עד הסוף.",
  },
];
