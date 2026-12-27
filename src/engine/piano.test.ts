import { describe, expect, it } from "vitest";
import { RECORDED, keyFor } from "./piano";

describe("the recorded piano", () => {
  it("has a key in every small third, and starts from the middle", () => {
    // C6 is left out on purpose: its neighbours sound better (scripts/piano.py)
    const all = Array.from({ length: 22 }, (_, i) => 33 + 3 * i).filter((m) => m !== 84);
    expect([...RECORDED].sort((a, b) => a - b)).toEqual(all);
    expect(RECORDED[0]).toBe(63);
  });
  it("plays a note from the same key, whether all of the piano is here or only what the note needs", () => {
    const all = [...RECORDED];
    for (let m = 21; m <= 108; m++) {
      const near = Math.min(...all.map((k) => Math.abs(k - m)));
      const key = keyFor(m);
      expect(Math.abs(key - m)).toBe(near);
      // of two that are as near, the sampler takes the one above
      if (all.includes(m + near)) expect(key).toBe(m + near);
      expect(keyFor(m, [key])).toBe(key);
      if (m >= 33 && m <= 96) expect(near).toBeLessThanOrEqual(3);
    }
  });
});
