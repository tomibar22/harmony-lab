import { describe, expect, it } from "vitest";
import { checkFiguration } from "../../engine/figuration";
import { RuleId, VOICES } from "../../engine/voiceLeading";
import { line } from "../../workbook/notes";
import { keyOf, midiOf } from "../../workbook/pitch";
import { propose } from "./engine";
import { EXAMPLES, rhythmOf } from "./examples";
import { Decorated, KINDS, Motion, choicesAt, decorate, pinKey, proofread, tell } from "./ornament";
import { layOut, writeLine } from "./page";
import { toMusicXml } from "./musicxml";
import { barsOf, pieces, requestTime, timeLine, weightAt } from "./time";

const n = (text: string, durs: number[]) => line(text).map((p, i) => ({ p, dur: durs[i] }));

describe("time", () => {
  it("weighs beats, upbeat included", () => {
    expect([0, 1, 2, 3, 4, 5, 1.5].map((t) => weightAt(t, [4, 4], 1))).toEqual([1, 3, 1, 2, 1, 3, 0]);
    expect([0, 1, 2, 3].map((t) => weightAt(t, [3, 4], 0))).toEqual([3, 1, 1, 3]);
    expect(barsOf(12, [4, 4], 1)).toEqual([1, 4, 4, 3]);
  });

  it("gives a chord to notes on the beat, and none to those between", () => {
    const t = timeLine(n("C4 D4 E4 F4 G4", [1, 0.5, 0.5, 2, 4]), [], [4, 4], 0);
    expect(t.slots.map((s) => [s.start, s.dur, s.inside.length])).toEqual([[0, 1, 0], [1, 1, 1], [2, 2, 0], [4, 4, 0]]);
  });

  it("can change chords under a long note", () => {
    const t = timeLine(n("C4 D4 E4", [2, 2, 4]), [], [4, 4], 0, true);
    expect(t.slots.map((s) => s.held)).toEqual([false, true, false, true, false]);
  });

  it("meets a syncopated note on the next beat", () => {
    const t = timeLine(n("C4 D4 E4 F4", [0.5, 1, 0.5, 2]), [], [4, 4], 0);
    expect(t.slots.map((s) => [s.start, s.held])).toEqual([[0, false], [1, true], [2, false]]);
  });

  it("writes long notes as the bar wants to see them", () => {
    expect(pieces(3, 2, [4, 4], 0)).toEqual([1, 1]);
    expect(pieces(0, 3, [4, 4], 0)).toEqual([3]);
    expect(pieces(0, 3, [4, 4], 1)).toEqual([1, 2]);
    expect(pieces(1, 2, [4, 4], 0)).toEqual([2]);
    expect(pieces(0.5, 1, [4, 4], 0)).toEqual([0.5, 0.5]);
    for (const m of [[4, 4], [3, 4], [2, 4]] as [number, number][])
      for (let start = 0; start < 8; start += 0.5)
        for (let dur = 0.5; dur <= 8; dur += 0.5) expect(pieces(start, dur, m, 1).reduce((a, b) => a + b, 0)).toBeCloseTo(dur);
  });
});

const works = EXAMPLES.map((e) => {
  const time = timeLine(n(e.notes, rhythmOf(e)), e.ends, e.meter ?? [4, 4], e.upbeat ?? 0);
  const answer = propose({ key: keyOf(...e.key), given: e.given, line: time.slots.map((s) => s.p), ends: time.ends, level: e.level, time: requestTime(time) }, 4);
  return { e, time, settings: answer.proposals.map((p) => p.setting) };
});
const each = (f: (d: Decorated, w: (typeof works)[number], i: number, motion: Motion) => void) =>
  works.forEach((w) => w.settings.forEach((s, i) => (["gentle", "flowing"] as const).forEach((motion) => [0, 1, 2].forEach((variant) => f(decorate(s, w.time, w.e.given, { motion, variant }), w, i, motion)))));

describe("the metre in the harmony", () => {
  it("still finds several settings for every example", () => {
    for (const w of works) expect(w.settings.length, w.e.id).toBeGreaterThanOrEqual(3);
  });
  it("puts the cadential six-four on the stronger beat", () => {
    for (const w of works)
      for (const s of w.settings)
        s.specs.forEach((x, i) => {
          if (x.kind === "cad64") expect(w.time.slots[i].weight, w.e.id).toBeGreaterThanOrEqual(w.time.slots[i + 1].weight);
        });
  });
});

describe("ornaments", () => {
  it("survive a second reading, moment by moment", () => {
    each((d, w, i) => expect(proofread(d, w.settings[i], w.time, w.e.given).map((x) => x.text), `${w.e.id} ${i}`).toEqual([]));
  });

  it("leave the given line alone and fill every voice to the end", () => {
    each((d, w) => {
      const durs = rhythmOf(w.e);
      const heard: { m: number; dur: number }[] = [];
      let tied = false;
      for (const x of d.voices[w.e.given]) {
        if (tied) heard[heard.length - 1].dur += x.dur;
        else heard.push({ m: midiOf(x.p), dur: x.dur });
        tied = !!x.tie;
      }
      expect(heard).toEqual(line(w.e.notes).map((p, k) => ({ m: midiOf(p), dur: durs[k] })));
      for (const v of VOICES) {
        let at = 0;
        for (const x of d.voices[v]) {
          expect(x.at).toBeCloseTo(at);
          at += x.dur;
        }
        expect(at).toBeCloseTo(durs.reduce((a, b) => a + b, 0));
      }
    });
  });

  it("are named and resolved as the units on figuration ask", () => {
    const rules = new Set<RuleId>(["figure", "resolution", "doubled-resolution"]);
    each((d, w, i) => {
      const s = w.settings[i];
      for (const voice of VOICES) {
        if (voice === w.e.given) continue;
        const notes = d.voices[voice];
        const found = checkFiguration(
          { key: s.inKey[0], specs: s.specs, chords: s.chords, voice, line: notes.map((x) => x.p), span: notes.map((x) => x.slot), ties: notes.map((x) => !!x.tie) },
          { rules } as Parameters<typeof checkFiguration>[1]
        );
        expect(found.filter((v) => v.severity === "error").map((v) => v.message), `${w.e.id} ${i} ${voice}`).toEqual([]);
      }
    });
  });

  it("move about as much as they promise", () => {
    const share = { gentle: [0, 0], flowing: [0, 0], none: [0, 0] };
    each((d, w, _, motion) => {
      share[motion][0] += new Set(VOICES.flatMap((v) => d.voices[v].filter((x) => x.at % 1).map((x) => x.at))).size;
      share[motion][1] += w.time.slots.reduce((a, s) => a + s.dur, 0);
    });
    const [g, f] = [share.gentle[0] / share.gentle[1], share.flowing[0] / share.flowing[1]];
    expect(g).toBeGreaterThan(0.1);
    expect(g).toBeLessThan(0.32);
    expect(f).toBeGreaterThan(0.42);
    expect(f).toBeLessThan(0.75);
  });

  it("keep to the chosen kinds", () => {
    for (const w of works)
      for (const kind of KINDS) {
        const d = decorate(w.settings[0], w.time, w.e.given, { motion: "flowing", kinds: [kind] });
        expect(d.figures.every((f) => f.kind === kind)).toBe(true);
      }
    expect(decorate(works[0].settings[0], works[0].time, "s", { motion: "none" }).figures).toEqual([]);
  });

  it("can be asked for one by one, and refused", () => {
    const { settings, time, e } = works.find((w) => w.e.id === "danket")!;
    const [s, taste] = [settings[0], { motion: "gentle" as const }];
    const now = decorate(s, time, e.given, taste);
    let offered = 0;
    time.slots.forEach((_, i) => {
      for (const c of choicesAt(s, time, e.given, taste, now, i)) {
        offered++;
        const pins = { [pinKey(i, c.figure.voice)]: c.on ? "-" : c.figure.id };
        const d = decorate(s, time, e.given, { ...taste, pins });
        const there = d.figures.some((f) => f.slot === i && f.voice === c.figure.voice && f.id === c.figure.id);
        expect(there, JSON.stringify(c)).toBe(!c.on);
        expect(proofread(d, s, time, e.given)).toEqual([]);
      }
    });
    expect(offered).toBeGreaterThan(20);
  });

  it("would be caught by the second reading if they went wrong", () => {
    const { settings, time, e } = works.find((w) => w.e.id === "danket")!;
    const good = decorate(settings[0], time, e.given, { motion: "gentle" });
    const late = good.figures.find((f) => f.kind === "suspension")!;
    // the held note leaps away, or simply stays
    for (const shift of [2, 1]) {
      const bad = structuredClone(good);
      const line = bad.voices[late.voice];
      const k = line.findIndex((x) => x.slot === late.slot);
      line[k + 1].p = shift === 1 ? line[k].p : { ...line[k + 1].p, octave: line[k + 1].p.octave - 1 };
      expect(proofread(bad, settings[0], time, e.given).length).toBeGreaterThan(0);
    }
    // octaves between bass and soprano, two beats running
    const bad = structuredClone(good);
    bad.voices.b.forEach((x, i) => {
      const s = bad.voices.s.filter((y) => y.at <= x.at + 1e-6).pop()!;
      if (i > 1 && i < 6) x.p = { ...s.p, octave: s.p.octave - 2 };
    });
    expect(proofread(bad, settings[0], time, e.given).some((x) => /אוקטבות/.test(x.text))).toBe(true);
  });

  it("are told in words, with the notes they really use", () => {
    each((d) => {
      for (const f of d.figures) {
        const { text, unit } = tell(f, d);
        expect(text).not.toMatch(/undefined/);
        expect(["18", "19"]).toContain(unit);
      }
    });
  });

  it("offer another version on request", () => {
    const { settings, time, e } = works.find((w) => w.e.id === "hundredth")!;
    const seen = new Set([0, 1, 2, 3].map((variant) => JSON.stringify(decorate(settings[0], time, e.given, { motion: "flowing", variant }).figures)));
    expect(seen.size).toBeGreaterThan(2);
  });
});

describe("the written page", () => {
  it("fills every bar in every voice, and every column knows its chord", () => {
    each((d, w) => {
      const page = layOut(d, w.time, w.e.given);
      let start = 0;
      for (const len of page.bars) {
        for (const v of page.voices) {
          let t = 0;
          const inside = v.notes.filter((x) => {
            const at = t;
            t += x.dur;
            return at >= start - 1e-6 && at < start + len - 1e-6;
          });
          expect(inside.reduce((a, x) => a + x.dur, 0), w.e.id).toBeCloseTo(len);
        }
        start += len;
      }
      expect(page.colOf.every((c, i) => c >= 0 && page.slotOf[c] === i)).toBe(true);
      const late = d.figures.filter((f) => f.kind === "suspension").length;
      expect((page.figures ?? []).flatMap((f) => f ?? []).length).toBe(late * 2);
    });
  });

  it("goes into the exported file whole", () => {
    each((d, w, i) => {
      const s = w.settings[i];
      const page = layOut(d, w.time, w.e.given);
      const file = toMusicXml({ key: s.inKey[0], meter: w.time.meter, page, labels: s.labels, ends: new Set(w.time.ends), title: "x" });
      expect(file).not.toMatch(/undefined|NaN/);
      expect(file.match(/<note>/g)!.length).toBe(page.voices.reduce((a, v) => a + v.notes.length, 0));
      expect(file.match(/<tie type="start"/g)?.length ?? 0).toBe(file.match(/<tie type="stop"/g)?.length ?? 0);
      expect(file.match(/<words/g)!.length).toBe(s.labels.length);
      const bars = file.split("<measure").slice(1);
      expect(bars.length).toBe(page.bars.length);
      bars.forEach((bar, k) => {
        for (const part of bar.split("<backup>")) {
          const sum = [...part.matchAll(/<note>.*?<duration>([\d.]+)</g)].reduce((a, m) => a + Number(m[1]), 0);
          expect(sum).toBeCloseTo(page.bars[k] * 4);
        }
      });
    });
  });

  it("cuts a line at the barlines while it is written", () => {
    const p = line("C4 D4 E4");
    const page = writeLine([...p, null], [1, 3, 2, 1], [4, 4], 0, (t) => barsOf(t, [4, 4], 0));
    expect(page.durs).toEqual([1, 1, 2, 2, 1]);
    expect(page.owner).toEqual([0, 1, 1, 2, 3]);
    expect(page.first).toEqual([0, 1, 3, 4]);
    expect(page.ties).toEqual([false, true, false, false, false]);
  });
});
