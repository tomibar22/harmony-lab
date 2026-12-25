import { describe, expect, it } from "vitest";
import { line } from "../../workbook/notes";
import { Mode, findKey } from "../../workbook/pitch";
import { checkCantus, leapsOf, peaksOf, turnsOf } from "./melody";

const check = (tonic: string, mode: Mode, text: string) => checkCantus(findKey(tonic, mode), line(text));
const errors = (tonic: string, mode: Mode, text: string) => [
  ...new Set(check(tonic, mode, text).filter((v) => v.severity === "error").map((v) => v.rule)),
];
const all = (tonic: string, mode: Mode, text: string) => check(tonic, mode, text).map((v) => v.rule);

describe("a single line", () => {
  it("accepts Fux's cantus in D", () => expect(all("רה", "minor", "D4 F4 E4 D4 G4 F4 A4 G4 F4 E4 D4")).toEqual([]));

  it("accepts a good line in every key and register", () => {
    expect(all("סול", "major", "G4 A4 C5 B4 D5 E5 C5 D5 B4 A4 G4")).toEqual([]);
    expect(all("לה", "major", "A2 B2 C#3 A2 E3 D3 F#3 E3 C#3 B2 A2")).toEqual([]);
    expect(all("דו", "minor", "C4 D4 G4 F4 Eb4 Ab4 F4 Eb4 D4 C4")).toEqual([]);
  });

  it("keeps to the scale, and raises 6 and 7 only at the close", () => {
    expect(errors("דו", "major", "C4 E4 D4 F#4 G4 A4 F4 G4 E4 D4 C4")).toContain("scale");
    expect(all("לה", "minor", "A4 G4 E5 D5 C5 B4 A4 B4 G#4 A4")).toEqual([]);
    expect(errors("לה", "minor", "A4 G#4 E5 D5 C5 B4 A4 C5 B4 A4")).toContain("scale");
    expect(errors("לה", "minor", "A4 C5 B4 G4 E5 D5 B4 F#4 G#4 A4")).not.toContain("scale");
    expect(errors("לה", "minor", "A4 C5 B4 E5 D5 C5 A4 F4 G#4 A4")).toContain("melodic");
  });

  it("begins and ends on the tonic, and closes by step", () => {
    expect(errors("דו", "major", "E4 D4 F4 G4 A4 F4 G4 E4 D4 C4")).toEqual(["frame"]);
    expect(errors("סול", "major", "G4 A4 C5 B4 D5 E5 D5 C5 B4 G4")).toEqual(["frame"]);
    expect(errors("לה", "minor", "A4 G4 E5 D5 C5 B4 A4 B4 G4 A4")).toEqual(["frame"]);
  });

  it("refuses intervals nobody should have to sing", () => {
    expect(errors("פה", "major", "F4 A4 G4 A4 C5 D5 C5 Bb4 E4 G4 F4")).toEqual(["melodic"]);
    expect(errors("דו", "major", "C4 D4 C5 B4 G4 A4 F4 E4 D4 C4")).toContain("melodic");
  });

  it("wants one climax, inside the line, off the leading tone", () => {
    expect(errors("דו", "major", "C4 E4 D4 G4 F4 G4 E4 D4 C4")).toEqual(["climax"]);
    expect(errors("דו", "major", "C5 A4 B4 G4 A4 F4 G4 A4 B4 C5")).toContain("climax");
    expect(errors("דו", "major", "C4 E4 D4 E4 F4 G4 B4 G4 A4 F4 E4 D4 C4")).toEqual(["climax"]);
  });

  it("balances its leaps", () => {
    expect(errors("רה", "major", "D4 E4 D4 A4 B4 G4 A4 F#4 E4 D4")).toEqual(["leap"]);
    expect(errors("לה", "major", "A3 C#4 E4 D4 F#4 E4 C#4 B3 A3")).toEqual(["leaps"]);
    expect(errors("פה", "major", "F4 A4 G4 C5 A4 D5 Bb4 C5 A4 G4 F4")).toContain("leaps");
  });

  it("hears the interval between two turning points", () => {
    const [v] = check("רה", "minor", "D4 F4 E4 G4 A4 Bb4 G4 A4 F4 E4 D4");
    expect([v.rule, v.severity, v.notes]).toEqual(["outline", "error", [2, 5]]);
  });

  it("only advises where it is a matter of measure", () => {
    for (const [tonic, mode, text, rule] of [
      ["דו", "major", "C4 E4 D4 G4 E4 F4 A4 G4 F4 E4 D4 C4", "run"],
      ["לה", "minor", "A4 C5 B4 D5 C5 E5 D5 C5 A4 G#4 A4", "pattern"],
      ["סי♭", "major", "Bb3 D4 C4 Eb4 F4 D4 G4 F4 D4 C4 Bb3", "variety"],
    ] as [string, Mode, string, string][])
      expect(check(tonic, mode, text).map((v) => [v.rule, v.severity])).toEqual([[rule, "warning"]]);
  });

  it("stops a repeated note, and a line without leaps", () => {
    expect(errors("דו", "major", "C4 D4 F4 F4 E4 G4 F4 E4 D4 C4")).toEqual(["repeat"]);
    expect(errors("פה", "major", "F4 G4 A4 Bb4 C5 Bb4 A4 G4 F4")).toEqual(["variety"]);
  });

  it("reads a line: peak, leaps and turns", () => {
    const l = line("A4 B4 C5 E5 D5 C5 A4 B4 G#4 A4");
    expect(peaksOf(l)).toEqual([3]);
    expect(leapsOf(l)).toEqual([3, 6, 8]);
    expect(turnsOf(l)).toEqual([0, 3, 6, 7, 8, 9]);
  });

  it("survives any notes at all", () => {
    const names = ["C4", "F#4", "Bb3", "B4", "E5", "G2", "Ab4", "D4"];
    for (let k = 0; k < 400; k++) {
      const text = Array.from({ length: 8 + (k % 9) }, (_, i) => names[(k * 7 + i * i * 3 + (k >> 3) * i) % names.length]).join(" ");
      for (const v of check("דו", k % 2 ? "major" : "minor", text)) {
        expect(v.message).not.toMatch(/undefined|null/);
        expect(v.notes.every((i) => i >= 0 && i < 8 + (k % 9))).toBe(true);
      }
    }
  });
});
