/** What a melody does against the chords under it, and where a chromatic step jumps between voices. No UI here. */

import type { VoiceName } from "../../engine/voiceLeading";
import { midiOf } from "../../workbook/pitch";
import type { Music } from "./music";
import { readMusic } from "./music";
import { mod12 } from "./sonority";

export type Ornament = "passing" | "neighbor" | "escape" | "appoggiatura" | "suspension" | "anticipation" | "free";
export const ORNAMENT_HE: Record<Ornament, string> = {
  passing: "עובר",
  neighbor: "שכן",
  escape: "בורח",
  appoggiatura: "אפוג'טורה",
  suspension: "עיכוב",
  anticipation: "אנטיציפציה",
  free: "חופשי",
};

const isStep = (d: number) => Math.abs(d) === 1 || Math.abs(d) === 2;

/** For every column: "chord", the kind of ornament, or null where the melody does not move. */
export function ornaments(m: Music, voice: VoiceName = "s"): (Ornament | "chord" | null)[] {
  const r = readMusic(m);
  const v = r.names.indexOf(voice);
  const under = (c: number) =>
    r.voices.flatMap((x, i) => {
      if (i === v) return [];
      let k = 0;
      while (k + 1 < r.cols[i].length && r.cols[i][k + 1] <= c) k += 1;
      const n = x.notes[k];
      return n.p ? [n.p, ...(n.more ?? [])].map((p) => mod12(midiOf(p))) : [];
    });
  const line = r.voices[v].notes.map((n, i) => ({ midi: n.p ? midiOf(n.p) : null, col: r.cols[v][i] }));
  const fits = (i: number) => line[i].midi !== null && under(line[i].col).includes(mod12(line[i].midi!));
  const out: (Ornament | "chord" | null)[] = r.onsets.map(() => null);
  line.forEach((n, i) => {
    if (n.midi === null) return;
    if (fits(i)) return void (out[n.col] = "chord");
    const [before, after] = [line[i - 1]?.midi ?? null, line[i + 1]?.midi ?? null];
    const came = before === null ? null : n.midi - before;
    const goes = after === null ? null : after - n.midi;
    out[n.col] =
      came === 0 && fits(i - 1) && goes !== null && isStep(goes) ? "suspension"
      : goes === 0 && fits(i + 1) ? "anticipation"
      : came !== null && isStep(came) && goes !== null && isStep(goes) ? (came * goes > 0 ? "passing" : "neighbor")
      : came !== null && isStep(came) ? "escape"
      : goes !== null && isStep(goes) ? "appoggiatura"
      : "free";
  });
  return out;
}

/** The columns where a letter returns with another sign, and in another voice.
 *  Voices are counted from the bottom of each chord. */
export function crossings(m: Music): number[] {
  const { chords } = readMusic(m);
  return chords.flatMap((now, c) => {
    const old = chords[c - 1];
    if (!old) return [];
    const changed = old.flatMap((p, i) => now.flatMap((q, j) => (p.letter === q.letter && p.alter !== q.alter ? [{ letter: p.letter, same: i === j }] : [])));
    return changed.some((x) => !changed.some((y) => y.letter === x.letter && y.same)) ? [c] : [];
  });
}
