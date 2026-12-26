/** Melodies to harmonize at the piano: the top note is given, one chord to a
 *  note, and any chord that is grammatical and well led is accepted. */

import { ChordSpec, chroma, mod12, parseChord } from "../../engine/chords";
import { successionVerdict } from "../../engine/syntax";
import { Key, Mode, SpelledPitch, midiOf } from "../../workbook/pitch";
import { Hands, Step, Verdict, faults, handsFor, judge, read, saysChord } from "./engine";

export type Tune = {
  id: string;
  name: string;
  credit: string;
  mode: Mode;
  /** degrees from the tonic, with their octave: 5, is below, ♯7 is raised; a dash holds the note another beat */
  line: string;
  home: number;
};

export const TUNES: Tune[] = [
  { id: "twinkle", name: "נצנץ כוכב קטן", credit: "שיר עם צרפתי", mode: "major", line: "1 1 5 5 6 6 5- 4 4 3 3 2 2 1-", home: 0 },
  { id: "lune", name: "לאור הירח", credit: "שיר עם צרפתי", mode: "major", line: "1 1 1 2 3- 2- 1 3 2 2 1---", home: 1 },
  { id: "old", name: "המנון ישן", credit: "לואי בורז'ואה, מזמור 134, השורה האחרונה", mode: "major", line: "5- 3 1 2 4 3 2 1-", home: 1 },
  { id: "wenceslas", name: "שיר אביב", credit: "Tempus adest floridum, מהמאה ה־13", mode: "major", line: "1 1 1 2 1 1 5,- 6, 5, 6, 7, 1-", home: 1 },
  { id: "jesu", name: "Jesu, meine Freude", credit: "יוהאן קריגר, השורה הראשונה", mode: "minor", line: "5 5 4 3 2- 1-", home: 1 },
  { id: "steps", name: "מדרגות במינור", credit: "מנגינה שלנו", mode: "minor", line: "1 2 3 1 4 3 2 ♯7, 1-", home: -1 },
];

export type TuneNote = { p: SpelledPitch; dur: number };
export function notesOf(t: Tune, key: Key): TuneNote[] {
  const raw = t.line.split(" ").map((w) => {
    const m = /^(♯?)(\d)(,?)(-*)$/.exec(w)!;
    const degree = Number(m[2]);
    const spec = parseChord(key.mode === "major" ? ["I", "ii", "iii", "IV", "V", "vi", "vii°"][degree - 1] : ["i", "ii°", "III", "iv", "v", "VI", m[1] ? "vii°" : "VII"][degree - 1], key);
    const up = mod12(chroma(spec.tones[0]) - chroma({ ...key.tonic, octave: 4 })) - (m[3] ? 12 : 0);
    return { tone: spec.tones[0], up, dur: 1 + m[4].length };
  });
  // the octave in which the melody lies well for the upper part of the hand
  const tonic = midiOf({ ...key.tonic, octave: 4 });
  const [lo, hi] = [Math.min(...raw.map((n) => n.up)), Math.max(...raw.map((n) => n.up))];
  const base = [tonic - 12, tonic, tonic + 12].filter((b) => b + lo >= 62 && b + hi <= 83).sort((a, b) => Math.abs(a + (lo + hi) / 2 - 70) - Math.abs(b + (lo + hi) / 2 - 70))[0] ?? tonic;
  return raw.map(({ tone, up, dur }) => ({ p: { ...tone, octave: tone.octave + (base + up - midiOf(tone)) / 12 }, dur }));
}

/** The chords a player may use here, the plainest first. */
const WORDS: Record<Mode, string> = {
  major: "I V V7 IV I6 ii6 vi V6 ii V65 V43 ii65 IV6 vii°6 V42 iii Cad64 ii7 V7/V V65/V V7/ii V65/ii V7/vi V65/vi V7/IV V65/IV V42/IV iv vii°7/V ♭II6",
  minor: "i V V7 iv i6 ii°6 VI V6 V65 V43 iiø65 iv6 vii°6 V42 III VII Cad64 vii°7 V7/V V65/V V7/iv V65/iv v6 ♭II6",
};
export const wordsOf = (key: Key): Step[] => WORDS[key.mode].split(" ").flatMap((w) => read(w, [key]));

const dominant = (s: ChordSpec) => s.secondaryOf == null && s.family.startsWith("D");
const home = (s: Step) => s.label === "I" || s.label === "i";

/** What the grammar has against a chord in this place. */
export function against(step: Step, i: number, n: number, from: Step | null): string | null {
  if (i === 0) return home(step) ? null : "מתחילים מהבית: הטוניקה במצב יסודי";
  if (i === n - 1) {
    if (!home(step)) return "כאן נגמרת המנגינה. האוזן מחכה לטוניקה במצב יסודי";
    if (from && !dominant(from.spec) && !home(from)) return "לפני הטוניקה האחרונה צריך דומיננטה. חזרו אקורד אחד";
  }
  if (i === n - 2 && !dominant(step.spec)) return "זה האקורד שלפני האחרון. כאן צריך דומיננטה, שתוביל הביתה";
  const v = from && successionVerdict(from.spec, step.spec);
  return v?.severity === "error" ? v.message : null;
}

export type Named = { step: Step; verdict: Verdict; grammar: string | null };
/** Give a name to what was played, and judge it. Null when it is no chord we know. */
export function recognize(words: Step[], played: { b: number; r: number[] }, i: number, n: number, from: { step: Step; hands: Hands } | null): Named | null {
  let best: Named | null = null;
  for (const step of words) {
    const verdict = judge(step, played, from, { ending: i === n - 1 });
    if (!verdict || !saysChord(verdict)) continue;
    const here = { step, verdict, grammar: against(step, i, n, from?.step ?? null) };
    const weight = (x: Named) => x.verdict.errors.length * 10 + (x.grammar ? 5 : 0) + x.verdict.remarks.length;
    if (!best || weight(here) < weight(best)) best = here;
  }
  return best;
}

export type Option = { step: Step; hands: Hands };
/** Every chord that fits under this note, with a good hand for it, and from which the end can be reached. */
export function optionsAt(words: Step[], melody: number[], i: number, from: Option | null, ahead = 1): Option[] {
  const n = melody.length;
  // backwards over the grammar alone: which chords lead home from each place
  let alive = new Set(words.filter((w) => home(w)));
  for (let k = n - 2; k > i; k--) {
    const next = alive;
    alive = new Set(words.filter((w) => holds(w, melody[k]) && !against(w, k, n, null) && [...next].some((x) => !against(x, k + 1, n, w))));
  }
  const out: { o: Option; cost: number }[] = [];
  words.forEach((step, plain) => {
    if (!holds(step, melody[i]) || against(step, i, n, from?.step ?? null)) return;
    if (i < n - 1 && ![...alive].some((x) => !against(x, i + 1, n, step))) return;
    const pc = chroma(step.spec.tones[step.spec.bassIdx]);
    let best: { o: Option; cost: number } | null = null;
    for (const b of [36, 48].map((o) => o + pc).filter((m) => m >= 38 && m <= 59))
      for (const hands of handsFor(step, b, [melody[i] - 12, melody[i]])) {
        if (hands.r[2] !== melody[i]) continue;
        const f = faults({ step, hands }, from, { ending: i === n - 1 });
        if (f.some((v) => v.severity === "error")) continue;
        const cost = f.length * 4 + (from ? Math.abs(b - from.hands.b) * 0.6 + Math.abs(hands.r[0] - from.hands.r[0]) + Math.abs(hands.r[1] - from.hands.r[1]) + (step.label === from.step.label ? 6 : 0) : Math.abs(b - 48) * 0.3) + (hands.r[0] === hands.r[1] || hands.r[1] === hands.r[2] ? 5 : 0) + plain * 0.35;
        if (!best || cost < best.cost) best = { o: { step, hands }, cost };
      }
    if (best) out.push(best);
  });
  // a chord that leaves the hand nowhere to go is no advice
  const open = ahead > 0 && i < n - 1 ? out.filter(({ o }) => optionsAt(words, melody, i + 1, o, ahead - 1).length > 0) : out;
  return open.sort((a, b) => a.cost - b.cost).map((x) => x.o);
}
const holds = (s: Step, m: number) => s.spec.tones.some((t) => chroma(t) === mod12(m));
