import { describe, expect, it } from "vitest";
import { LinePlan, breakLines } from "./lines";

const plan = (widths: number[], over: Partial<LinePlan> = {}): LinePlan => ({ measures: widths.map((width) => ({ width })), pickup: 0, first: 80, later: 60, cssWidth: 640, scale: 1.24, least: 0.98, squeeze: 0.86, ...over });
const counts = (p: LinePlan) => breakLines(p).lines.map(([a, b]) => b - a);
const same = (n: number, w: number) => Array.from({ length: n }, () => w);

describe("breaking music into lines", () => {
  it("keeps the phrases of a blues and of a song", () => {
    expect(counts(plan(same(12, 95)))).toEqual([4, 4, 4]);
    expect(counts(plan(same(8, 80)))).toEqual([4, 4]);
    expect(counts(plan(same(12, 95), { cssWidth: 330, scale: 1.14, least: 0.94 }))).toEqual([2, 2, 2, 2, 2, 2]);
  });
  it("lets an upbeat stay with its phrase", () => {
    expect(counts(plan([25, ...same(8, 80)], { pickup: 1 }))).toEqual([5, 4]);
  });
  it("leaves no bar alone at the end", () => {
    for (const n of [3, 5, 6, 7, 9, 10]) expect(counts(plan(same(n, 120))).slice(-1)[0], `${n} bars`).toBeGreaterThan(1);
  });
  it("makes the notes a little smaller for a phrase, and no smaller than allowed", () => {
    const { scale, lines } = breakLines(plan(same(4, 135)));
    expect(lines).toEqual([[0, 4]]);
    expect(scale).toBeLessThan(1.24);
    expect(scale).toBeGreaterThanOrEqual(0.96);
    expect(breakLines(plan(same(4, 90))).scale).toBe(1.24);
  });
  it("opens a line where the key changes", () => {
    const p = plan(same(6, 40));
    p.measures[3].alone = true;
    expect(breakLines(p).lines).toEqual([[0, 3], [3, 6]]);
  });
  it("gives a bar that is too wide a line of its own", () => {
    expect(counts(plan([900, 100, 100]))).toEqual([1, 2]);
  });
});
