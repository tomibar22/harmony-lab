import { describe, expect, it } from "vitest";
import { DAYS, missed, morning, solved } from "./review";

const DAY = 864e5;
describe("what comes back", () => {
  it("waits longer after every success, and is let go in the end", () => {
    let now = new Date(2026, 4, 12, 21, 30).getTime();
    let c = missed(now);
    expect(c.due).toBe(now);
    for (const d of DAYS) {
      c = solved(c, now)!;
      expect(c.due).toBe(morning(d, now));
      expect(solved(c, now), "solved before its day: nothing moves").toBe(c);
      now = c.due + 3 * 36e5;
    }
    expect(solved(c, now)).toBeNull();
  });
  it("a night's work belongs to the day before", () => {
    const night = new Date(2026, 4, 13, 1, 0).getTime();
    expect(new Date(morning(1, night)).getDate()).toBe(13);
    expect(morning(1, night) - night).toBeLessThan(DAY);
  });
});
