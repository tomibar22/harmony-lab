import { describe, expect, it } from "vitest";
import { compose } from "./compose";
import { EXAMPLES } from "./examples";
import { Density, Kind, Style } from "./score";
import { STYLES, example, inspect, wish } from "./testing";

describe("the counterpoint workshop", () => {
  const two = [1, 2, 3, 4, 5].flatMap((k) => [[k, null], [null, k]]) as (Kind | null)[][];
  const more = [[1, null, 1], [null, 2, 1], [3, 1, null], [4, null, 1], [null, 5, 1], [null, 1, 1, 1], [5, 1, 1, null]] as (Kind | null)[][];

  for (const id of ["major", "minor"])
    it(`writes every species against a cantus (${id})`, () => {
      for (const kinds of [...two, ...more]) {
        const w = wish(example(id), kinds);
        const { ideas } = compose(w, 2);
        expect(ideas.length, `${id} ${kinds}`).toBeGreaterThan(0);
        inspect(w, ideas);
      }
    }, 40000);

  for (const e of EXAMPLES.filter((x) => !x.cantus))
    it(`writes in every style against ${e.name}`, () => {
      for (const style of STYLES)
        for (const kinds of [[null, 5], [5, null]] as (Kind | null)[][]) {
          const w = wish(e, kinds, { style, density: ((STYLES.indexOf(style) % 3) + 1) as Density });
          const { ideas } = compose(w, 2);
          expect(ideas.length, `${style} ${kinds}`).toBeGreaterThan(0);
          inspect(w, ideas);
        }
    }, 40000);

  for (const e of EXAMPLES.filter((x) => !x.cantus))
    it(`adds two and three voices to ${e.name}`, () => {
      for (const [style, kinds] of [["baroque", [null, 5, 1]], ["classical", [null, 1, 1, 1]], ["romantic", [4, null, 5]]] as [Style, (Kind | null)[]][]) {
        const w = wish(e, kinds, { style });
        const { ideas } = compose(w, 1);
        expect(ideas.length, `${style} ${kinds}`).toBeGreaterThan(0);
        inspect(w, ideas);
      }
    }, 40000);
});
