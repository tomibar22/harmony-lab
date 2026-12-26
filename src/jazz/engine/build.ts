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
  // one place for every root, a chromatic scale that ends on this C: the bass can fall all the way by semitones
  const low = syms.map((x) => bassOf(x, 43));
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
/** A key of the piano under the name it has in a scale. */
const named = (midi: number, scale: SpelledPitch[]): SpelledPitch => {
  const p = simple(scale.find((x) => (midiOf(x) - midi) % 12 === 0)!);
  return { ...p, octave: p.octave + (midi - midiOf(p)) / 12 };
};
export const FOUR_ROOTS = ["G", "Bb", "Db", "E"];
const CLIMB = ["Ab3", "B3", "E4", "F4"].map(note);
/** The same shape four times, always inside one diminished scale; the bass may be any of four. */
export function thirdsMusic(root: number): Music {
  // the keys are the same over all four roots; their names come from the scale of the root
  const names = spell(`${FOUR_ROOTS[root]}4`, "octatonic");
  const chords = [0, 1, 2, 3].map((k) => text(CLIMB.map((p) => named(midiOf(p) + 3 * k, names))));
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

/* ---------- one diminished chord, four dominants ---------- */

/** A key of the piano as a member of a dominant chord. */
const pileName = (sym: string, midi: number): SpelledPitch => named(midi, ["1", "3", "5", "7"].map((x) => toneOf(sym, x, 60)));

export const DIMS = ["B", "C", "C#"];
/** A diminished chord, and the dominant that comes when one of its notes falls a semitone. */
export function dimMusic(dim: number, low: number): { music: Music; sym: string; names: string[] } {
  const shape = [["B3", "D4", "F4", "Ab4"], ["C4", "Eb4", "Gb4", "A4"], ["C#4", "E4", "G4", "Bb4"]][dim].map(note);
  const down = shape.map((p, i) => (i === low ? KEYS[(midiOf(p) - 1) % 12] : null));
  const root = down[low]!;
  // the three that stay are now 3, 5 and 7, and take the names of the new chord
  const moved = shape.map((p, i) => pileName(`${root}7`, midiOf(p) - (i === low ? 1 : 0)));
  // the root is the note that moved: the bass takes it too
  return {
    music: { meter: [4, 4], s: `h ${text(shape)} ${text(moved)}`, b: `h ${bassOf(`${DIMS[dim]}dim7`, 36)} ${bassOf(root, 36)}`, changes: `${DIMS[dim]}dim7 ${root}7`, bpm: 60 },
    sym: `${root}7`,
    names: shape.map((p) => KEYS[midiOf(p) % 12]),
  };
}

/* ---------- semitones that put the chord on the beat ---------- */

export type HalfScale = { sym: string; /** the degrees, from the top down */ names: string[]; /** where a semitone may be added: after which degree */ gaps: number[]; rest: string[] };
export const HALVES: HalfScale[] = [
  { sym: "G7", names: ["G", "F", "E", "D", "C", "B", "A"], gaps: [0, 5, 6], rest: ["1", "3", "5", "7"] },
  { sym: "C6", names: ["C", "B", "A", "G", "F", "E", "D"], gaps: [2], rest: ["1", "3", "5", "6"] },
];
const HALF_NAME: Record<string, string> = { G: "F#", B: "Bb", A: "Ab" };
/** A scale that goes down for a bar from any of its notes, with semitones added in the places that were chosen. */
export function halfMusic(which: number, from: number, adds: boolean[]): { music: Music; good: boolean[] } {
  const h = HALVES[which];
  const line: SpelledPitch[] = [];
  let ceiling = 82;
  const put = (name: string) => {
    const p = note(`${name}5`);
    while (midiOf(p) >= ceiling) p.octave -= 1;
    ceiling = midiOf(p);
    line.push(p);
  };
  for (let i = from; line.length < 9; i++) {
    const k = i % 7;
    put(h.names[k]);
    if (adds[h.gaps.indexOf(k)] && line.length < 9) put(HALF_NAME[h.names[k]]);
  }
  const t = line.map((p) => text([p]));
  const s = readSymbol(h.sym);
  const own = h.sym === "G7" ? [0, 4, 7, 10] : [0, 4, 7, 9];
  return {
    music: { meter: [4, 4], s: `e ${t.slice(0, 8).join(" ")} | w ${t[8]}`, b: which ? "w C3+E3+A3 | C3+E3+A3" : "w G2+F3+B3 | G2+F3+B3", changes: `${h.sym} | .`, bpm: 112, swing: true, click: true, count: true },
    good: line.map((p) => own.includes((midiOf(p) - rootPc(s) + 120) % 12)),
  };
}

/* ---------- the scale of the sixth and the diminished chord ---------- */

export const SIX_KEYS = [0, 3, 5, 7, 8, 10];
const sixScale = (tonic: number, minor: boolean) => spell(`${KEYS[tonic]}4`, minor ? "minorSixthDim" : "sixthDim").map(simple);
/** The step of the scale `k` places above its first note, in any octave. */
export function sixStep(tonic: number, minor: boolean, k: number): SpelledPitch {
  const n = ((k % 8) + 8) % 8;
  const p = sixScale(tonic, minor)[n];
  return { ...p, octave: p.octave + Math.floor(k / 8) };
}
/** Four voices, each two steps above the one under it: a sixth chord on every even step, a diminished one between. */
export const sixChord = (tonic: number, minor: boolean, k: number) => [0, 2, 4, 6].map((x) => sixStep(tonic, minor, k + x));
/** The chord on one step, or the whole way up; or two hands that move apart along the scale. */
export function sixMusic(tonic: number, minor: boolean, view: "step" | "up" | "apart", at = 0): Music {
  const shift = tonic > 5 ? -8 : 0;
  const c = (k: number) => text(sixChord(tonic, minor, k + shift));
  const bass = bassOf(KEYS[tonic], 36);
  const [six, dim] = [`${KEYS[tonic]}${minor ? "m6" : "6"}`, `${KEYS[(tonic + 11) % 12]}dim7`];
  const turns = `${six} ${dim} ${six} ${dim}`;
  const changes = `${turns} | ${turns} | ${six}`;
  if (view === "step") return { s: `w ${c(at)}`, changes: at % 2 ? dim : six, bpm: 60 };
  if (view === "up") return { meter: [4, 4], s: `q ${[0, 1, 2, 3].map(c).join(" ")} | ${[4, 5, 6, 7].map(c).join(" ")} | w ${c(8)}`, b: `w ${bass} | ${bass} | ${bass}`, changes, bpm: 92 };
  const one = (k: number) => text([sixStep(tonic, minor, k + shift)]);
  const [hi, lo] = [[8, 7, 6, 5, 4, 5, 6, 7, 8], [-8, -7, -6, -5, -4, -5, -6, -7, -8]];
  const row = (l: number[]) => `q ${l.slice(0, 4).map(one).join(" ")} | ${l.slice(4, 8).map(one).join(" ")} | w ${one(l[8])}`;
  return { meter: [4, 4], s: row(hi), b: row(lo), changes, bpm: 92 };
}

/* ---------- chords that move ---------- */

export const MOVERS: { sym: string; six: string; tonic: number; minor: boolean; /** the step the voicing starts on */ from: number }[] = [
  { sym: "Dm7", six: "F6", tonic: 5, minor: false, from: -4 },
  { sym: "Am7", six: "C6", tonic: 0, minor: false, from: 0 },
  { sym: "Am7b5", six: "Cm6", tonic: 0, minor: true, from: 0 },
  { sym: "G7alt", six: "Abm6", tonic: 8, minor: true, from: -6 },
];
/** One voicing that climbs the scale of its sixth chord and comes back. `borrow` holds one voice
 *  a step too high at every place, and lets it fall. */
export function moveMusic(which: number, borrow: number | null): Music {
  const m = MOVERS[which];
  const at = (k: number, lift = false) => text([0, 2, 4, 6].map((x, v) => sixStep(m.tonic, m.minor, m.from + k + x + (lift && v === borrow ? 1 : 0))));
  const b = bassOf(m.sym, 36);
  const steps = [0, 1, 2, 1, 0];
  const s = borrow === null
    ? `h ${at(0)} ${at(1)} | ${at(2)} ${at(1)} | w ${at(0)}`
    : `q ${[0, 1].map((i) => `${at(steps[i], true)} ${at(steps[i])}`).join(" ")} | ${[2, 3].map((i) => `${at(steps[i], true)} ${at(steps[i])}`).join(" ")} | h ${at(0, true)} ${at(0)}`;
  return { meter: [4, 4], s, b: `w ${b} | ${b} | ${b}`, bpm: 80 };
}

/* ---------- a melody that draws four voices after it ---------- */

export type Block = "melody" | "close" | "octave" | "drop2";
/** The four voices under a melody note: the sixth chord when the note belongs to it, the diminished one when it does not. */
export function blockChord(top: string, tonic: string, minor: boolean): SpelledPitch[] {
  const [p, t] = [note(top), KEYS.indexOf(tonic)];
  const k = Array.from({ length: 33 }, (_, i) => i - 16).find((i) => midiOf(sixStep(t, minor, i)) === midiOf(p));
  if (k === undefined) throw new Error(`${top} is not in the scale of ${tonic}6`);
  return [-6, -4, -2, 0].map((x) => sixStep(t, minor, k + x));
}
export type Phrase = { he: string; sig?: number; tune: string; /** a scale for every note */ homes: string[]; roots: string; changes: string };
export const PHRASES: Phrase[] = [
  { he: "על אקורד אחד", tune: "q G4 A4 B4 C5 | D5 B4 h C5", homes: ["C"], roots: "w C3 | C3", changes: "C6 | ." },
  { he: "ii–V–I", tune: "q A4 G4 A4 C5 | B4 A4 G4 F4 | w E4", homes: ["F", "F", "F", "F", "Dm", "Dm", "Dm", "Dm", "C"], roots: "w D3 | G2 | C3", changes: "Dm7 | G7 | C6" },
  { he: "במינור", sig: -3, tune: "q C5 B4 A4 G4 | F4 G4 h Eb4", homes: ["Cm"], roots: "w C3 | C3", changes: "Cm6 | ." },
];
export function blockMusic(which: number, how: Block): Music {
  const x = PHRASES[which];
  const parts: string[] = x.tune.split(/\s+/);
  let i = 0;
  const upper: string[] = [];
  const lower: string[] = [];
  for (const w of parts) {
    if (!/^[A-G]/.test(w)) { upper.push(w); lower.push(w); continue; }
    const home = x.homes[x.homes.length === 1 ? 0 : i++];
    const c = blockChord(w, home.replace("m", ""), home.endsWith("m"));
    const down = (p: SpelledPitch) => ({ ...p, octave: p.octave - 1 });
    if (how === "melody") upper.push(w);
    else if (how === "drop2") { upper.push(text([c[0], c[1], c[3]])); lower.push(text([down(c[2])])); }
    else { upper.push(text(c)); lower.push(text([down(c[3])])); }
  }
  const s = upper.join(" ");
  const under = how === "octave" || how === "drop2";
  return { meter: [4, 4], ...(x.sig && { sig: x.sig }), s, ...(under ? { t: lower.join(" ") } : {}), b: how === "melody" || how === "close" ? x.roots : x.roots.replace(/([A-G])(\d)/g, (_, n, o) => `${n}${n === "G" ? o : o - 1}`), changes: x.changes, bpm: 88 };
}
