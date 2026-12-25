/** Which chord may follow which - the grammar behind the voices.
 *  The harmonizer uses the bare degree table as a search space; the workbooks
 *  use `checkSyntax` to comment on progressions a student chose. */

import { bassTone, ChordSpec, chroma, leaving, mod12, sameChord } from "./chords";
import { Violation } from "./voiceLeading";

/** Functional successions between diatonic degrees; repeats are allowed. */
export const NEXT: Record<number, number[]> = {
  1: [1, 2, 3, 4, 5, 6, 7],
  2: [2, 5, 7],
  3: [3, 4, 6],
  4: [1, 2, 4, 5, 7],
  5: [1, 5, 6],
  6: [2, 3, 4, 5, 6],
  7: [1, 7],
};

const isDim7 = (s: ChordSpec) => s.kind === "seventh" && s.tones.length === 4 && [0, 3, 6, 9].every((d) => s.tones.some((t) => chroma(t) === mod12(s.rootPc + d)));

/** Two diminished sevenths a half step apart: a chromatic slide, up or down. */
export const dimSlide = (a: ChordSpec, b: ChordSpec) =>
  isDim7(a) && isDim7(b) && !b.tones.some((t) => a.tones.some((u) => chroma(u) === chroma(t)));

/** In major, I–♭VI–III♯–I and its kin: roots a major third apart, all major. */
const majorTriad = (s: ChordSpec) =>
  s.kind === "triad" && s.tones.length === 3 && mod12(chroma(s.tones[1]) - s.rootPc) === 4 && mod12(chroma(s.tones[2]) - s.rootPc) === 7;
const thirdCycle = (a: ChordSpec, b: ChordSpec) =>
  majorTriad(a) && majorTriad(b) && [4, 8].includes(mod12(b.rootPc - a.rootPc));

type Verdict = { severity: "error" | "warning"; message: string } | null;

const bad = (message: string): Verdict => ({ severity: "error", message });
const weak = (message: string): Verdict => ({ severity: "warning", message });

/** The chord as written, without its figures: ii, ii°, VII. */
const rn = (s: ChordSpec) => "\u200f" + s.id.replace(/\d+$/, "");

const isDominant = (s: ChordSpec) => s.secondaryOf == null && s.family.startsWith("D");

/** Verdict on one succession; `next` lets passing chords look one step ahead. */
export function successionVerdict(a: ChordSpec, b: ChordSpec, next?: ChordSpec): Verdict {
  if (sameChord(a, b)) return null;

  if (a.kind === "cad64")
    return b.family === `D${a.rootPc}` ? null : bad("אחרי הקוורט־סקסט הקדנציאלי בא V, על אותו בס");

  if (a.kind === "aug6")
    return b.kind === "cad64" || b.kind === "aug6" || isDominant(b) || chroma(bassTone(b)) === a.resolvePc
      ? null
      : bad("הסקסטה המוגדלת מכוונת אל הדומיננטה");

  // the common-tone chord goes nowhere: it gives back the chord it decorates
  if (a.kind === "ct")
    return b.kind === "ct" || b.tones.some((t) => chroma(t) === chroma(bassTone(a)))
      ? null
      : bad("האקורד המוקטן הזה רק מקשט: אחריו חוזר אקורד שמכיל את הצליל המשותף");

  if (dimSlide(a, b) || (!isDominant(a) && thirdCycle(a, b))) return null;

  // applied dominants go to their target, to another dominant, or deceive
  if (a.secondaryOf != null) {
    if (a.family === b.family || b.rootPc === a.resolvePc) return null;
    if (b.kind === "cad64" && a.resolvePc === chroma(b.tones[2])) return null;
    if (a.resolvePc != null && (b.rootPc === mod12(a.resolvePc + 9) || b.rootPc === mod12(a.resolvePc + 8)))
      return weak("הדומיננטה המשנית נפתרה בהטעיה - ודאו שהתכוונתם");
    return bad("דומיננטה משנית נפתרת אל האקורד שלשמו הובאה");
  }
  if (b.secondaryOf != null || b.kind === "aug6" || b.kind === "ct") return null;

  if (b.kind === "cad64")
    return isDominant(a) ? weak("הקדנציאלי בא בדרך כלל אחרי אקורד הכנה, לא אחרי V") : null;

  const [x, y] = [a.degree, b.degree];
  if (x === y) return null;
  // the natural VII of minor belongs to III, its relative major
  const subtonic = a.degree === 7 && mod12(chroma(a.tones[1]) - a.rootPc) === 4;
  if (subtonic && y === 3) return null;
  if (isDominant(a)) {
    if (y === 1 || y === 5 || y === 7) {
      if (y === 1 && a.kind === "seventh" && a.bassIdx === 3 && b.bassIdx !== 1)
        return bad("‏V42 נפתר אל I6: הספטימה בבס יורדת בצעד");
      return null;
    }
    if (y === 6) return a.degree === 7 ? weak(`${rn(a)} נפתר בדרך כלל אל הטוניקה`) : null;
    if (y === 4 && b.bassIdx === 1 && next && isDominant(next)) return null; // V–IV6–V6
    if (y === 3) return weak(`${rn(b)} אחרי הדומיננטה הוא מהלך נדיר - V רוצה אל הטוניקה`);
    return bad("הדומיננטה לא חוזרת אחורה אל אקורד הכנה");
  }
  if (x === 2 && y === 1)
    return b.bassIdx === 1 ? weak(`${rn(a)} ממשיך בדרך כלל אל V, לא אל הטוניקה`) : bad(`${rn(a)} לא חוזר אל הטוניקה - הוא מוביל אל V`);
  if (x === 2 && y === 4) return weak(`המהלך הטבעי הפוך: ${rn(b)} ואחריו ${rn(a)}`);
  if (x === 2 && y !== 5 && y !== 7) return bad(`${rn(a)} מוביל אל V`);
  if (x === 6 && y === 1) return weak(`${rn(a)}–${rn(b).slice(1)} הוא מהלך חלש - הטרצות יורדות מן הטוניקה, לא אליה`);
  if (x === 3 && (y === 1 || y === 7)) return weak(`${rn(a)} מוביל בדרך כלל אל דרגה 6 או אל דרגה 4`);
  return null;
}

/** A 6/4 other than the cadential one lives only inside a pattern: its bass
 *  passes or leans by step, stays put, or walks through a chord already there. */
function looseSixFour(a: ChordSpec, b: ChordSpec, c: ChordSpec): boolean {
  if (b.kind !== "triad" || b.bassIdx !== 2) return false;
  if (sameChord(a, b) || sameChord(b, c)) return false;
  const [x, y, z] = [a, b, c].map(bassTone);
  if (chroma(y) === chroma(z)) return false; // 6/4 melting into 5/3
  const near = (p: { letter: number }, q: { letter: number }) => [0, 1, 6].includes((q.letter - p.letter + 7) % 7);
  return !near(x, y) || !near(y, z);
}

/** Comments on the harmony alone: successions, and how it sits in the bar.
 *  `weights` - metric weight of each chord's beat, higher is stronger. */
export function checkSyntax(specs: (ChordSpec | null)[], weights?: number[]): Violation[] {
  const out: Violation[] = [];
  for (let i = 1; i < specs.length; i++) {
    const before = specs[i - 1];
    const b = specs[i];
    if (!before || !b) continue;
    const a = leaving(before);
    const verdict = successionVerdict(a, b, specs[i + 1] ?? undefined);
    if (verdict) out.push({ rule: "syntax", chordIndex: i, voices: [], ...verdict });
    const c = specs[i + 1];
    if (c && looseSixFour(a, b, c))
      out.push({
        rule: "six-four",
        severity: "error",
        chordIndex: i,
        voices: [],
        message: "‏6/4 זקוק לתבנית: בס שעובר בצעד, נשאר במקום או מפרק את האקורד",
      });
    if (!weights) continue;
    // the opening tonic may repeat from an upbeat
    if (i > 1 && weights[i] >= 3 && weights[i - 1] < 3 && sameChord(a, b) && a.bassIdx === b.bassIdx && chroma(bassTone(a)) === chroma(bassTone(b)))
      out.push({
        rule: "weak-strong",
        severity: "warning",
        chordIndex: i,
        voices: [],
        message: "אותו אקורד חוזר אל תוך הפעמה החזקה - היא מאבדת את כוחה",
      });
    if (b.kind === "cad64" && specs[i + 1] && weights[i + 1] > weights[i])
      out.push({
        rule: "six-four",
        severity: "error",
        chordIndex: i,
        voices: [],
        message: "הקוורט־סקסט הקדנציאלי צריך לשבת על פעמה חזקה מזו של פתרונו",
      });
  }
  return out;
}
