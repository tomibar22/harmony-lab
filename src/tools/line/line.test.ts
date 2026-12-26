import { describe, expect, it } from "vitest";
import { note } from "../../workbook/notes";
import { readChart, Home } from "../solo/chart";
import { placesOf } from "../solo/hands";
import { Note, readLine } from "./roles";

const C: Home = { sharps: 0, mode: "major" };
const Am: Home = { sharps: 0, mode: "minor" };
/** "D4 F4:1 -": eighths, or as long as the number says; a dash is a rest. */
const lineOf = (text: string): Note[] => {
  let at = 0;
  return text.split(/\s+/).filter((w) => w !== "|").flatMap((w) => {
    const [n, d] = w.split(":");
    const dur = Number(d ?? 0.5);
    const here = at;
    at += dur;
    return n === "-" ? [] : [{ p: note(n), at: here, dur }];
  });
};
const roles = (chords: string, text: string, home = C) => readLine(lineOf(text), placesOf(readChart(chords, home).bars), home).map((t) => t.role).join(" ");

describe("what a note does", () => {
  it("knows the chord and its colours", () => {
    expect(roles("Dm7", "D4 F4 A4 C5 E5 G5 B5:1")).toBe("chord chord chord chord colour colour colour");
    expect(roles("Cmaj7", "E4:1 F4 G4 A4 B4:1.5")).toBe("chord step chord colour chord");
  });
  it("hears altered notes over a dominant only", () => {
    expect(roles("G7", "B4 Ab4 G4 Bb4 Eb4 D4")).toBe("chord tense chord tense tense chord");
    expect(roles("Dm7", "F4 Eb4 D4:3")).toBe("chord near chord");
  });
  it("finds a target wrapped from both sides", () => {
    expect(roles("Dm7 | G7", "D4 E4 F4 A4 C5 A4 C5 A#4 | B4:4")).toBe("chord colour chord chord chord chord wrap wrap chord");
    expect(roles("Cmaj7", "G4 F4 D#4 E4:2")).toBe("chord wrap wrap chord");
  });
  it("follows two half steps into one target", () => {
    expect(roles("Cmaj7", "C5 A4 F4 F#4 G4:2")).toBe("chord colour step near chord");
    expect(roles("Dm7", "D5 C5 B4 Bb4 A4:2")).toBe("chord chord colour near chord");
    expect(roles("Cmaj7", "D5 Db5 C5:3")).toBe("colour near chord");
  });
  it("hears the next chord before its time", () => {
    // C and E already over G7, on their way to C
    expect(roles("G7 | Cmaj7", "G4 B4 D5 F5 D5 B4 C5 E5 | G5:4")).toMatch(/ahead ahead chord$/);
    // pushed over the barline
    expect(roles("Dm7 | G7", "-:3 - B4:2.5")).toBe("ahead");
    // a passing sixth that walks on is no news from the next chord
    expect(roles("G7 | Cmaj7", "-:2 G5 F5 E5 | D5 C5:3")).not.toMatch(/ahead/);
  });
  it("hears the last chord stay", () => {
    expect(roles("Dm7 | G7", "D4:1 F4:1 A4:1 C5:1 | C5 B4:3")).toBe("chord chord chord chord held chord");
  });
  it("uses the leaning scale over a dominant in minor", () => {
    expect(roles("E7b9 | Am6", "E5 D5 C5 B4 A4 G#4 F4 E4 | C5:4", Am)).toBe("chord chord tense chord step chord tense chord chord");
  });
  it("says when a note is left hanging", () => {
    expect(roles("Cmaj7", "E4 Ab4 E5 G5:2")).toBe("chord free chord chord");
  });
});
