/** Shared by the tests of the workshop. */
import { expect } from "vitest";
import { line } from "../../workbook/notes";
import { keyOf, midiOf } from "../../workbook/pitch";
import { Idea, Wish, errors } from "./compose";
import { readAll } from "./edit";
import { EXAMPLES, Example, rhythmsOf } from "./examples";
import { byTheBook } from "./judge";
import { layOut } from "./page";
import { Kind, Q, Style } from "./score";

export const STYLES: Style[] = ["book", "renaissance", "baroque", "classical", "romantic"];
export const wish = (e: Example, kinds: (Kind | null)[], more: Partial<Wish> = {}): Wish => {
  const durs = rhythmsOf(e);
  // the melody comes to its place by octaves, as on the page
  const up = kinds.indexOf(null) === kinds.length - 1 ? (e.notes.includes("5") ? -2 : -1) : 0;
  return {
    key: keyOf(...e.key), meter: e.cantus ? [4, 4] : e.meter, upbeat: e.cantus ? 0 : e.upbeat * Q, style: "book", cantus: e.cantus,
    melody: line(e.notes).map((p, i) => ({ p: { ...p, octave: p.octave + up }, dur: durs[i] * Q })), place: kinds.indexOf(null), kinds, density: 2, ...more,
  };
};
export const example = (id: string) => EXAMPLES.find((e) => e.id === id)!;

/** What must be true of everything the workshop hands over. */
export function inspect(w: Wish, ideas: Idea[]) {
  for (const s of ideas) {
    expect(errors(s)).toBe(0);
    expect(readAll(s).remarks.filter((r) => r.severity === "error")).toEqual([]);
    // the melody is left alone
    expect(s.lines[s.given].filter((x) => x.p).map((x) => midiOf(x.p!))).toEqual(w.melody.filter((x) => x.p).map((x) => midiOf(x.p!)));
    for (const l of s.lines) {
      expect(l.reduce((t, x) => (x.at === t && x.dur > 0 ? t + x.dur : -1e9), 0)).toBe(s.total);
      expect(l.some((x) => x.p)).toBe(true);
    }
    // the page says the same as the music
    const page = layOut(s);
    const sum = page.bars.reduce((a, b) => a + b, 0) * Q;
    expect(sum).toBe(s.total);
    for (const v of page.voices) expect(v.notes.reduce((a, x) => a + x.dur, 0) * Q).toBe(s.total);
    if (w.cantus && w.style === "book") expect(byTheBook(s).filter((r) => r.severity === "error")).toEqual([]);
  }
  // no two ideas are alike
  const lines = ideas.map((s) => JSON.stringify(s.lines));
  expect(new Set(lines).size).toBe(ideas.length);
}
