import { describe, expect, it } from "vitest";
import { Fig } from "../workbook/tasks";
import { checkFig, figKinds } from "../workbook/figLogic";

const C: Fig = {
  key: ["דו", "major"], rhythm: "h h | w", rn: "I V I", voice: "s", values: "q q h | w",
  lines: { s: "E4 D4 C4", a: "C4 B3 C4", t: "G3 G3 E3", b: "C3 G2 C3" }, line: "E4 E4 D4 C4",
};
const rules = (f: Partial<Fig>, unit = 19) => checkFig({ ...C, ...f }, unit).map((v) => `${v.chordIndex}:${v.rule}`);
const kinds = (f: Partial<Fig>) => figKinds({ ...C, ...f });

describe("naming notes", () => {
  const wide = { lines: { s: "G4 D4 E4", a: "E4 B3 C4", t: "C4 G3 G3", b: "C3 G2 C3" } };
  it("tells passing, neighbour and skip apart", () => {
    expect(kinds({ values: "q q h | h h", line: "E4 F4 D4 C4 C4" })[1]).toBe("escape");
    expect(kinds({ values: "e e q h | w", line: "E4 F4 E4 D4 C4" })[1]).toBe("neighbor");
    expect(kinds({ ...wide, values: "q e e h | w", line: "G4 F4 E4 D4 E4" })).toEqual(["chord", "passing", "skip", "chord", "chord"]);
  });
  it("hears a leap into a dissonance as an appoggiatura", () => {
    expect(kinds({ ...wide, values: "h q q | w", line: "G4 E4 D4 E4" })[1]).toBe("appoggiatura");
  });
  it("knows a double neighbour", () => {
    expect(kinds({ values: "e e e e h | w", line: "E4 F4 D4 E4 D4 C4" }).slice(1, 3)).toEqual(["neighbor", "neighbor"]);
  });
  it("tells a late note from an early one", () => {
    expect(kinds({ values: "h~ q q | w", line: "E4 E4 D4 C4" })[1]).toBe("suspension");
    expect(kinds({ values: "h q q | w", line: "E4 D4 C4 C4" })[2]).toBe("anticipation");
  });
  it("lets the leading tone resolve late", () => {
    const f = { lines: { s: "C5 B4 C5", a: "E4 D4 E4", t: "G3 G3 G3", b: "C3 G3 C3" }, values: "h h~ | h h", line: "C5 B4 B4 C5" };
    expect(kinds(f)[2]).toBe("retardation");
    expect(rules(f)).toEqual([]);
  });
});

describe("checking", () => {
  it("accepts a decorated line", () => {
    expect(rules({ values: "e e q h | w", line: "E4 F4 E4 D4 C4" })).toEqual([]);
  });
  it("wants a step on at least one side", () => {
    expect(rules({ values: "q q h | w", line: "E4 A4 D4 C4" })).toEqual(["1:figure"]);
  });
  it("wants a suspension to fall", () => {
    const f = { lines: { s: "C5 D5 C5", a: "E4 G4 E4", t: "G3 B3 G3", b: "C3 G2 C3" }, values: "h~ q q | w" };
    expect(rules({ ...f, line: "C5 C5 D5 C5" })).toEqual(["1:resolution"]);
    expect(rules({ ...f, line: "C5 C5 B4 C5", lines: { ...f.lines, s: "C5 B4 C5", t: "G3 G3 G3", a: "E4 D4 E4" } })).toEqual([]);
  });
  it("wants the note of resolution fresh", () => {
    expect(rules({ lines: { s: "C5 B4 C5", a: "E4 D4 E4", t: "G3 B3 C4", b: "C3 G2 C3" }, values: "h~ q q | w", line: "C5 C5 B4 C5" }))
      .toContain("1:doubled-resolution");
  });
  it("hears fifths that a passing note makes", () => {
    // B4–A4 over E4–D4
    const f = { rn: "I6 V", rhythm: "h h", values: "q q h", open: true, lines: { s: "C5 A4", a: "E4 D4", t: "G3 F#3", b: "E3 D3" } };
    expect(rules({ ...f, key: ["דו", "major"], rn: "I6 V/V", line: "C5 B4 A4" }, 20)).toContain("2:parallel-fifths");
  });
  it("asks for the right accidental in minor", () => {
    const f: Partial<Fig> = {
      key: ["לה", "minor"], rn: "i iv i", values: "e e q h | w",
      lines: { s: "A4 A4 A4", a: "E4 F4 E4", t: "C4 D4 C4", b: "A3 D3 A2" },
    };
    expect(rules({ ...f, line: "A4 G4 A4 A4 A4" })).toEqual(["1:inflection"]);
    expect(rules({ ...f, line: "A4 G#4 A4 A4 A4" })).toEqual([]);
  });
  it("keeps the later rules out of unit 18", () => {
    expect(rules({ lines: { s: "C5 B4 C5", a: "E4 D4 E4", t: "G3 B3 C4", b: "C3 G2 C3" }, values: "h~ q q | w", line: "C5 C5 B4 C5" }, 18))
      .not.toContain("1:doubled-resolution");
  });
});
