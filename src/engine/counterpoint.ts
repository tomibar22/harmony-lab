/** Species counterpoint in two voices: one line against a given cantus firmus.
 *
 *  First species sets note against note; second species sets two against one,
 *  with a dissonance allowed only in passing on the weak half. Remarks use the
 *  same shape as the four-part checker: the upper voice is "s", the lower "b",
 *  and `chordIndex` counts the notes of the counterpoint. */

import { IV_NUMBER_HE, Key, SpelledPitch, degreePitch, diaOf, intervalBetween, ivNameHe, midiOf, nameHeOf } from "../workbook/pitch";
import { RuleId, Violation, VoiceName, melodicFault } from "./voiceLeading";

export type Counterpoint = {
  key: Key;
  cantus: SpelledPitch[];
  /** null only for a half rest at the start of second species */
  line: (SpelledPitch | null)[];
  /** is the counterpoint the upper voice? */
  above: boolean;
  species: 1 | 2;
  /** false for a fragment that does not begin, or end, a whole exercise */
  starts?: boolean;
  ends?: boolean;
};

/** Which cantus note sounds under (or over) note k of the counterpoint. */
export const cantusAt = (species: 1 | 2, k: number) => (species === 1 ? k : Math.floor(k / 2));

/** How many notes, rests included, a counterpoint against n cantus notes has. */
export const lineLength = (species: 1 | 2, n: number, ends = true) => (species === 1 ? n : ends ? 2 * n - 1 : 2 * n);

export type Vertical = {
  /** interval folded into an octave: 1 3 5 6..., with the octave as 1 */
  simple: number;
  /** real size, 1 for a unison, 10 for a tenth; negative when voices cross */
  size: number;
  semis: number;
  perfect: boolean;
  consonant: boolean;
};

export function vertical(low: SpelledPitch, high: SpelledPitch): Vertical {
  const dia = diaOf(high) - diaOf(low);
  const semis = midiOf(high) - midiOf(low);
  const octaves = Math.floor(dia / 7);
  const step = dia - 7 * octaves;
  const rest = semis - 12 * octaves;
  const perfect = (step === 0 && rest === 0) || (step === 4 && rest === 7);
  const imperfect = (step === 2 && (rest === 3 || rest === 4)) || (step === 5 && (rest === 8 || rest === 9));
  return { simple: step + 1, size: dia >= 0 ? dia + 1 : dia - 1, semis, perfect, consonant: perfect || imperfect };
}

/** The number a student writes between the staves: 3, 5, 6, 8, 10... */
export const intervalLabel = (low: SpelledPitch, high: SpelledPitch) => String(Math.abs(vertical(low, high).size));

const verticalHe = (low: SpelledPitch, high: SpelledPitch) => {
  const iv = intervalBetween(low, high);
  return iv ? ivNameHe(iv.size, iv.quality) : IV_NUMBER_HE[vertical(low, high).simple - 1];
};

const steps = (p: SpelledPitch, q: SpelledPitch) => diaOf(q) - diaOf(p);
const dir = (p: SpelledPitch, q: SpelledPitch) => Math.sign(midiOf(q) - midiOf(p));

export function checkCounterpoint(cp: Counterpoint): Violation[] {
  const { key, cantus, line, above, species } = cp;
  const [starts, ends] = [cp.starts !== false, cp.ends !== false];
  const mine: VoiceName = above ? "s" : "b";
  const both: VoiceName[] = ["s", "b"];
  const out: Violation[] = [];
  const say = (rule: RuleId, severity: Violation["severity"], chordIndex: number, voices: VoiceName[], message: string) =>
    out.push({ rule, severity, chordIndex, voices, message });

  const last = line.length - 1;
  const first = line.findIndex((p) => p);
  const cf = (k: number) => cantus[cantusAt(species, k)];
  const pair = (k: number): [SpelledPitch, SpelledPitch] => (above ? [cf(k), line[k]!] : [line[k]!, cf(k)]);
  const strong = (k: number) => species === 1 || k % 2 === 0;
  const at = line.map((p, k) => (p ? vertical(...pair(k)) : null));

  /* ---- the scale: raised 6 and 7 belong to the cadence of minor alone ---- */
  const raised = key.mode === "minor" ? degreePitch(key, 7, 4, "harmonic") : null;
  const sixth = key.mode === "minor" ? degreePitch(key, 6, 4, "melodic") : null;
  const same = (p: SpelledPitch, q: SpelledPitch | null) => !!q && p.letter === q.letter && p.alter === q.alter;
  const natural = [1, 2, 3, 4, 5, 6, 7].map((d) => degreePitch(key, d, 4, "natural"));
  line.forEach((p, k) => {
    if (!p || natural.some((q) => same(p, q))) return;
    const cadence = ends && k < last;
    if (same(p, raised)) {
      if (cadence && cantusAt(species, k) === cantus.length - 2) return;
      say("wrong-tone", "error", k, [mine], `${nameHeOf(p)} שמור לקדנצה: באמצע הקו המינור נשאר טבעי`);
    } else if (same(p, sixth)) {
      if (cadence && line[k + 1] && same(line[k + 1]!, raised)) return;
      say("wrong-tone", "error", k, [mine], `${nameHeOf(p)} מופיע רק בדרך אל הצליל המוביל שבקדנצה`);
    } else say("wrong-tone", "error", k, [mine], `${nameHeOf(p)} לא שייך לסולם`);
  });

  /* ---- each interval by itself ---- */
  line.forEach((p, k) => {
    const v = at[k];
    if (!p || !v) return;
    if (v.semis < 0) {
      say("crossing", "error", k, both, above ? "הקו שלכם ירד מתחת לקאנטוס" : "הקו שלכם עלה מעל הקאנטוס");
      return;
    }
    if (v.size > 12) say("spacing", "error", k, both, "הקולות רחוקים מדי. השאירו ביניהם דצימה לכל היותר");
    else if (v.size > 10) say("spacing", "warning", k, both, "הקולות מתרחקים יותר מדצימה, ומאבדים קשר");
    if (!v.consonant) {
      const name = verticalHe(...pair(k));
      if (species === 1) say("dissonance", "error", k, both, `${name} בין הקולות. בסוג הראשון מותרים רק קונסוננסים`);
      else if (strong(k)) say("dissonance", "error", k, both, `${name} על הפעמה החזקה. שם חייב לעמוד קונסוננס`);
      else {
        const [a, c] = [line[k - 1], line[k + 1]];
        if ((k < last || ends) && !(a && c && Math.abs(steps(a, p)) === 1 && steps(a, p) === steps(p, c)))
          say("dissonance", "error", k, both, `${name} על הפעמה החלשה מותרת רק כצליל עובר: צעד פנימה, וצעד נוסף באותו כיוון`);
      }
    }
    const inner = !(starts && k === first) && !(ends && k === last);
    if (v.size === 1 && inner && strong(k))
      say("unison", "error", k, both, species === 1 ? "פרימה מתאימה רק להתחלה או לסיום: באמצע הקולות נבלעים זה בזה" : "פרימה באמצע מותרת רק על הפעמה החלשה");
  });

  /* ---- beginning and ending ---- */
  if (starts && at[first] && at[first]!.semis >= 0) {
    const v = at[first]!;
    if (above ? !v.perfect : v.simple !== 1 || !v.perfect)
      say("frame", "error", first, both, above ? "קו עליון נפתח בפרימה, בקווינטה או באוקטבה" : "קו תחתון נפתח בפרימה או באוקטבה, כדי שהטוניקה תהיה בבס");
  }
  if (ends && line[last] && line[last - 1]) {
    const v = at[last]!;
    const [p, q] = [line[last - 1]!, line[last]!];
    const [c, d] = [cantus[cantus.length - 2], cantus[cantus.length - 1]];
    if (!(v.simple === 1 && v.perfect)) say("frame", "error", last, both, "הסיום הוא פרימה או אוקטבה על הטוניקה");
    else {
      const down = midiOf(c) > midiOf(d); // the cantus brings 2, so the line owes 7
      const good = down ? steps(p, q) === 1 && midiOf(q) - midiOf(p) === 1 : steps(p, q) === -1;
      if (!good)
        say(
          "frame",
          "error",
          last - 1,
          [mine],
          down
            ? `לפני הסיום בא הצליל המוביל ${nameHeOf(degreePitch(key, 7, 4, "harmonic"))}, שעולה חצי טון אל הטוניקה`
            : `לפני הסיום בא ${nameHeOf(degreePitch(key, 2, 4, "natural"))}, שיורד בצעד אל הטוניקה`
        );
    }
  }

  /* ---- the two voices moving together ---- */
  let run = 1;
  for (let k = 1; k <= last; k++) {
    const [p, q] = [line[k - 1], line[k]];
    if (!p || !q || !strong(k)) continue;
    const [x, y] = [at[k - 1]!, at[k]!];
    const [c, d] = [cf(k - 1), cf(k)];
    const moved = midiOf(p) !== midiOf(q) && midiOf(c) !== midiOf(d);
    const name = y.simple === 5 ? "קווינטה" : y.size === 1 ? "פרימה" : "אוקטבה";
    if (moved && y.perfect && y.semis >= 0) {
      if (x.perfect && x.simple === y.simple)
        say(y.simple === 5 ? "parallel-fifths" : "parallel-octaves", "error", k, both, `${name === "קווינטה" ? "שתי קווינטות" : "שתי אוקטבות"} רצופות`);
      else if (dir(p, q) === dir(c, d)) say("direct", "error", k, both, `שני הקולות זזים באותו כיוון אל ${name}. אל מרווח זך נכנסים בתנועה נגדית או אלכסונית`);
    }
    if (species === 2 && k >= 2 && line[k - 2] && at[k - 2]!.perfect && y.perfect && at[k - 2]!.simple === y.simple && midiOf(cf(k - 2)) !== midiOf(d)) {
      const before = line[k - 2]!;
      const turned = Math.abs(steps(p, q)) === 1 && dir(before, p) === -dir(p, q);
      if (!(x.perfect && x.simple === y.simple) && !(y.simple === 5 && turned))
        say(
          y.simple === 5 ? "parallel-fifths" : "parallel-octaves",
          "error",
          k,
          both,
          `${y.simple === 5 ? "קווינטות" : "אוקטבות"} על שתי פעמות חזקות רצופות. התו שביניהן לא מסתיר אותן`
        );
    }
    if (species === 1) {
      const alike = moved && !y.perfect && y.consonant && x.simple === y.simple && dir(p, q) === dir(c, d);
      run = alike ? run + 1 : 1;
      if (run === 4)
        say("interval-run", "error", k, both, `ארבע ${y.simple === 3 ? "טרצות" : "סקסטות"} ברצף. אחרי שלוש הקו מפסיק להיות עצמאי`);
    }
  }

  /* ---- the line by itself ---- */
  const real = line.map((p, k) => ({ p, k })).filter((x): x is { p: SpelledPitch; k: number } => !!x.p);
  real.forEach(({ p: q, k }, i) => {
    if (!i) return;
    const p = real[i - 1].p;
    const size = Math.abs(steps(p, q)) + 1;
    if (midiOf(p) === midiOf(q)) {
      if (species === 2) say("line", "error", k, [mine], "בסוג השני לא חוזרים מיד על אותו צליל");
      else if (i > 1 && midiOf(real[i - 2].p) === midiOf(q)) say("line", "warning", k, [mine], "שלוש פעמים אותו צליל: הקו עומד במקום");
      return;
    }
    const iv = intervalBetween(p, q);
    if (melodicFault(p, q) || iv?.quality === "dim" || iv?.quality === "aug") {
      say("melodic", "error", k, [mine], `${iv ? ivNameHe(iv.size, iv.quality) : "קפיצה של יותר מאוקטבה"} בקו: ${nameHeOf(p)}–${nameHeOf(q)}`);
      return;
    }
    if (species === 2 && strong(k) && size >= 5)
      say("line", "warning", k, [mine], "קפיצה גדולה מעל קו התיבה. עדיף לקפוץ בתוך התיבה, מהפעמה החזקה אל החלשה");
    const next = real[i + 1]?.p;
    if (next && midiOf(next) !== midiOf(q)) {
      const onward = dir(p, q) === dir(q, next);
      const total = intervalBetween(p, next);
      if (size >= 5 && onward) say("line", "warning", k, [mine], "אחרי קפיצה גדולה חוזרים בכיוון ההפוך");
      else if (size >= 3 && onward && Math.abs(steps(q, next)) >= 2 && (!total || !vertical(...(dir(p, next) > 0 ? [p, next] : [next, p]) as [SpelledPitch, SpelledPitch]).consonant))
        say("line", "warning", real[i + 1].k, [mine], "שתי קפיצות באותו כיוון שלא מציירות משולש");
    }
  });
  if (starts && ends && real.length >= 7) {
    const top = Math.max(...real.map((x) => midiOf(x.p)));
    const peaks = real.filter((x) => midiOf(x.p) === top).filter((x, i, l) => !i || l[i - 1].k !== x.k - 1);
    const low = Math.min(...real.map((x) => midiOf(x.p)));
    const dips = real.filter((x) => midiOf(x.p) === low).filter((x, i, l) => !i || l[i - 1].k !== x.k - 1);
    // a lower voice may make its point at the bottom instead
    const pointed = peaks.length === 1 || (!above && dips.length === 1);
    if (!pointed) say("line", "warning", peaks[1].k, [mine], "השיא חוזר פעמיים. קו טוב מגיע לצליל הגבוה ביותר פעם אחת");
    else if (peaks.length === 1) {
      const cTop = Math.max(...cantus.map(midiOf));
      if (cantus.findIndex((p) => midiOf(p) === cTop) === cantusAt(species, peaks[0].k) && peaks[0].k !== first)
        say("line", "warning", peaks[0].k, both, "שני הקולות מגיעים לשיא יחד. תנו לכל אחד רגע משלו");
    }
    if (top - low > 16) say("line", "warning", peaks[0].k, [mine], "הקו רחב מדי: יותר מדצימה בין הנמוך לגבוה");
  }
  return out.sort((a, b) => (a.severity === b.severity ? a.chordIndex - b.chordIndex : a.severity === "error" ? -1 : 1));
}
