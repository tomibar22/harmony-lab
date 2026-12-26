/** A key of the piano has no name of its own. Here it gets the one that fits the place. */

import { SpelledPitch, diaOf, intervalBetween, midiOf } from "./pitch";

const FIFTHS = [0, 2, 4, -1, 1, 3, 5]; // C D E F G A B on the line of fifths
const WHITE = [0, 2, 4, 5, 7, 9, 11];
const placeOf = (p: { letter: number; alter: number }) => FIFTHS[p.letter] + 7 * p.alter;

/** Every way to write a key, double signs only when asked. */
export function spellings(midi: number, doubles = false): SpelledPitch[] {
  return (doubles ? [0, 1, -1, 2, -2] : [0, 1, -1]).flatMap((alter) => {
    const letter = WHITE.indexOf((((midi - alter) % 12) + 12) % 12);
    return letter < 0 ? [] : [{ letter, alter, octave: Math.floor((midi - alter) / 12) - 1 }];
  });
}

export type Place = {
  /** the signature by letters; left out where there is none and only the neighbours tell */
  alters?: number[];
  minor?: boolean;
  /** notes around, the nearest first */
  near?: SpelledPitch[];
  /** the sign that already holds on a line in this bar */
  inForce?: (dia: number) => number;
};

export function spellKey(midi: number, { alters, minor, near = [], inForce }: Place): SpelledPitch {
  const mean = near.length ? near.reduce((a, p) => a + placeOf(p), 0) / near.length : 2;
  // a chromatic note is written as the nearer relative of the key: raised degrees lead up, a few lead down
  const centre = alters ? alters.reduce((a, b) => a + b, 0) + (minor ? 3 : 2) : mean;
  const price = (p: SpelledPitch) => {
    let cost = Math.abs(placeOf(p) - centre);
    if (alters && inForce && p.alter !== alters[p.letter] && inForce(diaOf(p)) === p.alter) cost -= 3;
    const q = near[0];
    if (q && midiOf(q) !== midi) {
      const [low, high] = midiOf(q) < midi ? [q, p] : [p, q];
      const iv = intervalBetween(low, high);
      if (low.letter === high.letter && low.alter !== high.alter) cost += 0.75;
      else if (!iv || iv.quality === "aug" || iv.quality === "dim") cost += 1.5;
    } else if (q && q.letter !== p.letter) cost += 3;
    return cost;
  };
  return spellings(midi).sort((a, b) => price(a) - price(b))[0];
}

/** The other name of the same key: G♯ and A♭. */
export function otherName(p: SpelledPitch, doubles = false): SpelledPitch | null {
  const all = spellings(midiOf(p), doubles);
  const plain = all.filter((x) => Math.abs(x.alter) < 2);
  const list = plain.length > 1 && Math.abs(p.alter) < 2 ? plain : all;
  const at = list.findIndex((x) => x.letter === p.letter && x.alter === p.alter);
  const next = list[(at + 1) % list.length];
  return !next || (next.letter === p.letter && next.alter === p.alter) ? null : next;
}

/** Into the reach of a voice, by octaves: small keyboards have only two of them. */
export function reach(midi: number, [low, high]: [number, number]): number {
  const at = (m: number) => diaOf(spellings(m)[0]);
  let m = midi;
  while (at(m) > high) m -= 12;
  while (at(m) < low) m += 12;
  return m;
}
