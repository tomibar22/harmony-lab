/** How loud an instrument is, in each register and at each dynamic. One model for what is heard in the book
 *  and for what the workshop's meter says. The numbers are in dB against a section of violins at mf. No UI here. */

import { Instrument, inst } from "./instruments";

export const DYNAMICS = ["ppp", "pp", "p", "mp", "mf", "f", "ff", "fff"] as const;
export type Dynamic = (typeof DYNAMICS)[number];
export const MF = 4;
export const dynIndex = (d: string): number => Math.max(0, DYNAMICS.indexOf(d as Dynamic));

/** How each register stands against the instrument's middle, in dB, in the order of its registers. */
const TILT: Record<string, number[]> = {
  vn: [1, -1, 0, 2, 1], va: [1, -1, 0, 2], vc: [1, 0, 0, 2], cb: [-2, 0, -2],
  hp: [-2, 0, -2, -6], gtr: [0, 0, -2],
  picc: [-9, 0, 6], fl: [-9, -2, 4], afl: [-4, -2], ob: [1, 0, 1], eh: [0, 0, -3],
  cl: [0, -5, 1, 3], bcl: [0, -1], bn: [1, -2, 0],
  hn: [-4, 0, 4], tpt: [-6, 0, 3], tbn: [-4, 0, 0, 3], tba: [0, 0, -2],
  timp: [1, 0], mar: [-2, 0], pno: [1, 0, -2],
};

/** A section of strings is many players; one alone is weaker, and has less air around it. */
export const SOLO_STRING = -7;

/** The loudness of one part, in dB. */
export function loudness(i: Instrument | string, midi: number, dyn: number, x: { solo?: boolean; players?: number } = {}): number {
  const it = typeof i === "string" ? inst(i) : i;
  const r = it.registers.findIndex((g) => midi >= g.from && midi <= g.to);
  const tilt = TILT[it.id]?.[r < 0 ? (midi < it.safe[0] ? 0 : it.registers.length - 1) : r] ?? 0;
  const solo = x.solo && it.family === "strings" ? SOLO_STRING : 0;
  const players = x.players && x.players !== 1 ? 10 * Math.log10(x.players) * 0.6 : 0;
  return it.power + tilt + ((dyn - MF) * it.range) / 7 + solo + players;
}

/** Several sounds together, in dB. */
export const sum = (dbs: number[]) => (dbs.length ? 10 * Math.log10(dbs.reduce((a, d) => a + 10 ** (d / 10), 0)) : -Infinity);

/** How bright a sound is at a dynamic: the cut-off of its filter, in Hz. Brass opens the most. */
export function brightness(i: Instrument, dyn: number): number {
  const [lo, hi] = i.family === "brass" ? [1400, 14000] : i.family === "winds" ? [2600, 12000] : [2800, 15000];
  return lo * (hi / lo) ** (dyn / 7);
}

/** Whether a line is heard over what sounds with it: its loudness against the rest in the same octave or two,
 *  and a little help when its colour is not that of what is around it. Positive is heard. */
export function standsOut(line: { inst: string; midi: number; dyn: number; solo?: boolean }[], rest: { inst: string; midi: number; dyn: number; solo?: boolean }[]): number {
  const me = sum(line.map((n) => loudness(n.inst, n.midi, n.dyn, n)));
  const top = Math.max(...line.map((n) => n.midi));
  const bottom = Math.min(...line.map((n) => n.midi));
  // what masks most is what sounds near and below
  const near = rest.filter((n) => n.midi >= bottom - 19 && n.midi <= top + 7);
  if (!near.length) return 12;
  // what sounds above a line hides it less, and what sounds well below it less still
  const them = sum(near.map((n) => loudness(n.inst, n.midi, n.dyn, n) - (n.midi > top ? 6 : n.midi < bottom - 7 ? 4 : 0)));
  // a line in several octaves is heard as one strong line
  const octaves = new Set(line.map((n) => Math.floor(n.midi / 12))).size;
  const families = new Set(line.map((n) => inst(n.inst).family));
  const other = near.filter((n) => !families.has(inst(n.inst).family)).length / near.length;
  return me - them + 3 * other + (top > Math.max(...near.map((n) => n.midi)) ? 3 : 0) + 2 * (octaves - 1);
}
