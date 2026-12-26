/** The shape of the whole and the harmony under it, before a single note is written.
 *  Every length is a number of Fibonacci, so the golden section falls on a barline. */

import { numeral, scaleTriads } from "../../twentieth/engine/scales";
import { mod12 } from "../../twentieth/engine/sonority";
import { spellMidi } from "../../twentieth/engine/rows";
import { midiOf, nameOf } from "../../workbook/pitch";
import { bluesOf, inScale } from "./blues";
import { Home, homeOf, languageOf } from "./motif";

export type Role = "open" | "answer" | "grow" | "fall" | "close";
export type Phrase = { from: number; bars: number; role: Role };
export type Length = 8 | 12 | 13 | 21 | 34;
/** the lengths that have a golden section */
export const LENGTHS: Length[] = [8, 13, 21, 34];
/** and the one that has a form of its own */
export const BLUES = 12;

const PLANS: Record<Length, [number, Role][]> = {
  8: [[3, "open"], [2, "grow"], [1, "fall"], [2, "close"]],
  12: [[4, "open"], [4, "answer"], [4, "close"]],
  13: [[5, "open"], [3, "grow"], [2, "fall"], [3, "close"]],
  21: [[5, "open"], [3, "answer"], [5, "grow"], [3, "fall"], [5, "close"]],
  34: [[5, "open"], [3, "answer"], [5, "grow"], [8, "grow"], [5, "fall"], [3, "fall"], [5, "close"]],
};
/** `wide`: the motif takes two bars, and a phrase of a single bar cannot hold it */
export function phrasesOf(length: Length, wide = false): Phrase[] {
  const plan: [number, Role][] = wide && length === 8 ? [[3, "open"], [2, "grow"], [3, "close"]] : PLANS[length];
  let from = 0;
  return plan.map(([bars, role]) => {
    const p = { from, bars, role };
    from += bars;
    return p;
  });
}
/** The bar that opens with the highest note, counted from 0: the longer part of the golden section;
 *  in the blues, the third line, where the dominant comes. */
export const CLIMAX: Record<Length, number> = { 8: 5, 12: 8, 13: 8, 21: 13, 34: 21 };

export type Class = { letter: number; alter: number };
export type Chord = {
  label: string;
  /** from the root up */
  tones: Class[];
  /** which of them is in the bass */
  bass: number;
  /** sounds that belong without being chord notes */
  mild?: number[];
  /** a chord of jazz: "Bb7" */
  symbol?: string;
  /** the scale moved to the root of this chord, when the motif moves with it */
  frame?: Home;
};
export const pcOf = (c: Class): number => mod12(midiOf({ ...c, octave: 4 }));

/* ---------------- a little chance, always the same for the same seed ---------------- */

export function dice(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------------- tonal ---------------- */

type Step = [number, number];
type Entry = { steps: Step[]; bass?: number; /** what may follow, and how gladly */ to: Record<string, number>; /** what it costs in each part */ in?: Partial<Record<Role, number>> };
const COLOUR = { open: 3, answer: 1.5, grow: -0.3, fall: 1, close: 2 };

const MAJOR: Record<string, Entry> = {
  I: { steps: [[0, 0], [2, 0], [4, 0]], to: { I: 1, IV: 3, V: 2, V7: 2, vi: 3, ii: 2, ii6: 2, I6: 2, iii: 1, "V7/IV": 1, "V7/vi": 1 } },
  I6: { steps: [[0, 0], [2, 0], [4, 0]], bass: 1, to: { IV: 3, ii6: 3, V: 1, "V7/IV": 1 } },
  ii: { steps: [[1, 0], [3, 0], [5, 0]], to: { V: 3, V7: 3, "V7/V": 1, I6: 1 } },
  ii6: { steps: [[1, 0], [3, 0], [5, 0]], bass: 1, to: { V: 3, V7: 3 } },
  iii: { steps: [[2, 0], [4, 0], [6, 0]], to: { vi: 3, IV: 3 } },
  IV: { steps: [[3, 0], [5, 0], [0, 0]], to: { V: 3, V7: 2, ii: 1, I: 1, I6: 1.5, "V7/V": 1.5, iv: 1 } },
  iv: { steps: [[3, 0], [5, -1], [0, 0]], to: { I: 2, V7: 2, I6: 1 }, in: { open: 5, answer: 3, grow: 1, fall: -0.4, close: -0.2 } },
  V: { steps: [[4, 0], [6, 0], [1, 0]], to: { I: 3, vi: 2, I6: 2, V7: 1 } },
  V7: { steps: [[4, 0], [6, 0], [1, 0], [3, 0]], to: { I: 4, vi: 2 } },
  vi: { steps: [[5, 0], [0, 0], [2, 0]], to: { ii: 2, IV: 3, ii6: 2, "V7/V": 1, iii: 1, "V7/ii": 1, V: 1 } },
  "V7/V": { steps: [[1, 0], [3, 1], [5, 0], [0, 0]], to: { V: 3, V7: 3 }, in: COLOUR },
  "V7/vi": { steps: [[2, 0], [4, 1], [6, 0], [1, 0]], to: { vi: 4 }, in: COLOUR },
  "V7/ii": { steps: [[5, 0], [0, 1], [2, 0], [4, 0]], to: { ii: 4, ii6: 1 }, in: COLOUR },
  "V7/IV": { steps: [[0, 0], [2, 0], [4, 0], [6, -1]], to: { IV: 4, iv: 1 }, in: COLOUR },
};
const MINOR: Record<string, Entry> = {
  i: { steps: [[0, 0], [2, 0], [4, 0]], to: { i: 1, iv: 3, V: 2, V7: 2, VI: 3, "ii°6": 2, i6: 2, VII: 1, "V7/iv": 1 } },
  i6: { steps: [[0, 0], [2, 0], [4, 0]], bass: 1, to: { iv: 3, "ii°6": 3, V: 1, "V7/iv": 1 } },
  "ii°6": { steps: [[1, 0], [3, 0], [5, 0]], bass: 1, to: { V: 3, V7: 3 } },
  III: { steps: [[2, 0], [4, 0], [6, 0]], to: { VI: 3, iv: 2, "ii°6": 1 } },
  iv: { steps: [[3, 0], [5, 0], [0, 0]], to: { V: 3, V7: 3, i: 1, i6: 1.5, VII: 1, "♭II6": 1 } },
  "♭II6": { steps: [[1, -1], [3, 0], [5, 0]], bass: 1, to: { V: 3, V7: 3 }, in: { open: 5, answer: 3, grow: 0, fall: 0.4, close: 0 } },
  V: { steps: [[4, 0], [6, 1], [1, 0]], to: { i: 3, VI: 2, i6: 2, V7: 1 } },
  V7: { steps: [[4, 0], [6, 1], [1, 0], [3, 0]], to: { i: 4, VI: 2 } },
  VI: { steps: [[5, 0], [0, 0], [2, 0]], to: { iv: 3, "ii°6": 3, V: 1, III: 1, "♭II6": 1 } },
  VII: { steps: [[6, 0], [1, 0], [3, 0]], to: { III: 4, VI: 1 }, in: { open: 1, grow: -0.2 } },
  "V7/iv": { steps: [[0, 0], [2, 1], [4, 0], [6, 0]], to: { iv: 4 }, in: COLOUR },
};
const PEAKS: Record<string, Record<string, number>> = { major: { vi: 0, IV: 0, I: 0.3, "V7/ii": 0.8, iii: 1 }, minor: { VI: 0, iv: 0, i: 0.4, "♭II6": 0.8, III: 0.8 } };

/* ---------------- modal ---------------- */

/** how glad each degree is to be used, and which chords lead home */
const MODAL: Record<string, { use: number[]; home: number[] }> = {
  dorian: { use: [0, 0.5, 0.8, -0.4, 0.4, 9, 0], home: [3, 6, 1] },
  phrygian: { use: [0, -0.4, 0.4, 0.4, 9, 0.4, 0], home: [1, 6] },
  lydian: { use: [0, -0.4, 0.6, 9, 0, 0.4, 0.4], home: [1, 6] },
  mixolydian: { use: [0, 0.5, 9, 0, 0.3, 0.6, -0.4], home: [6, 4, 3] },
};

type Option = { id: string; chord: Chord };
type Harmony = {
  options: Option[];
  /** cost of a chord in a bar, and of going from one to the next */
  here: (id: string, bar: number, role: Role) => number;
  move: (a: string, b: string) => number;
};

function tonal(home: Home, climax: number, last: number, phrases: Phrase[]): Harmony {
  const table = home.scale === "minor" ? MINOR : MAJOR;
  const [one, five] = home.scale === "minor" ? ["i", "V"] : ["I", "V"];
  const classOf = ([s, a]: Step): Class => { const letter = (home.tonic.letter + s) % 7; return { letter, alter: home.alters[letter] + a }; };
  const peaks = PEAKS[home.scale];
  const ends = phrases.filter((p) => p.from + p.bars <= climax).map((p) => p.from + p.bars - 1);
  return {
    options: Object.entries(table).map(([id, e]) => ({ id, chord: { label: id, tones: e.steps.map(classOf), bass: e.bass ?? 0 } })),
    here: (id, bar, role) => {
      if (bar === 0 || bar === last) return id === one ? 0 : 99;
      if (bar === climax) return peaks[id] ?? 99;
      let c = table[id].in?.[role] ?? 0;
      if (bar === last - 1) c += id === "V7" || id === "V" ? 0 : id === "iv" || id === "IV" ? 1.2 : 6;
      else if (ends.includes(bar) && role !== "grow") c += id === five ? -1 : id === one ? 0 : 0.6;
      else if (id === one) c += 0.5;
      return c;
    },
    move: (a, b) => { const w = table[a].to[b]; return w ? 1.6 - 0.5 * w : 99; },
  };
}

function modal(home: Home, climax: number, last: number): Harmony {
  const { use, home: lead } = MODAL[home.scale];
  const triads = scaleTriads({ ...home.tonic, octave: 4 }, home.scale as "dorian");
  const deg = (id: string) => Number(id);
  return {
    options: triads.map((t, i) => ({ id: String(i), chord: { label: numeral(i + 1, t.q), tones: t.notes.map(({ letter, alter }) => ({ letter, alter })), bass: 0 } })),
    here: (id, bar) => {
      const d = deg(id);
      if (bar === 0 || bar === last) return d === 0 ? 0 : 99;
      if (bar === last - 1) return lead.includes(d) ? lead.indexOf(d) * 0.4 : 99;
      if (bar === climax) return d === 0 ? 1.5 : use[d];
      return use[d] + (d === 0 ? 0.3 : 0);
    },
    move: (a, b) => { const d = Math.abs(deg(a) - deg(b)); return d === 0 ? 1.4 : [0, 0.2, 0.4, 0.3, 0.3, 0.4, 0.2][d]; },
  };
}

/** The best road through the bars, by the costs and a little chance. */
function road(h: Harmony, bars: number, roleAt: (bar: number) => Role, roll: () => number): Chord[] {
  const n = h.options.length;
  type Path = { cost: number; ids: number[] };
  let paths: Path[] = [{ cost: 0, ids: [] }];
  for (let bar = 0; bar < bars; bar++) {
    const luck = h.options.map(() => roll() * 2.2);
    const next: Path[] = [];
    for (const p of paths) {
      for (let i = 0; i < n; i++) {
        const own = h.here(h.options[i].id, bar, roleAt(bar));
        const move = bar ? h.move(h.options[p.ids[bar - 1]].id, h.options[i].id) : 0;
        if (own + move > 50) continue;
        // there and straight back again is standing still
        const circling = bar > 1 && p.ids[bar - 2] === i ? 0.6 + (bar > 3 && p.ids[bar - 4] === i ? 1.2 : 0) : 0;
        next.push({ cost: p.cost + own + move + luck[i] + circling, ids: [...p.ids, i] });
      }
    }
    paths = next.sort((a, b) => a.cost - b.cost).slice(0, 60);
  }
  return paths[0].ids.map((i) => h.options[i].chord);
}

/* ---------------- chromatic ---------------- */

/** Home, then away along its axis: the far pole at the climax, the other branch on the way back. */
function axis(home: Home, phrases: Phrase[], climax: number, bars: number, roll: () => number): Chord[] {
  const t = pcOf(home.tonic);
  const flats = home.tonic.alter < 0 || [0, 5].includes(t);
  const [out, back] = roll() < 0.5 ? [3, 9] : [9, 3];
  const chord = (root: number, plain: boolean): Chord => {
    const c = (x: number): Class => { const { letter, alter } = spellMidi(60 + mod12(root + x), flats); return { letter, alter }; };
    return { label: nameOf(c(0)), tones: plain ? [c(0), c(4), c(7)] : [c(0), c(4), c(7), c(3)], bass: 0, mild: [mod12(root + 10), mod12(root + 2)] };
  };
  // two steps of the axis lead from phrase to phrase, and the dominant axis stands between them
  const poles = phrases.map((p, i) => (p.from >= climax ? (p.from === climax ? 6 : p.role === "close" ? 0 : back) : i === 0 ? 0 : p.role === "answer" ? 6 : out));
  return Array.from({ length: bars }, (_, bar) => {
    const i = phrases.findIndex((p) => bar >= p.from && bar < p.from + p.bars);
    const p = phrases[i];
    const pole = t + poles[i];
    if (bar === bars - 1) return chord(t, true);
    if (bar === climax) return chord(t + 6, false);
    const k = bar - p.from;
    const left = p.from + p.bars - 1 - bar - (p.role === "close" ? 1 : 0);
    // the last bar of a phrase, and every other bar of a long one, leaves the pole
    if (left === 0 && p.bars > 1) return chord(t + 7 + [0, 3, 6, 9][Math.floor(roll() * 4)], false);
    // on the pole, away to another function, on the far pole, and away again
    if (k % 2) return chord(pole + (roll() < 0.5 ? 7 : 5) + (roll() < 0.3 ? 6 : 0), false);
    return chord(pole + (k % 4 ? 6 : 0), k === 0 && p.role !== "grow");
  });
}

export function harmonyOf(home: Home, phrases: Phrase[], climax: number, seed: number, follow = true): Chord[] {
  const end = phrases[phrases.length - 1];
  const bars = end.from + end.bars;
  const roll = dice(seed + 17);
  const language = languageOf(home.scale);
  if (bars === BLUES) return bluesOf(home, follow, roll);
  if (language === "chromatic") return axis(home, phrases, climax, bars, roll);
  const roleAt = (bar: number) => phrases.find((p) => bar >= p.from && bar < p.from + p.bars)!.role;
  if (home.scale === "pentatonic") return road(tonal(homeOf("major", home.sharps), climax, bars - 1, phrases), bars, roleAt, roll);
  if (language === "jazz") return road(inScale(home, climax, bars - 1), bars, roleAt, roll);
  return road(language === "tonal" ? tonal(home, climax, bars - 1, phrases) : modal(home, climax, bars - 1), bars, roleAt, roll);
}

/** The note as it sounds over a chord: a raised leading tone is raised in the melody as well. */
export const signIn = (c: Chord, letter: number): number | null => c.tones.find((t) => t.letter === letter)?.alter ?? null;
