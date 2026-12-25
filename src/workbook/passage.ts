/** Rhythm, metre and playback of a written passage. No UI here. */

import { SeqEvent } from "../engine/audio";
import type { PNote, PVoice } from "../components/Passage";
import { SatbChord, VOICES, VoiceName } from "../engine/voiceLeading";
import { SpelledPitch, midiOf } from "./pitch";

export type Meter = [number, number];

const UNIT: Record<string, number> = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };

export type Rhythm = { durs: number[]; bars: number[]; ties: boolean[] };

/** "h h | q q h | w" → durations in quarters and bar lengths. A trailing dot
 *  lengthens a value by half: "h." is a dotted half. "h~" is tied to the next. */
export function rhythm(text: string): Rhythm {
  const ties: boolean[] = [];
  const bars = text.split("|").map((bar) =>
    bar
      .split(/\s+/)
      .filter(Boolean)
      .map((t) => {
        const m = /^([whqes])(\.?)(~?)$/.exec(t);
        if (!m) throw new Error(`unreadable rhythm: "${t}"`);
        ties.push(!!m[3]);
        return UNIT[m[1]] * (m[2] ? 1.5 : 1);
      })
  );
  return { durs: bars.flat(), bars: bars.map((b) => b.reduce((s, d) => s + d, 0)), ties };
}

/** Metric weight of each onset: 3 downbeat, 2 middle of a quadruple bar, 1 other
 *  beats, 0 between beats. An upbeat bar counts from the end of a full one. */
export function weightsOf({ durs, bars }: Pick<Rhythm, "durs" | "bars">, meter: Meter = [4, 4]): number[] {
  const full = (meter[0] * 4) / meter[1];
  const out: number[] = [];
  let bar = 0;
  let at = bars[0] < full ? full - bars[0] : 0;
  let left = bars[0];
  for (const d of durs) {
    if (left <= 1e-6) {
      bar += 1;
      left = bars[bar];
      at = 0;
    }
    const beat = meter[1] === 8 ? 1.5 : 4 / meter[1];
    const onBeat = Math.abs(at / beat - Math.round(at / beat)) < 1e-6;
    out.push(at < 1e-6 ? 3 : full === 4 && Math.abs(at - 2) < 1e-6 ? 2 : onBeat ? 1 : 0);
    at += d;
    left -= d;
  }
  return out;
}

export const VOICE_STAFF: Record<VoiceName, { staff: 0 | 1; stem: 1 | -1 }> = {
  s: { staff: 0, stem: 1 },
  a: { staff: 0, stem: -1 },
  t: { staff: 1, stem: 1 },
  b: { staff: 1, stem: -1 },
};

export type Grid4 = (SpelledPitch | null)[][]; // [voice s,a,t,b][chord]

export const gridFromChords = (chords: SatbChord[]): Grid4 => VOICES.map((v) => chords.map((c) => c[v]));

export function chordsFromGrid(grid: Grid4): SatbChord[] | null {
  if (grid.some((v) => v.some((p) => !p))) return null;
  return grid[0].map((_, i) => ({ s: grid[0][i]!, a: grid[1][i]!, t: grid[2][i]!, b: grid[3][i]! }));
}

/** Four homophonic voices in one rhythm, ready to engrave. */
export const satbVoices = (grid: Grid4, durs: number[]): PVoice[] =>
  VOICES.map((v, vi) => ({ ...VOICE_STAFF[v], notes: grid[vi].map((p, i): PNote => ({ p, dur: durs[i] })) }));

/** Sound events for any set of voices. Column highlights are carried by silent
 *  events of their own, so voices in different rhythms stay in step. */
export function passageSeq(voices: PVoice[], onsets: number[]): SeqEvent[] {
  const vel = 0.85 / Math.sqrt(Math.max(1, voices.length));
  const out: SeqEvent[] = onsets.map((time, idx) => ({ midi: [], time, dur: 0.1, idx }));
  for (const v of voices) {
    let t = 0;
    for (let i = 0; i < v.notes.length; i++) {
      const n = v.notes[i];
      const start = t;
      let dur = n.dur;
      t += n.dur;
      if (!n.p) continue;
      while (v.notes[i].tie && v.notes[i + 1]?.p) {
        i += 1;
        dur += v.notes[i].dur;
        t += v.notes[i].dur;
      }
      if (n.trill) {
        const each = dur / 4;
        for (let k = 0; k < 4; k++) out.push({ midi: midiOf(k % 2 ? n.p : n.trill), time: start + k * each, dur: each, vel });
      } else if (n.grace) {
        const small = Math.min(0.25, dur / 3);
        out.push({ midi: midiOf(n.grace), time: start, dur: small, vel });
        out.push({ midi: midiOf(n.p), time: start + small, dur: dur - small, vel });
      } else for (const p of [n.p, ...(n.more ?? [])]) out.push({ midi: midiOf(p), time: start, dur, vel });
    }
  }
  return out;
}
