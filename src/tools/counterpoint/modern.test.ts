import { describe, expect, it } from "vitest";
import { formOf, isRow } from "../../twentieth/engine/rows";
import { mod12 } from "../../twentieth/engine/sonority";
import { diaOf, midiOf } from "../../workbook/pitch";
import { compose, errors, turned } from "./compose";
import { alternatives, readAll, recompose, rescues, withNote } from "./edit";
import { EXAMPLES } from "./examples";
import { captions, storyOf } from "./explain";
import { toMusicXml } from "./files";
import { layOut, rows } from "./page";
import { WAYS, Way, mirrored, numbersOf, stepIn } from "./modern";
import { Kind, Score, barOf } from "./score";
import { example, inspect, wish } from "./testing";

const pcs = (s: Score, v: number) => s.lines[v].flatMap((x) => (x.p ? [mod12(midiOf(x.p))] : []));

/** The promise of each way, looked at from outside. */
function bound(s: Score) {
  const b = s.bond!;
  s.lines.forEach((l, v) => {
    if (v === s.given) return;
    if (b.homes) {
      const home = b.homes[v]!;
      expect(home.tonic).not.toEqual(s.key.tonic);
      expect(l[l.length - 1].p!.letter).toBe(home.tonic.letter);
      expect(new Set(pcs(s, v)).size).toBeLessThanOrEqual(8);
    }
    if (b.forms) {
      expect(isRow(b.row!)).toBe(true);
      const order = b.forms[v]!.flatMap((x) => formOf(b.row!, x.form, x.from));
      expect(pcs(s, v)).toEqual(order.slice(0, pcs(s, v).length));
    }
    if (b.mirror?.voice === v) {
      const m = b.mirror;
      const mine = l.filter((x) => x.p);
      mine.forEach((x) => {
        const source = s.lines[s.given].find((y) => y.at + m.delay === x.at)!;
        expect(midiOf(x.p!)).toBe(midiOf(mirrored(source.p!, m)));
      });
      // rises turn into falls of the same size
      const theirs = s.lines[s.given].filter((x) => x.p);
      mine.slice(1).forEach((x, i) => expect(midiOf(x.p!) - midiOf(mine[i].p!)).toBe(midiOf(theirs[i].p!) - midiOf(theirs[i + 1].p!)));
    }
  });
}

describe("the style of the twentieth century", () => {
  for (const way of WAYS)
    it(`writes a second voice to every melody (${way})`, () => {
      for (const e of EXAMPLES)
        for (const kinds of [[null, 1], [5, null]] as (Kind | null)[][]) {
          const w = wish(e, kinds, { style: "modern", way });
          const { ideas } = compose(w, 3);
          expect(ideas.length, `${e.id} ${kinds}`).toBeGreaterThan(1);
          inspect(w, ideas);
          ideas.forEach(bound);
        }
    }, 40000);

  it("writes more voices", () => {
    for (const way of WAYS)
      for (const kinds of [[null, 5, 1], [1, 1, null, 1]] as (Kind | null)[][]) {
        const w = wish(example("hundredth"), kinds, { style: "modern", way });
        const { ideas } = compose(w, 2);
        expect(ideas.length, `${way} ${kinds}`).toBeGreaterThan(0);
        inspect(w, ideas);
        ideas.forEach(bound);
      }
  }, 40000);

  it("is freer than the other styles, and keeps the voices apart", () => {
    const w = wish(example("half"), [null, 1], { style: "modern", way: "free" });
    const s = compose(w, 1).ideas[0];
    // the other styles would call it full of mistakes
    expect(errors({ ...s, bond: undefined, style: "baroque" })).toBeGreaterThan(2);
    // two octaves in a row are still heard as one voice
    const [a, b] = s.lines[0];
    let two = withNote(s, 1, 0, { ...a.p!, octave: a.p!.octave - 1 });
    two = withNote(two, 1, 1, { ...b.p!, octave: b.p!.octave - 1 });
    expect(errors(two)).toBe(1);
  });

  it("goes on to further ideas", () => {
    for (const way of WAYS) {
      const w = wish(example("jacques"), [null, 5], { style: "modern", way });
      const first = compose(w, 3).ideas;
      const next = compose(w, 3, first, 301).ideas;
      expect(next.length, way).toBeGreaterThan(0);
      inspect(w, [...first, ...next]);
    }
    // two searches for every way of writing: the slowest of the lot on a busy computer
  }, 20000);

  it("composes again without leaving what holds it together", () => {
    for (const way of WAYS) {
      const w = wish(example("triple"), [null, 5], { style: "modern", way });
      const s = compose(w, 1).ideas[0];
      const whole = recompose(w, s, { voices: [1], from: 0, to: s.total, seed: 3 })!;
      expect(whole.lines[1]).not.toEqual(s.lines[1]);
      expect(whole.lines[0]).toEqual(s.lines[0]);
      expect(errors(whole)).toBe(0);
      bound(whole);
      const bar = barOf(s.meter);
      const one = recompose(w, s, { voices: [1], from: bar, to: 2 * bar, seed: 3 });
      if (way === "mirror") expect(one).toBeNull();
      else if (one) {
        const outside = (x: Score) => x.lines[1].filter((n) => n.at < bar || n.at >= 2 * bar);
        expect(outside(one)).toEqual(outside(s));
        if (way === "keys") bound({ ...one });
        if (way === "row") bound(one);
      } else expect(way).toBe("row");
    }
  });

  it("offers notes of the same scale or the same place in the row, and names what leaves it", () => {
    const at = (way: Way) => compose(wish(example("major"), [null, 1], { style: "modern", way }), 1).ideas[0];
    for (const way of WAYS) {
      const s = at(way);
      s.lines[1].forEach((x, i) => {
        if (!x.p) return;
        for (const p of alternatives(s, 1, i)) {
          const t = withNote(s, 1, i, p);
          expect(errors(t)).toBe(0);
          expect(readAll(t).remarks).toEqual([]);
        }
        const story = storyOf(s, readAll(s), 1, i);
        expect(story.book).toBe("twentieth");
        expect(story.unit).toMatch(/^(01|16|18|19)$/);
      });
      if (way === "mirror") expect(alternatives(s, 1, 2)).toEqual([]);
      else expect(alternatives(s, 1, 2).length).toBeGreaterThan(0);
      if (way === "free") continue;
      // a note by hand leaves the bond: allowed, and said
      const wrong = { ...s.lines[1][2].p!, alter: s.lines[1][2].p!.alter > 0 ? 0 : s.lines[1][2].p!.alter + 1 };
      const names = { keys: "scale", mirror: "mirror", row: "row" };
      const said = readAll(withNote(s, 1, 2, wrong)).remarks.map((r) => `${r.severity}:${r.rule}`);
      if (way !== "keys") expect(said).toContain(`warning:${names[way]}`);
    }
    const s = at("keys");
    const p = s.lines[1][3].p!;
    expect(diaOf(stepIn(s, 1, p, 1)) - diaOf(p)).toBe(1);
    expect(midiOf(stepIn(at("free"), 1, p, -1)) - midiOf(p)).toBe(-1);
  });

  it("lets the voices change places with their bonds", () => {
    let done = 0;
    for (const way of WAYS)
      for (const s of compose(wish(example("major"), [null, 1], { style: "modern", way }), 3).ideas) {
        const t = turned(s);
        if (!t) continue;
        done += 1;
        bound(t);
        expect(readAll(t).remarks).toEqual([]);
      }
    expect(done).toBeGreaterThan(8);
  });

  it("numbers the row on the page and goes into files", () => {
    const s = compose(wish(example("jig"), [null, 5], { style: "modern", way: "row" }), 1).ideas[0];
    const numbers = numbersOf(s, 1).filter((x) => x !== null);
    expect(numbers).toEqual(numbers.map((_, i) => (i % 12) + 1));
    const { numerals } = rows(s, layOut(s), readAll(s), "roles");
    expect(numerals!.filter(Boolean)).toEqual(numbers.map(String));
    expect(toMusicXml(s, ["1", "2"], "x", 90)).toContain("<alter>");
  });

  it("speaks plainly", () => {
    for (const way of WAYS) {
      const { ideas } = compose(wish(example("major"), [null, 1, 1], { style: "modern", way }), 3);
      const words = captions(ideas, ideas.map(readAll)).flatMap((x) => [x.title, x.text]).join(" ");
      expect(words).not.toMatch(/undefined|null|NaN|—|\u0302|מושלם/);
    }
    const w = wish(example("major"), [null, 1], { style: "modern", way: "mirror" });
    for (const { patch } of rescues(w)) expect(compose({ ...w, ...patch }, 1).ideas.length).toBeGreaterThan(0);
  });
});
