/** Four close voices opened wide: which of them goes down an octave. No UI here. */

import type { Music } from "../../twentieth/engine/music";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { bassOf, pile, text, twoFiveOne } from "./voicings";
import { note } from "../../workbook/notes";

export type Open = "close" | "drop2" | "drop3" | "drop24";
/** counted from the top */
export const DROPS: Record<Open, number[]> = { close: [], drop2: [2], drop3: [3], drop24: [2, 4] };
export function openUp(voices: SpelledPitch[], how: Open): SpelledPitch[] {
  const n = voices.length;
  return voices.map((p, i) => (DROPS[how].includes(n - i) ? { ...p, octave: p.octave - 1 } : p)).sort((a, b) => midiOf(a) - midiOf(b));
}

/** ii–V–I with a root under four voices that move as little as they can. */
export function spreadMusic(home: number, minor: boolean, how: Open): { music: Music; chords: SpelledPitch[][] } {
  const syms = twoFiveOne(home, minor);
  const names = minor
    ? [["3 5 7 1", "7 ♭9 3 ♭13", "3 5 6 9"], ["7 1 3 5", "3 ♭13 7 ♭9", "6 9 3 5"]]
    : [["3 5 7 9", "7 9 3 13", "3 5 7 9"], ["7 9 3 5", "3 13 7 9", "7 9 3 5"]];
  // of the two forms, the one whose first chord stands nearer to the E over middle C
  const starts = names.map((f) => [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6].map((d) => 64 + d).find((x) => midiOf(pile(syms[0], f[0], x)[0]) === x)!);
  const form = Math.abs(starts[0] - 64) <= Math.abs(starts[1] - 64) ? 0 : 1;
  const close = [pile(syms[0], names[form][0], starts[form])];
  for (const i of [1, 2]) close.push(pile(syms[i], names[form][i], midiOf(close[i - 1][0]) - 3));
  const hands = close.map((c, i) => {
    const up = openUp(c, how);
    const root = note(bassOf(syms[i], 40));
    // the root keeps clear of the voice above it, and goes under it by an octave if it has to
    const under = midiOf(up[0]) - midiOf(root) < 7 ? { ...root, octave: root.octave - 1 } : root;
    // what went down belongs to the left hand
    const went = DROPS[how].length;
    return { chord: [under, ...up], lo: [under, ...up.slice(0, went)], hi: up.slice(went) };
  });
  const line = (x: SpelledPitch[][]) => `h ${text(x[0])} ${text(x[1])} | w ${text(x[2])}`;
  return { music: { meter: [4, 4], s: line(hands.map((h) => h.hi)), b: line(hands.map((h) => h.lo)), changes: `${syms[0]} ${syms[1]} | ${syms[2]}`, bpm: 69 }, chords: hands.map((h) => h.chord) };
}
