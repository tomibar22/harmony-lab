import { describe, expect, it } from "vitest";
import { note } from "../../workbook/notes";
import { midiOf } from "../../workbook/pitch";
import { Home, carryChart, readChart, round } from "../solo/chart";
import { placesOf } from "../solo/hands";
import { Cell, THIRD, blank, fromNotes, isThird, keep, moveLine, setDur, startsOf, toNotes, totalOf, turnThree, unkeep } from "./cells";
import { search } from "./compose";
import { toMidi, toMusicXml } from "./files";
import { bandOf, clip, dress, lay, once, perform } from "./page";
import { ROADS } from "./roads";
import { readLine, sumOf } from "./roles";
import { remark, storyOf } from "./words";

const C: Home = { sharps: 0, mode: "major" };
const c = (name: string | null, dur: number): Cell => ({ p: name ? note(name) : null, dur });
const whole = (cells: Cell[]) => {
  // no beat of three is ever left open, and nothing starts off the grid
  startsOf(cells).forEach((t, i) => expect(isThird(cells[i].dur) || (t * 2) % 1 === 0).toBe(true));
  return totalOf(cells);
};

describe("writing", () => {
  it("lengthens over what follows and opens what it leaves", () => {
    const cells = blank(4);
    const a = setDur(cells, 0, 1.5)!.cells;
    expect(a.map((x) => x.dur)).toEqual([1.5, 0.5, 0.5, 0.5, 0.5, 0.5]);
    const b = setDur(a, 0, 0.5)!.cells;
    expect(b.map((x) => x.dur)).toEqual([0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]);
    expect(setDur(cells, 7, 1)).toBeNull();
  });
  it("makes three of a beat and two again", () => {
    const cells = [c("D4", 0.5), c("F4", 0.5), c("A4", 1), ...blank(2)];
    const three = turnThree(cells, 1)!.cells;
    expect(three.slice(0, 3).map((x) => x.p && midiOf(x.p))).toEqual([62, 65, null]);
    expect(whole(three)).toBe(4);
    expect(turnThree(three, 2)!.cells.length).toBe(cells.length);
    expect(turnThree([c("D4", 1.5), ...blank(2.5)], 1)).toBeNull();
    // a long note that runs into a beat of three clears it
    const over = setDur([c("D4", 1), c("E4", THIRD), c("F4", THIRD), c("G4", THIRD), ...blank(2)], 0, 1.5)!.cells;
    expect(whole(over)).toBe(4);
    expect(over.some((x) => isThird(x.dur))).toBe(false);
  });
  it("stays whole whatever is pressed", () => {
    let x = 11;
    const next = (n: number) => (x = (x * 48271) % 2147483647) % n;
    let cells = blank(8);
    for (let k = 0; k < 400; k++) {
      const i = next(cells.length);
      const made = next(3) ? setDur(cells, i, [0.5, 1, 1.5, 2, 3][next(5)]) : turnThree(cells, i);
      if (!made) continue;
      expect(made.at).toBeLessThan(made.cells.length);
      cells = made.cells;
      expect(whole(cells)).toBe(8);
      expect(unkeep(JSON.parse(JSON.stringify(keep(cells))))).toEqual(cells);
    }
  });
  it("does not trust what was kept", () => {
    for (const bad of [null, {}, [["H9", 50]], [["C4", 77]], ["x"], []]) expect(unkeep(bad)).toBeNull();
  });
});

const near = (a: number, b: number) => Math.abs(a - b) < 1e-3;
describe.each(ROADS.map((r, i) => ({ ...r, i })))("the page of $id", ({ id, i, text, home: from }) => {
  const home = round(from)[(7 * i + 2) % 12];
  const bars = carryChart(readChart(text, from).bars, from, home);
  const places = placesOf(bars);
  const total = 4 * bars.length;
  const { notes } = search(places, home, 3, { spice: 1, loose: true });
  const cells = fromNotes(notes, total);
  const told = readLine(notes, places, home);

  it("fills every bar, and every chord has a place", () => {
    expect(whole(cells)).toBe(total);
    expect(toNotes(cells).map((n) => midiOf(n.p))).toEqual(notes.map((n) => midiOf(n.p)));
    for (const read of [true, false]) {
      const sheet = lay(cells, places, bars.length, read);
      bars.forEach((_, k) => expect(near(sheet.notes.filter((_, j) => Math.floor(sheet.onsets[j] / 4 + 1e-6) === k).reduce((a, n) => a + n.dur, 0), 4)).toBe(true));
      expect(sheet.symbols.filter(Boolean).length).toBe(places.length);
      const look = dress(sheet, cells, told);
      expect(look.figures.filter(Boolean).length).toBe(notes.length);
    }
  });
  it("comes back from another key as it was", () => {
    const other = round(home)[5];
    const back = moveLine(moveLine(cells, home, other), other, home);
    const shift = back.flatMap((x, k) => (x.p ? [midiOf(x.p) - midiOf(cells[k].p!)] : []));
    expect(new Set(shift).size).toBe(1);
    expect(shift[0] % 12).toBe(0);
  });
  it("sounds in time", () => {
    const sheet = lay(cells, places, bars.length, true);
    const seq = once(sheet, cells, bandOf(bars, home), { line: true, band: true });
    seq.forEach((e) => { expect(e.time).toBeGreaterThanOrEqual(0); expect(e.time + e.dur).toBeLessThanOrEqual(total + 1); expect(e.dur).toBeGreaterThan(0); });
    const two = perform(seq, total, 2, true);
    expect(two.filter((e) => e.idx === 0).length).toBe(2);
    clip(seq, 2.5, 5).forEach((e) => expect(e.time).toBeGreaterThanOrEqual(0));
  });
  it("is written to files whole", () => {
    const xml = toMusicXml(lay(cells, places, bars.length, true), places, home, 120);
    const measures = xml.split("<measure").slice(1);
    expect(measures.length).toBe(bars.length);
    for (const m of measures) expect([...m.matchAll(/<duration>(\d+)<\/duration>/g)].reduce((a, x) => a + Number(x[1]), 0)).toBe(48);
    expect(xml.split("<harmony").length - 1).toBe(places.length);
    expect(xml).not.toContain("undefined");
    expect(xml.split('<tuplet type="start"').length).toBe(xml.split('<tuplet type="stop"').length);
    const midi = toMidi(cells, bandOf(bars, home), home, 120);
    expect(String.fromCharCode(...midi.slice(0, 4))).toBe("MThd");
    expect([...midi].every((b) => b >= 0 && b < 256)).toBe(true);
  });
  it("has a word for every note", () => {
    notes.forEach((_, k) => {
      const s = storyOf(notes, told, k, places);
      expect(s.text + s.kind + s.title).not.toMatch(/undefined|NaN|null|\u0302|—/);
      expect(s.text.length).toBeGreaterThan(15);
    });
    expect(remark(sumOf(notes, told)).length).toBeGreaterThan(10);
    expect(id).toBeTruthy();
  });
});

it("an empty page is a page", () => {
  const places = placesOf(readChart("Dm7 | G7", C).bars);
  const sheet = lay(blank(8), places, 2, true);
  expect(sheet.notes.every((n) => n.rest)).toBe(true);
  expect(dress(sheet, blank(8), readLine([], places, C)).figures.every((f) => !f)).toBe(true);
});
