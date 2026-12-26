/** Four ways to play the same chords: blocks, and three figures that composers make of them. */

import type { SeqEvent } from "../../engine/audio";
import { Hands, Step } from "./engine";

export type Feel = "block" | "prelude" | "alberti" | "waltz";
export const FEELS: { id: Feel; name: string }[] = [
  { id: "block", name: "אקורדים" },
  { id: "prelude", name: "כמו פרלוד" },
  { id: "alberti", name: "בס אלברטי" },
  { id: "waltz", name: "ואלס" },
];
export const PACE: Record<Feel, number> = { block: 84, prelude: 76, alberti: 104, waltz: 132 };

/** The dominant and what is late lean forward, the tonic lets go. */
export const loudOf = (steps: Step[]): number[] => steps.map((s) => (s.spec.resolvePc !== null || s.spec.kind === "cad64" || s.held ? 1 : s.spec.degree === 1 ? 0 : 0.5));

/** `loud` 1 is where the line leans: chords that want to go on are a little stronger than those that rest. */
export function perform(all: Hands[], feel: Feel, loud: number[] = []): SeqEvent[] {
  const out: SeqEvent[] = [];
  let t = 0;
  all.forEach(({ b, r }, idx) => {
    const v = 0.62 + 0.16 * (loud[idx] ?? 0.5);
    const last = idx === all.length - 1;
    const right = [...new Set(r)];
    const [x, y, z] = right.length === 3 ? right : [right[0], right[right.length - 1], right[right.length - 1]];
    const hit = (midi: number | number[], at: number, dur: number, k = 1, mark = false) => out.push({ midi, time: t + at, dur, vel: v * k, ...(mark ? { idx } : {}) });
    if (last || feel === "block") {
      const dur = last ? 4 : 2;
      hit(b, 0, dur, 1, true);
      right.forEach((m, i) => hit(m, 0, dur, i === right.length - 1 ? 0.95 : 0.6));
      t += last ? 4 : 2;
    } else if (feel === "prelude") {
      hit(b, 0, 2, 1, true);
      [x, y, z, x, y, z].forEach((m, i) => hit(m, 0.5 + i * 0.25, i < 1 ? 1.4 : 0.35, 0.66));
      t += 2;
    } else if (feel === "alberti") {
      hit(b, 0, 2, 0.9, true);
      [x, z, y, z].forEach((m, i) => hit(m, i * 0.5, 0.55, i ? 0.6 : 0.72));
      t += 2;
    } else {
      hit(b, 0, 1.2, 1, true);
      for (const beat of [1, 2]) hit(right, beat, 0.6, 0.85);
      t += 3;
    }
  });
  return out;
}
