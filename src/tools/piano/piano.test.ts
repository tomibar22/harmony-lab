import { describe, expect, it } from "vitest";
import { chroma, mod12 } from "../../engine/chords";
import { Mode, keyOf, midiOf } from "../../workbook/pitch";
import { DRILLS, TOUR, keysOf, nextKey } from "./drills";
import { Hands, Position, faults, judge, read, realize } from "./engine";
import { perform } from "./play";
import { MODULATIONS } from "./modulations";
import { goalOf, inMode, placeOf, search, shelves } from "./shelves";
import { Option, TUNES, notesOf, optionsAt, recognize, wordsOf } from "./tunes";
import { atPiano, fingerFor, wayTo } from "./words";

const MODES: Mode[] = ["major", "minor"];
const PLACES: Position[] = [0, 1, 2];
const all = DRILLS.flatMap((d) => MODES.filter((m) => d[m]).map((mode) => ({ d, mode })));
const stepsOf = (d: (typeof DRILLS)[number], mode: Mode, sharps: number) => read(d[mode]!, keysOf(d, keyOf(sharps, mode)));

describe("the progressions", () => {
  it("have names of their own, and a mode to be played in", () => {
    expect(new Set(DRILLS.map((d) => d.id)).size).toBe(DRILLS.length);
    for (const d of DRILLS) {
      expect(d.major || d.minor, d.id).toBeTruthy();
      if (d.home) expect(d[d.home.mode], d.id).toBeTruthy();
    }
  });

  it.each(all)("$d.id in $mode can be played without a fault from every position", ({ d, mode }) => {
    for (const sharps of [0, 5, -4])
      for (const pos of PLACES) {
        const steps = stepsOf(d, mode, sharps);
        const model = realize(steps, pos, { sequence: d.sequence, closes: !d.open })!;
        expect(model?.clean, `${sharps} ${pos}`).toBe(true);
        expect(mod12(model.hands[0].r[2])).toBe(chroma(steps[0].spec.tones[pos]));
        model.hands.forEach((h, i) => {
          expect(h.b).toBeLessThan(h.r[0]);
          expect(h.r[2] - h.r[0]).toBeLessThanOrEqual(12);
          const f = faults({ step: steps[i], hands: h }, i ? { step: steps[i - 1], hands: model.hands[i - 1] } : null, { sequence: d.sequence, ending: !d.open && i === steps.length - 1 });
          expect(f.filter((v) => v.severity === "error")).toEqual([]);
        });
      }
  });

  it("are read in all twenty-four keys", () => {
    for (const { d, mode } of all)
      for (const k of TOUR.filter((x) => x.mode === mode)) {
        const steps = stepsOf(d, mode, k.sharps);
        expect(steps.every((s) => s.spec.tones.every((t) => Math.abs(t.alter) <= 2)), `${d.id} ${k.sharps}`).toBe(true);
      }
  });

  it("say in figures what stands over the bass", () => {
    const figs = (text: string, sharps: number, mode: Mode) => read(text, [keyOf(sharps, mode)]).map((s) => s.figs.join("/"));
    expect(figs("I ii6 Cad64 V7 I", 0, "major")).toEqual(["", "6", "6/4", "7", ""]);
    expect(figs("i iv V{4} V i", -3, "minor")).toEqual(["", "", "4", "♮3", ""]);
    expect(figs("I IV6{7} IV6 I{9} I", 0, "major")).toEqual(["", "7", "6", "9", "8"]);
  });

  it("keep a suspended note where it was", () => {
    const steps = read("IV V{4} V", [keyOf(0, "major")]);
    const iv = { step: steps[0], hands: { b: 41, r: [60, 65, 69] } as Hands };
    expect(judge(steps[1], { b: 43, r: [60, 62, 67] }, iv)!.errors).toEqual([]);
    expect(judge(steps[1], { b: 43, r: [62, 67, 72] }, iv)!.errors.map((v) => v.rule)).toContain("preparation");
  });
});

describe("modulations", () => {
  const turning = MODULATIONS.flatMap((g) => g.drills);
  const names = (id: string, mode: Mode, sharps: number) => keysOf(DRILLS.find((d) => d.id === id)!, keyOf(sharps, mode)).map((k) => k.nameHe).join(" ");
  it("turn once, and close in the key they promise", () => {
    for (const d of turning)
      for (const mode of MODES.filter((m) => d[m])) {
        expect(d[mode]!.split("=").length, d.id).toBe(2);
        expect(d[mode]!.endsWith(d.to![mode]!.mode === "major" ? " I" : " i"), d.id).toBe(true);
        expect(goalOf(d, mode), `${d.id} ${mode}`).toBeTruthy();
      }
  });
  it("lead where the ear expects them", () => {
    expect(names("m1", "major", 0)).toBe("דו מז'ור סול מז'ור");
    expect(names("n1", "minor", -3)).toBe("דו מינור רה♭ מז'ור");
    expect(names("n6", "major", 0)).toBe("דו מז'ור סי מינור");
    expect(names("f12", "minor", -3)).toBe("דו מינור סי♭ מינור");
    expect(names("m9", "minor", -3)).toBe("דו מינור לה♭ מז'ור");
  });
  it("carry a chord over a held bass, and two notes that are late together", () => {
    const d = turning.find((x) => x.id === "m7")!;
    const steps = stepsOf(d, "minor", -3);
    const { hands } = realize(steps, 2)!;
    expect(hands.slice(0, 4).map((h) => mod12(h.b))).toEqual([0, 0, 0, 0]);
    const late = hands[6].r.map(mod12);
    expect(late.sort((a, b) => a - b)).toEqual([1, 5, 7]);
    expect(late.every((pc) => hands[5].r.map(mod12).includes(pc))).toBe(true);
    expect(steps[6].figs.join()).toBe("9,5,4");
  });
});

describe("the library", () => {
  it("has a place for everything, once", () => {
    for (const mode of MODES) {
      const ids = shelves(mode).flatMap((s) => s.groups.flatMap((g) => g.entries.map((e) => e.id)));
      expect(new Set(ids).size).toBe(ids.length);
      for (const d of DRILLS) if (d[mode] || !d.to) expect(ids, d.id).toContain(d.id);
      for (const s of shelves(mode)) for (const g of s.groups) for (const e of g.entries) if (e.drill) expect(e.drill[e.mode], e.id).toBeTruthy();
    }
  });
  it("knows what stands next", () => {
    const at = placeOf("m1", "major")!;
    expect([at.prev!.id, at.next!.id, at.group.goal, at.at]).toEqual(["tov", "m2", "V", 1]);
    expect(placeOf("three", "major")!.prev).toBeUndefined();
  });
  it("finds by degrees, by words and by the key a way leads to", () => {
    const c = { sharps: 0, mode: "major" as Mode };
    const ids = (q: string) => search(q, c).flatMap((g) => g.entries.map((e) => e.id));
    expect(ids("bII6")).toEqual(expect.arrayContaining(["neap", "n1", "n6"]));
    expect(ids("ii42 V65 I")).toEqual(expect.arrayContaining(["ii42", "m3"]));
    expect(ids("V43")).not.toContain("three");
    expect(ids("פוליה")).toEqual(["folia"]);
    expect(ids("סי מינור")).toEqual(["n6"]);
    expect(ids("vii°7 משניים")).toEqual(["dimsec"]);
    expect(ids("אין דבר כזה")).toEqual([]);
  });
  it("keeps the tonic when the mode is turned", () => {
    expect(inMode({ sharps: 0, mode: "major" }, "minor")).toEqual({ sharps: -3, mode: "minor" });
    // only a key comes back, whatever else the place it was asked from holds
    expect(inMode({ sharps: 2, mode: "major", what: "x" } as never, "major")).toEqual({ sharps: 2, mode: "major" });
    for (const k of TOUR) expect(inMode(inMode(k, k.mode === "major" ? "minor" : "major"), k.mode)).toEqual(k);
  });
});

describe("judging", () => {
  const steps = read("I IV V I", [keyOf(0, "major")]);
  const iv = { step: steps[1], hands: { b: 41, r: [65, 69, 72] } as Hands };
  it("hears parallels, wrong notes and missing ones", () => {
    expect(judge(steps[2], { b: 43, r: [67, 71, 74] }, iv)!.errors.map((v) => v.rule)).toContain("parallel-fifths");
    expect(judge(steps[2], { b: 43, r: [62, 67, 71] }, iv)!.errors).toEqual([]);
    expect(judge(steps[2], { b: 43, r: [62, 67, 72] }, iv)!.errors.map((v) => v.rule)).toContain("wrong-tone");
    expect(judge(steps[2], { b: 43, r: [62, 67] }, iv)!.errors.map((v) => v.rule)).toContain("incomplete");
    expect(judge(steps[2], { b: 43, r: [62] }, iv)).toBeNull();
  });
  it("lets the bass be played in any octave", () => {
    expect(judge(steps[2], { b: 55 - 24, r: [62, 67, 71] }, iv)!.errors).toEqual([]);
  });
  it("wants the leading tone to rise in a deceptive cadence", () => {
    const [v, vi] = read("V vi", [keyOf(0, "major")]);
    const from = { step: v, hands: { b: 43, r: [62, 67, 71] } as Hands };
    expect(judge(vi, { b: 45, r: [60, 64, 69] }, from)!.errors.map((x) => x.rule)).toContain("leading-tone");
    expect(judge(vi, { b: 45, r: [60, 64, 72] }, from)!.errors).toEqual([]);
  });
});

describe("fingers", () => {
  it.each(PLACES)("land on the model when its new keys are tapped one after another, from position %i", (pos) => {
    let [fine, count] = [0, 0];
    for (const { d, mode } of all) {
        const steps = stepsOf(d, mode, 0);
        const { hands } = realize(steps, pos, { sequence: d.sequence, closes: !d.open })!;
        for (let i = 1; i < steps.length; i++) {
          if (new Set(hands[i].r).size < 3 || new Set(hands[i - 1].r).size < 3) continue;
          const pcs = steps[i].spec.tones.map(chroma);
          for (const keys of [[...hands[i].r], [...hands[i].r].reverse()]) {
            let r: number[] = [...hands[i - 1].r];
            for (const k of keys) if (!r.includes(k)) r = [...r.filter((x) => x !== fingerFor(r, k, pcs, hands[i].b)), k];
            count++;
            if (r.sort((a, b) => a - b).join() === hands[i].r.join()) fine++;
          }
        }
      }
    expect(fine / count).toBeGreaterThan(0.95);
  }, 20000);
});

describe("melodies", () => {
  it.each(TUNES)("$id is led home by the first advice at every note", (t) => {
    for (const sharps of [t.home, 4, -4]) {
      const key = keyOf(sharps, t.mode);
      const notes = notesOf(t, key);
      const melody = notes.map((n) => midiOf(n.p));
      const words = wordsOf(key);
      let from: Option | null = null;
      melody.forEach((m, i) => {
        const o: Option = optionsAt(words, melody, i, from)[0];
        expect(o, `${sharps} ${i}`).toBeTruthy();
        expect(o.hands.r[2]).toBe(m);
        const x = recognize(words, { b: o.hands.b, r: [...new Set(o.hands.r)] }, i, melody.length, from)!;
        expect(x.grammar).toBeNull();
        expect(x.verdict.errors).toEqual([]);
        from = { step: x.step, hands: x.verdict.hands };
      });
      expect(from!.step.label.toUpperCase()).toBe("I");
    }
  });
  it("are not left without a dominant", () => {
    const t = TUNES.find((x) => x.id === "old")!;
    const key = keyOf(0, "major");
    const melody = notesOf(t, key).map((n) => midiOf(n.p));
    const words = wordsOf(key);
    const ii = words.find((w) => w.label === "ii6")!;
    const n = melody.length;
    expect(recognize(words, { b: 41, r: [melody[n - 2] - 5, melody[n - 2]] }, n - 2, n, null)?.step.label ?? ii.label).toBe("ii6");
    expect(optionsAt(words, melody, n - 2, null).every((o) => /V|vii|Cad/.test(o.step.label))).toBe(true);
  });
});

describe("words", () => {
  it("tell which fingers stay and which move, and speak of the hand", () => {
    const steps = read("I IV V", [keyOf(0, "major")]);
    const [a, b, c]: Hands[] = [{ b: 48, r: [64, 67, 72] }, { b: 41, r: [65, 69, 72] }, { b: 43, r: [62, 67, 71] }];
    expect(wayTo({ step: steps[0], hands: a }, { step: steps[1], hands: b })).toBe("הבס יורד קווינטה. דו נשאר במקום. מי וסול עולים.");
    expect(wayTo({ step: steps[1], hands: b }, { step: steps[2], hands: c })).toBe("הבס עולה סקונדה. אין צליל משותף, וכל היד זזה. פה, לה ודו יורדים.");
    expect(atPiano("קווינטות מקבילות בין סופרן לאלט")).toBe("קווינטות מקבילות בין הקול העליון לקול השני");
    expect(atPiano("הצליל המוביל סי בטנור צריך לעלות אל דו")).toBe("הצליל המוביל סי בקול השלישי צריך לעלות אל דו");
  });
  it("go round the keys, and past those a drill cannot be played in", () => {
    const folia = DRILLS.find((d) => d.id === "folia")!;
    let at: { sharps: number; mode: Mode } = { sharps: -1, mode: "minor" };
    const seen = new Set<number>();
    for (let k = 0; k < 12; k++) {
      at = nextKey(folia, at);
      expect(at.mode).toBe("minor");
      seen.add(at.sharps);
    }
    expect(seen.size).toBe(12);
  });
});

it("every way of playing lights every chord once, in time", () => {
  const steps = read("I V7 I", [keyOf(0, "major")]);
  const { hands } = realize(steps, 0)!;
  for (const feel of ["block", "prelude", "alberti", "waltz"] as const) {
    const seq = perform(hands, feel);
    expect(seq.filter((e) => e.idx !== undefined).map((e) => e.idx)).toEqual([0, 1, 2]);
    expect(seq.every((e) => e.dur > 0 && e.vel! > 0 && e.vel! <= 1)).toBe(true);
  }
});
