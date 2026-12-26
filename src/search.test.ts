import { SECTIONS, WORDS } from "virtual:words";
import { describe, expect, it } from "vitest";
import { BOOKS, unitOfKey } from "./books";
import { GLOSSARY, plain, search } from "./search";

describe("words and search", () => {
  it("reads every lesson", () => {
    const units = BOOKS.flatMap((b) => b.units.filter((u) => u.ready).map((u) => `${b.store}${u.id}`));
    expect(new Set(SECTIONS.map((s) => s.key))).toEqual(new Set(units));
    expect(WORDS.length).toBeGreaterThan(200);
    for (const w of WORDS) expect(unitOfKey(w.key)).not.toBeNull();
    expect(new Set(GLOSSARY.map((w) => plain(w.en))).size).toBe(GLOSSARY.length);
  });
  it("finds a thing by its Hebrew, its English and a part of its name", () => {
    for (const [q, he] of [["קלאבה", "קלאבה"], ["clave", "קלאבה"], ["פנטטוני", "פנטטוני"], ["hemiola", "המיולה"]] as const) {
      const all = search(q)!;
      expect(all.words.some((w) => plain(w.he).includes(he)), q).toBe(true);
    }
    expect(search("ג'אז")!.units.length).toBeGreaterThan(3);
    expect(search("סטרייד")!.units[0].href).toBe("#/jazz/16");
    expect(search("מפת האזורים")!.tools[0].href).toBe("#/tool/regions");
    expect(search("   ")).toBeNull();
    expect(search("קשקושבלוק")!.words).toEqual([]);
  });
});
