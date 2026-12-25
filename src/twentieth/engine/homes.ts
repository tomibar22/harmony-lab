/** Chords that live in more than one key. No UI here. */

import type { Q } from "./chords";
import { mod12 } from "./sonority";

const DEGREES: [number, Q][] = [[0, "M"], [2, "m"], [4, "m"], [5, "M"], [7, "M"], [9, "m"]];
export type Common = { root: number; q: Q; /** its degree in each key */ from: number; to: number };

/** The major and minor triads that two major keys share. */
export function commonTriads(from: number, to: number): Common[] {
  const of = (tonic: number) => DEGREES.map(([s, q], i) => ({ root: mod12(tonic + s), q, degree: i + 1 }));
  const there = of(to);
  return of(from).flatMap((x) => there.filter((y) => y.root === x.root && y.q === x.q).map((y) => ({ root: x.root, q: x.q, from: x.degree, to: y.degree })));
}
