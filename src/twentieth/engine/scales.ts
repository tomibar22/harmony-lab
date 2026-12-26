/** Scales as steps in semitones, with their spelling, their tell-tale notes and their chords. */

import { SpelledPitch, diaOf, midiOf, pitchFromDia } from "../../workbook/pitch";
import { note } from "../../workbook/notes";
import { mod12, Triad, triadOf } from "./sonority";

export type Scale = {
  he: string;
  /** semitones above the tonic */
  semis: number[];
  /** diatonic letter of each note above the tonic; the plain order when omitted */
  letters?: number[];
  /** the degree that tells the scale from its major or minor relative (1-based) */
  tell?: number;
  en: string;
};

export const SCALES = {
  ionian: { he: "יוני", en: "Ionian", semis: [0, 2, 4, 5, 7, 9, 11], tell: 7 },
  dorian: { he: "דורי", en: "Dorian", semis: [0, 2, 3, 5, 7, 9, 10], tell: 6 },
  phrygian: { he: "פריגי", en: "Phrygian", semis: [0, 1, 3, 5, 7, 8, 10], tell: 2 },
  lydian: { he: "לידי", en: "Lydian", semis: [0, 2, 4, 6, 7, 9, 11], tell: 4 },
  mixolydian: { he: "מיקסולידי", en: "Mixolydian", semis: [0, 2, 4, 5, 7, 9, 10], tell: 7 },
  aeolian: { he: "אאולי", en: "Aeolian", semis: [0, 2, 3, 5, 7, 8, 10], tell: 6 },
  locrian: { he: "לוקרי", en: "Locrian", semis: [0, 1, 3, 5, 6, 8, 10], tell: 5 },

  harmonicMinor: { he: "מינור הרמוני", en: "Harmonic minor", semis: [0, 2, 3, 5, 7, 8, 11] },
  melodicMinor: { he: "מינור מלודי", en: "Melodic minor", semis: [0, 2, 3, 5, 7, 9, 11] },
  neapolitanMinor: { he: "נפוליטני מינורי", en: "Neapolitan minor", semis: [0, 1, 3, 5, 7, 8, 11] },
  neapolitanMajor: { he: "נפוליטני מז'ורי", en: "Neapolitan major", semis: [0, 1, 3, 5, 7, 9, 11] },
  oriental: { he: "אוריינטלי", en: "Oriental", semis: [0, 1, 4, 5, 6, 9, 10] },
  doubleHarmonic: { he: "הרמוני כפול", en: "Double harmonic", semis: [0, 1, 4, 5, 7, 8, 11] },
  enigmatic: { he: "אניגמטי", en: "Enigmatic", semis: [0, 1, 4, 6, 8, 10, 11] },
  hungarianMinor: { he: "הונגרי מינורי", en: "Hungarian minor", semis: [0, 2, 3, 6, 7, 8, 11] },
  hungarianMajor: { he: "הונגרי מז'ורי", en: "Hungarian major", semis: [0, 3, 4, 6, 7, 9, 10] },
  majorLocrian: { he: "לוקרי מז'ורי", en: "Major Locrian", semis: [0, 2, 4, 5, 6, 8, 10] },
  lydianMinor: { he: "לידי מינורי", en: "Lydian minor", semis: [0, 2, 4, 6, 7, 8, 10] },
  overtone: { he: "סולם העיליים", en: "Overtone", semis: [0, 2, 4, 6, 7, 9, 10] },
  leadingWhole: { he: "טונים שלמים עם צליל מוביל", en: "Leading whole-tone", semis: [0, 2, 4, 6, 8, 10, 11] },
  superLocrian: { he: "סופר־לוקרי", en: "Super Locrian", semis: [0, 1, 3, 4, 6, 8, 10] },
  octatonic: { he: "סימטרי, חצי וטון", en: "Symmetrical", semis: [0, 1, 3, 4, 6, 7, 9, 10], letters: [0, 1, 2, 2, 3, 4, 5, 6] },
  spanish: { he: "ספרדי בן שמונה", en: "Eight-tone Spanish", semis: [0, 1, 3, 4, 5, 6, 8, 10], letters: [0, 1, 2, 2, 3, 4, 5, 6] },

  pentatonic: { he: "פנטטוני מז'ורי", en: "Pentatonic", semis: [0, 2, 4, 7, 9], letters: [0, 1, 2, 4, 5] },
  minorPentatonic: { he: "פנטטוני מינורי", en: "Minor pentatonic", semis: [0, 3, 5, 7, 10], letters: [0, 2, 3, 4, 6] },
  hirajoshi: { he: "היראג'ושי", en: "Hirajoshi", semis: [0, 2, 3, 7, 8], letters: [0, 1, 2, 4, 5] },
  kumoi: { he: "קומוי", en: "Kumoi", semis: [0, 2, 3, 7, 9], letters: [0, 1, 2, 4, 5] },
  pelog: { he: "פלוג", en: "Pelog", semis: [0, 1, 3, 7, 8], letters: [0, 1, 2, 4, 5] },
  wholeTone: { he: "טונים שלמים", en: "Whole-tone", semis: [0, 2, 4, 6, 8, 10], letters: [0, 1, 2, 3, 4, 5] },
  prometheus: { he: "פרומתאוס", en: "Prometheus", semis: [0, 2, 4, 6, 9, 10], letters: [0, 1, 2, 3, 5, 6] },
  prometheusNeapolitan: { he: "פרומתאוס נפוליטני", en: "Prometheus Neapolitan", semis: [0, 1, 4, 6, 9, 10], letters: [0, 1, 2, 3, 5, 6] },
  hexaSymmetric: { he: "הקסטוני סימטרי", en: "Symmetrical hexatonic", semis: [0, 1, 4, 5, 8, 9], letters: [0, 1, 2, 3, 4, 5] },
  oneFive: { he: "מודל 1:5", en: "Model 1:5", semis: [0, 1, 6, 7], letters: [0, 0, 3, 4] },

  // the working scales of jazz. Lydian dominant is `overtone`, the half-whole scale is `octatonic`
  altered: { he: "אלטרד", en: "Altered", semis: [0, 1, 3, 4, 6, 8, 10], letters: [0, 1, 1, 2, 4, 5, 6] },
  locrianNat2: { he: "חצי מוקטן עם 9", en: "Locrian natural 2", semis: [0, 2, 3, 5, 6, 8, 10] },
  lydianAug: { he: "לידי מוגדל", en: "Lydian augmented", semis: [0, 2, 4, 6, 8, 9, 11] },
  dorianFlat2: { he: "דורי עם ♭2", en: "Dorian flat 2", semis: [0, 1, 3, 5, 7, 9, 10] },
  wholeHalf: { he: "מוקטן, טון וחצי", en: "Whole-half diminished", semis: [0, 2, 3, 5, 6, 8, 9, 11], letters: [0, 1, 2, 3, 4, 5, 5, 6] },
  sixthDim: { he: "סקסטה־מוקטן במז'ור", en: "Major sixth diminished", semis: [0, 2, 4, 5, 7, 8, 9, 11], letters: [0, 1, 2, 3, 4, 5, 5, 6] },
  minorSixthDim: { he: "סקסטה־מוקטן במינור", en: "Minor sixth diminished", semis: [0, 2, 3, 5, 7, 8, 9, 11], letters: [0, 1, 2, 3, 4, 5, 5, 6] },
  blues: { he: "בלוז", en: "Blues", semis: [0, 3, 5, 6, 7, 10], letters: [0, 2, 3, 3, 4, 6] },
  inSen: { he: "אין־סן", en: "In-sen", semis: [0, 1, 5, 7, 10], letters: [0, 1, 3, 4, 6] },
} satisfies Record<string, Scale>;

export type ScaleId = keyof typeof SCALES;
export const scaleOf = (id: ScaleId): Scale => SCALES[id];
export const MODES = ["lydian", "ionian", "mixolydian", "dorian", "aeolian", "phrygian", "locrian"] as const;
export type ModeId = (typeof MODES)[number];

/** Sharps of the signature each mode borrows, counted from the major key of its tonic. */
const SHIFT: Record<ModeId, number> = { lydian: 1, ionian: 0, mixolydian: -1, dorian: -2, aeolian: -3, phrygian: -4, locrian: -5 };
const FIFTHS = [0, 2, 4, -1, 1, 3, 5]; // C D E F G A B

/** The signature of a mode on a tonic, as sharps (negative for flats). */
export function signatureOf(tonic: SpelledPitch, id: ModeId): number {
  return FIFTHS[tonic.letter] + 7 * tonic.alter + SHIFT[id];
}

/** The scale spelled from a tonic, one octave, the tonic above it left out. */
export function spell(tonic: string | SpelledPitch, id: ScaleId): SpelledPitch[] {
  const t = typeof tonic === "string" ? note(tonic) : tonic;
  const s = scaleOf(id);
  return s.semis.map((semi, i) => {
    const plain = pitchFromDia(diaOf(t) + (s.letters?.[i] ?? i));
    return { ...plain, alter: midiOf(t) + semi - midiOf(plain) };
  });
}

export const scalePcs = (tonic: string | SpelledPitch, id: ScaleId) => spell(tonic, id).map((p) => mod12(midiOf(p)));

/** The triad on every degree of a seven-note scale, and what sort it is; null when it is none of the four. */
export const scaleTriads = (tonic: string | SpelledPitch, id: ScaleId) => triadsOn(spell(tonic, id));
export function triadsOn(low: SpelledPitch[]): { notes: SpelledPitch[]; q: Triad | null }[] {
  const two = [...low, ...low.map((p) => ({ ...p, octave: p.octave + 1 }))];
  return low.map((_, i) => {
    const notes = [two[i], two[i + 2], two[i + 4]];
    const m = notes.map(midiOf);
    const t = triadOf(m);
    return { notes, q: t && t.root === mod12(m[0]) ? t.q : null };
  });
}

/** Four notes inside a fourth (or a tritone), the halves that scales are built of. */
export const TETRA = {
  major: { he: "מז'ורי", semis: [0, 2, 4, 5] },
  minor: { he: "מינורי", semis: [0, 2, 3, 5] },
  phrygian: { he: "פריגי", semis: [0, 1, 3, 5] },
  harmonic: { he: "הרמוני", semis: [0, 1, 4, 5] },
  lydian: { he: "לידי", semis: [0, 2, 4, 6] },
  hungarian: { he: "הונגרי", semis: [0, 2, 3, 6] },
} as const;
export type TetraId = keyof typeof TETRA;

/** The scale that two halves make: the lower one on the tonic, the upper one on the fifth above it. */
export function joined(low: TetraId, high: TetraId): { semis: number[]; id: ScaleId | null } {
  const semis = [...TETRA[low].semis, ...TETRA[high].semis.slice(0, 3).map((x) => x + 7)];
  const id = (Object.keys(SCALES) as ScaleId[]).find((k) => scaleOf(k).semis.join() === semis.join()) ?? null;
  return { semis, id };
}
/** Any seven-note scale spelled with seven letters. */
export function spellSemis(tonic: SpelledPitch, semis: number[]): SpelledPitch[] {
  return semis.map((x, i) => {
    const p = pitchFromDia(diaOf(tonic) + i, 0);
    return { ...p, alter: midiOf(tonic) + x - midiOf(p) };
  });
}

/** The chords that make a mode heard: its tonic, and the major or minor triads that hold its tell-tale note. */
export function primaries(id: ModeId): { main: number[]; dim: number } {
  const s = scaleTriads("C4", id);
  const tell = scaleOf(id).tell! - 1;
  const holds = s.map((_, i) => [i, (i + 2) % 7, (i + 4) % 7].includes(tell));
  return { main: s.flatMap((t, i) => (i > 0 && holds[i] && (t.q === "M" || t.q === "m") ? [i + 1] : [])), dim: s.findIndex((t) => t.q === "d") + 1 };
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
/** A numeral that shows the sort of its chord: "ii", "V", "vi°", "III+". */
export const numeral = (degree: number, q: Triad | null) => {
  const r = ROMAN[degree - 1];
  return q === "m" ? r.toLowerCase() : q === "d" ? `${r.toLowerCase()}°` : q === "A" ? `${r}⁺` : r;
};
