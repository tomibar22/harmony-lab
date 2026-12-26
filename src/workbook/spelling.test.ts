import { describe, expect, it } from "vitest";
import { signatureAlters } from "../components/engraveBase";
import { readMessage } from "../engine/midi";
import { line, note, noteText } from "./notes";
import { MAJOR_KEYS_WB, MINOR_KEYS_WB, diaOf, midiOf, spellScale } from "./pitch";
import { otherName, reach, spellKey, spellings } from "./spelling";

const inKey = (vex: string, midi: number, near?: string) => noteText(spellKey(midi, { alters: signatureAlters(vex), minor: vex.endsWith("m"), near: near ? [note(near)] : [] }));

describe("naming the keys of a piano", () => {
  it("knows every way to write a key", () => {
    for (let m = 21; m <= 108; m++) for (const p of spellings(m, true)) expect(midiOf(p)).toBe(m);
    expect(spellings(60).map(noteText).sort()).toEqual(["B#3", "C4"]);
    expect(spellings(61, true).map(noteText).sort()).toEqual(["B##3", "C#4", "Db4"]);
  });

  it("writes every scale as its signature does", () => {
    for (const key of [...MAJOR_KEYS_WB, ...MINOR_KEYS_WB]) {
      const forms = key.mode === "major" ? (["natural"] as const) : (["natural", "harmonic", "melodic"] as const);
      for (const form of forms) {
        const scale = spellScale({ ...key.tonic, octave: 4 }, key.mode, form);
        // double sharps are not offered by themselves
        if (scale.some((p) => Math.abs(p.alter) > 1)) continue;
        scale.forEach((p, i) => expect(inKey(key.vex, midiOf(p), i ? noteText(scale[i - 1]) : undefined), `${key.vex} ${form}`).toBe(noteText(p)));
      }
    }
  });

  it("raises towards what comes and lowers where the key does", () => {
    expect(inKey("C", 66)).toBe("F#4");
    expect(inKey("C", 70)).toBe("Bb4");
    expect(inKey("C", 61)).toBe("C#4");
    expect(inKey("C", 68, "A4")).toBe("G#4");
    expect(inKey("C", 68, "G4")).toBe("Ab4");
    expect(inKey("Am", 68)).toBe("G#4");
    expect(inKey("Gm", 66)).toBe("F#4");
    expect(inKey("Eb", 69)).toBe("A4");
  });

  it("keeps a sign that already holds in the bar", () => {
    const alters = signatureAlters("C");
    const held = note("Db4");
    expect(noteText(spellKey(61, { alters, inForce: (dia) => (dia === diaOf(held) ? -1 : alters[dia % 7]) }))).toBe("Db4");
  });

  it("learns from the neighbours where there is no signature", () => {
    for (const text of ["Db4 Eb4 F4 Gb4 Ab4 Bb4 C5 Db5", "F#4 G#4 A#4 B4 C#5 D#5 E#5 F#5", "Ab2 Bb2 C3 Db3 Eb3 F3 G3 Ab3", "C4 Eb4 G4", "B3 D#4 F#4 A4", "Bb3 D4 F4 Ab4"]) {
      const want = line(text);
      const got = [want[0]];
      for (const p of want.slice(1)) got.push(spellKey(midiOf(p), { near: [...got].reverse() }));
      expect(got.map(noteText).join(" ")).toBe(text);
    }
  });

  it("turns to the other name and back", () => {
    const g = note("G#4");
    expect(noteText(otherName(g)!)).toBe("Ab4");
    expect(noteText(otherName(otherName(g)!)!)).toBe("G#4");
    expect(noteText(otherName(note("B3"))!)).toBe("Cb4");
    expect(otherName(note("D4"))).toBeNull();
    const seen = new Set<string>();
    let p = note("D4");
    for (let i = 0; i < 3; i++) seen.add(noteText((p = otherName(p, true)!)));
    expect([...seen].sort()).toEqual(["C##4", "D4", "Ebb4"]);
  });

  it("brings a note into the reach of its voice by octaves", () => {
    const span: [number, number] = [diaOf(note("E2")), diaOf(note("C4"))];
    expect(reach(72, span)).toBe(60);
    expect(reach(24, span)).toBe(48);
    expect(reach(50, span)).toBe(50);
  });

  it("reads what a keyboard sends", () => {
    expect(readMessage([0x90, 60, 127])).toEqual({ on: true, midi: 60, vel: 1 });
    expect(readMessage([0x93, 60, 0])).toEqual({ on: false, midi: 60 });
    expect(readMessage([0x80, 60, 40])).toEqual({ on: false, midi: 60 });
    expect(readMessage([0xb0, 64, 127])).toBeNull();
    expect(readMessage([0xf8])).toBeNull();
  });
});
