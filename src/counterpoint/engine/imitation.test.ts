import { describe, expect, it } from "vitest";
import { echoOf, entries, shiftHe } from "./imitation";
import { PieceText, readPiece } from "./piece";
import { checkPiece } from "./species";

const A: PieceText["key"] = ["לה", "minor"];
const rules = (p: PieceText) => checkPiece(readPiece(p)).map((r) => `${r.severity} ${r.rule}`);
const LOW = "5 rh A4h | C5q B4q A4q G4q | A4h B4h | B4q G4q A4q B4q | A4h. G4q | E4h F4h | F4q A4q G#4h | A4w";
const HIGH = "5 rw | rh D5h | F5q E5q D5q C5q | D5h C5h | C5q D5q C5q B4q | C5h. D5q | C5h B4h | A4w";

describe("imitation", () => {
  it("measures the distance, the interval and how long it lasts", () => {
    const piece = readPiece({ key: A, voices: [HIGH, LOW] });
    expect(entries(piece)).toEqual([1, 0]);
    const e = echoOf(piece, { voice: 1 }, { voice: 0 });
    expect([e.delay, e.by, e.count, e.strict, e.tonal]).toEqual([4, 3, 6, true, []]);
    expect(shiftHe(e.by)).toBe("קוורטה למעלה");
  });
  it("hears a tonal answer: a fifth answered by a fourth", () => {
    const piece = readPiece({ key: ["פה", "major"], voices: ["x rw | C5q F5q E5q F5q | G5w", "x F3q C4q A3q Bb3q | C4q A3q C4q D4q | C4w"] });
    const e = echoOf(piece, { voice: 1 }, { voice: 0 });
    expect([e.by % 7, e.count, e.tonal]).toEqual([4, 5, [1]]);
  });
  it("accepts any answer that repeats what was heard before it, and nothing less", () => {
    expect(rules({ key: A, voices: [HIGH, LOW], echo: { by: 3 } })).toEqual([]);
    expect(rules({ key: A, voices: [HIGH, LOW], echo: {} })).toEqual([]);
    expect(rules({ key: A, voices: [HIGH, LOW], echo: { by: 4 } })).toContain("error imitation");
    expect(rules({ key: A, voices: [HIGH, LOW], echo: { by: 3, notes: 7 } })).toContain("error imitation");
    expect(rules({ key: A, voices: [HIGH.replace("F5q", "E5q"), LOW], echo: { by: 3 } })).toContain("error imitation");
  });
});

describe("two florid voices", () => {
  const CF = "cf C3 F3 E3";
  const part = (hi: string, lo: string) => rules({ key: ["דו", "major"], starts: false, ends: false, voices: [hi, lo, CF] });
  it("lets one voice hold while the other moves", () => {
    expect(part("5 C5h. B4q | A4h D5h | C5w", "5 E4q G4q A4q E4q | F4q E4q F4q A4q | G4w")).toEqual([]);
    expect(part("5 C5w | D5q E5q F5q D5q | C5w", "5 G4q A4q F4q G4q | F4h. A4q | G4w")).toEqual([]);
  });
  it("does not let both of them stand still", () => {
    expect(part("5 C5h. B4q | A4h D5h | C5w", "5 E4h. G4q | F4q E4q F4q A4q | G4w")).toEqual(["error rhythm"]);
  });
  it("wants the third quarter of a dotted half to agree with a note struck against it", () => {
    expect(part("5 C5h. B4q | A4h D5h | C5w", "5 E4q C4q D4q E4q | F4q E4q F4q A4q | G4w")).toEqual(["error dissonance"]);
  });
  it("is still strict with a florid voice that is alone", () => {
    expect(rules({ key: ["דו", "major"], starts: false, ends: false, voices: ["5 C5h. B4q | A4h D5h | C5w", "cf C4 F4 E4"] })).toContain("error rhythm");
  });
});
