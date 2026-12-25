/** Chord vocabulary shared by the harmonizer and the workbooks.
 *
 *  A chord is written the way a musician labels it - "ii6", "V65", "vii°7/V",
 *  "♭II6", "Ger65", "Cad64" - and `parseChord` turns that label, in a key, into
 *  spelled tones plus the voice-leading duties the rules need to know about
 *  (which tone must rise, which must fall, which may not be doubled).
 *
 *  Numerals are case-sensitive: uppercase = major third, lowercase = minor,
 *  ° = diminished, ø = half-diminished, ⁺ = augmented. The case of the label is
 *  therefore the single source of truth for chord quality; mixture needs no
 *  special flag ("iv" or "♭VI" in a major key simply mean what they say).
 */

import {
  Key,
  Mode,
  SpelledPitch,
  diaOf,
  midiOf,
  pitchFromDia,
  spellScale,
} from "../workbook/pitch";

export type ChordKind = "triad" | "seventh" | "ninth" | "cad64" | "aug6" | "ct";

export type ChordSpec = {
  /** unique id, doubles as the display label: "I", "ii6", "V65", "V7/ii" */
  id: string;
  /** root-position tones [root, 3rd, 5th, (7th), (9th)], spelled (octave arbitrary) */
  tones: SpelledPitch[];
  /** which tone is in the bass (inversion) */
  bassIdx: number;
  /** diatonic root degree; for a secondary dominant - the TARGET's degree */
  degree: number;
  /** set when the chord is an applied dominant of that degree */
  secondaryOf?: number;
  isSeventh: boolean;
  /** pc that behaves as a leading tone in this chord (never doubled) */
  ltPc: number | null;
  seventhPc: number | null;
  rootPc: number;
  /** pc the leading tone must resolve to, when the chord has dominant duty */
  resolvePc: number | null;

  kind: ChordKind;
  /** chords of one family may exchange tones freely before resolving:
   *  V, V65, V43 and vii°6 all share the family of their tonic */
  family: string;
  /** chromatic or dissonant tones that must fall by step, besides the seventh */
  downPcs: number[];
  /** chromatic tones that must rise by step, besides the leading tone */
  upPcs: number[];
  /** indexes of `tones` that may be left out in four voices */
  optional: number[];
  /** pc of ♭6̂ in a chord that borrows it from the parallel minor */
  flat6?: number;
  /** a pivot chord: what the same chord is called in the key it leads to */
  as?: ChordSpec;
};

export const chroma = (p: SpelledPitch) => ((midiOf(p) % 12) + 12) % 12;
export const mod12 = (n: number) => ((n % 12) + 12) % 12;

/** Spell the note `diaSteps` letters and `semis` semitones above base. */
export function spellUp(base: SpelledPitch, diaSteps: number, semis: number): SpelledPitch {
  const natural = pitchFromDia(diaOf(base) + diaSteps);
  return { ...natural, alter: midiOf(base) + semis - midiOf(natural) };
}

/* ================= label anatomy ================= */

export type ChordLabel = {
  acc: "" | "♭" | "♯";
  roman: string;
  quality: "" | "°" | "ø" | "⁺";
  /** figures top to bottom, e.g. ["6","5"]; [] for a root-position triad */
  figs: string[];
  /** trailing alteration: "♯5", "♭9", …; a bare "♯" points at the raised third of III♯, VI♯ */
  alt: string;
  target?: string;
};

const LABEL = /^([♭♯]?)([IVX]+|[ivx]+|It|Ger|Fr|CT|Cad)([°ø⁺]?)(\d{0,2})((?:[♭♯]\d?)?)(?:\/(.+))?$/;

/** Split a label into the pieces that get engraved separately. */
export function parseLabel(label: string): ChordLabel | null {
  const m = LABEL.exec(label);
  if (!m) return null;
  return {
    acc: m[1] as ChordLabel["acc"],
    roman: m[2],
    quality: m[3] as ChordLabel["quality"],
    figs: m[4] ? m[4].split("") : [],
    alt: m[5] ?? "",
    target: m[6],
  };
}

const ROMANS = ["I", "II", "III", "IV", "V", "VI", "VII"];
const romanDegree = (r: string) => ROMANS.indexOf(r.toUpperCase()) + 1;

const TRIAD_INV: Record<string, number> = { "": 0, "53": 0, "6": 1, "63": 1, "64": 2 };
const SEVENTH_INV: Record<string, number> = { "7": 0, "65": 1, "43": 2, "42": 3, "2": 3 };

/* ================= construction ================= */

type Tonic = { letter: number; alter: number };

/** Interval content above a root, from the label's case and quality sign. */
function thirdAndFifth(roman: string, quality: ChordLabel["quality"]): [number, number] {
  if (quality === "°" || quality === "ø") return [3, 6];
  if (quality === "⁺") return [4, 8];
  return roman === roman.toUpperCase() ? [4, 7] : [3, 7];
}

function rootOf(tonic: Tonic, mode: Mode, l: ChordLabel): SpelledPitch {
  const degree = romanDegree(l.roman);
  const scale = spellScale({ ...tonic, octave: 4 }, mode, "natural");
  const root = { ...scale[degree - 1] };
  const lower = l.roman === l.roman.toLowerCase();
  if (l.acc === "♭") {
    // ♭III/♭VI/♭VII name the lowered degree; natural minor already has it
    if (mode === "major" || degree === 2) root.alter -= 1;
  } else if (l.acc === "♯") {
    root.alter += 1;
  } else if (mode === "minor" && degree === 7 && l.quality !== "" && l.quality !== "⁺") {
    root.alter += 1; // vii° stands on the raised leading tone
  } else if (mode === "minor" && degree === 6 && lower) {
    root.alter += 1; // vi° of the melodic minor
  }
  return root;
}

function seventhSemis(tonic: Tonic, mode: Mode, l: ChordLabel, root: SpelledPitch): number {
  if (l.quality === "°") return 9;
  if (l.quality === "ø") return 10;
  if (l.roman === l.roman.toLowerCase()) return 10;
  if (l.roman === "V") return 10;
  // other major chords take the seventh their key offers (I7 major, VII7 minor)
  const borrowed = mode === "major" && l.acc === "♭" ? "minor" : mode;
  const scale = spellScale({ ...tonic, octave: 4 }, borrowed, "natural");
  const letter = (root.letter + 6) % 7;
  const alter = scale.find((p) => p.letter === letter)!.alter;
  let p: SpelledPitch = { letter, alter, octave: root.octave };
  while (diaOf(p) <= diaOf(root)) p = { ...p, octave: p.octave + 1 };
  return midiOf(p) - midiOf(root);
}

function build(tonic: Tonic, mode: Mode, label: string): ChordSpec {
  const l = parseLabel(label);
  if (!l) throw new Error(`unreadable chord label: ${label}`);

  if (l.target) {
    const t = parseLabel(l.target);
    if (!t) throw new Error(`unreadable target: ${label}`);
    const targetRoot = rootOf(tonic, mode, t);
    const targetMode: Mode = t.roman === t.roman.toUpperCase() ? "major" : "minor";
    const inner = build(targetRoot, targetMode, label.slice(0, label.indexOf("/")));
    const degree = romanDegree(t.roman);
    return { ...inner, id: label, degree, secondaryOf: degree, flat6: undefined };
  }

  const tonicP: SpelledPitch = { ...tonic, octave: 4 };
  const tonicPc = chroma(tonicP);
  const ltPc = mod12(tonicPc + 11);
  const scale = spellScale(tonicP, mode, "natural");
  const base = {
    id: label,
    downPcs: [] as number[],
    upPcs: [] as number[],
    optional: [] as number[],
    ltPc: null as number | null,
    resolvePc: null as number | null,
    seventhPc: null as number | null,
    isSeventh: false,
  };

  /* the cadential six-four: tonic tones over 5̂, but dominant in function */
  if (l.roman === "Cad") {
    const tones = [tonicP, spellUp(tonicP, 2, mode === "major" ? 4 : 3), spellUp(tonicP, 4, 7)];
    return {
      ...base,
      tones,
      bassIdx: 2,
      degree: 5,
      kind: "cad64",
      rootPc: tonicPc,
      family: `K${tonicPc}`,
      downPcs: [chroma(tones[0]), chroma(tones[1])],
    };
  }

  /* augmented sixths: ♭6̂ in the bass, ♯4̂ above it, both pressing toward 5̂ */
  if (l.roman === "It" || l.roman === "Ger" || l.roman === "Fr") {
    const flat6 = spellUp(tonicP, 5, 8);
    const sharp4 = spellUp(tonicP, 3, 6);
    const tones = [flat6, tonicP];
    if (l.roman === "Ger") tones.push(spellUp(tonicP, 2, 3));
    if (l.roman === "Fr") tones.push(scale[1]);
    tones.push(sharp4);
    return {
      ...base,
      tones,
      bassIdx: 0,
      degree: 4,
      kind: "aug6",
      rootPc: chroma(flat6),
      family: `A${tonicPc}`,
      ltPc: chroma(sharp4),
      resolvePc: mod12(tonicPc + 7),
      downPcs: [chroma(flat6)],
    };
  }

  /* common-tone diminished seventh: holds 1̂, neighbours everything else */
  if (l.roman === "CT") {
    const root = spellUp(tonicP, 1, 3); // ♯2̂
    const tones = [root, spellUp(root, 2, 3), spellUp(root, 4, 6), spellUp(root, 6, 9)];
    return {
      ...base,
      tones,
      bassIdx: 3,
      degree: 1,
      kind: "ct",
      rootPc: chroma(root),
      family: `C${tonicPc}`,
      isSeventh: true,
      upPcs: [chroma(root), chroma(tones[1])],
    };
  }

  const degree = romanDegree(l.roman);
  const figs = l.figs.join("");
  const root = rootOf(tonic, mode, l);
  const [third, fifth] = thirdAndFifth(l.roman, l.quality);
  const tones = [root, spellUp(root, 2, third), spellUp(root, 4, fifth)];
  const down: number[] = [];
  const up: number[] = [];

  const isNinth = figs === "97" || figs === "9" || l.alt === "♭9" || l.alt === "♯9";
  const isSeventh = isNinth || figs in SEVENTH_INV;
  if (!isSeventh && !(figs in TRIAD_INV)) throw new Error(`unknown figures: ${label}`);
  if (l.alt === "♯5" || l.alt === "♭5") {
    const delta = l.alt === "♯5" ? 1 : -1;
    tones[2] = { ...tones[2], alter: tones[2].alter + delta };
    (delta === 1 ? up : down).push(chroma(tones[2]));
  }
  if (isSeventh) tones.push(spellUp(root, 6, seventhSemis(tonic, mode, l, root)));
  if (isNinth) {
    const ninth = scale.find((p) => p.letter === (root.letter + 1) % 7)!;
    const own = mod12(chroma(ninth) - chroma(root)) + 12; // the ninth the key offers
    const semis = l.alt === "♭9" ? 13 : l.alt === "♯9" ? 15 : own;
    tones.push(spellUp(root, 8, semis));
    down.push(chroma(tones[4]));
  }

  const dominant = (degree === 5 && l.roman === "V") || (degree === 7 && l.quality !== "" && l.quality !== "⁺");
  const hasLt = tones.some((t) => chroma(t) === ltPc);
  const bassIdx = isNinth ? 0 : isSeventh ? SEVENTH_INV[figs] : TRIAD_INV[figs];
  // root-position chords can do without their fifth; inversions cannot
  const optional = bassIdx === 0 && fifth === 7 && !l.alt.includes("5") ? [2] : [];

  return {
    ...base,
    tones,
    bassIdx,
    degree,
    kind: isNinth ? "ninth" : isSeventh ? "seventh" : "triad",
    isSeventh,
    rootPc: chroma(root),
    seventhPc: isSeventh ? chroma(tones[3]) : null,
    ltPc: hasLt ? ltPc : null,
    resolvePc: dominant ? tonicPc : null,
    family: dominant ? `D${tonicPc}` : `${chroma(root)}`,
    downPcs: down,
    upPcs: up,
    optional,
    flat6: mode === "major" && !dominant && tones.some((t) => chroma(t) === mod12(tonicPc + 8) && t.letter === (tonic.letter + 5) % 7) ? mod12(tonicPc + 8) : undefined,
  };
}

/** Read a chord label in a key. Throws on a label it cannot read. */
export function parseChord(label: string, key: Pick<Key, "tonic" | "mode">): ChordSpec {
  return build(key.tonic, key.mode, label);
}

type KeyLike = Pick<Key, "tonic" | "mode">;

/** "vi=ii": a pivot, leaving the old key by one name and entering the new by another. */
export const pivotOf = (label: string | null | undefined): [string, string] | null => {
  const at = label ? label.indexOf("=") : -1;
  return at < 0 ? null : [label!.slice(0, at), label!.slice(at + 1)];
};

/** The key (by index) every label starts out in: one step further after each pivot. */
export function keyPath(labels: (string | null)[]): number[] {
  let k = 0;
  return labels.map((l) => (pivotOf(l) ? k++ : k));
}

/** Read a whole progression. Each pivot hands over to the next key of the list;
 *  a pivot with nowhere to go keeps its old name only. */
export function parseProgression(labels: (string | null)[], keys: KeyLike[]): (ChordSpec | null)[] {
  const path = keyPath(labels);
  const at = (k: number) => keys[Math.min(k, keys.length - 1)];
  return labels.map((l, i) => {
    if (!l) return null;
    const pivot = pivotOf(l);
    if (!pivot) return parseChord(l, at(path[i]));
    const old = parseChord(pivot[0], at(path[i]));
    if (path[i] + 1 >= keys.length) return old;
    const fresh = parseChord(pivot[1], keys[path[i] + 1]);
    const sound = (s: ChordSpec) => [chroma(bassTone(s)), ...[...new Set(s.tones.map(chroma))].sort()].join();
    if (sound(old) !== sound(fresh)) throw new Error(`${l} is not one chord`);
    return { ...old, as: fresh };
  });
}

/** How a chord behaves on the way out: a pivot already speaks the new key. */
export const leaving = (s: ChordSpec): ChordSpec => s.as ?? s;

/** Same chord (root + type): inversion shifts may carry LT/7th along. */
export function sameChord(a: ChordSpec, b: ChordSpec): boolean {
  return a.rootPc === b.rootPc && a.isSeventh === b.isSeventh && a.kind === b.kind;
}

/** What to print for a label: the internal names of the cadential six-four and
 *  the common-tone chord are not what musicians write on the page. */
export function displayLabel(id: string): string {
  return id.replace("Cad64", "V64");
}

export const bassTone = (spec: ChordSpec) => spec.tones[spec.bassIdx];

/** Figured-bass figures for a chord, as a bass player would read them:
 *  accidentals included wherever a tone departs from the key signature. */
export function figuresFor(spec: ChordSpec, key: Pick<Key, "tonic" | "mode">): string[] {
  const scale = spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural");
  const bass = bassTone(spec);
  const above = spec.tones
    .filter((t) => chroma(t) !== chroma(bass))
    .map((t) => {
      const n = ((t.letter - bass.letter + 7) % 7) + 1;
      const sig = scale.find((p) => p.letter === t.letter)!.alter;
      const d = t.alter - sig;
      const acc = d === 0 ? "" : t.alter === 0 ? "♮" : t.alter > 0 ? "♯".repeat(t.alter) : "♭".repeat(-t.alter);
      return { n: spec.kind === "ninth" && n === 2 ? 9 : n, acc };
    })
    .sort((x, y) => y.n - x.n);
  const nums = above.map((x) => x.n).join("");
  // the conventional abbreviations: only what differs from a plain triad
  const keep: Record<string, number[]> = {
    "53": [],
    "3": [],
    "63": [6],
    "6": [6],
    "64": [6, 4],
    "753": [7],
    "73": [7],
    "653": [6, 5],
    "643": [4, 3],
    "642": [4, 2],
    "9753": [9, 7],
    "973": [9, 7],
  };
  const shown = keep[nums] ?? above.map((x) => x.n);
  return above
    .filter((x) => shown.includes(x.n) || x.acc)
    .map((x) => (x.n === 3 && x.acc && !shown.includes(3) ? x.acc : `${x.acc}${x.n}`));
}
