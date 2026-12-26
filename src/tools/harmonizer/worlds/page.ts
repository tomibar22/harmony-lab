/** A setting of the new languages on paper: the given line in its own rhythm,
 *  and the hands around it, a chord for every place. */

import { PNote, PVoice, gridOf } from "../../../components/Passage";
import type { VoiceName } from "../../../engine/voiceLeading";
import { SpelledPitch, midiOf } from "../../../workbook/pitch";
import type { Page } from "../page";
import { Timed, pieces } from "../time";
import type { Chord } from "./engine";

export type Sheet = Pick<Page, "voices" | "bars" | "onsets" | "slotOf" | "colOf"> & { /** which of the voices is the given line */ line: number };

/** below this a note of the right hand is written on the lower staff */
const FLOOR = 55;

export function layWorld(chords: Chord[], time: Timed, given: VoiceName): Sheet {
  const cut = (at: number, dur: number, p: SpelledPitch | null, more: SpelledPitch[] = []): PNote[] => {
    const ps = pieces(at, dur, time.meter, time.upbeat);
    return ps.map((d, k) => ({ p, ...(more.length && { more }), dur: d, tie: !!p && k < ps.length - 1 }));
  };
  // the line as it was written, notes held under a new chord joined again
  const line: { p: SpelledPitch; at: number; dur: number }[] = [];
  time.slots.forEach((s) => {
    const first = s.inside[0]?.at ?? s.dur;
    if (s.held) line[line.length - 1].dur += first;
    else line.push({ p: s.p, at: s.start, dur: first });
    s.inside.forEach((x) => line.push({ p: x.p, at: s.start + x.at, dur: x.dur }));
  });

  const up: SpelledPitch[][] = [];
  const down: SpelledPitch[][] = [];
  chords.forEach((c, i) => {
    const rest = c.notes.filter((_, k) => k !== c.at);
    const g = midiOf(c.notes[c.at]);
    const high = (p: SpelledPitch) => {
      const k = c.notes.indexOf(p);
      if (given === "t") return k > c.at;
      return k >= c.low && (c.kind === "poly" || midiOf(p) >= FLOOR || midiOf(p) > g);
    };
    up[i] = rest.filter(high);
    down[i] = rest.filter((p) => !high(p));
  });
  const hand = (side: SpelledPitch[][]): PNote[] => time.slots.flatMap((s, i) => cut(s.start, s.dur, side[i][0] ?? null, side[i].slice(1)));

  const treble = given === "s" || given === "a";
  const own: PVoice = { staff: treble ? 0 : 1, notes: line.flatMap((n) => cut(n.at, n.dur, n.p)) };
  const [right, left]: PVoice[] = [{ staff: 0, notes: hand(up) }, { staff: 1, notes: hand(down) }];
  const some = (side: SpelledPitch[][]) => side.some((x) => x.length);
  if (treble ? some(up) : some(down)) {
    own.stem = given === "s" || given === "t" ? 1 : -1;
    (treble ? right : left).stem = own.stem === 1 ? -1 : 1;
  }
  const voices = [own, ...(some(up) ? [right] : []), ...(some(down) ? [left] : [])];
  const { onsets } = gridOf(voices, time.bars);
  return {
    voices, bars: time.bars, onsets, line: 0,
    slotOf: onsets.map((t) => time.slots.reduce((at, s, i) => (s.start <= t + 1e-6 ? i : at), 0)),
    colOf: time.slots.map((s) => onsets.findIndex((t) => Math.abs(t - s.start) < 1e-6)),
  };
}
