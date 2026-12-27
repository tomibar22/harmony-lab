import { describe, expect, it } from "vitest";
import { beatOfDay, dayOf, earOf, keysOf } from "./daily";

describe("a day", () => {
  it("is counted by the clock on the wall", () => {
    expect(dayOf(new Date(2026, 11, 28, 0, 1)) - dayOf(new Date(2026, 11, 27, 23, 59))).toBe(1);
    expect(dayOf(new Date(2026, 5, 3, 1))).toBe(dayOf(new Date(2026, 5, 3, 23)));
  });
  it("brings the same things to whoever comes back to it, and other things tomorrow", async () => {
    const all = [];
    for (let d = 900; d < 930; d++) {
      const [ear, beat, keys] = [await earOf(d), await beatOfDay(d), keysOf(d)];
      expect(ear.length).toBe(5);
      expect(new Set(ear.map((q) => q.book.id)).size).toBe(5);
      expect(beat.item.kind).toBe("drum");
      expect((await earOf(d)).map((q) => q.href)).toEqual(ear.map((q) => q.href));
      all.push([ear.map((q) => q.href).join(), beat.href, `${keys.road.id}${keys.home.sharps}`]);
    }
    for (const i of [0, 2]) expect(new Set(all.map((x) => x[i])).size).toBe(30);
    expect(new Set(all.map((x) => x[1])).size).toBeGreaterThan(14);
    for (let i = 1; i < 30; i++) expect(all[i][1]).not.toBe(all[i - 1][1]);
  }, 20000);
});
