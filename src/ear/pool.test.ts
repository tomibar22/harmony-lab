import { describe, expect, it } from "vitest";
import { BOOKS } from "../books";
import { dice, draw, questionsOf, unitsWithEar } from "./pool";

describe("questions for the ear", () => {
  it("come from every book, and stand on their own", async () => {
    for (const b of BOOKS) {
      const all = (await Promise.all(unitsWithEar(b).map((u) => questionsOf(b, u)))).flat();
      expect(all.length, b.title).toBeGreaterThan(30);
      for (const q of all) {
        const d = q.data as { prompt: string; options?: string[]; answer: number; not?: unknown[]; notes?: unknown };
        expect(d.prompt.length, q.href).toBeGreaterThan(3);
        const n = d.options?.length ?? (d.not?.length ?? 0) + 1;
        expect(d.answer >= 0 && d.answer < n && n > 1, q.href).toBe(true);
      }
    }
  }, 30000);
  it("take turns, do not repeat, and are the same for the same day", async () => {
    const books = BOOKS.map((b) => b.id);
    // two from every book
    const n = 2 * books.length;
    const a = await draw(n, { books, rand: dice(20260512) });
    const b = await draw(n, { books, rand: dice(20260512) });
    expect(a.map((q) => q.href)).toEqual(b.map((q) => q.href));
    expect(new Set(a.map((q) => q.href)).size).toBe(n);
    expect(books.map((id) => a.filter((q) => q.book.id === id).length)).toEqual(books.map(() => 2));
    expect(await draw(5, { books: ["jazz"], only: () => false })).toEqual([]);
    const one = await draw(5, { books: ["jazz", "bartok"], only: (k) => k === "jz04" });
    expect(one.every((q) => q.key === "jz04")).toBe(true);
  });
});
