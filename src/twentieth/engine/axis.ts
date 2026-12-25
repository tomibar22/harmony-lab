/** Three functions for twelve notes: going round the circle of fifths, tonic, dominant and
 *  subdominant come again and again, so every function owns four notes a minor third apart. */

import { mod12 } from "./sonority";

export type Fn = "T" | "D" | "S";
export const FNS: Fn[] = ["T", "D", "S"];
export const FN_HE: Record<Fn, string> = { T: "טוניקה", D: "דומיננטה", S: "סובדומיננטה" };

/** What a note is when `tonic` is the home. */
export const fnOf = (pc: number, tonic: number): Fn => FNS[mod12(pc - tonic) % 3];
/** Pole and counterpole, then the branch across them. */
export const axisOf = (fn: Fn, tonic: number): number[] => [0, 6, 3, 9].map((x) => mod12(tonic + { T: 0, D: 7, S: 5 }[fn] + x));

/** How one note stands to another: the same pole, the far one, a branch, or another axis altogether. */
export type Tie = "same" | "counter" | "branch" | "other";
export const tieOf = (a: number, b: number): Tie => {
  const d = mod12(b - a);
  return d === 0 ? "same" : d === 6 ? "counter" : d % 3 === 0 ? "branch" : "other";
};
export const TIE_HE: Record<Tie, string> = { same: "אותו קוטב", counter: "קוטב נגדי", branch: "ענף שני", other: "ציר אחר" };
