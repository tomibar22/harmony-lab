/** How a line of strokes is written down: a stroke lasts until the next one, or to the end
 *  of its beat, and what is left is a rest. */

import { Line, Sign, Unit } from "./line";

export const UNIT_QUARTERS: Record<Unit, number> = { q: 1, "q.": 1.5, e: 0.5, h: 2 };
const DUR: [number, string, number][] = [[6, "w", 1], [4, "w", 0], [3, "h", 1], [2, "h", 0], [1.5, "q", 1], [1, "q", 0], [0.75, "8", 1], [0.5, "8", 0], [0.375, "16", 1], [0.25, "16", 0], [0.1875, "32", 1], [0.125, "32", 0]];
const plain = (d: number) => DUR.find(([q]) => Math.abs(q - d) < 1e-6);

export type Glyph = { /** in beats */ t: number; /** VexFlow's name of the value */ dur: string; dots: number; rest: boolean; sign: Sign; cell: number };
export type Cluster = { glyphs: Glyph[]; /** as in "3 in the time of 2" */ tuplet: { num: number; of: number } | null; t: number; span: number };

export function writeLine(line: Line, unit: Unit = "q"): Cluster[] {
  return line.groups.map((g) => {
    const whole = g.span * UNIT_QUARTERS[unit];
    const n = g.cells.length;
    const cell = whole / n;
    const struck = g.cells.flatMap((s, i) => (s === "." ? [] : [i]));
    const put = (t: number, value: number, rest: boolean, i: number): Glyph => {
      const [, dur, dots] = plain(value)!;
      return { t, dur, dots, rest, sign: g.cells[i], cell: g.first + i };
    };
    // one stroke on the beat, or none at all, is simply a beat
    if (plain(whole) && (!struck.length || (struck.length === 1 && struck[0] === 0))) return { t: g.t, span: g.span, tuplet: null, glyphs: [put(g.t, whole, !struck.length, 0)] };
    let [value, tuplet] = [cell, null as Cluster["tuplet"]];
    if (!plain(cell)) {
      value = [...DUR].reverse().find(([q, , dots]) => !dots && q > cell)![0];
      tuplet = { num: n, of: whole / value };
    }
    const glyphs: Glyph[] = [];
    const at = (i: number) => g.t + (i * g.span) / n;
    /** the longest value that is one sign, so many cells or fewer */
    const longest = (cells: number) => { let k = cells; while (!plain(k * value)) k--; return k; };
    const rests = (from: number, to: number) => {
      for (let i = from; i < to; ) {
        const k = longest(to - i);
        glyphs.push(put(at(i), k * value, true, i));
        i += k;
      }
    };
    rests(0, struck[0]);
    struck.forEach((i, j) => {
      const next = struck[j + 1] ?? n;
      const k = longest(next - i);
      glyphs.push(put(at(i), k * value, false, i));
      rests(i + k, next);
    });
    return { t: g.t, span: g.span, tuplet, glyphs };
  });
}
