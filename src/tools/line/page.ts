/** The line on the page and in the ear. No UI here. */

import type { CellTone, PNote } from "../../components/Passage";
import type { SeqEvent } from "../../engine/audio";
import { groove } from "../../twentieth/engine/music";
import { showSymbol } from "../../twentieth/engine/symbols";
import { midiOf } from "../../workbook/pitch";
import { pieces } from "../counterpoint/page";
import type { Bar, Home } from "../solo/chart";
import { Hands, LEN, Place, play } from "../solo/hands";
import { Cell, isThird, startsOf } from "./cells";
import { FAMILY, Family, Told } from "./roles";

const EPS = 1e-6;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-4;
export type Sheet = { notes: PNote[]; /** the place in the line behind every column */ owner: number[]; /** does the column begin it? */ begins: boolean[]; onsets: number[]; bars: number[]; symbols: (string | null)[] };

/** `read`: empty places are written as rests, and rests that touch become one. */
export function lay(cells: Cell[], places: Place[], bars: number, read: boolean): Sheet {
  const starts = startsOf(cells);
  type Item = { p: Cell["p"]; at: number; dur: number; owner: number };
  const items: Item[] = [];
  cells.forEach((c, i) => {
    const last = items[items.length - 1];
    if (read && !c.p && last && !last.p && !isThird(c.dur) && !isThird(last.dur)) last.dur += c.dur;
    else items.push({ p: c.p, at: starts[i], dur: c.dur, owner: i });
  });
  const out: Sheet = { notes: [], owner: [], begins: [], onsets: [], bars: Array.from({ length: bars }, () => 4), symbols: [] };
  for (const x of items) {
    const cuts: number[] = [];
    if (isThird(x.dur)) cuts.push(x.dur);
    else {
      // a chord that changes under a long note needs a place to stand
      const stops = [x.at, ...places.map((p) => p.at).filter((t) => t > x.at + EPS && t < x.at + x.dur - EPS), x.at + x.dur];
      for (let k = 0; k + 1 < stops.length; k++) {
        let [t, end] = [stops[k], stops[k + 1]];
        if (!x.p && read && !near(t % 1, 0)) { const d = Math.min(end, Math.ceil(t)) - t; cuts.push(d); t += d; }
        if (end - t > EPS) cuts.push(...pieces(Math.round(t * 4), Math.round((end - t) * 4), [4, 4], 0).map((d) => d / 4));
      }
    }
    let t = x.at;
    cuts.forEach((dur, k) => {
      out.notes.push({ p: x.p, dur, rest: read && !x.p, tie: !!x.p && k < cuts.length - 1 });
      out.owner.push(x.owner);
      out.begins.push(k === 0);
      out.onsets.push(Math.round(t * 12) / 12);
      t += dur;
    });
  }
  out.symbols = out.onsets.map((t) => { const p = places.find((x) => near(x.at, t)); return p ? showSymbol(p.sym) : null; });
  return out;
}

const TONES: Record<Family, CellTone | null> = { chord: null, colour: "colour", tense: "tense", lead: "lead", shift: "shift", free: "soft" };
/** What stands under a note: which member it is, or where it goes. */
export function sign(t: Told, up: boolean): string {
  if (t.role === "near" || t.role === "wrap") return up ? "↗" : "↘";
  if (t.role === "ahead") return `→${t.member}`;
  if (t.role === "free") return "?";
  return t.member;
}
/** Colours and signs for every column; `told[i]` belongs to the i-th note that sounds. */
export function dress(sheet: Sheet, cells: Cell[], told: Told[]): { tones: (CellTone | null)[]; figures: (string[] | null)[]; /** column → note of the line, or null */ noteOf: (number | null)[] } {
  let n = -1;
  const index = cells.map((c) => (c.p ? ++n : null));
  const sounding = cells.flatMap((c) => (c.p ? [midiOf(c.p)] : []));
  const noteOf = sheet.owner.map((o) => index[o]);
  return {
    noteOf,
    tones: noteOf.map((i) => (i === null ? null : TONES[FAMILY[told[i].role]])),
    figures: noteOf.map((i, c) => (i === null || !sheet.begins[c] ? null : [sign(told[i], told[i].to !== undefined && sounding[told[i].to!] > sounding[i])])),
  };
}

/* ---------------- the sound ---------------- */

export const bandOf = (bars: Bar[], home: Home): Hands => play(bars, home, "walking");
export type Heard = { line: boolean; band: boolean };
/** One time through: the line, a bass that walks, and a left hand that answers it. */
export function once(sheet: Sheet, cells: Cell[], band: Hands, heard: Heard): SeqEvent[] {
  const out: SeqEvent[] = sheet.onsets.map((t, c) => ({ midi: [], time: t, dur: 0.1, idx: c }));
  const starts = startsOf(cells);
  if (heard.line) cells.forEach((c, i) => c.p && out.push({ midi: midiOf(c.p), time: starts[i], dur: c.dur * (c.dur < 1 ? 1 : 0.92), vel: 0.82 }));
  if (heard.band) {
    let t = 0;
    for (const c of band.cells) {
      if (c.ps.length) out.push({ midi: c.ps.map(midiOf), time: t, dur: LEN[c.v] * 0.95, vel: 0.52 });
      t += LEN[c.v];
    }
    band.places.forEach((p, i) => {
      const ps = band.voiced[i].ps.map(midiOf);
      const hit = (at: number, dur: number) => out.push({ midi: ps, time: p.at + at, dur, vel: 0.36 });
      if (p.beats >= 4) {
        if (p.bar % 2) hit(0.5, 1), hit(2.5, 0.5);
        else hit(0, 1.2), hit(1.5, 0.5);
      } else if (p.beats >= 2) hit(p.at % 4 ? 0.5 : 0, 1);
      else hit(0, 0.8);
    });
  }
  return out;
}
export function perform(seq: SeqEvent[], total: number, laps: number, click: boolean, count = true): SeqEvent[] {
  const all = Array.from({ length: laps }, (_, k) => seq.map((e) => ({ ...e, time: e.time + k * total }))).flat();
  return groove(all, { bar: 4, total: total * laps, lead: 0, swing: true, click, count });
}
/** A few beats out of the whole, as they sound there. */
export function clip(seq: SeqEvent[], from: number, to: number): SeqEvent[] {
  // whole beats, so that long and short stay where they are
  const a = Math.floor(from + EPS);
  return groove(seq.filter((e) => e.time >= from - EPS && e.time < to - EPS).map((e) => ({ ...e, time: e.time - a, dur: Math.min(e.dur, Math.max(0.5, to - e.time)) })), { bar: 4, total: Math.ceil(to - a), lead: 0, swing: true });
}
