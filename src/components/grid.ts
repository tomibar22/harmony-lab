/** Notes in time, before anyone draws them. No UI here. */

import type { SpelledPitch } from "../workbook/pitch";

export type PNote = {
  /** null = an empty cell waiting for a note */
  p: SpelledPitch | null;
  /** more notes on the same stem: a chord in a piano part */
  more?: SpelledPitch[];
  /** length in quarter notes */
  dur: number;
  rest?: boolean;
  /** tied to the next note of the voice */
  tie?: boolean;
  /** a small note before this one */
  grace?: SpelledPitch;
  /** a trill with this upper note */
  trill?: SpelledPitch;
};
export type PVoice = { staff: 0 | 1; stem?: 1 | -1; notes: PNote[] };

/** The last four are the roles of a note in a line: a colour of the chord, a tension, a way into a target, the next chord early. */
export type CellTone = "ok" | "bad" | "warn" | "soft" | "active" | "mark" | "colour" | "tense" | "lead" | "shift";

export type Clefs = ["treble" | "bass", "treble" | "bass"];

export type Grid = {
  /** onset of each column, in quarters */
  onsets: number[];
  /** column of every note: cols[voice][note] */
  cols: number[][];
  /** measures as column ranges [first, last] with start time and length */
  measures: { first: number; last: number; start: number; len: number }[];
  total: number;
};

const near = (a: number, b: number) => Math.abs(a - b) < 1e-5;

/** Where every note stands in time. Shared by the engraver and the editor. */
export function gridOf(voices: PVoice[], bars?: number[]): Grid {
  const starts = voices.map((v) => {
    let t = 0;
    return v.notes.map((n) => {
      const at = t;
      t += n.dur;
      return at;
    });
  });
  const onsets = [...new Set(starts.flat().map((x) => Math.round(x * 1e6) / 1e6))].sort((a, b) => a - b);
  const cols = starts.map((v) => v.map((t) => onsets.findIndex((o) => near(o, t))));
  const total = Math.max(...voices.map((v) => v.notes.reduce((s, n) => s + n.dur, 0)));
  const measures: Grid["measures"] = [];
  let t = 0;
  for (const len of bars ?? onsets.map((o, i) => (onsets[i + 1] ?? total) - o)) {
    const inside = onsets.map((o, i) => ({ o, i })).filter(({ o }) => o >= t - 1e-6 && o < t + len - 1e-6);
    if (inside.length) measures.push({ first: inside[0].i, last: inside[inside.length - 1].i, start: t, len });
    t += len;
  }
  return { onsets, cols, measures, total };
}
