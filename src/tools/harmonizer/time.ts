/** The rhythm of the line: from written notes with values to slots, one chord
 *  each. Everything is counted in quarter notes. */

import { SpelledPitch } from "../../workbook/pitch";

export type Meter = [number, number];
export type Inside = { p: SpelledPitch; at: number; dur: number };

export type Slot = {
  start: number;
  dur: number;
  /** the written note that sounds when the chord comes in */
  note: number;
  p: SpelledPitch;
  /** the note is held over from the slot before */
  held: boolean;
  /** 3 downbeat, 2 middle of a quadruple bar, 1 another beat, 0 between beats */
  weight: number;
  /** further notes of the given line inside the slot, `at` counted from its start */
  inside: Inside[];
};

export type Timed = {
  meter: Meter;
  upbeat: number;
  /** length of every bar, the upbeat and a short last bar included */
  bars: number[];
  slots: Slot[];
  /** slots that close a phrase, besides the last */
  ends: number[];
};

const EPS = 1e-6;
const whole = (x: number) => Math.abs(x - Math.round(x)) < EPS;

/** Place in the bar, counted from its downbeat. */
export function placeOf(t: number, meter: Meter, upbeat: number): number {
  const x = (t - upbeat) % meter[0];
  const y = x < -EPS ? x + meter[0] : x;
  return Math.abs(y - meter[0]) < EPS ? 0 : Math.max(0, y);
}

export function weightAt(t: number, meter: Meter, upbeat: number): number {
  const at = placeOf(t, meter, upbeat);
  if (!whole(at)) return 0;
  return Math.round(at) === 0 ? 3 : meter[0] === 4 && Math.round(at) === 2 ? 2 : 1;
}

export function barsOf(total: number, meter: Meter, upbeat: number): number[] {
  const bars = upbeat > EPS ? [Math.min(upbeat, total)] : [];
  for (let left = total - upbeat; left > EPS; left -= meter[0]) bars.push(Math.min(meter[0], left));
  return bars;
}

/** `perBeat` gives every beat of a long note a chord of its own; otherwise a
 *  chord comes in with each note that falls on a beat. */
export function timeLine(
  notes: { p: SpelledPitch; dur: number }[],
  ends: readonly number[],
  meter: Meter,
  upbeat: number,
  perBeat = false
): Timed {
  const onBeat = (t: number) => whole(placeOf(t, meter, upbeat));
  const slots: Slot[] = [];
  const closing = new Set([...ends, notes.length - 1]);
  let t = 0;
  notes.forEach(({ p, dur }, note) => {
    const open = (start: number, held: boolean) =>
      slots.push({ start, dur: 0, note, p, held, weight: weightAt(start, meter, upbeat), inside: [] });
    const starts = !slots.length || onBeat(t) || closing.has(note - 1);
    if (starts) open(t, false);
    else {
      const now = slots[slots.length - 1];
      now.inside.push({ p, at: t - now.start, dur });
    }
    // a note that begins between the beats is met by a chord on the next one
    const syncopated = !starts && dur > 0.5 + EPS;
    if (syncopated || (perBeat && !closing.has(note)))
      for (let b = t + 0.5; b < t + dur - EPS; b += 0.5) if (onBeat(b) && (perBeat || b < t + 1 - EPS)) open(b, true);
    t += dur;
  });
  slots.forEach((s, i) => {
    s.dur = (slots[i + 1]?.start ?? t) - s.start;
    s.inside = s.inside.map((x) => ({ ...x, dur: Math.min(x.dur, s.dur - x.at) }));
  });
  return {
    meter, upbeat, slots,
    bars: barsOf(t, meter, upbeat),
    ends: slots.flatMap((s, i) => (i < slots.length - 1 && slots[i + 1].note !== s.note && ends.includes(slots[i + 1].note - 1) ? [i] : [])),
  };
}

/** Cut a duration where the bar asks to be seen: at every barline, in the
 *  middle of a quadruple bar, and wherever one note value cannot say it. */
export function pieces(start: number, dur: number, meter: Meter, upbeat: number): number[] {
  const out: number[] = [];
  let t = start;
  let left = dur;
  while (left > EPS) {
    const at = placeOf(t, meter, upbeat);
    const first = upbeat > EPS && t < upbeat - EPS;
    const toBar = first ? upbeat - t : meter[0] - at;
    let d = Math.min(left, toBar);
    if (meter[0] === 4 && at > EPS && at < 2 - EPS && at + d > 2 + EPS && !(whole(at) && Math.abs(d - 2) < EPS && Math.abs(d - left) < EPS)) d = 2 - at;
    // off the beat: finish the beat first
    if (!whole(at) && d > 0.5 + EPS) d = Math.ceil(at) - at;
    d = [4, 3, 2, 1.5, 1, 0.75, 0.5, 0.25].find((v) => v <= d + EPS)!;
    out.push(d);
    t += d;
    left -= d;
  }
  return out;
}

/** What the harmony engine needs to know of the rhythm. */
export const requestTime = (t: Timed) => ({
  weights: t.slots.map((s) => s.weight),
  held: t.slots.map((s) => s.held),
  inside: t.slots.map((s) => s.inside.map((x) => x.p)),
});
