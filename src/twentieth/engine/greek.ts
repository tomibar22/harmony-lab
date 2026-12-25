/** The major-minor chord and its family. Eight notes are laid in two layers over one root:
 *  C sharp, E, G, B flat below and C, E flat, F sharp, A above. Five neighbours of that row make
 *  each of the four small chords, and the whole row is the big one. */

import { mod12, pcsOf } from "./sonority";

export type Greek = "α" | "β" | "γ" | "δ" | "ε";
/** Semitones above the root, from the bottom of the lower layer to the top of the upper one. */
export const ROW = [1, 4, 7, 10, 12, 15, 18, 21];
const FROM: Record<Exclude<Greek, "α">, number> = { β: 0, γ: 1, δ: 2, ε: 3 };
export const GREEK_HE: Record<Greek, string> = { α: "אלפא", β: "בטא", γ: "גמא", δ: "דלתא", ε: "אפסילון" };

/** The notes of a chord of the family above a root, low to high. */
export const greekNotes = (g: Greek): number[] => (g === "α" ? ROW : ROW.slice(FROM[g], FROM[g] + 5));

/** Which chord of the family this is, and over what root. The minor seventh may be missing, except in ε. */
export function greekOf(midis: number[]): { root: number; g: Greek } | null {
  const pcs = pcsOf(midis);
  for (const root of pcs) {
    const have = pcs.map((p) => mod12(p - root)).sort((a, b) => a - b).join();
    for (const g of ["γ", "β", "δ", "ε", "α"] as Greek[]) {
      const full = greekNotes(g).map(mod12).sort((a, b) => a - b);
      if (have === full.join() || (g !== "ε" && g !== "α" && have === full.filter((x) => x !== 10).join())) return { root, g };
    }
  }
  return null;
}

/** The chord of the overtones: a dominant ninth chord with a raised fourth, or most of it. */
export function acousticOf(midis: number[]): number | null {
  const pcs = pcsOf(midis);
  const bass = mod12(Math.min(...midis));
  return [bass, ...pcs].find((r) => {
    const s = pcs.map((p) => mod12(p - r));
    return [0, 4, 6, 10].every((x) => s.includes(x)) && s.some((x) => x === 7 || x === 9) && s.every((x) => [0, 2, 4, 6, 7, 9, 10].includes(x));
  }) ?? null;
}

/** The building blocks of the chromatic world, in semitones. */
export const CELLS = [2, 3, 5, 8, 13];
/** The distance between every two neighbours of a chord, from the bottom. */
export const stepsOf = (midis: number[]) => {
  const m = [...new Set(midis)].sort((a, b) => a - b);
  return m.slice(1).map((x, i) => x - m[i]);
};
