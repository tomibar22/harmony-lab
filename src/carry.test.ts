import { beforeEach, describe, expect, it, vi } from "vitest";

const kept = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k),
  key: (i: number) => [...kept.keys()][i] ?? null, get length() { return kept.size; },
});
const { checked, fromText, packUp, sizeOf, toText, unpack } = await import("./carry");

const put = (k: string, v: unknown) => kept.set(k, JSON.stringify(v));
const get = (k: string) => JSON.parse(kept.get(k) ?? "null");

describe("progress on its way to another device", () => {
  beforeEach(() => kept.clear());
  it("survives the way there", async () => {
    put("hl-log", { jz07: { at: 5, read: 1, ex: { ear: 3 } } });
    put("hl-wb-jz07", { ear: [true, false, true] });
    put("hl-wb-jz07-work-ear-0", { notes: 1 });
    const there = await fromText(await toText(packUp()));
    expect(there).toEqual({ v: 1, u: { jz07: { at: 5, read: 1, ex: { ear: 3 }, wb: { ear: [true, false, true] } } } });
    expect(sizeOf(there!)).toEqual({ units: 1, solved: 2 });
  });
  it("adds to what is there, and takes nothing away", () => {
    put("hl-log", { "07": { at: 9, read: 1, ex: { a: 2 } } });
    put("hl-wb-07", { a: [true, false] });
    unpack({ v: 1, u: { "07": { at: 3, wb: { a: [false, true], b: [true] } }, rh01: { at: 4 } } });
    expect(get("hl-wb-07")).toEqual({ a: [true, true], b: [true] });
    expect(get("hl-log")["07"]).toMatchObject({ at: 9, read: 1, ex: { a: 2 } });
    expect(get("hl-log").rh01.at).toBe(4);
  });
  it("lets nothing else in", async () => {
    expect(await fromText("not a link")).toBeNull();
    expect(checked({ v: 2, u: {} })).toBeNull();
    expect(checked({ v: 1, u: { "../x": {}, jz01: { at: "now", ex: { a: 1e9 }, wb: { a: ["<b>"], b: [true] } } } })).toEqual({ v: 1, u: { jz01: { ex: {}, wb: { b: [true] } } } });
  });
});
