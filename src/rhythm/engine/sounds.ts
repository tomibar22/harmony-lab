/** What is heard in a stretch of time when a groove goes round. No sound is made here,
 *  so that a test can listen too. */

import { Beat, Role, Sign, barOf, countOf, layersOf } from "./line";

export type Sound = {
  /** in beats from the first downbeat; the count is before it */
  t: number;
  voice: "high" | "low" | "wood" | "foot" | "tick" | "one";
  vel: number;
};
export type Spec = {
  beat: Beat;
  /** the layers that sound; all of them, unless said */
  roles?: Role[];
  /** a bar is counted before the music */
  count?: boolean;
  /** bars, from 0, where everything falls silent */
  silent?: number[];
  /** the hands sound only in the first bars, and then leave the player on their own */
  lead?: number;
  /** the music ends after so many bars */
  bars?: number;
};

const VEL: Record<Exclude<Sign, ".">, number> = { x: 0.62, o: 0.66, X: 0.95, O: 0.98, g: 0.2, b: 0.62 };
const EPS = 1e-6;

/** Everything that begins in [from, to), in beats. */
export function soundsIn(spec: Spec, from: number, to: number): Sound[] {
  const { beat } = spec;
  const bar = barOf(beat);
  const layers = layersOf(beat);
  const length = layers[0].line.beats;
  const end = spec.bars === undefined ? Infinity : spec.bars * bar;
  const out: Sound[] = [];
  if (spec.count) for (const t of countOf(beat)) if (t - bar >= from - EPS && t - bar < to - EPS) out.push({ t: t - bar, voice: t ? "tick" : "one", vel: t ? 0.55 : 0.8 });
  for (let round = Math.floor(Math.max(0, from) / length); round * length < Math.min(to, end); round++)
    for (const { role, line } of layers) {
      if (spec.roles && !spec.roles.includes(role)) continue;
      for (const s of line.strokes) {
        const t = round * length + s.t;
        if (t < from - EPS || t >= to - EPS || t >= end - EPS || t < -EPS) continue;
        if (spec.silent?.includes(Math.floor(t / bar + EPS))) continue;
        if (spec.lead !== undefined && role !== "pulse" && role !== "time" && t >= spec.lead * bar - EPS) continue;
        const vel = VEL[s.sign];
        if (role === "pulse") out.push({ t, voice: "foot", vel: Math.abs(t % bar) < EPS ? 0.75 : 0.5 });
        else if (role === "time") out.push({ t, voice: "wood", vel: vel * 0.8 });
        else {
          const low = role === "left" || s.sign === "o" || s.sign === "O";
          if (role !== "left" && s.sign === "b") out.push({ t, voice: "low", vel });
          out.push({ t, voice: low ? "low" : "high", vel });
        }
      }
    }
  return out.sort((a, b) => a.t - b.t);
}

/** Moments at which something on the page may light up, within one round. */
export function momentsOf(beat: Beat): number[] {
  const all = layersOf(beat).flatMap(({ line }) => line.groups.flatMap((g) => g.cells.map((_, i) => g.t + (i * g.span) / g.cells.length)));
  return [...new Set(all.map((t) => Math.round(t * 1e6) / 1e6))].sort((a, b) => a - b);
}
