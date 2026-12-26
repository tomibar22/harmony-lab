import { describe, expect, it } from "vitest";
import { unitOfKey } from "./books";
import { hearKeys, near, nearKeys, searchFor, toHear } from "./more";

/** tools that a unit may point to before they are written */
const real = (k: string) => (k.startsWith("tool:") ? /^tool:[a-z]+$/.test(k) : !!unitOfKey(k));

describe("what stands beside a unit", () => {
  it("leads only to what exists, and never to itself", () => {
    for (const [k, list] of nearKeys()) {
      expect(real(k), k).toBe(true);
      expect(new Set(list).size, k).toBe(list.length);
      for (const x of list) expect(real(x) && x !== k, `${k} → ${x}`).toBe(true);
      expect(near(k).length, k).toBeGreaterThan(0);
    }
  });
  it("has music that can be looked for", () => {
    for (const k of hearKeys()) {
      expect(unitOfKey(k), k).not.toBeNull();
      for (const x of toHear(k)) {
        expect(x.find, k).not.toMatch(/[א-ת]/);
        expect(new URL(searchFor(x)).searchParams.get("search_query")).toBe(x.find);
        expect(x.hear.endsWith(".") || x.hear.endsWith("?"), x.hear).toBe(true);
      }
    }
  });
});
