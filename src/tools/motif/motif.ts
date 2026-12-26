/** A small idea and its family: every way it can come back and still be itself.
 *  Time is counted in sixteenths. Pitch is counted in steps of the scale, or, in
 *  the chromatic language, in semitones; so that a change is the same arithmetic in both. */

import { Meter, barOf } from "../counterpoint/score";
import { simple } from "../../jazz/engine/voicings";
import { spell } from "../../twentieth/engine/scales";
import { SpelledPitch, degreePitch, diaOf, keyOf, midiOf, nameHeOf, pitchFromDia, spellScale } from "../../workbook/pitch";

export type ScaleId = "major" | "minor" | "dorian" | "phrygian" | "lydian" | "mixolydian" | "blues" | "pentatonic" | "melodic" | "diminished" | "chromatic";
export const SCALES: { id: ScaleId; he: string }[] = [
  { id: "major", he: "מז'ור" },
  { id: "minor", he: "מינור" },
  { id: "dorian", he: "דורי" },
  { id: "phrygian", he: "פריגי" },
  { id: "lydian", he: "לידי" },
  { id: "mixolydian", he: "מיקסולידי" },
  { id: "blues", he: "בלוז" },
  { id: "pentatonic", he: "פנטטוני" },
  { id: "melodic", he: "מינור מלודי" },
  { id: "diminished", he: "מוקטן" },
  { id: "chromatic", he: "כרומטי" },
];
export type Language = "tonal" | "modal" | "jazz" | "chromatic";
const JAZZ: ScaleId[] = ["blues", "pentatonic", "melodic", "diminished"];
export const languageOf = (id: ScaleId): Language => (id === "chromatic" ? "chromatic" : JAZZ.includes(id) ? "jazz" : id === "major" || id === "minor" ? "tonal" : "modal");

export type Home = {
  scale: ScaleId;
  tonic: { letter: number; alter: number };
  /** the printed signature */
  sharps: number;
  vex: string;
  /** the sign of every letter in the scale */
  alters: number[];
  nameHe: string;
  /** the notes of a scale that does not have one note to each letter, from the tonic of the fourth octave up */
  steps?: SpelledPitch[];
  /** a home that was moved to another root: so many letters away */
  up?: number;
};
const STEPS = { blues: "blues", pentatonic: "pentatonic", diminished: "octatonic" } as const;
const isStepped = (s: ScaleId): s is keyof typeof STEPS => s in STEPS;
const stepsFrom = (scale: keyof typeof STEPS, tonic: SpelledPitch) => spell(tonic, STEPS[scale]).map(simple);
const MODE_DEGREE: Partial<Record<ScaleId, number>> = { dorian: 2, phrygian: 3, lydian: 4, mixolydian: 5 };

/** `sharps` is the signature; the chromatic language prints none, and there it only names the home note. */
export function homeOf(scale: ScaleId, sharps: number): Home {
  const he = SCALES.find((s) => s.id === scale)!.he;
  const major = keyOf(sharps, "major");
  if (scale === "chromatic") return { scale, tonic: major.tonic, sharps: 0, vex: "C", alters: Array(7).fill(0), nameHe: `${nameHeOf(major.tonic)} כרומטי` };
  const key = scale === "minor" || scale === "melodic" ? keyOf(sharps, "minor") : major;
  const alters: number[] = [];
  spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural").slice(0, 7).forEach((p) => (alters[p.letter] = p.alter));
  if (scale === "melodic") for (const k of [5, 6]) alters[(key.tonic.letter + k) % 7] += 1;
  const steps = isStepped(scale) ? stepsFrom(scale, { ...key.tonic, octave: 4 }) : undefined;
  // the first note on a letter gives the letter its sign
  if (steps) [...steps].reverse().forEach((p) => (alters[p.letter] = p.alter));
  const degree = MODE_DEGREE[scale];
  const tonic = degree ? degreePitch(major, degree, 4) : key.tonic;
  return { scale, tonic: { letter: tonic.letter, alter: tonic.alter }, sharps, vex: key.vex, alters, nameHe: `${nameHeOf(tonic)} ${he}`, ...(steps && { steps }) };
}

/** The same scale from another root, by the shorter way: a fourth up, and a fourth down to the fifth. */
export function moveHome(h: Home, to: { letter: number; alter: number }): Home {
  const from = midiOf({ ...h.tonic, octave: 4 });
  const root = [3, 4, 5].map((octave) => ({ ...to, octave })).sort((a, b) => Math.abs(midiOf(a) - from) - Math.abs(midiOf(b) - from))[0];
  if (isStepped(h.scale)) return { ...h, tonic: to, steps: stepsFrom(h.scale, root) };
  const alters: number[] = [];
  for (let k = 0; k < 7; k++) {
    const old = pitchFromDia(diaOf({ ...h.tonic, octave: 4 }) + k, h.alters[(h.tonic.letter + k) % 7]);
    const now = pitchFromDia(diaOf(root) + k, 0);
    alters[now.letter] = midiOf(root) + midiOf(old) - from - midiOf(now);
  }
  return { ...h, tonic: to, alters, up: diaOf(root) - diaOf({ ...h.tonic, octave: 4 }) };
}

/** A note as a place in the scale, with what it adds to it. */
export type Tone = { s: number; a: number };
const mod = (x: number, n: number) => ((x % n) + n) % n;

export function toTone(p: SpelledPitch, h: Home): Tone {
  if (h.scale === "chromatic") return { s: midiOf(p), a: 0 };
  if (!h.steps) return { s: diaOf(p), a: p.alter - h.alters[p.letter] };
  // the nearest note of the scale, and of two that are as near, the one on the same letter
  const n = h.steps.length;
  return [-2, -1, 0, 1, 2]
    .flatMap((o) => h.steps!.map((q, i) => ({ s: i + n * (o + p.octave - 4), a: midiOf(p) - midiOf(q) - 12 * (o + p.octave - 4), other: q.letter === p.letter ? 0 : 0.5 })))
    .sort((x, y) => Math.abs(x.a) + x.other - Math.abs(y.a) - y.other)
    .map(({ s, a }) => ({ s, a }))[0];
}
/** The note itself; the chromatic language has no names of its own. */
export function pitchOfTone(t: Tone, h: Home): SpelledPitch {
  if (!h.steps) { const s = t.s + (h.up ?? 0); return pitchFromDia(s, h.alters[mod(s, 7)] + t.a); }
  const q = h.steps[mod(t.s, h.steps.length)];
  return simple({ ...q, alter: q.alter + t.a, octave: q.octave + Math.floor(t.s / h.steps.length) });
}
export const midiOfTone = (t: Tone, h: Home): number => (h.scale === "chromatic" ? t.s : midiOf(pitchOfTone(t, h)));
/** steps in an octave */
export const octaveOf = (h: Home) => (h.scale === "chromatic" ? 12 : h.steps?.length ?? 7);
/** the place of the home note in the lowest octave that is asked for */
export const tonicStep = (h: Home) => (h.scale === "chromatic" ? mod(midiOf({ ...h.tonic, octave: 4 }), 12) : h.steps ? -4 * h.steps.length : h.tonic.letter);

export type MotifNote = { p: SpelledPitch; dur: number };
export type Motif = { notes: MotifNote[]; /** how much of it stands before the first barline */ upbeat: number };

export type Kind = "O" | "I" | "R" | "RI" | "wide" | "narrow" | "aug" | "dim" | "head" | "tail" | "orn";
/** what the composer adds of its own: the motif from its highest note, one held note, the last note */
export type Extra = "peak" | "hold" | "home";
export const KINDS: Kind[] = ["O", "I", "R", "RI", "wide", "narrow", "aug", "dim", "head", "tail", "orn"];

export type Shape = {
  kind: Kind | Extra;
  notes: (Tone & { dur: number })[];
  pre: number;
  total: number;
  /** for "peak": which form it was cut from, and whether it was slowed down */
  from?: "O" | "I" | "R" | "RI";
  slow?: boolean;
};
/** why a change says nothing new here */
export type Missing = { none: "same" | "short" | "values" };
export type Family = Record<Kind, Shape | Missing>;
export const isShape = (x: Shape | Missing): x is Shape => "notes" in x;

type N = Shape["notes"][number];
const shape = (kind: Shape["kind"], notes: N[], pre: number, more: Partial<Shape> = {}): Shape => ({ kind, notes, pre, total: notes.reduce((a, n) => a + n.dur, 0), ...more });
/** The same size of steps, the same signs and the same rhythm. */
export const sameShape = (x: Shape, y: Shape): boolean =>
  x.notes.length === y.notes.length && x.pre === y.pre && x.notes.every((n, i) => n.s - x.notes[0].s === y.notes[i].s - y.notes[0].s && n.a === y.notes[i].a && n.dur === y.notes[i].dur);

const resize = (notes: N[], by: 1 | -1): N[] => {
  let s = notes[0].s;
  return notes.map((n, i) => {
    if (i) {
      const d = n.s - notes[i - 1].s;
      s += d === 0 ? 0 : Math.sign(d) * Math.max(1, Math.abs(d) + by);
    }
    return { ...n, s, a: 0 };
  });
};

/** Steps between the leaps, a turn on a long note, a neighbour between two equal ones. */
function decorate(notes: N[], chromatic: boolean): N[] {
  const third = chromatic ? [3, 4] : [2];
  const out = notes.flatMap((n, i): N[] => {
    const next = notes[i + 1];
    if (!next || n.dur < 2 || n.dur % 2) return [n];
    const d = next.s - n.s;
    if (third.includes(Math.abs(d))) return [{ ...n, dur: n.dur / 2 }, { s: n.s + Math.sign(d) * (chromatic ? 2 : 1), a: 0, dur: n.dur / 2 }];
    if (d === 0) return [{ ...n, dur: n.dur / 2 }, { s: n.s + (chromatic ? 2 : 1), a: 0, dur: n.dur / 2 }];
    return [n];
  });
  if (out.length > notes.length) return out;
  const i = notes.findIndex((n) => n.dur >= 4 && n.dur % 4 === 0);
  if (i < 0) return notes;
  const n = notes[i];
  return [...notes.slice(0, i), { ...n, dur: n.dur / 2 }, { s: n.s + (chromatic ? 2 : 1), a: 0, dur: n.dur / 4 }, { ...n, dur: n.dur / 4 }, ...notes.slice(i + 1)];
}

export function familyOf(m: Motif, h: Home, meter: Meter): Family {
  const bar = barOf(meter);
  const O = shape("O", m.notes.map((n) => ({ ...toTone(n.p, h), dur: n.dur })), m.upbeat);
  const o = O.notes;
  const n = o.length;
  const flip = (xs: N[]): N[] => xs.map((x) => ({ ...x, s: 2 * xs[0].s - x.s, a: -x.a }));
  /** backwards; an upbeat stays an upbeat, and if the rhythm cannot give one, only the notes turn round */
  const back = (xs: N[]): N[] => {
    const r = [...xs].reverse();
    let t = 0;
    const fits = !m.upbeat || r.some((x) => (t += x.dur) === m.upbeat);
    const placed = fits ? r : r.map((x, i) => ({ ...x, dur: xs[i].dur }));
    return placed.map((x) => ({ ...x, s: x.s - r[0].s + xs[0].s }));
  };
  const known: Shape[] = [O];
  const fresh = (s: Shape): Shape | Missing => {
    if (known.some((k) => sameShape(k, s))) return { none: "same" };
    known.push(s);
    return s;
  };
  const down = (() => { let t = 0; return o.findIndex((x) => { const at = t; t += x.dur; return at >= m.upbeat; }); })();
  const cut = Math.max(2, Math.ceil(n / 2), down + 1);
  const total = O.total;
  // the end of the motif must not be the whole of it once more
  const tail = o.slice(n - Math.max(2, Math.floor(n / 2)));
  const fam: Family = {
    O,
    I: fresh(shape("I", flip(o), m.upbeat)),
    R: fresh(shape("R", back(o), m.upbeat)),
    RI: fresh(shape("RI", back(flip(o)), m.upbeat)),
    wide: fresh(shape("wide", resize(o, 1), m.upbeat)),
    narrow: fresh(shape("narrow", resize(o, -1), m.upbeat)),
    aug: total * 2 - m.upbeat * 2 <= 2 * bar && m.upbeat * 2 < bar ? shape("aug", o.map((x) => ({ ...x, dur: x.dur * 2 })), m.upbeat * 2) : { none: "values" },
    dim: o.every((x) => x.dur % 2 === 0) && m.upbeat % 2 === 0 ? shape("dim", o.map((x) => ({ ...x, dur: x.dur / 2 })), m.upbeat / 2) : { none: "values" },
    head: cut < n ? shape("head", o.slice(0, cut), m.upbeat) : { none: "short" },
    tail: tail.length < n ? shape("tail", tail, 0) : { none: "short" },
    orn: fresh(shape("orn", decorate(o, h.scale === "chromatic"), m.upbeat)),
  };
  return fam;
}

/** The motif from its highest note on: the form that keeps the most of it. */
export function peakOf(fam: Family, h: Home): Shape[] {
  const forms = (["O", "I", "R", "RI"] as const).flatMap((k) => {
    const s = fam[k];
    if (!isShape(s)) return [];
    const m = s.notes.map((n) => midiOfTone(n, h));
    const top = m.indexOf(Math.max(...m));
    const notes = s.notes.slice(top);
    return notes.length > 1 ? [shape("peak", notes, 0, { from: k })] : [];
  });
  const most = Math.max(0, ...forms.map((f) => f.notes.length));
  return forms.filter((f) => f.notes.length === most).flatMap((f) => [f, shape("peak", f.notes.map((n) => ({ ...n, dur: n.dur * 2 })), 0, { from: f.from, slow: true })]);
}

export const KIND_HE: Record<Kind | Extra, string> = {
  O: "המוטיב", I: "היפוך", R: "מהסוף", RI: "היפוך מהסוף", wide: "הרחבה", narrow: "כיווץ",
  aug: "איטי פי שניים", dim: "מהיר פי שניים", head: "ההתחלה", tail: "הסוף", orn: "קישוט",
  peak: "השיא", hold: "צליל אחד", home: "הבית",
};
