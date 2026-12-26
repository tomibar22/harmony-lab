/** From sounding notes to a written page: values cut at the barlines, tied, and
 *  the short last bar closed by the length of the music. */

import { CellTone, Clefs, PNote, PVoice, gridOf } from "../../components/Passage";
import { Piece } from "../../counterpoint/engine/piece";
import { clefsOf, layout } from "../../counterpoint/workbook/pieceLogic";
import { diaOf, midiOf } from "../../workbook/pitch";
import type { Reading } from "./judge";
import { numbersOf } from "./modern";
import { Frame, Line, Meter, Q, Score, barOf, placeIn } from "./score";
import type { Role } from "./search";

/** Cut a value where the bar asks to be seen, and wherever one note cannot say it. */
export function pieces(at: number, dur: number, meter: Meter, upbeat: number): number[] {
  const out: number[] = [];
  const bar = barOf(meter);
  const six = meter[1] === 8;
  const beat = six ? 6 : 4;
  let [t, left] = [at, dur];
  while (left > 0) {
    const x = t < upbeat ? bar - upbeat + t : placeIn(t, { meter, upbeat });
    let d = Math.min(left, bar - x);
    if (!six && bar === 16 && x > 0 && x < 8 && x + d > 8 && !(x === 4 && d === 8 && d === left)) d = 8 - x;
    // off the beat: finish the beat first, unless it is a plain syncopation
    if (x % beat && d > beat - (x % beat) && !(!six && x % 4 === 2 && d === 4 && left === 4)) d = beat - (x % beat);
    // compound time shows its beats
    if (six && x % 6 === 0 && d > 6 && d !== 12) d = 6;
    d = [16, 12, 8, 6, 4, 3, 2, 1].find((v) => v <= d)!;
    out.push(d);
    t += d;
    left -= d;
  }
  return out;
}

export function barsOf(total: number, meter: Meter, upbeat: number): number[] {
  const bars = upbeat ? [Math.min(upbeat, total)] : [];
  for (let left = total - upbeat; left > 0; left -= barOf(meter)) bars.push(Math.min(barOf(meter), left));
  return bars;
}

export type Written = { notes: PNote[]; /** the sounding note behind every written one */ owner: number[]; /** its first piece */ first: number[] };

export function write(line: Line, f: Pick<Frame, "meter" | "upbeat">): Written {
  const out: Written = { notes: [], owner: [], first: [] };
  line.forEach((n, i) => {
    out.first.push(out.notes.length);
    const cut = pieces(n.at, n.dur, f.meter, f.upbeat);
    cut.forEach((d, k) => {
      out.notes.push({ p: n.p, dur: d / Q, rest: !n.p, tie: !!n.p && k < cut.length - 1 });
      out.owner.push(i);
    });
  });
  return out;
}

export type Page = {
  voices: PVoice[];
  clefs: Clefs;
  /** in quarters */
  bars: number[];
  onsets: number[];
  cols: number[][];
  owner: number[][];
  first: number[][];
  /** the same page for the pictures of the counterpoint book */
  piece: Piece;
};

export function layOut(s: Score): Page {
  const lines = s.lines.map((l) => write(l, s));
  const bars = barsOf(s.total, s.meter, s.upbeat).map((x) => x / Q);
  const piece: Piece = {
    key: s.key,
    parts: lines.map((l) => ({ sp: "x", notes: l.notes.map((n) => n.p), durs: l.notes.map((n) => n.dur), rests: l.notes.map((n) => !!n.rest), ties: l.notes.map((n) => !!n.tie) })),
    bar: barOf(s.meter) / Q,
    bars: bars.length - (s.upbeat ? 1 : 0),
    starts: false,
    ends: false,
    meter: s.meter,
    ...(s.upbeat ? { pickup: s.upbeat / Q } : {}),
  };
  const look = layout(piece.parts);
  const voices = lines.map((l, v): PVoice => ({ ...look[v], notes: l.notes }));
  const { onsets, cols } = gridOf(voices, bars);
  return { voices, clefs: clefsOf(piece.parts, look), bars, onsets, cols, owner: lines.map((l) => l.owner), first: lines.map((l) => l.first), piece };
}

export const ROLE_SHORT: Record<Role, string> = { free: "", passing: "עובר", neighbour: "שכן", double: "שכן", cambiata: "קמביאטה", suspension: "השהיה", seventh: "ספטימה", appoggiatura: "אפוג'", chromatic: "כרומטי", sharp: "" };

/** Where the clash of a note is heard: a suspension clashes after it began. */
function clashCol(s: Score, page: Page, v: number, i: number, role: Role): number {
  if (role !== "suspension") return page.cols[v][page.first[v][i]];
  const pieces = page.owner[v].flatMap((o, k) => (o === i ? [page.cols[v][k]] : []));
  return pieces[1] ?? page.onsets.findIndex((t) => t * Q > s.lines[v][i].at);
}

export type Show = "none" | "intervals" | "roles";

/** What stands under or over the notes. */
export function rows(s: Score, page: Page, reading: Reading, show: Show) {
  if (show === "roles") {
    // a row is followed by its numbers
    if (s.bond?.forms) {
      const count = s.lines.map((_, v) => numbersOf(s, v));
      const at = page.onsets.map((_, c) => s.lines.flatMap((_l, v) => { const k = page.cols[v].indexOf(c); const i = k < 0 ? -1 : page.owner[v][k]; return i >= 0 && page.first[v][i] === k && count[v][i] ? [String(count[v][i])] : []; }));
      return s.lines.length === 2 ? { numerals: at.map((l) => l[0] ?? null) } : { figures: at.map((l) => (l.length ? l : null)) };
    }
    const marks: (string | null)[] = page.onsets.map(() => null);
    reading.roles.forEach((l, v) => l.forEach((r, i) => r && r !== "free" && (marks[clashCol(s, page, v, i, r)] = ROLE_SHORT[r] || null)));
    // words that would run into each other: the colour of the note is enough
    return { marks: marks.map((x, c) => (x && marks[c - 1] && x.length + marks[c - 1]!.length > 8 ? null : x)) };
  }
  if (show === "none") return {};
  const sizes = page.onsets.map((t) => {
    const here = s.lines.flatMap((l) => l.filter((n) => n.p && n.at <= t * Q && n.at + n.dur > t * Q).map((n) => n.p!)).sort((a, b) => midiOf(a) - midiOf(b));
    return here.slice(1).map((p) => {
      const d = diaOf(p) - diaOf(here[0]) + 1;
      return s.lines.length === 2 && d <= 10 ? d : d <= 9 ? d : (d - 1) % 7 === 0 ? 8 : ((d - 1) % 7) + 1;
    });
  });
  return s.lines.length === 2 ? { numerals: sizes.map((l) => (l.length ? String(l[0]) : null)) } : { figures: sizes.map((l) => (l.length ? [...new Set(l)].sort((a, b) => b - a).map(String) : null)) };
}

/** Colours: remarks first, then the dissonances, softly. */
export function paint(page: Page, reading: Reading, roles: boolean): (CellTone | null)[][] {
  const out = page.voices.map((v) => v.notes.map((): CellTone | null => null));
  const put = (v: number, i: number, tone: CellTone) => page.owner[v].forEach((o, k) => o === i && (out[v][k] = tone));
  if (roles) reading.roles.forEach((l, v) => l.forEach((r, i) => r && r !== "free" && put(v, i, "ok")));
  for (const r of [...reading.remarks].reverse()) for (const { voice, note } of r.at) put(voice, note, r.severity === "error" ? "bad" : "warn");
  return out;
}
