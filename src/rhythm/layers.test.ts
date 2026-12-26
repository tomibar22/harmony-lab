import { describe, expect, it } from "vitest";
import { readMusic } from "../twentieth/engine/music";
import { FEET } from "./labs/InnerLab";
import { BENDS } from "./labs/BendLab";
import { barsToMeet, clash, crossed, poly, polySteps, threeGroups } from "./engine/layers";
import { hits, layersOf, readLine } from "./engine/line";
import { PARTS, PIECE, PIECE_BEAT, musicOf } from "./engine/piece";

describe("two layers", () => {
  it("fall together once in a round when they share no divisor", () => {
    for (const [a, b] of [[3, 2], [4, 3], [5, 2], [5, 3], [5, 4]]) {
      expect(polySteps(a, b)).toHaveLength(a + b - 1);
      expect([...polySteps(a, b)].reverse()).toEqual(polySteps(a, b));
      const [r, l] = layersOf(poly(a, b));
      expect([r.line.strokes.length, l.line.strokes.length, r.line.beats]).toEqual([a, b, b]);
      expect(readLine(poly(a, b, { foot: a, one: true }).play as string).strokes).toHaveLength(a + b - 1);
    }
  });
  it("have a name for what is between them", () => {
    expect(clash(3, 3, 0).kind).toBe("same");
    expect(clash(4, 2, 0).kind).toBe("nested");
    expect(clash(4, 2, 1).kind).toBe("both");
    expect(clash(4, 4, 3)).toEqual({ kind: "shifted", label: "D4+3" });
    expect(clash(3, 2, 1)).toEqual({ kind: "grouping", label: "G3/2", meets: 6 });
  });
});

describe("figures over sixteen", () => {
  it("come home when they should", () => {
    expect([3, 4, 5, 6, 7].map(barsToMeet)).toEqual([3, 1, 5, 3, 7]);
    for (const n of [3, 5, 6, 7]) expect(hits(crossed("x".padEnd(n, "."), barsToMeet(n)))).toHaveLength((barsToMeet(n) * 16) / n);
  });
  it("make three groups, the long one in any place", () => {
    expect(hits(threeGroups(2))).toEqual([0, 5, 10]);
    expect(hits(threeGroups(1))).toEqual([0, 5, 11]);
    expect(hits(threeGroups(0))).toEqual([0, 6, 11]);
    expect(hits(threeGroups(2, 3))).toEqual([3, 8, 13]);
  });
});

it("bends only between patterns of as many strokes", () => {
  for (const b of BENDS) expect(layersOf({ play: b.four, bar: b.bar, bend: { to: b.three, by: 0.5 } })[0].line.strokes).toHaveLength(readLine(b.three).strokes.length);
});
it("has a foot for every metronome", () => {
  for (const f of FEET) expect(layersOf({ play: "x x x x", pulse: f.pulse }).find((l) => l.role === "pulse")!.line.strokes.length).toBeGreaterThan(0);
});

describe("the map of the last piece", () => {
  it.each(PARTS.map((p) => [p.he, p] as const))("%s: every layer is really struck in the notes", (_, p) => {
    const r = readMusic(musicOf(p));
    const struck = r.voices.map((v) => {
      let t = 0;
      return v.notes.flatMap((n, i) => { const at = t; t += n.dur; return n.p && !v.notes[i - 1]?.tie ? [at] : []; });
    });
    for (const l of p.layers) for (let t = l.from; t < l.to; t += l.every) expect(struck[l.hand === "s" ? 0 : 1], `${l.hand} ${t}`).toContain(t);
    expect(p.kind).toHaveLength(p.bars[1] - p.bars[0]);
  });
  it("adds up to sixteen bars", () => {
    expect(readMusic(PIECE).bars).toHaveLength(16);
    expect(readLine(PIECE_BEAT.play[0]).beats).toBe(48);
  });
});
