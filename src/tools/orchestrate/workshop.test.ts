import { describe, expect, it } from "vitest";
import type { Recipe } from "../../orchestra/engine/arrange";
import { readScore } from "../../orchestra/engine/score";
import { CHALLENGES, ENSEMBLES, PLANS, SOURCES, planFor, remarks, scoreOf } from "./workshop";

const SOLVED: Record<string, [Recipe, string]> = {
  "loud-no-brass": [{ s: [{ inst: "picc", oct: 1 }, { inst: "fl" }, { inst: "ob" }, { inst: "cl" }, { inst: "vn" }, { inst: "vn", oct: -1 }], a: [{ inst: "hn" }, { inst: "va" }], t: [{ inst: "bn" }, { inst: "va" }], b: [{ inst: "vc" }, { inst: "cb", oct: -1 }] }, "f"],
  "winds-only": [{ s: [{ inst: "fl" }], a: [{ inst: "ob" }], t: [{ inst: "cl" }], b: [{ inst: "bn" }] }, "mf"],
  "soft-strings": [{ s: [{ inst: "ob" }], a: [{ inst: "vn", art: "sord" }], t: [{ inst: "va", art: "sord" }], b: [{ inst: "vc", art: "sord" }, { inst: "cb", oct: -1, art: "sord" }] }, "p"],
  "brass-safe": [{ s: [{ inst: "tpt", oct: -1 }], a: [{ inst: "hn", oct: -1 }], t: [{ inst: "tbn" }], b: [{ inst: "tba" }] }, "mf"],
};

describe("the workshop", () => {
  it("makes a score of every plan for every ensemble and piece", () => {
    for (const src of SOURCES) for (const ens of ENSEMBLES) for (const plan of PLANS) {
      const r = planFor(plan, ens);
      const s = scoreOf(src, r, "mf");
      for (const p of readScore(s)) expect(ens.insts).toContain(p.inst);
      expect(remarks(src, r, "mf").length).toBeGreaterThan(0);
    }
  });
  for (const c of CHALLENGES)
    it(`can meet: ${c.id}`, () => {
      const [r, dyn] = SOLVED[c.id];
      const src = SOURCES.find((s) => s.id === c.source)!;
      expect(c.check(r, dyn, src)).toBe(null);
      expect(c.check({}, dyn, src)).not.toBe(null);
    });
});
