/** Where a passage breaks into lines.
 *
 * A reader hears music in phrases, so a line should end where a phrase does: after four bars if
 * they fit, after two if not. All the ways to break are weighed together, and the notes may
 * get a little smaller when that saves a phrase or a lonely last bar. */

export type Bar = {
  /** the width its notes ask for */
  width: number;
  /** what it needs besides, when it opens a line */
  extra?: number;
  /** a new line must open here */
  alone?: boolean;
  /** signs or numerals that would touch if it were pressed together */
  stiff?: boolean;
};
export type LinePlan = {
  measures: Bar[];
  /** 1 when the first measure is an upbeat */
  pickup: 0 | 1;
  /** room for the clef and the signature on the first line, and on the others */
  first: number;
  later: number;
  cssWidth: number;
  /** the size the notes would like, and the least they may shrink to */
  scale: number;
  least: number;
  /** how far a line may be pressed together */
  squeeze: number;
};

/** What it costs to end a line after so many full bars. */
const seam = (bars: number, total: number) => (bars % 4 === 0 ? 0 : bars % 2 === 0 ? (total >= 8 ? 1 : 0.25) : 2.2);

function breakAt(p: LinePlan, scale: number): { cost: number; lines: [number, number][] } {
  const n = p.measures.length;
  const W = p.cssWidth / scale;
  const best: { cost: number; from: number }[] = [{ cost: 0, from: 0 }];
  const total = n - p.pickup;
  for (let j = 1; j <= n; j++) {
    best[j] = { cost: Infinity, from: j - 1 };
    let nat = 0;
    let squeeze = p.squeeze;
    for (let i = j - 1; i >= 0; i--) {
      nat += p.measures[i].width;
      if (p.measures[i].stiff) squeeze = Math.max(squeeze, 0.97);
      const room = W - (i === 0 ? p.first : p.later + (p.measures[i].extra ?? 0));
      const ratio = room / nat;
      const bars = j - i;
      if (bars > 1 && ratio < squeeze - 1e-9) break;
      let cost = best[i].cost + 0.35; // every line takes room on the page
      if (ratio < squeeze) cost += 40 * (squeeze - ratio);
      else if (ratio < 1) cost += (1 - ratio) * 2.4;
      else if (j < n) cost += Math.min(ratio - 1, 2) * 0.8; // notes far apart
      if (j < n && !p.measures[j].alone) cost += seam(j - p.pickup, total);
      // one bar on its own line, or an upbeat torn from its bar
      if (bars === 1 && n > 1) cost += i === 0 && p.pickup ? 4 : 1.4;
      if (cost < best[j].cost - 1e-9) best[j] = { cost, from: i };
      if (p.measures[i].alone) break;
    }
  }
  const lines: [number, number][] = [];
  for (let j = n; j > 0; j = best[j].from) lines.unshift([best[j].from, j]);
  return { cost: best[n].cost, lines };
}

export function breakLines(p: LinePlan): { lines: [number, number][]; scale: number } {
  let chosen = { ...breakAt(p, p.scale), scale: p.scale };
  for (let s = p.scale - 0.04; s >= Math.min(p.scale, p.least) - 1e-9; s -= 0.04) {
    const at = breakAt(p, s);
    const cost = at.cost + (1 - s / p.scale) * 5;
    if (cost < chosen.cost - 1e-9) chosen = { cost, lines: at.lines, scale: s };
  }
  return chosen;
}
