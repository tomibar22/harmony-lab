import { describe, expect, it } from "vitest";
import { midiOf } from "../../workbook/pitch";
import { compose, errors, turned } from "./compose";
import { alternatives, readAll, recompose, rescues, withNote } from "./edit";
import { captions, storyOf } from "./explain";
import { toMidi, toMusicXml } from "./files";
import { barsOf, layOut, pieces, rows } from "./page";
import { readMusicXml } from "./readxml";
import { Q, barOf } from "./score";
import { example, inspect, wish } from "./testing";

describe("working on an idea", () => {
  it("finds the canon in Frère Jacques, note for note", () => {
    const w = wish(example("jacques"), [null, 5], { echo: true, style: "renaissance" });
    const { ideas } = compose(w, 2);
    inspect(w, ideas);
    const { echo, lines } = ideas[0];
    expect(echo!.notes).toBeGreaterThanOrEqual(7);
    const mine = lines[1].filter((x) => x.p).slice(0, echo!.notes - 1);
    mine.forEach((x, i) => {
      expect(x.p!.letter).toBe((((lines[0][i].p!.letter + echo!.by) % 7) + 7) % 7);
      expect(x.at).toBe(lines[0][i].at + echo!.delay);
    });
  });

  it("writes voices that can change places", () => {
    for (const id of ["major", "half"]) {
      const w = wish(example(id), [null, 5], { turn: true, style: "baroque" });
      const { ideas } = compose(w, 1);
      expect(ideas.length).toBe(1);
      const t = turned(ideas[0])!;
      expect(errors(t)).toBe(0);
      expect(t.given).toBe(1);
    }
  });

  it("goes on to further ideas", () => {
    const w = wish(example("jacques"), [null, 5], { style: "baroque" });
    const first = compose(w, 3).ideas;
    const next = compose(w, 3, first, 301).ideas;
    expect(next.length).toBeGreaterThan(0);
    inspect(w, [...first, ...next]);
    expect(new Set(captions([...first, ...next], [...first, ...next].map(readAll)).map((x) => x.title)).size).toBe(first.length + next.length);
  });

  it("composes one bar or one voice again and leaves the rest", () => {
    const w = wish(example("triple"), [null, 5, 1], { style: "baroque" });
    const s = compose(w, 1).ideas[0];
    const bar = barOf(s.meter);
    let done = 0;
    for (let k = 1; k < 5; k++) {
      const t = recompose(w, s, { voices: [1], from: k * bar, to: (k + 1) * bar, seed: k });
      if (!t) continue;
      done += 1;
      expect(t.lines[0]).toEqual(s.lines[0]);
      expect(t.lines[2].map((x) => x.p)).toEqual(s.lines[2].map((x) => x.p));
      const outside = (l: typeof s.lines[0]) => l.filter((x) => x.at < k * bar || x.at >= (k + 1) * bar).map((x) => [x.at, x.p && midiOf(x.p)]);
      expect(outside(t.lines[1])).toEqual(outside(s.lines[1]));
      expect(errors(t)).toBe(0);
    }
    expect(done).toBeGreaterThan(1);
    const whole = recompose(w, s, { voices: [1], from: 0, to: s.total, seed: 9 })!;
    expect(whole.lines[2].map((x) => x.p)).toEqual(s.lines[2].map((x) => x.p));
    expect(whole.lines[1]).not.toEqual(s.lines[1]);
  });

  it("offers other notes that break nothing, and sees what a wrong one breaks", () => {
    const w = wish(example("major"), [null, 1]);
    const s = compose(w, 1).ideas[0];
    let offered = 0;
    s.lines[1].forEach((x, i) => {
      for (const p of alternatives(s, 1, i)) {
        offered += 1;
        expect(errors(withNote(s, 1, i, p))).toBe(0);
      }
      expect(storyOf(s, readAll(s), 1, i).name).toBeTruthy();
      const bad = { ...x.p!, letter: s.lines[0][i].p!.letter, octave: s.lines[0][i].p!.octave - 1, alter: 0 };
      const clash = withNote(s, 1, i, { ...bad, letter: (bad.letter + 1) % 7 });
      expect(readAll(clash).remarks.some((r) => r.severity === "error")).toBe(true);
    });
    expect(offered).toBeGreaterThan(3);
  });

  it("suggests a way out only if it works", () => {
    const w = wish(example("major"), [null, 4]);
    for (const { patch } of rescues(w, 2)) expect(compose({ ...w, ...patch }, 1).ideas.length).toBeGreaterThan(0);
  });

  it("cuts values where the bar asks for it", () => {
    expect(pieces(0, 16, [4, 4], 0)).toEqual([16]);
    expect(pieces(8, 16, [4, 4], 0)).toEqual([8, 8]);
    expect(pieces(4, 8, [4, 4], 0)).toEqual([8]);
    expect(pieces(6, 6, [4, 4], 0)).toEqual([2, 4]);
    expect(pieces(4, 8, [6, 8], 0)).toEqual([2, 6]);
    expect(pieces(0, 12, [6, 8], 0)).toEqual([12]);
    expect(pieces(0, 8, [4, 4], 4)).toEqual([4, 4]);
    expect(barsOf(36, [4, 4], 4)).toEqual([4, 16, 16]);
  });

  it("writes files that can be read back", () => {
    for (const id of ["jacques", "hundredth", "jig", "triple"]) {
      const e = example(id);
      const w = wish(e, [null, 5], { style: "classical" });
      const s = compose(w, 1).ideas[0];
      const text = toMusicXml(s, ["עליון", "תחתון"], "Counterpoint", 90);
      const back = readMusicXml(text)!;
      expect(back.meter).toEqual(s.meter);
      expect(back.upbeat * Q).toBe(s.upbeat);
      expect(back.sharps).toBe(s.key.sharps);
      expect(back.notes.map((x) => [x.p && midiOf(x.p), x.dur * Q])).toEqual(s.lines[0].map((x) => [x.p && midiOf(x.p), x.dur]));
      expect((text.match(/<measure /g) ?? []).length).toBe(2 * barsOf(s.total, s.meter, s.upbeat).length);
      const midi = toMidi(s, 90);
      expect([...midi.slice(0, 4)]).toEqual([0x4d, 0x54, 0x68, 0x64]);
      // the chunks fill the file to the last byte
      let at = 14;
      for (let k = 0; k < 3; k++) at += 8 + ((midi[at + 4] << 24) | (midi[at + 5] << 16) | (midi[at + 6] << 8) | midi[at + 7]);
      expect(at).toBe(midi.length);
    }
    expect(readMusicXml("<nothing/>")).toBeNull();
  });

  it("numbers what is heard", () => {
    const s = compose(wish(example("major"), [null, 1]), 1).ideas[0];
    const page = layOut(s);
    const { numerals } = rows(s, page, readAll(s), "intervals");
    expect(numerals).toHaveLength(page.onsets.length);
    expect(numerals!.every((x) => ["1", "3", "5", "6", "8", "10", "12"].includes(x!) || Number(x) > 10)).toBe(true);
  });
});
