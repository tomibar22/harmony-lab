/** The finished piece on paper and in the air: two staves, and a performance that
 *  grows towards the climax and slows down at the end. */

import { PNote, PVoice, gridOf } from "../../components/Passage";
import { SeqEvent } from "../../engine/audio";
import { groove } from "../../twentieth/engine/music";
import { showSymbol } from "../../twentieth/engine/symbols";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { symbolOf } from "./blues";
import { barsOf, pieces } from "../counterpoint/page";
import { Q, barOf } from "../counterpoint/score";
import { Piece, sing } from "./compose";
import { Struck, Under } from "./hands";
import { KIND_HE } from "./motif";

export type Sheet = {
  voices: PVoice[];
  /** in quarters */
  bars: number[];
  onsets: number[];
  /** the first and the last column of every stone, and the stone of every column */
  spans: [number, number][];
  cellOf: number[];
  /** the column that opens every bar of the plan */
  barCols: number[];
  /** which written notes of the left hand answer the melody */
  echoes: boolean[];
  /** which stone every written note of the melody belongs to */
  owner: number[];
  /** chord symbols, one to a bar of the plan, where the piece is read from them */
  symbols: string[] | null;
  /** sixteenths before the first barline */
  pre: number;
};

type Placed = { ps: SpelledPitch[]; at: number; dur: number };

export function layPiece(p: Piece, all: Struck[]): Sheet {
  const hand = all.filter((n) => !n.low);
  const bass = all.filter((n) => n.low);
  const { meter } = p.ask;
  const pre = p.cells[0].shape.pre;
  const song = sing(p);
  const cut = (line: Placed[]): { notes: PNote[]; owner: number[] } => {
    const notes: PNote[] = [];
    const owner: number[] = [];
    line.forEach((n, i) => {
      const ds = pieces(n.at + pre, n.dur, meter, pre);
      ds.forEach((d, k) => {
        const silent = !n.ps.length;
        notes.push({ p: n.ps[0] ?? null, ...(n.ps.length > 1 && { more: n.ps.slice(1) }), dur: d / Q, rest: silent, tie: !silent && k < ds.length - 1 });
        owner.push(i);
      });
    });
    return { notes, owner };
  };
  const up = cut(song.map((n) => ({ ps: [n.p], at: n.at, dur: n.dur })));
  const wait = pre ? [{ ps: [], at: -pre, dur: pre }] : [];
  const low = hand.length ? cut([...wait, ...hand]) : null;
  const lowest = bass.length ? cut([...wait, ...bass]) : null;
  const voices: PVoice[] = [{ staff: 0, notes: up.notes }, ...(low ? [{ staff: 1 as const, ...(lowest && { stem: 1 as const }), notes: low.notes }] : []), ...(lowest ? [{ staff: 1 as const, stem: -1 as const, notes: lowest.notes }] : [])];
  const bars = barsOf(p.chords.length * barOf(meter) + pre, meter, pre).map((x) => x / Q);
  const { onsets, cols } = gridOf(voices, bars);
  const owner = up.owner.map((i) => song[i].cell);
  const spans = p.cells.map((_, c): [number, number] => {
    const mine = owner.flatMap((o, k) => (o === c ? [cols[0][k]] : []));
    return [mine[0], mine[mine.length - 1]];
  });
  const cellOf = onsets.map((t) => { const at = t * Q - pre; const n = song.find((x) => x.at <= at && x.at + x.dur > at); return n ? n.cell : 0; });
  const barCols = p.chords.map((_, b) => onsets.findIndex((t) => Math.abs(t * Q - pre - b * barOf(meter)) < 1e-6));
  return { voices, bars, onsets, spans, cellOf, barCols, owner, pre, symbols: bass.length || p.chords[0].symbol ? p.chords.map(symbolOf) : null, echoes: low ? low.owner.map((i) => !!hand[pre ? i - 1 : i]?.echo) : [] };
}

/** What is written over the stones, and under the bars. */
export function captions(p: Piece, sheet: Sheet, under: Under) {
  return {
    brackets: p.cells.map((c, i) => ({ from: sheet.spans[i][0], to: sheet.spans[i][1], text: KIND_HE[c.shape.kind] })),
    ...(sheet.symbols ? { symbols: sheet.onsets.map((_, c) => { const b = sheet.barCols.indexOf(c); return b < 0 || (b > 0 && sheet.symbols![b] === sheet.symbols![b - 1]) ? null : showSymbol(sheet.symbols![b]); }) } : under === "chords" || under === "broken" ? { numerals: sheet.onsets.map((_, c) => { const b = sheet.barCols.indexOf(c); return b < 0 ? null : p.chords[b].label; }) } : {}),
  };
}

/** How loud a moment is, 0 to 1: up to the climax, and down again sooner. */
export function loudAt(p: Piece, t: number): number {
  const bar = barOf(p.ask.meter);
  const [summit, end] = [p.climax * bar, p.chords.length * bar];
  return t <= summit ? 0.46 + 0.46 * Math.max(0, t / summit) ** 1.4 : 0.92 - 0.5 * ((t - summit) / (end - summit)) ** 0.7;
}

/** Sixteenths of the page into quarters of the performance: a breath before the climax, a broad ending. */
function clock(p: Piece): (t: number) => number {
  const bar = barOf(p.ask.meter);
  const end = p.chords.length * bar;
  const stretch: [number, number, number][] = [
    [p.climax * bar - bar / 2, p.climax * bar, 1.12],
    [end - 2 * bar, end - bar, 1.12],
    [end - bar, end, 1.25],
  ];
  return (t) => (t + stretch.reduce((a, [from, to, by]) => a + Math.max(0, Math.min(t, to) - from) * (by - 1), 0)) / Q;
}

export function perform(p: Piece, hand: Struck[], sheet: Sheet, heard: { song: boolean; hand: boolean }, feel: { swing?: boolean; count?: boolean } = {}): SeqEvent[] {
  // in swing the time is steady, up to the last note
  const time = feel.swing ? (t: number) => t / Q : clock(p);
  const from = time(-sheet.pre);
  const at = (t: number) => time(t) - from;
  const out: SeqEvent[] = sheet.onsets.map((t, idx) => ({ midi: [], time: at(t * Q - sheet.pre), dur: 0.1, idx }));
  if (heard.song) for (const n of sing(p)) out.push({ midi: midiOf(n.p), time: at(n.at), dur: at(n.at + n.dur) - at(n.at), vel: loudAt(p, n.at) });
  if (heard.hand)
    for (const n of hand)
      for (const q of n.ps) out.push({ midi: midiOf(q), time: at(n.at), dur: at(n.at + n.dur) - at(n.at), vel: loudAt(p, n.at) * (n.low ? 0.62 : n.echo ? 0.78 : n.ps.length > 2 ? 0.4 : n.ps.length > 1 ? 0.48 : 0.6) });
  if (!feel.swing) return out;
  const bar = barOf(p.ask.meter) / Q;
  return groove(out, { bar, total: sheet.bars.reduce((a, b) => a + b, 0), lead: sheet.pre ? bar - sheet.pre / Q : 0, swing: true, click: feel.count, count: feel.count });
}
