import { describe, expect, it } from "vitest";
import { composite, figures, fill, hits, layersOf, readLine, reverseImage, shift, spread, startsAt, steps } from "./engine/line";
import { judge, targetsOf } from "./engine/judge";
import { writeLine } from "./engine/notes";
import { BELL, BOSSA, CASCARA, GAHU, LONG_BELL, RUMBA, SIX_CLAVE, SON, SON23, TRESILLO } from "./engine/patterns";
import { checkBeat } from "./engine/rules";
import { soundsIn } from "./engine/sounds";

describe("the lines", () => {
  it("knows the named patterns by their places", () => {
    expect(hits(SON)).toEqual([0, 3, 6, 10, 12]);
    expect(hits(RUMBA)).toEqual([0, 3, 7, 10, 12]);
    expect(hits(BOSSA)).toEqual([0, 3, 6, 10, 13]);
    expect(hits(GAHU)).toEqual([0, 3, 6, 10, 14]);
    expect(hits(TRESILLO)).toEqual([0, 3, 6]);
    expect(hits(shift(SON, 8))).toEqual(hits(SON23));
    expect(hits(BELL)).toEqual([0, 2, 4, 5, 7, 9, 11]);
    expect(hits(LONG_BELL)).toEqual([0, 2, 4, 6, 7, 9, 11]);
    expect(hits(SIX_CLAVE)).toEqual([0, 2, 5, 7, 9]);
    expect(steps(BELL)).toEqual([2, 2, 1, 2, 2, 2, 1]);
    // the short bell begins again on the fourth stroke of the long one
    expect(hits(shift(BELL, 7))).toEqual(hits(LONG_BELL));
    expect(CASCARA).toHaveLength(SON.length);
  });
  it("shifts, turns inside out, spreads and gathers", () => {
    expect(hits(shift("x... .... .... ....", 5))).toEqual([5]);
    expect(reverseImage("x.x.")).toBe(".x.x");
    expect(spread(3, 8).join("")).toBe("x..x..x.");
    expect(figures("xx.x ..xx")).toEqual([[3], [6, 7, 0, 1]]);
    expect(startsAt(SON)).toEqual([0, 10]); // both after a gap of four
    expect(startsAt("x.x. ..xx")).toEqual([6]);
    expect(composite("x x", "xxx*2")).toEqual([0, 0.666667, 1, 1.333333]);
    expect(readLine(fill("x..x ..x.", 8)).beats).toBe(8);
  });
  it("writes strokes down", () => {
    const say = (t: string, u?: "q" | "q.") => writeLine(readLine(t), u).map((c) => c.glyphs.map((g) => `${g.rest ? "-" : ""}${g.dur}${g.dots ? "." : ""}`).join(" ") + (c.tuplet ? ` ${c.tuplet.num}:${c.tuplet.of}` : ""));
    expect(say("x..x ..x. .... x...")).toEqual(["8. 16", "-8 8", "-q", "q"]);
    expect(say("xxx x.x .x.")).toEqual(["8 8 8 3:2", "q 8 3:2", "-8 q 3:2"]);
    expect(say("x.x .xx", "q.")).toEqual(["q 8", "-8 8 8"]);
    expect(say("xxx*2")).toEqual(["q q q 3:2"]);
    expect(say("xxxxx*4")).toEqual(["q q q q q 5:4"]);
    expect(say("xxxx*3")).toEqual(["8. 8. 8. 8."]);
    expect(say("x.x.x")).toEqual(["8 8 16 5:4"]);
  });
});

describe("the sound", () => {
  it("counts a bar, plays round and round, and is silent when asked", () => {
    const beat = { play: "x.x. x...", bar: 2 };
    const all = soundsIn({ beat, count: true, bars: 4, silent: [3], lead: 1 }, -2, 20);
    expect(all.filter((s) => s.t < 0).map((s) => s.voice)).toEqual(["one", "tick"]);
    expect(all.filter((s) => s.voice === "high").map((s) => s.t)).toEqual([0, 0.5, 1]);
    expect(all.filter((s) => s.voice === "foot").map((s) => s.t)).toEqual([0, 1, 2, 3, 4, 5]);
  });
  it("misses nothing and doubles nothing when it is heard in pieces", () => {
    const spec = { beat: { play: ["xxx*2 xxx*2", "x x x x"] as [string, string], time: SON }, count: true };
    const whole = soundsIn(spec, -4, 12);
    const pieces = Array.from({ length: 160 }, (_, i) => soundsIn(spec, -4 + i / 10, -4 + (i + 1) / 10)).flat();
    expect(pieces).toEqual(whole);
  });
  it("bends a pattern towards another", () => {
    const t = (by: number) => layersOf({ play: SON, bend: { to: SIX_CLAVE, by } })[0].line.strokes.map((s) => Math.round(s.t * 1000) / 1000);
    expect(t(0)).toEqual([0, 0.75, 1.5, 2.5, 3]);
    expect(t(1)).toEqual([0, 0.667, 1.667, 2.333, 3]);
  });
});

describe("the ear of the page", () => {
  const beat = { play: SON };
  const t = targetsOf(beat, 2);
  const spb = 0.7;
  const at = (f: (i: number) => number) => t.map((x, i) => ({ s: x.t * spb + f(i) }));
  it("forgives a constant delay, and nothing else", () => {
    expect(judge(t, at(() => 0.1), spb)).toMatchObject({ ok: true, missed: 0 });
    expect(judge(t, at(() => 0.1), spb).spread).toBeLessThan(0.005);
    expect(judge(t, at((i) => (i % 2 ? 0.12 : -0.12)), spb).ok).toBe(false);
    expect(judge(t, at(() => 0).slice(0, 7), spb).ok).toBe(false);
    expect(judge(t, [...at(() => 0), { s: 0.3 }, { s: 1.3 }, { s: 1.6 }], spb)).toMatchObject({ ok: false, missed: 0 });
    expect(judge(t, [], spb).ok).toBe(false);
  });
  it("tells which way one slides when left alone", () => {
    const v = judge(t, t.map((x) => ({ s: x.t * spb - (x.bar === 1 ? 0.05 : 0) })), spb, [1]);
    expect(v.drift).toBeLessThan(-0.03);
  });
  it("keeps the hands apart", () => {
    const two = targetsOf({ play: ["x x", "xxx*2"], bar: 2 }, 2);
    expect(judge(two, two.map((x) => ({ s: x.t * spb, hand: x.hand })), spb).ok).toBe(true);
    expect(judge(two, two.map((x) => ({ s: x.t * spb, hand: x.hand ? 0 : 1 })), spb).ok).toBe(false);
  });
});

describe("the rules", () => {
  it("find what is wrong, and where", () => {
    expect(checkBeat({ play: SON }, [{ rule: "same", as: RUMBA }])[0].cells).toEqual([6, 7]);
    expect(checkBeat({ play: "x..x ..x." }, [{ rule: "gaps", gaps: [3, 3, 2] }, { rule: "count", n: 3 }, { rule: "evenly", k: 3 }])).toEqual([]);
    expect(checkBeat({ play: "x..x .x.." }, [{ rule: "gaps", gaps: [3, 3, 2] }])).toHaveLength(1);
    expect(checkBeat({ play: ".xx. .xx." }, [{ rule: "off" }, { rule: "figures", sizes: [2] }, { rule: "repeat", n: 4 }])).toEqual([]);
    expect(checkBeat({ play: ["xxx*2", "x x"] }, [{ rule: "together", at: [0] }])).toEqual([]);
    expect(checkBeat({ play: "xx.. x..." }, [{ rule: "on" }])[0].cells).toEqual([1]);
    expect(checkBeat({ play: "X..x" }, [{ rule: "accents", cells: [0] }])).toEqual([]);
  });
});
