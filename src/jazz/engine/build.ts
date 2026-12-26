/** The music of the labs, made from symbols. Kept apart from the UI so that the tests can try every key. */

import type { Music } from "../../twentieth/engine/music";
import { midiOf } from "../../workbook/pitch";
import { bassOf, pile, text, toneOf, twoFiveOne } from "./voicings";


/** ii–V–I with the third and the seventh over the roots. */
export function guideMusic(home: number, form: number): Music {
  const syms = twoFiveOne(home);
  const order = (i: number) => ((i + form) % 2 ? "7 3" : "3 7");
  // the pair starts where the keyboard is comfortable, and from there every voice only stays or falls
  const first = pile(syms[0], order(0), form ? 57 : 58);
  const right = [first];
  for (const i of [1, 2]) right.push(order(i).split(" ").map((x, v) => toneOf(syms[i], x, midiOf(right[i - 1][v]) - 2)));
  return {
    meter: [4, 4],
    s: `h ${text(right[0])} ${text(right[1])} | w ${text(right[2])}`,
    b: `h ${bassOf(syms[0])} ${bassOf(syms[1])} | w ${bassOf(syms[2])}`,
    changes: `${syms[0]} ${syms[1]} | ${syms[2]}`,
    bpm: 76,
  };
}

/** The symbol of a chord with these colours over its third and seventh; null when one of them does not belong. */
export function colourSymbol(root: string, base: "maj7" | "m7" | "7", colours: string[]): string | null {
  const has = (x: string) => colours.includes(x);
  if (base === "maj7") return has("11") ? null : root + (has("♯11") ? "maj7#11" : has("13") ? "maj13" : has("9") ? "maj9" : "maj7");
  if (base === "m7") return root + (has("11") ? "m11" : has("9") && !has("13") ? "m9" : "m7");
  if (has("11")) return null;
  const sharp = has("♯11");
  if (has("♭13")) return root + (has("♭9") || has("♯9") ? "7alt" : sharp ? (has("9") ? "7#5" : "7alt") : "7b13");
  if (has("♭9")) return root + (has("13") ? "13b9" : "7b9");
  if (has("♯9")) return `${root}7#9`;
  return root + (sharp ? (has("13") ? "13#11" : "7#11") : has("13") ? "13" : has("9") ? "9" : "7");
}

/** ii–V–I in the left hand alone, without roots: form 0 has the third at the bottom of the first chord, form 1 the seventh. */
export function rootlessMusic(home: number, form: number, minor: boolean, bass: boolean): { music: Music; low: number; high: number } {
  const syms = twoFiveOne(home, minor);
  const names = minor
    ? [["3 5 7 1", "7 ♭9 3 ♭13", "3 5 6 9"], ["7 1 3 5", "3 ♭13 7 ♭9", "6 9 3 5"]][form]
    : [["3 5 7 9", "7 9 3 13", "3 5 7 9"], ["7 9 3 5", "3 13 7 9", "7 9 3 5"]][form];
  // the bottom of the first chord stands as near as it can to the F under middle C
  const start = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6].map((d) => 53 + d).find((x) => midiOf(pile(syms[0], names[0], x)[0]) === x)!;
  const hands = [pile(syms[0], names[0], start)];
  for (const i of [1, 2]) hands.push(pile(syms[i], names[i], midiOf(hands[i - 1][0]) - 3));
  const all = hands.flat().map(midiOf);
  const line = `h ${text(hands[0])} ${text(hands[1])} | w ${text(hands[2])}`;
  const roots = `h ${bassOf(syms[0], 33)} ${bassOf(syms[1], 33)} | w ${bassOf(syms[2], 33)}`;
  return {
    music: { meter: [4, 4], ...(bass ? { s: line, b: roots, clefs: ["bass", "bass"] as ["bass", "bass"] } : { b: line }), changes: `${syms[0]} ${syms[1]} | ${syms[2]}`, bpm: 76 },
    low: Math.min(...all),
    high: Math.max(...all),
  };
}

/** III7–VI7–II7–V7–I where every dominant may be changed for the one a tritone away. The right hand never knows. */
export function subMusic(swap: boolean[]): Music {
  const plain = ["E7", "A7", "D7", "G7"];
  const other = ["Bb7", "Eb7", "Ab7", "Db7"];
  const syms = plain.map((x, i) => (swap[i] ? other[i] : x));
  const low = syms.map((x) => bassOf(x, 37));
  return {
    meter: [4, 4],
    s: "h G#4+D5 G4+C#5 | F#4+C5 F4+B4 | w E4+B4",
    b: `h ${low[0]} ${low[1]} | ${low[2]} ${low[3]} | w C3`,
    changes: `${syms[0]} ${syms[1]} | ${syms[2]} ${syms[3]} | Cmaj7`,
    bpm: 80,
  };
}
