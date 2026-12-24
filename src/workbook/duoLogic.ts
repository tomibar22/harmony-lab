/** Two-voice passages of the counterpoint workbook: reading and checking. No UI. */

import type { PVoice } from "../components/Passage";
import { cantusAt, checkCounterpoint, intervalLabel, lineLength } from "../engine/counterpoint";
import { Violation } from "../engine/voiceLeading";
import { line as notesOf, note, words } from "./notes";
import { Key, SpelledPitch, findKey } from "./pitch";
import { Duo, DuoHuntItem } from "./tasks";

export type Duo2 = {
  key: Key;
  cantus: SpelledPitch[];
  line: (SpelledPitch | null)[];
  /** half rest at the start */
  rests: boolean[];
  /** row of the counterpoint on the page: 0 above, 1 below */
  mine: 0 | 1;
  durs: number[];
  bars: number[];
};

export function readDuo(d: Duo): Duo2 {
  const cantus = notesOf(d.cantus);
  const tokens = words(d.line);
  const n = lineLength(d.species, cantus.length, d.ends !== false);
  if (tokens.length !== n) throw new Error(`uneven counterpoint: ${tokens.length} notes, ${n} expected (${d.line})`);
  const rests = tokens.map((t) => t === "r");
  if (rests.lastIndexOf(true) > 0) throw new Error(`a rest may only open the line (${d.line})`);
  return {
    key: findKey(...d.key),
    cantus,
    line: tokens.map((t) => (t === "r" ? null : note(t))),
    rests,
    mine: d.above ? 0 : 1,
    durs: tokens.map((_, k) => (d.species === 1 || (d.ends !== false && k === n - 1) ? 4 : 2)),
    bars: cantus.map(() => 4),
  };
}

/** Both voices, ready to engrave and to play; `line` replaces the model. */
export function duoVoices(m: Duo2, line: (SpelledPitch | null)[] = m.line): PVoice[] {
  const cantus = { staff: m.mine === 0 ? 1 : 0, notes: m.cantus.map((p) => ({ p, dur: 4 })) } as PVoice;
  const own = { staff: m.mine, notes: line.map((p, k) => ({ p, dur: m.durs[k], rest: m.rests[k] })) } as PVoice;
  return m.mine === 0 ? [own, cantus] : [cantus, own];
}

export const checkDuo = (d: Duo, line: (SpelledPitch | null)[] = readDuo(d).line): Violation[] => {
  const { key, cantus } = readDuo(d);
  return checkCounterpoint({ key, cantus, line, above: d.above, species: d.species, starts: d.starts, ends: d.ends });
};

/** The number under each note of the line; null under a rest. */
export const duoIntervals = (d: Duo, line: (SpelledPitch | null)[] = readDuo(d).line): (string | null)[] => {
  const { cantus } = readDuo(d);
  return line.map((p, k) => {
    if (!p) return null;
    const c = cantus[cantusAt(d.species, k)];
    return d.above ? intervalLabel(c, p) : intervalLabel(p, c);
  });
};

export const duoAnswer = (item: DuoHuntItem): Violation | null => {
  const found = checkDuo(item);
  return found.find((v) => v.rule === item.plant) ?? found[0] ?? null;
};

export const fixedDuo = (item: DuoHuntItem): Duo => ({ ...item, line: item.fix ?? item.line });

/** Which notes of the line the remark spans: a move also touches the note before. */
export const touches = (v: Violation, species: 1 | 2, pairwise: boolean): number[] => {
  if (!pairwise || v.chordIndex < 1) return [v.chordIndex];
  const parallel = v.rule === "parallel-fifths" || v.rule === "parallel-octaves";
  return species === 2 && parallel ? [v.chordIndex, v.chordIndex - 1, v.chordIndex - 2] : [v.chordIndex, v.chordIndex - 1];
};
