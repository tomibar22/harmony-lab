import { describe, expect, it } from "vitest";
import { ROADS } from "../solo/roads";
import { carryChart, mod12, readChart, round } from "../solo/chart";
import { placesOf } from "../solo/hands";
import { misfit, rootPc } from "../../twentieth/engine/symbols";
import { midiOf } from "../../workbook/pitch";
import { BASS, Chorus, FEELS, Stroke, chordPcs, chorus, ending, inThree, lateness, silentAt } from "./groove";

const bassOf = (c: Chorus) => c.strokes.filter((s): s is Extract<Stroke, { who: "bass" }> => s.who === "bass");
const each = (f: (bars: ReturnType<typeof readChart>["bars"], home: (typeof ROADS)[0]["home"], name: string) => void) => {
  for (const r of ROADS) {
    const bars = readChart(r.text, r.home).bars;
    for (const h of round(r.home).filter((_, i) => i % 4 === 0)) f(carryChart(bars, r.home, h), h, `${r.id} ${h.sharps}`);
  }
};

describe("the band", () => {
  it("has a bass that says every chord and stays on its strings", () => {
    each((bars, home, name) => {
      for (const feel of FEELS) {
        const c = chorus({ bars, home, feel: feel.id, seed: 3, from: 36 });
        const bass = bassOf(c);
        expect(c.length).toBe(bars.length * feel.meter);
        for (const s of bass) expect(s.midi >= BASS[0] && s.midi <= BASS[1] && s.t < c.length, `${name} ${feel.id}`).toBe(true);
        if (feel.id === "salsa") continue;
        const places = placesOf(feel.meter === 3 ? inThree(bars) : bars);
        places.forEach((p, i) => {
          const s = bass.find((x) => Math.abs(x.t - p.at) < 1e-6);
          expect(s, `${name} ${feel.id} ${p.sym} at ${p.at}`).toBeTruthy();
          const pcs = i && places[i - 1].sym === p.sym ? chordPcs(p.s) : [p.s.bass ? mod12(midiOf(p.s.bass)) : rootPc(p.s)];
          expect(pcs, `${name} ${feel.id} ${p.sym}`).toContain(mod12(s!.midi));
        });
      }
    });
  }, 20000);
  it("walks by steps, does not stand still, and leads to the next root", () => {
    let steps = 0, all = 0, leads = 0, bars_ = 0;
    each((bars, home, name) => {
      const c = chorus({ bars, home, feel: "swing", seed: 5, from: 36 });
      const beats = bassOf(c).filter((s) => s.t % 1 === 0);
      expect(beats.length, name).toBe(c.length);
      for (let i = 1; i < beats.length; i++) {
        const d = Math.abs(beats[i].midi - beats[i - 1].midi);
        expect(d, `${name} at ${i}`).toBeLessThanOrEqual(12);
        expect(d, `${name} at ${i}`).toBeGreaterThan(0);
        all++;
        if (d <= 2) steps++;
        if (i % 4 === 0) { bars_++; if (d <= 2 || d === 5 || d === 7) leads++; }
      }
    });
    expect(steps / all).toBeGreaterThan(0.5);
    expect(leads / bars_).toBeGreaterThan(0.93);
  }, 20000);
  it("never plays the same chorus twice, and always the same one for the same seed", () => {
    const r = ROADS[0];
    const bars = readChart(r.text, r.home).bars;
    const line = (seed: number) => bassOf(chorus({ bars, home: r.home, feel: "swing", seed, from: 36 })).map((s) => s.midi).join();
    expect(line(1)).toBe(line(1));
    expect(new Set([1, 2, 3, 4, 5, 6].map(line)).size).toBeGreaterThan(4);
  });
  it("comps with the chord of the moment, or with the one that is about to come", () => {
    each((bars, home, name) => {
      for (const feel of FEELS) {
        const c = chorus({ bars, home, feel: feel.id, seed: 2, from: 36 });
        const places = placesOf(feel.meter === 3 ? inThree(bars) : bars);
        for (const s of c.strokes) if (s.who === "piano") {
          const at = (t: number) => (t >= c.length ? places[0] : [...places].reverse().find((p) => p.at <= t + 1e-6)!);
          const p = at(s.t % 1 ? s.t + 0.5 : s.t);
          expect(misfit(p.s, s.midis, true), `${name} ${feel.id} ${p.sym} at ${s.t}`).toBeNull();
        }
      }
    });
  }, 20000);
  it("keeps the clave when a chorus has an odd number of bars", () => {
    const bars = readChart("Cm7 | Fm7 | G7", ROADS[0].home).bars;
    const clave = (before: number) => chorus({ bars, home: ROADS[0].home, feel: "salsa", seed: 1, from: 36, before }).strokes.filter((s) => s.who === "drums" && s.drum === "clave").map((s) => s.t);
    expect(clave(0)).toEqual([1, 2, 4, 5.5, 7, 9, 10]);
    expect(clave(3)).toEqual([0, 1.5, 3, 5, 6, 8, 9.5, 11]);
  });
  it("lands on a chord", () => expect(ending(ROADS[0].home, "Cmaj7", 40).filter((s) => s.who === "bass").map((s) => s.who === "bass" && mod12(s.midi))).toEqual([0]));
  it("swings less as it runs", () => {
    expect(lateness(100)).toBeCloseTo(0.667);
    expect(lateness(220)).toBeLessThan(0.6);
    expect(lateness(400)).toBe(0.55);
  });
  it("is silent where it should be", () => {
    const bars = (h: Parameters<typeof silentAt>[1], seed = 1) => Array.from({ length: 64 }, (_, n) => silentAt(n, h, seed));
    expect(bars("none").some(Boolean)).toBe(false);
    expect(bars("two").filter(Boolean).length).toBe(16);
    expect(bars("four").filter(Boolean).length).toBe(32);
    for (let s = 0; s < 40; s++) {
      const w = bars("wild", s);
      expect(w.slice(0, 4).some(Boolean)).toBe(false);
      expect(w.filter(Boolean).length).toBeGreaterThan(6);
      // the band is back before one is lost for good
      let run = 0;
      for (const x of w) { run = x ? run + 1 : 0; expect(run).toBeLessThanOrEqual(6); }
    }
  });
});
