/** What the styles like and allow. The numbers are prices: the search looks for the cheapest line. */

import { Style } from "./score";

export type Manner = {
  /** price of leaps, 1 as in the book */
  leaps: number;
  /** price of a poor chain of chords */
  harmony: number;
  /** price of long chains of parallel thirds and sixths */
  chains: number;
  /** what a suspension is worth */
  suspension: number;
  /** passing notes a whole beat long, on the weak beats */
  slowPassing: boolean;
  /** a seventh or a diminished fifth over the bass that comes in freely and goes down by step; null = never */
  seventh: number | null;
  /** a dissonance struck on the beat, resolved by step */
  appoggiatura: number | null;
  /** semitones between two notes of the scale */
  chromatic: number | null;
  /** price of the raised seventh in minor away from the last cadence; null = only there */
  raised: number | null;
  /** major sixths, and sixths downwards */
  sixths: boolean;
  /** direct motion into a perfect interval is an error between the outer voices */
  direct: boolean;
};

export const MANNERS: Record<Style, Manner> = {
  book: { leaps: 1, harmony: 0.25, chains: 1, suspension: 0.5, slowPassing: false, seventh: null, appoggiatura: null, chromatic: null, raised: null, sixths: false, direct: true },
  renaissance: { leaps: 1.35, harmony: 0.2, chains: 1, suspension: 1.1, slowPassing: true, seventh: null, appoggiatura: null, chromatic: null, raised: 1.2, sixths: false, direct: true },
  baroque: { leaps: 0.75, harmony: 1, chains: 0.8, suspension: 0.9, slowPassing: true, seventh: 1.6, appoggiatura: null, chromatic: null, raised: 0.1, sixths: true, direct: true },
  classical: { leaps: 0.7, harmony: 1.3, chains: 0.3, suspension: 0.3, slowPassing: true, seventh: 0.9, appoggiatura: 2.4, chromatic: null, raised: 0, sixths: true, direct: false },
  romantic: { leaps: 0.8, harmony: 0.9, chains: 0.5, suspension: 0.7, slowPassing: true, seventh: 0.6, appoggiatura: 1.3, chromatic: 0.1, raised: 0, sixths: true, direct: false },
  // the twentieth century has an engine of its own (modern.ts); here only what is common to all
  modern: { leaps: 0.6, harmony: 0, chains: 1, suspension: 0, slowPassing: true, seventh: 0, appoggiatura: 0, chromatic: 0, raised: 0, sixths: true, direct: false },
};
