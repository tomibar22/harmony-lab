/** Demands a task can make beyond the rules: "use at least one V6", "voice
 *  exchange here", "end on 1̂". Each returns null when met. */

import { bassTone, chroma, displayLabel } from "../engine/chords";
import { VOICES, VOICE_HE, VoiceName, stepsDown } from "../engine/voiceLeading";
import { Constraint } from "./tasks";
import { degreePitch, diaOf, midiOf, nameHeOf } from "./pitch";

const list = (labels: string[]) => labels.map(displayLabel).join(" או ");

/** At least `times` chords out of the given labels. */
export const uses =
  (labels: string[], times = 1): Constraint =>
  ({ labels: mine }) => {
    const n = mine.filter((l) => labels.includes(l)).length;
    if (n >= times) return null;
    return { message: times === 1 ? `חסר כאן ${list(labels)} - התרגיל מבקש אחד לפחות` : `צריך לפחות ${times} פעמים ${list(labels)}` };
  };

/** At least `n` different chords out of the given labels. */
export const variety =
  (labels: string[], n: number): Constraint =>
  ({ labels: mine }) =>
    new Set(mine.filter((l) => labels.includes(l))).size >= n
      ? null
      : { message: `התרגיל מבקש לפחות ${n} אקורדים שונים מתוך ${labels.map(displayLabel).join(", ")}` };

export const avoids =
  (labels: string[], why = ""): Constraint =>
  ({ labels: mine }) => {
    const at = mine.findIndex((l) => labels.includes(l));
    return at < 0 ? null : { at, message: `כאן בלי ${displayLabel(mine[at])}${why ? ` - ${why}` : ""}` };
  };

/** Chord `at` must be one of the labels. */
export const chordAt =
  (at: number, labels: string[]): Constraint =>
  ({ labels: mine }) =>
    labels.includes(mine[at]) ? null : { at, message: `כאן התרגיל מבקש ${list(labels)}` };

/** The soprano lands on the given scale degree. */
export const sopranoOn =
  (at: number, degree: number): Constraint =>
  ({ chords, key }) => {
    const i = at < 0 ? chords.length + at : at;
    const want = degreePitch(key, degree, 4, "harmonic");
    return chroma(chords[i].s) === chroma(want)
      ? null
      : { at: i, voices: ["s"], message: `בסופרן צריך להיות כאן ${nameHeOf(want)}` };
  };

/** Two voices swap tones between chords i and j. */
export const voiceExchange =
  (i: number, j: number, voices: [VoiceName, VoiceName] = ["s", "b"]): Constraint =>
  ({ chords }) => {
    const [x, y] = voices;
    const ok =
      chroma(chords[i][x]) === chroma(chords[j][y]) &&
      chroma(chords[i][y]) === chroma(chords[j][x]) &&
      chroma(chords[i][x]) !== chroma(chords[i][y]);
    return ok
      ? null
      : { at: j, voices: [x, y], message: `התרגיל מבקש החלפת קולות בין ה${VOICE_HE[x]} ל${VOICE_HE[y]}` };
  };

/** Outer voices in parallel tenths from chord i to chord j. */
export const parallelTenths =
  (i: number, j: number, upper: VoiceName = "s"): Constraint =>
  ({ chords }) => {
    for (let k = i; k <= j; k++) {
      const steps = (((chords[k][upper].letter - chords[k].b.letter) % 7) + 7) % 7;
      if (steps !== 2)
        return { at: k, voices: [upper, "b"], message: `כאן ה${VOICE_HE[upper]} והבס צועדים בדצימות מקבילות` };
    }
    return null;
  };

/** The upper voice runs in parallel sixths with the bass from chord i to chord j. */
export const parallelSixths =
  (i: number, j: number, upper: VoiceName = "s"): Constraint =>
  ({ chords }) => {
    for (let k = i; k <= j; k++) {
      const steps = (((chords[k][upper].letter - chords[k].b.letter) % 7) + 7) % 7;
      if (steps !== 5)
        return { at: k, voices: [upper, "b"], message: `כאן ה${VOICE_HE[upper]} והבס צועדים בסקסטות מקבילות` };
    }
    return null;
  };

/** At least `n` 6/3 chords in a row. */
export const sixthChain =
  (n: number): Constraint =>
  ({ labels }) => {
    let run = 0;
    for (const l of labels) {
      run = /[ivIV°]6$/.test(l) ? run + 1 : 0;
      if (run >= n) return null;
    }
    return { message: `נסו שרשרת של לפחות ${n === 3 ? "שלושה" : n === 2 ? "שני" : "ארבעה"} סקסט־אקורדים רצופים` };
  };

/** The soprano holds or moves by step only, from chord i to chord j. */
export const smoothSoprano =
  (i = 0, j = Infinity): Constraint =>
  ({ chords }) => {
    for (let k = i + 1; k <= Math.min(j, chords.length - 1); k++)
      if (Math.abs(midiOf(chords[k].s) - midiOf(chords[k - 1].s)) > 2)
        return { at: k, voices: ["s"], message: "התרגיל מבקש סופרן בצעדים בלבד" };
    return null;
  };

/** The soprano must not simply sit on one note. */
export const movingSoprano =
  (min: number): Constraint =>
  ({ chords }) => {
    const n = new Set(chords.map((c) => midiOf(c.s))).size;
    return n >= min ? null : { voices: ["s"], message: `הסופרן צריך לנוע: לפחות ${min} צלילים שונים` };
  };

export const spacing =
  (kind: "close" | "open", at = 0): Constraint =>
  ({ chords }) => {
    const close = midiOf(chords[at].s) - midiOf(chords[at].t) < 12;
    return (kind === "close") === close
      ? null
      : { at, message: `האקורד הזה צריך להיות בפריסה ${kind === "close" ? "צפופה" : "פתוחה"}` };
  };

/** The bass moves only by step or repeated note between i and j. */
export const smoothBass =
  (i: number, j: number): Constraint =>
  ({ chords }) => {
    for (let k = i + 1; k <= j; k++)
      if (Math.abs(midiOf(chords[k].b) - midiOf(chords[k - 1].b)) > 2)
        return { at: k, voices: ["b"], message: "כאן הבס צריך לנוע בצעדים" };
    return null;
  };

/** Doubling of one chord: the tone (0 root, 1 third, 2 fifth) that appears twice. */
export const doubles =
  (at: number, tone: 0 | 1 | 2): Constraint =>
  ({ chords, specs }) => {
    const pc = chroma(specs[at].tones[tone]);
    const n = Object.values(chords[at]).filter((p) => chroma(p) === pc).length;
    return n >= 2
      ? null
      : { at, message: `כאן מכפילים את ${["היסוד", "הטרצה", "הקווינטה"][tone]}, ${nameHeOf(specs[at].tones[tone])}` };
  };

/** The seventh of chord `at` is already there, in the same voice, a chord before. */
export const heldSeventh =
  (at: number): Constraint =>
  ({ chords, specs }) => {
    const pc = specs[at].seventhPc;
    const voice = VOICES.find((v) => chroma(chords[at][v]) === pc);
    return voice && midiOf(chords[at][voice]) === midiOf(chords[at - 1][voice])
      ? null
      : { at, voices: voice ? [voice] : [], message: "הספטימה צריכה להישאר באותו קול מן האקורד הקודם" };
  };

/** All three upper voices step down together from chord `at` to the next. */
export const cascade =
  (at: number): Constraint =>
  ({ chords }) => {
    const off = (["s", "a", "t"] as VoiceName[]).filter((v) => !stepsDown(chords[at][v], chords[at + 1][v]));
    return off.length ? { at: at + 1, voices: off, message: "כאן כל שלושת הקולות העליונים יורדים בצעד" } : null;
  };

/** A true sequence: chords `from`..., in `links` groups of `size`, each group the
 *  same as the one before in all voices, `step` scale steps away. */
export const sequential =
  (from: number, size: number, links: number, step: number): Constraint =>
  ({ chords }) => {
    for (let i = from + size; i < from + size * links; i++) {
      const off = VOICES.filter((v) => {
        const d = diaOf(chords[i][v]) - diaOf(chords[i - size][v]) - step;
        return v === "b" ? d % 7 !== 0 : d !== 0;
      });
      if (off.length)
        return {
          at: i,
          voices: off,
          message: `כאן ${VOICE_HE[off[0]]} עוזב את התבנית: כל חוליה מעתיקה את קודמתה ${STEP_HE[step] ?? "באותו מרחק"}`,
        };
    }
    return null;
  };

const STEP_HE: Record<number, string> = { [-1]: "צעד אחד למטה", 1: "צעד אחד למעלה", [-2]: "טרצה למטה" };

/** All chord tones present in chord `at`. */
export const complete =
  (at: number): Constraint =>
  ({ chords, specs }) => {
    const have = new Set(Object.values(chords[at]).map(chroma));
    return specs[at].tones.every((t) => have.has(chroma(t))) ? null : { at, message: "האקורד הזה צריך להיות שלם" };
  };

/** The bass at chord `at` is lower than at the chord before it. */
export const bassFalls =
  (at: number): Constraint =>
  ({ chords, specs }) =>
    midiOf(chords[at].b) < midiOf(chords[at - 1].b)
      ? null
      : { at, voices: ["b"], message: `כאן הבס יורד אל ${nameHeOf(bassTone(specs[at]))}` };
