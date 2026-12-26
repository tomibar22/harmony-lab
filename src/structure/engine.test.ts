import { describe, expect, it } from "vitest";
import { Layered, depthOf, doubts, keyIn, layer, layerSeq, notesOf, plain, tell } from "./engine/layers";
import { OPS, Seed, graft, grown, missing, planted, rolesIn, wayTo } from "./engine/grow";

const base = { tonic: "C", meter: [4, 4] as [number, number], ends: "free" as const };
const roles = (s: string, deep: string, more: Partial<Layered> = {}) => notesOf({ ...base, s, deep: { s: deep }, ...more }).map((n) => n.role).join("");

describe("why a note is there", () => {
  it("names the ornaments from the deeper notes around them", () => {
    expect(roles("q E5 D5 h C5", "0 1 0")).toBe("SPS");
    expect(roles("q E5 F5 h E5", "0 1 0")).toBe("SNS");
    expect(roles("q G4 D5 h C5", "0 1 0")).toBe("SIS");
    expect(roles("q C5 E5 h G5", "0 1 0")).toBe("SAS");
    expect(roles("q E5 E5 h D5", "0 1 0")).toBe("SHS");
    expect(roles("q E5 E4 h D5", "0 1 0")).toBe("SRS");
    expect(roles("q E5 F5 h G5 | w E5", "0 2 1 0")).toBe("SPAS");
  });
  it("lets the data overrule, and leaves what has no reason without one", () => {
    expect(roles("q E5 F5 h E5", "0 1P 0")).toBe("SPS");
    expect(roles("q C5 A#4 h E5", "0 1 0")).toContain("S");
    expect(doubts({ ...base, s: "q C5 F#5 h C5", deep: { s: "0 1 0" } })).toHaveLength(1);
  });
  it("keeps hidden voices apart", () => {
    const x: Layered = { ...base, s: "e E5 G4 D5 G4 h C5", deep: { s: "0 1a 0 2a 0" } };
    expect(notesOf(x).filter((n) => n.stream === "a").map((n) => n.role)).toEqual(["M", "T"]);
    expect(plain(x, 0).s).toBe("h E5 D5 C5");
  });
  it("counts one depth for one attack", () => {
    expect(() => notesOf({ ...base, s: "h E5 D5", deep: { s: "0" } })).toThrow();
    expect(notesOf({ ...base, s: "h E5~ E5 | w D5", deep: { s: "0 0" } }).map((n) => n.dur)).toEqual([4, 4]);
  });
  it("tells it in words", () => {
    for (const n of notesOf({ ...base, s: "q E5 F5 E5 D5 | w C5", deep: { s: "0 2 1 1 0" } })) expect(tell(n)).toMatch(/[א-ת]/);
  });
});

describe("layers", () => {
  const x: Layered = { ...base, s: "q E5 F5 E5 D5 | w C5", b: "h C3 G2 | w C3", deep: { s: "0 2 1 0 | 0", b: "0 0 | 0" }, roots: "0:I . . 0:V 0:I" };
  it("a thinner layer holds its notes until the next one", () => {
    expect(depthOf(x)).toBe(2);
    expect(layer(x, 0).filter((n) => n.voice === "s").map((n) => n.dur)).toEqual([3, 1, 4]);
    expect(layerSeq(x, 0).every((e) => e.dur > 0)).toBe(true);
  });
  it("notices numerals that do not fit", () => {
    expect(doubts({ ...x, roots: "0:I . 0:ii . 0:I" }).length).toBeGreaterThan(0);
    expect(doubts({ ...x, roots: "0:I . 0:V 0:I" })[0]).toContain("4 numerals for 5 columns");
  });
  it("wants a skeleton that comes home by step", () => {
    const y: Layered = { tonic: "C", meter: [4, 4], s: "h E5 C5", deep: { s: "0 0" } };
    expect(doubts(y).join()).toContain("the skeleton goes E5 C5");
    expect(doubts({ ...y, s: "h E5 D5" }).join()).toContain("ends on 2");
    expect(doubts({ ...y, s: "h E5 D5", ends: "open" })).toEqual([]);
  });
  it("knows the key", () => {
    expect(keyIn({ tonic: "D", sig: 2 }).mode).toBe("major");
    expect(keyIn({ tonic: "D", sig: -1 }).mode).toBe("minor");
  });
});

describe("growing", () => {
  const seed: Seed = { tonic: "G", sig: 1, meter: [4, 4], bpm: 80, s: "w B4 | A4 | G4", a: "w D4 | D4 | D4", b: "w G3 | D3 | G2", roots: "0:I 0:V 0:I" };
  it("offers only ornaments that have a reason", () => {
    let tune = planted(seed);
    for (let k = 0; k < 5; k++) {
      const next = OPS.flatMap((op) => tune.map((_, i) => graft(seed, tune, i, op))).filter((t) => t !== null);
      expect(next.length).toBeGreaterThan(0);
      for (const t of next) { expect(doubts(grown(seed, t))).toEqual([]); expect(t.reduce((a, n) => a + n.dur, 0)).toBe(12); }
      tune = next[(k * 7) % next.length];
    }
  });
  it("a neighbour is a neighbour, whatever comes after it", () => {
    for (const op of ["up", "down"] as const) expect(rolesIn(seed, graft(seed, planted(seed), 0, op)!)).toEqual(["S", "N", "H", "S", "S"]);
  });
  it("finds a way to what is asked", () => {
    const way = wayTo(seed, { N: 2, A: 1, notes: 8 });
    expect(way && missing(seed, way.tune, { N: 2, A: 1, notes: 8 })).toEqual([]);
    expect(missing(seed, planted(seed), { N: 2 })[0]).toMatch(/[א-ת]/);
  });
});
