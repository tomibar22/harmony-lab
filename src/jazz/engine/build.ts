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
