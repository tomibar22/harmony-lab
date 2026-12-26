/** Keyboard harmony: the bass in the left hand, three notes in the right.
 *
 *  A progression is read into steps, one chord each. `realize` finds a model
 *  hand for every step, starting from any of the three positions, and `judge`
 *  hears what was played and says what stands in the way. Both ask the same
 *  checker the workbooks use, so any good way through is accepted, and not
 *  only the model. */

import { ChordSpec, bassTone, chroma, figuresFor, mod12, parseProgression, spellUp } from "../../engine/chords";
import { checkContent, checkNeapolitanDoubling, moveViolations } from "../../engine/tonal";
import { RuleId, SatbChord, VoiceName, Violation } from "../../engine/voiceLeading";
import { Key, SpelledPitch, midiOf, spellScale } from "../../workbook/pitch";

export type Step = {
  /** as it is printed under the staff: "ii6", "vi=ii" */
  label: string;
  spec: ChordSpec;
  /** what a player reads over the bass */
  figs: string[];
  /** tones held over from the chord before, on their way by step */
  held?: number[];
};

/** Four keys of the piano: the bass, then the right hand from below. */
export type Hands = { b: number; r: [number, number, number] };

const SUS = /^(.*)\{(4|9|7|1)\}$/;

/** A chord whose third (4), root (9) or, in a sixth chord, root over the bass (7) is late.
 *  1 is no delay: the chord passes over the tonic, which stays in the bass. */
function suspend(s: ChordSpec, what: string, key: Key): ChordSpec {
  const [root, third, fifth, seventh] = s.tones;
  if (what === "1")
    // five tones for four voices: the root and the seventh speak for the chord, and one of the others
    return { ...s, id: `${s.id}{1}`, tones: [{ ...key.tonic, octave: 4 }, ...s.tones], bassIdx: 0, optional: [2, 3], family: `ped${s.rootPc}` };
  const base = { ...s, id: `${s.id}{${what}}`, ltPc: null, resolvePc: null, upPcs: [], optional: [], family: `sus${what}${s.rootPc}` };
  if (what === "4") {
    const t = spellUp(root, 3, 5);
    return { ...base, tones: [root, t, fifth], downPcs: [chroma(t)] };
  }
  // a step above the root, as the key has it
  const letter = (root.letter + 1) % 7;
  const { alter } = spellScale({ ...key.tonic, octave: 4 }, key.mode).find((p) => p.letter === letter)!;
  const whole = spellUp(root, 1, 2);
  const t = { ...whole, alter };
  if (what === "9" && s.kind === "cad64") {
    // over the dominant both upper notes are late: the sixth above the tonic falls, the second rises
    const [nine, five] = [5, 1].map((n) => spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural")[n]);
    return { ...base, tones: [root, five, fifth, nine], kind: "seventh", isSeventh: true, bassIdx: 2, downPcs: [chroma(nine)] };
  }
  if (what === "7" && seventh) {
    // the third of a 4/3 chord, a sixth over the bass, is late
    const c = spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural").find((p) => p.letter === (third.letter + 1) % 7)!;
    return { ...base, tones: [root, { ...spellUp(third, 1, 2), alter: c.alter }, fifth, seventh], downPcs: [chroma(c), chroma(seventh)], seventhPc: chroma(seventh) };
  }
  if (what === "9") return { ...base, tones: [root, third, fifth, t], downPcs: [chroma(t)] };
  return { ...base, tones: [third, fifth, t], bassIdx: 0, downPcs: [chroma(t)] };
}

/** Read "I IV V{4} V I" in a key. After a pivot ("vi=ii") the next key of the list takes over. */
export function read(text: string, keys: Key[]): Step[] {
  const tokens = text.trim().split(/\s+/);
  const plain = tokens.map((t) => SUS.exec(t)?.[1] ?? t);
  const specs = parseProgression(plain, keys) as ChordSpec[];
  let k = 0;
  return tokens.map((t, i) => {
    const what = SUS.exec(t)?.[2];
    const key = keys[Math.min(k, keys.length - 1)];
    if (t.includes("=")) k += 1;
    if (!what) {
      // the note a suspension falls to is worth a figure of its own
      const before = i > 0 && SUS.exec(tokens[i - 1]);
      const own = figuresFor(specs[i], key);
      const figs = specs[i].kind === "cad64" && before && before[1] === t ? ["8", "6", "4"] : before && before[1] === t ? (before[2] === "4" ? [own.length ? own[0].replace(/3$/, "") + "3" : "3"] : before[2] === "9" ? ["8"] : own) : own;
      return { label: t, spec: specs[i], figs };
    }
    const spec = suspend(specs[i], what, key);
    if (what === "1") return { label: plain[i], spec, figs: figuresFor(spec, key) };
    if (specs[i].kind === "cad64") return { label: "V", spec, figs: ["9", "5", "4"], held: [spec.tones[3], spec.tones[1]].map(chroma) };
    return { label: plain[i], spec, figs: specs[i].isSeventh ? ["7", "4", "3"] : [what], held: [spec.downPcs[0]] };
  });
}

/* ================= from keys to voices ================= */

/** The name a key of the piano has inside a chord; a stranger keeps a plain name. */
export function spell(midi: number, spec: ChordSpec): SpelledPitch {
  const tone = spec.tones.find((t) => chroma(t) === mod12(midi));
  if (tone) return { ...tone, octave: tone.octave + (midi - midiOf(tone)) / 12 };
  const LETTERS: [number, number][] = [[0, 0], [0, 1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];
  const [letter, alter] = LETTERS[mod12(midi)];
  const p = { letter, alter, octave: 4 };
  return { ...p, octave: 4 + (midi - midiOf(p)) / 12 };
}
export const voicesOf = (h: Hands, spec: ChordSpec): SatbChord => ({
  s: spell(h.r[2], spec),
  a: spell(h.r[1], spec),
  t: spell(h.r[0], spec),
  b: spell(h.b, spec),
});

/* ================= judging ================= */

const OFF: RuleId[] = ["range", "spacing", "melodic-leap", "overlap", "syntax", "weak-strong", "spelling"];
const SEQUENCE_OFF: RuleId[] = ["leading-tone", "doubled-leading-tone", "unequal-fifths", "melodic"];

export type Around = { /** inside a sequence the pattern outranks the leading tone */ sequence?: boolean; /** the last chord of a piece that closes */ ending?: boolean };

/** Everything the checker has against a hand, alone and after the hand before it. */
export function faults(at: { step: Step; hands: Hands }, from: { step: Step; hands: Hands } | null, { sequence, ending }: Around = {}): Violation[] {
  const here = voicesOf(at.hands, at.step.spec);
  const out = [...checkContent(here, at.step.spec), ...checkNeapolitanDoubling(here, at.step.spec, 0)];
  if (from) {
    const there = voicesOf(from.hands, from.step.spec);
    out.push(...moveViolations(there, here, from.step.spec, at.step.spec, 0, ending));
    if (at.step.held) {
      for (const v of ["s", "a", "t"] as VoiceName[])
        if (at.step.held.includes(chroma(here[v])) && midiOf(here[v]) !== midiOf(there[v]))
          out.push({ rule: "preparation", severity: "error", chordIndex: 0, voices: [v], message: `ההשהיה נשארת מהאקורד הקודם, באותו קול ובאותו קליד` });
    }
  }
  return out.filter(
    (v) =>
      !OFF.includes(v.rule) &&
      !(sequence && SEQUENCE_OFF.includes(v.rule)) &&
      // the bass is given; in which octave it is played is the player's affair
      !(v.voices.length === 1 && v.voices[0] === "b" && v.rule !== "wrong-bass" && v.rule !== "wrong-tone")
  );
}

/* ================= the model ================= */

const LOW = 38;
const HIGH = 57;
/** A bass line that stays in the left hand and moves by the shorter way. */
export function bassLine(steps: Step[]): number[] {
  const at = steps.map((s) => {
    const pc = chroma(bassTone(s.spec));
    return [36, 48].map((o) => o + pc).filter((m) => m >= LOW && m <= HIGH);
  });
  let best = at[0].map((m) => ({ line: [m], cost: 0.3 * Math.abs(m - 48) }));
  for (const here of at.slice(1))
    best = here.map((m) =>
      best
        .map(({ line, cost }) => ({ line: [...line, m], cost: cost + Math.abs(m - line[line.length - 1]) + 0.3 * Math.abs(m - 48) }))
        .reduce((x, y) => (y.cost < x.cost ? y : x))
    );
  return best.reduce((x, y) => (y.cost < x.cost ? y : x)).line;
}

/** Where the right hand plays, from the lowest key to the highest. */
export const RIGHT: [number, number] = [55, 79];
/** Every right hand of three notes, no wider than an octave, that says the whole chord. */
export function handsFor(step: Step, b: number, [floor, ceiling] = RIGHT): Hands[] {
  const pcs = step.spec.tones.map(chroma);
  const keys: number[] = [];
  for (let m = Math.max(floor, b + 1); m <= ceiling; m++) if (pcs.includes(mod12(m))) keys.push(m);
  const out: Hands[] = [];
  for (const t of keys)
    for (const a of keys)
      for (const s of keys) {
        if (a < t || s < a || s - t > 12 || (t === a && a === s)) continue;
        const hands: Hands = { b, r: [t, a, s] };
        if (!faults({ step, hands }, null).some((v) => v.severity === "error")) out.push(hands);
      }
  return out;
}

export type Model = { hands: Hands[]; clean: boolean };
/** Which chord tone is on top at the start: 0 the root, 1 the third, 2 the fifth. */
export type Position = 0 | 1 | 2;

export function realize(steps: Step[], start: Position | null, { sequence, closes = true, first, bass = bassLine(steps) }: { sequence?: boolean; closes?: boolean; /** the hands that are on the first chord already */ first?: Hands; bass?: number[] } = {}): Model | null {
  type Way = { hands: Hands[]; cost: number };
  const shape = ({ r }: Hands) => (r[0] === r[1] || r[1] === r[2] ? 9 : r[2] - r[0] === 12 ? 1.5 : 0) + Math.max(0, 60 - r[0]) * 0.4 + Math.max(0, r[2] - 76) * 0.6;
  const fits = (i: number) => (h: Hands) => (i > 0 || start === null || mod12(h.r[2]) === chroma(steps[0].spec.tones[start]));
  let ways: Way[] = first ? [{ hands: [first], cost: 0 }] : handsFor(steps[0], bass[0]).filter(fits(0)).map((h) => ({ hands: [h], cost: shape(h) + Math.abs(h.r[2] - 71) * 0.15 }));
  for (let i = 1; i < steps.length; i++) {
    const next: Way[] = [];
    for (const h of handsFor(steps[i], bass[i]).filter(fits(i))) {
      let best: Way | null = null;
      for (const w of ways) {
        const p = w.hands[i - 1];
        const moves = h.r.map((m, v) => Math.abs(m - p.r[v]));
        const cost = w.cost + shape(h) + moves[0] + moves[1] + moves[2] + Math.max(0, ...moves.map((m) => m - 5)) * 2;
        if (moves[0] + moves[1] + moves[2] > 24 || (best && cost >= best.cost)) continue;
        const f = faults({ step: steps[i], hands: h }, { step: steps[i - 1], hands: p }, { sequence, ending: closes && i === steps.length - 1 });
        const full = cost + f.reduce((n, v) => n + (v.severity === "error" ? 1000 : 4), 0);
        if (!best || full < best.cost) best = { hands: [...w.hands, h], cost: full };
      }
      if (best) next.push(best);
    }
    if (!next.length) return null;
    ways = next;
  }
  if (!ways.length) return null;
  const best = ways.reduce((x, y) => (y.cost < x.cost ? y : x));
  return { hands: best.hands, clean: best.cost < 1000 };
}

/* ================= what was played ================= */

/** The hands behind the keys that are down. Two keys in the right hand may be three
 *  voices, two of them on one key: then the doubling that has the least against it. */
export function readings(b: number, right: number[]): Hands[] {
  const r = [...new Set(right)].sort((x, y) => x - y);
  if (r.length === 3) return [{ b, r: [r[0], r[1], r[2]] }];
  if (r.length === 2) return [{ b, r: [r[0], r[0], r[1]] }, { b, r: [r[0], r[1], r[1]] }];
  return [];
}

export type Verdict = { hands: Hands; errors: Violation[]; remarks: Violation[] };
/** The kindest reading of what was played. Null while there are too few keys to be a chord. */
export function judge(step: Step, played: { b: number; r: number[] }, from: { step: Step; hands: Hands } | null, around: Around = {}): Verdict | null {
  const all = readings(played.b, played.r).map((hands) => {
    const f = faults({ step, hands }, from, around);
    return { hands, errors: f.filter((v) => v.severity === "error"), remarks: f.filter((v) => v.severity === "warning") };
  });
  if (!all.length) return null;
  return all.reduce((x, y) => (y.errors.length * 10 + y.remarks.length < x.errors.length * 10 + x.remarks.length ? y : x));
}
/** All the right notes are there, whatever the way they came. */
export const saysChord = (v: Verdict) => !v.errors.some((e) => ["wrong-tone", "wrong-bass", "incomplete"].includes(e.rule));

/** What stands in the way of a chord at the very start: the hand is in another position. */
export const wrongStart = (step: Step, hands: Hands, start: Position): boolean => mod12(hands.r[2]) !== chroma(step.spec.tones[start]);
