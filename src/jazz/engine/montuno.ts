/** Salsa at the piano: a figure of two bars that faces the clave, and a bass that comes early. No UI here. */

import { Clave, Music } from "../../twentieth/engine/music";
import { noteText } from "../../workbook/notes";
import { bassOf, toneOf } from "./voicings";

/** Where the hands strike, in eighths over two bars. Only the side of two has a stroke on the beat. */
export const MONTUNO: Record<Clave, number[]> = { "2-3": [0, 2, 3, 5, 7, 9, 11, 13, 15], "3-2": [1, 3, 5, 7, 8, 10, 11, 13, 15] };
/** Where the bass strikes: after two, and on four. */
export const TUMBAO = [3, 6, 11, 14];

/** Half a bar: its chord, the note that sounds in octaves, and the two between them. */
export type Half = { sym: string; outer: string; inner: string };
export type SalsaRoad = { he: string; say: string; sig?: number; halves: Half[] };
const H = (sym: string, outer: string, inner: string): Half => ({ sym, outer, inner });
export const SALSA: SalsaRoad[] = [
  { he: "I–IV–V–IV", say: "חצי תיבה לכל אקורד. כל אקורד מקבל בדיוק שתי נגיעות: אוקטבה, ואז שני הצלילים שבתוכה.", halves: [H("C", "E4", "G4 C5"), H("F", "F4", "A4 C5"), H("G7", "G4", "B4 D5"), H("F", "F4", "A4 C5")] },
  { he: "i–iv–V–iv", say: "אותו דבר במינור. לה נשארת למעלה, ורק ב־E7 היא יורדת לסול♯.", halves: [H("Am", "A4", "C5 E5"), H("Dm", "A4", "D5 F5"), H("E7", "G#4", "D5 E5"), H("Dm", "A4", "D5 F5")] },
  { he: "ii–V", say: "שני אקורדים שחוזרים בלי סוף. על זה מאלתרים סולו שלם.", halves: [H("Dm7", "A4", "C5 F5"), H("Dm7", "A4", "C5 F5"), H("G7", "G4", "B4 F5"), H("G7", "G4", "B4 F5")] },
  { he: "ii–V–I", say: "ארבע תיבות, כלומר שתי קלאבות. שימו לב איך כל אקורד מגיע חצי פעמה לפני התיבה שלו.", halves: [H("Dm7", "A4", "C5 F5"), H("Dm7", "A4", "C5 F5"), H("G7", "G4", "B4 F5"), H("G7", "G4", "B4 F5"), H("C6", "G4", "C5 E5"), H("C6", "A4", "C5 E5"), H("C6", "G4", "C5 E5"), H("C6", "G4", "C5 E5")] },
];

export type Stroke = { at: number; len: number; notes: string };
const VALUE = ["", "e", "q", "q.", "h"];
/** Strokes, in eighths, as a line of text. Every barline and every middle of a bar can be seen. */
export function lineOf(strokes: Stroke[], bars: number): string {
  const out: string[][] = Array.from({ length: bars }, () => []);
  const cut = (from: number, to: number) => {
    const parts: [number, number][] = [];
    for (let t = from; t < to; ) {
      const next = Math.min(to, (Math.floor(t / 4) + 1) * 4);
      parts.push([t, next - t]);
      t = next;
    }
    return parts;
  };
  const rest = (from: number, to: number) => cut(from, to).forEach(([t, n]) => {
    const pieces = n === 4 ? ["h"] : n === 3 ? (t % 4 ? ["e", "q"] : ["q", "e"]) : n === 2 ? (t % 2 ? ["e", "e"] : ["q"]) : ["e"];
    out[t >> 3].push(...pieces.map((v) => `${v} -`));
  });
  let t = 0;
  for (const s of strokes) {
    if (s.at > t) rest(t, s.at);
    const parts = cut(s.at, s.at + s.len);
    parts.forEach(([p, n], i) => out[p >> 3].push(`${VALUE[n]} ${s.notes}${i < parts.length - 1 ? "~" : ""}`));
    t = s.at + s.len;
  }
  rest(t, bars * 8);
  return out.map((b) => b.join(" ")).join(" | ");
}

/** An octave lower, by name. */
const down = (t: string) => t.replace(/-?\d+$/, (o) => String(Number(o) - 1));
const up = (t: string) => t.replace(/-?\d+$/, (o) => String(Number(o) + 1));

/** The chord a stroke belongs to: one that comes an eighth before a new half bar is already its own. */
export const halfAt = (road: SalsaRoad, at: number) => road.halves[Math.floor((at + (at % 4 === 3 ? 1 : 0)) / 4) % road.halves.length];

/** The strokes of the right hand: octave and inner notes in turn, and always the octave where the side of two begins. */
export function handsOf(road: SalsaRoad, way: Clave): (Stroke & { half: Half; outer: boolean })[] {
  const bars = road.halves.length / 2;
  const all = Array.from({ length: bars / 2 }, (_, k) => MONTUNO[way].map((x) => k * 16 + x)).flat();
  return all.map((at, i) => {
    const half = halfAt(road, at);
    const k = i % MONTUNO[way].length;
    const outer = way === "2-3" ? k % 2 === 0 : k < 4 ? k % 2 === 1 : k % 2 === 0;
    return { at, len: Math.min(2, (all[i + 1] ?? bars * 8) - at), half, outer, notes: outer ? `${half.outer}+${up(half.outer)}` : half.inner.split(" ").join("+") };
  });
}

/** The bass: silent on one, the fifth or the coming chord after two, and on four the root of the next bar. */
export function bassLine(road: SalsaRoad, start = true): Stroke[] {
  const n = road.halves.length;
  const bars = n / 2;
  const root = (h: Half) => bassOf(h.sym, 40);
  const fifth = (h: Half) => noteText(toneOf(h.sym, "5", 40));
  const out: Stroke[] = start ? [{ at: 0, len: 3, notes: root(road.halves[0]) }] : [];
  for (let b = 0; b < bars; b++) {
    const [a, c, next] = [road.halves[2 * b], road.halves[2 * b + 1], road.halves[(2 * b + 2) % n]];
    out.push({ at: 8 * b + 3, len: 3, notes: a.sym === c.sym ? fifth(a) : root(c) });
    out.push({ at: 8 * b + 6, len: b === bars - 1 ? 2 : 5, notes: root(next) });
  }
  return out;
}

export type LeftHand = "double" | "bass";
export function montunoMusic(road: SalsaRoad, way: Clave, left: LeftHand, clave = true, bpm = 150): Music {
  const bars = road.halves.length / 2;
  const hands = handsOf(road, way);
  const low = left === "bass" ? bassLine(road) : hands.map((s) => ({ ...s, notes: (s.outer ? [s.half.outer] : s.half.inner.split(" ")).map(down).join("+") }));
  const changes = Array.from({ length: bars }, (_, b) => { const [x, y] = [road.halves[2 * b].sym, road.halves[2 * b + 1].sym]; return x === y ? x : `${x} ${y}`; });
  return { meter: [4, 4], ...(road.sig && { sig: road.sig }), s: lineOf(hands, bars), b: lineOf(low, bars), changes: changes.map((x, i) => (i && x === changes[i - 1] ? "." : x)).join(" | "), bpm, count: true, ...(clave && { clave: way }) };
}
