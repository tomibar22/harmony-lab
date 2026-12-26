/** The music of the labs, made from symbols. Kept apart from the UI so that the tests can try every key. */

import type { Music } from "../../twentieth/engine/music";
import { spell, scalePcs } from "../../twentieth/engine/scales";
import { misfit, readSymbol, rootPc, sortOf } from "../../twentieth/engine/symbols";
import { note } from "../../workbook/notes";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { KEYS, bassOf, pile, simple, text, toneOf, twoFiveOne } from "./voicings";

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

/* ---------- a chord and its scale ---------- */

export type Place = "chord" | "scale" | "care" | "out";
/** What a note is to a chord: part of it, a colour, a note that rubs against it, or a stranger. */
export function placeOf(sym: string, midi: number): Place {
  const s = readSymbol(sym);
  const { must, may, scale } = sortOf(s);
  const x = (midi - rootPc(s) + 120) % 12;
  const own = new Set([...must, 0, ...may.filter((k) => k === 7)]);
  if (own.has(x)) return "chord";
  if (!scalePcs(s.root, scale).includes((x + rootPc(s)) % 12)) return "out";
  return own.has((x + 11) % 12) ? "care" : "scale";
}

/* ---------- one voicing over the basses of a melodic minor ---------- */

/** The bass, by its degree in the scale, and the symbol that the same four notes then get. */
export const MINOR_BASSES: { degree: number; sort: string; he: string }[] = [
  { degree: 1, sort: "m6", he: "מינור עם סקסטה. זה הבית של הסולם" },
  { degree: 2, sort: "susb9", he: "sus עם ♭9" },
  { degree: 3, sort: "maj7#11", he: "אקורד לידי. הסולם מגביה לו גם את הקווינטה" },
  { degree: 4, sort: "13", he: "לידי דומיננטי: דומיננטה עם 13, והסולם מוסיף לה ♯11" },
  { degree: 6, sort: "m7b5", he: "חצי מוקטן. הטרצה לא מנוגנת, אבל ♭5 ו־7 כאן" },
  { degree: 7, sort: "7alt", he: "alt. כל הצלילים המשונים בבת אחת" },
];
export function minorVoicing(tonic: number, k: number): { music: Music; sym: string; bass: number } {
  const scale = spell(`${KEYS[tonic]}4`, "melodicMinor");
  const at = (d: number, low: number): SpelledPitch => {
    const p = simple(scale[d - 1]);
    return { ...p, octave: p.octave + Math.ceil((low - midiOf(p)) / 12) };
  };
  // the sixth, the ninth, the third and the fifth of the minor chord, from the bottom up
  const right: SpelledPitch[] = [];
  let low = 57;
  for (const d of [6, 2, 3, 5]) {
    right.push(at(d, low));
    low = midiOf(right[right.length - 1]) + 1;
  }
  const b = at(MINOR_BASSES[k].degree, 36);
  const sym = `${"CDEFGAB"[b.letter]}${b.alter > 0 ? "#" : b.alter < 0 ? "b" : ""}${MINOR_BASSES[k].sort}`;
  return { music: { s: `w ${text(right)}`, b: `w ${text([b])}`, changes: sym, bpm: 60 }, sym, bass: midiOf(b) % 12 };
}

/* ---------- a voicing that climbs in minor thirds ---------- */

const up = (p: SpelledPitch, semis: number, letters: number): SpelledPitch => {
  const n = p.letter + letters;
  const q = { letter: ((n % 7) + 7) % 7, alter: 0, octave: p.octave + Math.floor(n / 7) };
  return simple({ ...q, alter: midiOf(p) + semis - midiOf(q) });
};
export const FOUR_ROOTS = ["G", "Bb", "Db", "E"];
const CLIMB = ["Ab3", "B3", "E4", "F4"].map(note);
/** The same shape four times, always inside one diminished scale; the bass may be any of four. */
export function thirdsMusic(root: number): Music {
  const chords = [0, 1, 2, 3].map((k) => text(CLIMB.map((p) => up(p, 3 * k, 2 * k))));
  const sym = `${FOUR_ROOTS[root]}7b9`;
  const b = bassOf(sym, 36);
  return { meter: [4, 4], s: `h ${chords[0]} ${chords[1]} | ${chords[2]} ${chords[3]}`, b: `w ${b} | ${b}`, changes: `${sym} | .`, bpm: 80 };
}

/* ---------- a triad over a dominant ---------- */

const DEGREE = ["I", "♭II", "II", "♭III", "III", "IV", "♯IV", "V", "♭VI", "VI", "♭VII", "VII"];
const TOP: [number, string][] = [[0, "1"], [1, "♭9"], [2, "9"], [3, "♯9"], [4, "3"], [5, "11"], [6, "♯11"], [7, "5"], [8, "♭13"], [9, "13"], [10, "7"], [11, "maj7"]];
export type Upper = { music: Music; name: string; members: string[]; sym: string | null };
/** A triad in the right hand over the tritone of C7: what it adds, and the symbol that says so. */
export function upperOver(up12: number, minor: boolean): Upper {
  const adds = [0, minor ? 3 : 4, 7].map((x) => (x + up12) % 12);
  const members = adds.map((x) => TOP[x][1]);
  const root = ["C", "Db", "D", "Eb", "E", "F", minor ? "F#" : "Gb", "G", "Ab", "A", "Bb", "B"][up12];
  const orders = ["1 3 5", "3 5 1", "5 1 3"].map((o) => pile(`${root}${minor ? "m" : ""}`, o, 62));
  const right = orders.sort((a, b) => midiOf(a[0]) - midiOf(b[0]))[0];
  const all = [0, 4, 10, ...adds];
  const bad = adds.includes(5) || adds.includes(11);
  const sym = bad ? null : (["13#11", "13b9", "7alt", "7#9", "7b9", "13", "9", "7"].map((x) => `C${x}`).find((x) => misfit(readSymbol(x), [48, ...all.map((a) => 60 + a)]) === null) ?? null);
  return { music: { s: `w ${text(right)}`, t: "w E3+Bb3", b: "w C2", ...(sym && { changes: sym }), bpm: 60 }, name: minor ? DEGREE[up12].toLowerCase() : DEGREE[up12], members, sym };
}

/* ---------- one shape in parallel motion ---------- */

export const SHAPES: { he: string; notes: string }[] = [
  { he: "שלוש קוורטות וטרצה", notes: "E3 A3 D4 G4 B4" },
  { he: "שתי קוורטות", notes: "E4 A4 D5" },
  { he: "קוורטה וטון", notes: "D4 G4 A4" },
];
export const WAYS = ["בתוך הסולם", "בחצאי טונים", "בטרצות קטנות"];
/** Five chords of one shape over a D that stays: along the dorian scale, or exactly parallel. */
export function planeMusic(shape: number, way: number): Music {
  const start = SHAPES[shape].notes.split(" ").map(note);
  const white = (p: SpelledPitch, k: number): SpelledPitch => { const n = p.letter + k; return { letter: n % 7, alter: 0, octave: p.octave + Math.floor(n / 7) }; };
  const chords = [0, 1, 2, 1, 0].map((k) => start.map((p) => (way === 0 ? white(p, k) : up(p, way === 1 ? k : 3 * k, way === 1 ? k : 2 * k))));
  const low = shape === 0;
  const split = (c: SpelledPitch[]) => [c.filter((_, i) => !low || i > 1), low ? c.slice(0, 2) : []];
  const line = (i: 0 | 1) => { const x = chords.map((c) => text(split(c)[i])); return `q ${x[0]} ${x[1]} ${x[2]} ${x[3]} | w ${x[4]}`; };
  return { meter: [4, 4], s: line(0), ...(low && { t: line(1) }), b: "w D2 | D2", bpm: 84 };
}
