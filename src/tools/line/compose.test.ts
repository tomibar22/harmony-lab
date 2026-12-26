import { describe, expect, it } from "vitest";
import { midiOf } from "../../workbook/pitch";
import { carryChart, readChart, round } from "../solo/chart";
import { placesOf } from "../solo/hands";
import { RANGE, Taste, search, waysInto } from "./compose";
import { ROADS } from "./roads";
import { readLine } from "./roles";

const TASTES: Taste[] = [{ spice: 0, loose: false }, { spice: 1, loose: true }, { spice: 2, loose: true }];
/** every progression, each time in another key, so that all twelve are met */
const CASES = ROADS.flatMap((r, i) => TASTES.map((taste, k) => {
  const home = round(r.home)[(5 * i + 4 * k) % 12];
  return { id: r.id, home, taste, seed: 7 + i + 10 * k, bars: carryChart(readChart(r.text, r.home).bars, r.home, home) };
}));

describe("lines that the workshop writes", () => {
  it.each(CASES)("$id, spice $taste.spice, $home.sharps", ({ home, taste, seed, bars }) => {
    const places = placesOf(bars);
    const { notes } = search(places, home, seed, taste);
    const told = readLine(notes, places, home);
    expect(notes.length).toBeGreaterThan(bars.length * 2);
    notes.forEach((n, i) => {
      expect(midiOf(n.p)).toBeGreaterThanOrEqual(RANGE[0]);
      expect(midiOf(n.p)).toBeLessThanOrEqual(RANGE[1]);
      expect(Math.abs(n.p.alter)).toBeLessThan(2);
      if (i) expect(n.at).toBeGreaterThan(notes[i - 1].at + notes[i - 1].dur - 1e-4);
    });
    expect(notes[notes.length - 1].at + notes[notes.length - 1].dur).toBeLessThanOrEqual(4 * bars.length + 1e-6);
    // every note has something to do, and the ending rests on the chord
    expect(told.filter((t) => t.role === "free")).toEqual([]);
    // (or on the last chord itself, a moment early)
    expect(["chord", "colour", "ahead"]).toContain(told[told.length - 1].role);
    if (!taste.spice) expect(told.filter((t) => t.role === "near" && Math.abs(midiOf(notes[t.to!].p) - midiOf(notes[told.indexOf(t)].p)) > 2)).toEqual([]);
    expect(search(places, home, seed, taste).notes).toEqual(notes);
  });

  it("offers other ways that leave the rest of the line alone", () => {
    for (const { home, taste, seed, bars } of CASES.slice(0, 9)) {
      const places = placesOf(bars);
      const { notes } = search(places, home, seed, taste);
      const told = readLine(notes, places, home);
      let met = 0;
      notes.forEach((n, i) => {
        if (told[i].role !== "chord" || i < 3) return;
        const { from, ways } = waysInto(notes, i, places, home);
        for (const w of ways) {
          met += 1;
          expect(w.notes.length).toBeGreaterThan(0);
          for (const x of w.notes) {
            expect(x.at).toBeGreaterThanOrEqual(from - 1e-6);
            expect(x.at + x.dur).toBeLessThanOrEqual(n.at + 1e-4);
          }
          const all = [...notes.filter((x) => x.at < from - 1e-6), ...w.notes, ...notes.slice(i)];
          const again = readLine(all, places, home);
          expect(again.slice(all.indexOf(w.notes[0]), all.indexOf(n)).filter((t) => t.role === "free")).toEqual([]);
        }
      });
      expect(met).toBeGreaterThan(5);
    }
  });
});
