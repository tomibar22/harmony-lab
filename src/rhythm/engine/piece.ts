/** A small waltz written for the last unit, and the map of its clashes. The map is held
 *  against the notes by a test. No UI here. */

import type { Music } from "../../twentieth/engine/music";
import type { Beat } from "./line";

export type Kind = "agree" | "shift" | "group";
export const KIND_HE: Record<Kind, string> = { agree: "הסכמה", shift: "הזזה", group: "קיבוץ" };
/** a layer that is heard: a stroke every so many beats, from the beat `from` of the part to its beat `to` */
export type LayerOf = { hand: "s" | "b"; every: number; from: number; to: number };
export type Part = { he: string; bars: [number, number]; kind: Kind[]; s: string; b: string; say: string; pull: number[]; layers: LayerOf[]; beat: Beat };

const AM = "q A2 E3+C4 E3+C4";
export const PARTS: Part[] = [
  {
    he: "פתיחה", bars: [0, 4], kind: ["agree", "agree", "agree", "agree"], pull: [0, 0, 0, 0],
    s: "q E5 C5 A4 | h F5 q D5 | q B4 G#4 B4 | h. A4", b: `${AM} | D3 F3+A3 F3+A3 | E3 G#3+B3 G#3+B3 | A2 E3+C4 E3+C4`,
    say: "*הסכמה.* שמאל ואלס, ימין מתחילה כל תיבה על ״אחת״. ככה האוזן לומדת מה הבית.",
    layers: [{ hand: "b", every: 3, from: 0, to: 12 }, { hand: "s", every: 3, from: 0, to: 12 }],
    beat: { play: ["x x x | x . x | x x x | x . .", "x . . | x . . | x . . | x . ."], bar: 3, bpm: 126 },
  },
  {
    he: "הזזה", bars: [4, 8], kind: ["shift", "shift", "shift", "shift"], pull: [1, 1, 1, 1],
    s: "q - h E5~ | q E5 h F5~ | q F5 h D5~ | q D5 h B4", b: `${AM} | F2 C3+A3 C3+A3 | D3 F3+A3 F3+A3 | E3 G#3+B3 G#3+B3`,
    say: "*הזזה.* ימין עדיין בשלוש, ומתחילה תמיד על 2. הקשתות מחזיקות אותה מעל קו התיבה.",
    layers: [{ hand: "b", every: 3, from: 0, to: 12 }, { hand: "s", every: 3, from: 1, to: 12 }],
    beat: { play: [". x . | . x . | . x . | . x .", "x . . | x . . | x . . | x . ."], bar: 3, bpm: 126 },
  },
  {
    he: "קיבוץ", bars: [8, 12], kind: ["group", "group", "group", "group"], pull: [2, 2, 2, 2],
    s: "q G5 E5 G5 | D5 G5 D5 | A5 E5 A5 | E5 G#5 E5", b: `q C3 E3+G3 E3+G3 | G2 D3+B3 D3+B3 | ${AM} | E3 G#3+B3 G#3+B3`,
    say: "*קיבוץ.* ימין מתנדנדת בזוגות, גבוה־נמוך, ושמאל לא מוותרת על השלוש. הן נפגשות פעם בשתי תיבות.",
    layers: [{ hand: "b", every: 3, from: 0, to: 12 }, { hand: "s", every: 2, from: 0, to: 12 }],
    beat: { play: ["x . x | . x . | x . x | . x .", "x . . | x . . | x . . | x . ."], bar: 3, bpm: 126 },
  },
  {
    he: "קדנצה", bars: [12, 16], kind: ["group", "group", "agree", "agree"], pull: [3, 3, 0, 0],
    s: "h F5 q E5~ | E5 h B4 | q A4 C5 B4 | h. A4", b: `h D3+A3 q E3+C4~ | E3+C4 h E3+G#3 | ${AM} | h. A2+E3+C4`,
    say: "*שיא ופתרון.* בתיבות 13 ו־14 גם שמאל עוברת לזוגות. אין יותר מי שיחזיק את השלוש. ואז תיבה 15, והוואלס חוזר הביתה.",
    layers: [{ hand: "b", every: 2, from: 0, to: 6 }, { hand: "s", every: 2, from: 0, to: 6 }, { hand: "b", every: 3, from: 6, to: 12 }, { hand: "s", every: 3, from: 6, to: 12 }],
    beat: { play: ["x . x | . x . | x x x | x . .", "x . x | . x . | x . . | x . ."], bar: 3, bpm: 126 },
  },
];

export const musicOf = (p: Part): Music => ({ meter: [3, 4], s: p.s, b: p.b, bpm: 126, excerpt: true });
export const PIECE: Music = { meter: [3, 4], s: PARTS.map((p) => p.s).join(" | "), b: PARTS.map((p) => p.b).join(" | "), bpm: 126 };
/** the whole piece, in strokes alone */
export const PIECE_BEAT: Beat = { play: [0, 1].map((i) => PARTS.map((p) => p.beat.play[i]).join(" | ")) as [string, string], bar: 3, bpm: 126 };
