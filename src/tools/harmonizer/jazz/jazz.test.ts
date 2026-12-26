import { describe, expect, it } from "vitest";
import { JZ_UNITS } from "../../../jazz/registry";
import { misfit, readSymbol, showSymbol } from "../../../twentieth/engine/symbols";
import { line } from "../../../workbook/notes";
import { keyOf, midiOf, pitchFromDia, spellScale } from "../../../workbook/pitch";
import { dice } from "../../motif/plan";
import { EXAMPLES, rhythmOf } from "../examples";
import { toMusicXml } from "../musicxml";
import { Meter } from "../time";
import { Chart, Load, SORTS_OF, Tune, centresIn, charts, idOf, inKey, mod12, moveCost, stranger, swapIn, swapsAt, symOf, tuneOf } from "./changes";
import { JAZZ_HINT, LOADS, WAYS_HE, jobOf, sayChart, shortJob, storyOf, titlesOf } from "./explain";
import { WAYS, blockUnder, layJazz, soundOf } from "./ways";

type Case = { name: string; tune: Tune };
const CASES: Case[] = EXAMPLES.filter((e) => e.given === "s").map((e) => ({
  name: e.id,
  tune: tuneOf(keyOf(...e.key), line(e.notes).map((p, i) => ({ p, dur: rhythmOf(e)[i] })), e.ends, e.meter ?? [4, 4], e.upbeat ?? 0),
}));
/** tunes that nobody planned */
const roll = dice(41);
const any = <T,>(xs: T[]): T => xs[Math.floor(roll() * xs.length)];
for (let k = 0; k < 12; k++) {
  const minor = roll() < 0.4;
  const key = keyOf(Math.floor(roll() * 13) - 6, minor ? "minor" : "major");
  const alters = new Map(spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural").map((p) => [p.letter, p.alter]));
  let d = 33;
  const notes = Array.from({ length: 6 + Math.floor(roll() * 18) }, () => {
    d = Math.max(28, Math.min(39, d + any([-4, -2, -1, -1, 1, 1, 2, 3])));
    const own = alters.get(d % 7)!;
    return { p: pitchFromDia(d, own + (roll() < 0.1 ? (own > 0 ? -1 : 1) : 0)), dur: any([0.5, 0.5, 1, 1, 1, 1.5, 2, 3, 4]) };
  });
  const meter = any<Meter>([[4, 4], [4, 4], [3, 4], [2, 4]]);
  CASES.push({ name: `random ${k}`, tune: tuneOf(key, notes, [], meter, any([0, 0, 1])) });
}
const LOAD: Load[] = [1, 2, 3];
const all = CASES.flatMap((c) => LOAD.map((load) => ({ c, load, found: charts(c.tune, load) })));
const each = (f: (x: { c: Case; load: Load }, chart: Chart, what: string) => void) => all.forEach((x) => x.found.forEach((chart) => f(x, chart, `${x.c.name} ${x.load} ${chart.idea}: ${chart.changes.map(symOf).join(" ")}`)));

describe("chord symbols for a melody", () => {
  it("offers three charts, and goes on when asked", () => {
    for (const x of all) {
      expect(x.found.length, `${x.c.name} ${x.load}`).toBeGreaterThanOrEqual(2);
      if (!x.c.name.startsWith("random")) expect(x.found.length, `${x.c.name} ${x.load}`).toBe(3);
      const more = charts(x.c.tune, x.load, x.found);
      const looks = [...x.found, ...more].map((c) => c.changes.map((y) => y.start + idOf(y)).join());
      expect(new Set(looks).size).toBe(looks.length);
    }
  }, 30000);
  it("fills every bar after the upbeat, and gives a chord a bar or half of one", () => {
    each(({ c, load }, chart, what) => {
      let t = c.tune.upbeat < c.tune.total ? c.tune.upbeat : 0;
      for (const x of chart.changes) { expect(x.start, what).toBeCloseTo(t); t += x.dur; }
      expect(t, what).toBeCloseTo(c.tune.total);
      if (load === 1) expect(chart.changes.filter((x) => x.dur < Math.min(c.tune.meter[0], 3)).length, what).toBeLessThanOrEqual(3);
    });
  });
  it("carries every long note of the melody in its chord", () => {
    each(({ c }, chart, what) => chart.changes.forEach((x) => expect(stranger(c.tune, x), `${what} at ${x.start}`).toBeNull()));
  });
  it("comes home when the last note lets it", () => {
    each(({ c }, chart, what) => {
      const last = chart.changes[chart.changes.length - 1];
      const x = mod12(midiOf(c.tune.notes[c.tune.notes.length - 1].p) - midiOf({ ...c.tune.key.tonic, octave: 4 }));
      const minor = c.tune.key.mode === "minor";
      if ((minor ? [0, 2, 3, 7] : [0, 2, 4, 7, 9]).includes(x) && !c.name.startsWith("random")) expect(idOf(last), what).toBe(minor ? "0min" : "0maj");
    });
  });
  it("lets dominants go where dominants go", () => {
    let [good, bad] = [0, 0];
    each(({ c, load }, chart) => chart.changes.forEach((x, i) => {
      const next = chart.changes[i + 1];
      if (x.q === "dom" && next) moveCost(x, next, c.tune.key.mode === "minor", load) < 1.3 ? (good += 1) : (bad += 1);
    }));
    expect(bad / (good + bad)).toBeLessThan(0.05);
  });
  it("stays near home when a bar has one chord, and finds the other homes when it is asked to", () => {
    for (const x of all.filter((y) => !y.c.name.startsWith("random"))) {
      const near = x.found[0];
      if (x.load === 1) expect(near.changes.filter((c) => inKey(c, x.c.tune.key)).length / near.changes.length, x.c.name).toBeGreaterThan(0.7);
      if (x.load === 3) expect(centresIn(near.changes).length, x.c.name).toBeGreaterThanOrEqual(2);
    }
    expect(all.filter((x) => x.load === 3 && centresIn(x.found[0].changes).length >= 3).length).toBeGreaterThan(5);
  });
  it("keeps what is locked", () => {
    for (const { c, load, found } of all.filter((x) => x.load === 2)) {
      const old = found[found.length - 1].changes;
      const { start, dur, rel, q } = old[Math.floor(old.length / 2)];
      for (const again of charts(c.tune, load, [], [{ start, dur, rel, q }])) expect(again.changes.some((x) => x.start === start && x.dur === dur && x.rel === rel && x.q === q), c.name).toBe(true);
    }
  });
  it("offers chords for one place that carry the melody and keep the bars whole", () => {
    for (const { c, found, load } of all.filter((x) => x.load < 3)) found[0].changes.forEach((_, i) => {
      const swaps = swapsAt(c.tune, found[0], i);
      expect(swaps.length, `${c.name} ${load} ${i}`).toBeGreaterThan(1);
      for (const s of swaps) {
        const next = swapIn(found[0], i, s);
        s.change.forEach((x) => expect(stranger(c.tune, x), `${c.name} ${symOf(x)}`).toBeNull());
        expect(next.changes.reduce((a, x) => a + x.dur, 0)).toBeCloseTo(found[0].changes.reduce((a, x) => a + x.dur, 0));
        expect(s.he || shortJob(next.changes, i, c.tune.key)).toBeTruthy();
      }
    });
  });
});

describe("two hands", () => {
  const sheets = all.flatMap(({ c, load, found }) => found.flatMap((chart) => WAYS.map((way) => ({ c, chart, way, what: `${c.name} ${load} ${chart.idea} ${way}`, sheet: layJazz(c.tune, chart.changes, way) }))));
  const at = (s: (typeof sheets)[number]["sheet"], t: number) => s.sounds.filter((x) => x.at <= t + 1e-6 && x.at + x.dur > t + 1e-6);
  it("never touches the melody, and keeps the hands under it", () => {
    for (const { c, sheet, what } of sheets) {
      const own = sheet.sounds.filter((x) => x.part === "line");
      expect(own.map((x) => [x.at, x.dur, x.ps[0]]), what).toEqual(c.tune.notes.map((n) => [n.at, n.dur, n.p]));
      for (const n of c.tune.notes) for (const x of sheet.sounds) if (x.part === "chords" && x.at < n.at + n.dur - 1e-6 && x.at + x.dur > n.at + 1e-6) for (const p of x.ps) expect(midiOf(p), `${what} ${n.at}`).toBeLessThan(midiOf(n.p));
    }
  });
  it("plays what the symbol says", () => {
    let full = 0;
    for (const { chart, sheet, way, what } of sheets) chart.changes.forEach((x, i) => {
      const s = readSymbol(sheet.symbols[i]);
      expect(SORTS_OF[x.q]).toContain(s.sort);
      const now = at(sheet, x.start);
      const chords = now.filter((y) => y.part === "chords").flatMap((y) => y.ps.map(midiOf));
      expect(chords.length, what).toBeGreaterThan(0);
      if (way !== "block") expect(misfit(s, chords, true), `${what} ${sheet.symbols[i]} ${chords}`).toBeNull();
      if (way === "rootless" && !misfit(s, chords)) full += 1;
      if (way === "rootless" || way === "upper") expect(Math.min(...chords) % 12, what).toBe(midiOf(s.root) % 12);
    });
    expect(full / sheets.filter((x) => x.way === "rootless").reduce((a, x) => a + x.chart.changes.length, 0)).toBeGreaterThan(0.9);
  });
  it("can be played", () => {
    for (const { sheet, way, what } of sheets) for (const v of sheet.voices.slice(1)) for (const n of v.notes) if (n.p) {
      const m = [n.p, ...(n.more ?? [])].map(midiOf);
      expect(Math.max(...m) - Math.min(...m), what).toBeLessThanOrEqual(16);
      expect(Math.min(...m), what).toBeGreaterThanOrEqual(28);
      expect(n.p.alter, `${what} ${way}`).toBeLessThanOrEqual(1);
    }
  });
  it("fills every bar and lights every column", () => {
    for (const { c, sheet, what } of sheets) {
      for (const v of sheet.voices) expect(v.notes.reduce((a, n) => a + n.dur, 0), what).toBeCloseTo(c.tune.total);
      expect(sheet.colOf.every((x) => x >= 0), what).toBe(true);
      const seq = soundOf(sheet, { line: true, chords: true });
      expect(seq.filter((e) => e.idx !== undefined).map((e) => e.idx)).toEqual(sheet.onsets.map((_, i) => i));
      expect(seq.every((e) => e.dur > 0 && (e.vel ?? 0.5) <= 1)).toBe(true);
    }
  });
  it("hangs triads from the melody in most places", () => {
    const upper = sheets.filter((x) => x.way === "upper" && !x.c.name.startsWith("random"));
    const n = upper.reduce((a, x) => a + x.chart.changes.length, 0);
    const hung = upper.reduce((a, x) => a + x.chart.changes.filter((c) => at(x.sheet, c.start).some((s) => s.part === "chords" && s.ps.length === 2)).length, 0);
    expect(hung / n).toBeGreaterThan(0.6);
  });
  it("puts a diminished chord under a note that passes", () => {
    const g = { start: 0, dur: 4, rel: 0, q: "maj" as const, root: "C", sort: "6" };
    const names = (t: string, strong = false) => { const b = blockUnder(line(t)[0], g, strong); return [b.belongs, b.ps.map((p) => midiOf(p) % 12).join()]; };
    expect(names("G4")).toEqual([true, "9,0,4"]);
    expect(names("F4")).toEqual([false, "8,11,2"]);
    expect(names("Ab4")).toEqual([false, "11,2,5"]);
    expect(names("D5", true)).toEqual([true, "4,7,9"]);
  });
  it("saves the symbols and the notes as MusicXML", () => {
    for (const { c, sheet, what } of sheets.filter((x) => x.chart.idea === "near")) {
      const file = toMusicXml({ key: c.tune.key, meter: c.tune.meter, page: sheet, labels: sheet.symbols, symbols: sheet.symbols, ends: new Set(), title: "x" });
      expect(file.match(/<harmony /g)?.length, what).toBe(sheet.symbols.length);
      expect(file.match(/<tie type="start"/g)?.length ?? 0, what).toBe(file.match(/<tie type="stop"/g)?.length ?? 0);
      expect(file).not.toMatch(/undefined|NaN/);
    }
  });
});

describe("the words", () => {
  const texts: string[] = [JAZZ_HINT, ...LOADS.flatMap((l) => [l.label, l.hint]), ...WAYS_HE.flatMap((w) => [w.label, w.hint])];
  const units = new Set(WAYS_HE.map((w) => w.unit));
  for (const { c, found } of all) {
    texts.push(...titlesOf(found, c.tune.key));
    for (const chart of found) {
      texts.push(sayChart(chart, c.tune.key));
      chart.changes.forEach((x, i) => { const s = storyOf(c.tune, chart, i, symOf(x)); texts.push(s.role, ...s.lines, showSymbol(symOf(x))); units.add(s.unit); });
    }
  }
  it("speak the house language", () => { for (const t of new Set(texts)) { expect(t).not.toMatch(/\u0302|מושלם|מושלמ|\u2014|undefined|null|NaN/); expect(t.length).toBeGreaterThan(0); } });
  it("send the reader to lessons that exist", () => { for (const u of units) expect(JZ_UNITS.find((x) => x.id === u)?.ready, u).toBe(true); });
  it("tell a tritone substitute from a dominant that falls by a fifth", () => {
    const key = keyOf(0, "major");
    const make = (rel: number, q: "dom" | "maj" | "min", root: string, sort: string) => ({ start: 0, dur: 4, rel, q, root, sort });
    const row = [make(2, "min", "D", "m7"), make(1, "dom", "Db", "7"), make(0, "maj", "C", "maj7")];
    expect(row.map((_, i) => jobOf(row, i, key))).toEqual(["twoSub", "sub", "home"]);
  });
});
