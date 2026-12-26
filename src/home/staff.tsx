/** A small engraver for one line of music, light enough for the first page. The lessons have a real one. */

import { ReactNode } from "react";
import type { PNote } from "../components/grid";
import { diaOf } from "../workbook/pitch";

export const G = { whole: "\ue0a2", half: "\ue0a3", black: "\ue0a4", treble: "\ue050", bass: "\ue062", flagUp: "\ue240", flagDown: "\ue241", sharp: "\ue262", flat: "\ue260", natural: "\ue261", rest4: "\ue4e5", rest8: "\ue4e6", rest2: "\ue4e4", rest1: "\ue4e3" };
const SIGN: Record<number, string> = { [-1]: G.flat, 0: G.natural, 1: G.sharp };
const SIG_AT = { sharp: [8, 5, 9, 6, 3, 7, 4], flat: [4, 7, 3, 6, 2, 5, 1] };
const SIG_LETTER = { sharp: [3, 0, 4, 1, 5, 2, 6], flat: [6, 2, 5, 1, 4, 0, 3] };

export const Glyph = ({ x, y, sp, g, className }: { x: number; y: number; sp: number; g: string; className?: string }) => (
  <text x={x} y={y} fontSize={sp * 4} className={`mus${className ? ` ${className}` : ""}`}>{g}</text>
);

const space = (dur: number) => 2.1 + 2.5 * Math.sqrt(dur);
/** what a line needs, in staff spaces, before any stretching */
const headRoom = (sig: number) => 3.7 + Math.abs(sig) + (sig ? 0.5 : 0) + 3.1;
export function roomOf(notes: PNote[], bars: number[], sig: number): number {
  return headRoom(sig) + notes.reduce((n, x) => n + space(x.dur), 0) + bars.length * 1.2;
}

/** Notes of one voice across the whole width. `lit`: the note that sounds now. */
export function StaffLine({ notes, bars, sig, meter, sp, x0, x1, width, lit, onNote, label, beat = 1 }: { notes: PNote[]; bars: number[]; sig: number; meter: [number, number]; /** the size of one staff space */ sp: number; /** where the clef and the last note stand */ x0: number; x1: number; width: number; lit: number | null; onNote?: (i: number) => void; label: string; beat?: number }) {
  const kind = sig < 0 ? "flat" : "sharp";
  const own: Record<number, number> = {};
  SIG_LETTER[kind].slice(0, Math.abs(sig)).forEach((l) => (own[l] = sig < 0 ? -1 : 1));

  const free = (x1 - x0) / sp - roomOf(notes, bars, sig);
  const stretch = 1 + Math.max(0, free) / notes.reduce((n, x) => n + space(x.dur), 0);
  const at: number[] = [];
  const lines: number[] = [];
  const starts: number[] = [];
  let x = x0 + headRoom(sig) * sp;
  let t = 0;
  let bar = 0;
  let barEnd = bars[0];
  notes.forEach((n) => {
    if (t >= barEnd - 1e-6) {
      lines.push(x);
      x += 1.2 * sp;
      bar += 1;
      barEnd += bars[bar] ?? 1e9;
    }
    starts.push(t);
    at.push(x);
    x += space(n.dur) * stretch * sp;
    t += n.dur;
  });

  const low = Math.min(0, ...notes.map((n) => (n.p ? diaOf(n.p) - 30 : 0)));
  const high = Math.max(8, ...notes.map((n) => (n.p ? diaOf(n.p) - 30 : 8)));
  const top = (Math.max(high - 8, 0) / 2 + 3.4) * sp;
  const base = top + 4 * sp; // the lowest line
  const height = base + (Math.max(-low, 0) / 2 + 3.4) * sp;
  const step = (n: PNote) => diaOf(n.p!) - 30;
  const y = (s: number) => base - (s * sp) / 2;
  const HEAD = 1.18 * sp;

  /* ---- eighths and shorter, joined inside a beat ---- */
  const groups: number[][] = [];
  notes.forEach((n, i) => {
    const last = groups[groups.length - 1];
    const same = last && n.p && !n.rest && n.dur < 1 && notes[last[last.length - 1]].dur < 1 && last[last.length - 1] === i - 1 && Math.floor(starts[last[0]] / beat + 1e-6) === Math.floor(starts[i] / beat + 1e-6);
    if (same) last.push(i);
    else groups.push([i]);
  });

  const parts: ReactNode[] = [];
  const stems = new Map<number, ReactNode>();
  for (const g of groups) {
    const real = g.filter((i) => notes[i].p && !notes[i].rest && notes[i].dur < 4);
    if (!real.length) continue;
    const far = real.map((i) => step(notes[i]) - 4).reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
    const up = far < 0;
    const sx = (i: number) => at[i] + (up ? HEAD - 0.06 * sp : 0.06 * sp);
    if (real.length === 1) {
      const i = real[0];
      const tip = y(step(notes[i])) + (up ? -3.5 : 3.5) * sp;
      stems.set(i, (
        <g key="s">
          <line x1={sx(i)} x2={sx(i)} y1={y(step(notes[i])) + (up ? -0.17 : 0.17) * sp} y2={tip} strokeWidth={0.12 * sp} />
          {notes[i].dur < 1 && <Glyph x={sx(i) - 0.06 * sp} y={tip} sp={sp} g={up ? G.flagUp : G.flagDown} />}
        </g>
      ));
      continue;
    }
    const [a, b] = [real[0], real[real.length - 1]];
    const lean = Math.max(-1, Math.min(1, ((y(step(notes[b])) - y(step(notes[a]))) / sp) * 0.4)) * sp;
    const slope = lean / (sx(b) - sx(a));
    // the beam keeps every stem at least three spaces long
    const from = real.map((i) => y(step(notes[i])) + (up ? -3 : 3) * sp - slope * (sx(i) - sx(a))).reduce((m, v) => (up ? Math.min(m, v) : Math.max(m, v)));
    const by = (xx: number) => from + slope * (xx - sx(a));
    const thick = (up ? 0.5 : -0.5) * sp;
    const bar2 = (xa: number, xb: number, off: number) => <path key={`${xa}${off}`} d={`M${xa} ${by(xa) + off} L${xb} ${by(xb) + off} L${xb} ${by(xb) + off + thick} L${xa} ${by(xa) + off + thick}Z`} className="fill" />;
    parts.push(bar2(sx(a) - 0.06 * sp, sx(b) + 0.06 * sp, 0));
    const second = (up ? 0.75 : -0.75) * sp;
    real.forEach((i, k) => {
      if (notes[i].dur >= 0.5) return;
      const next = real[k + 1];
      const prev = real[k - 1];
      if (next !== undefined && notes[next].dur < 0.5) parts.push(bar2(sx(i) - 0.06 * sp, sx(next) + 0.06 * sp, second));
      else if (prev === undefined || notes[prev].dur >= 0.5) parts.push(prev !== undefined ? bar2(sx(i) - 1.1 * sp, sx(i) + 0.06 * sp, second) : bar2(sx(i) - 0.06 * sp, sx(i) + 1.1 * sp, second));
    });
    real.forEach((i) => stems.set(i, <line key="s" x1={sx(i)} x2={sx(i)} y1={y(step(notes[i])) + (up ? -0.17 : 0.17) * sp} y2={by(sx(i))} strokeWidth={0.12 * sp} />));
  }

  let sounding = { ...own };
  let barNo = 0;
  return (
    <svg className="hm-staff" viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={label}>
      <g className="hm-lines">{[0, 1, 2, 3, 4].map((i) => <line key={i} x1="0" x2={width} y1={base - i * sp} y2={base - i * sp} />)}</g>
      <Glyph x={x0} y={base - sp} sp={sp} g={G.treble} />
      {SIG_AT[kind].slice(0, Math.abs(sig)).map((s, i) => <Glyph key={i} x={x0 + (3.5 + i) * sp} y={y(s)} sp={sp} g={SIGN[sig < 0 ? -1 : 1]} />)}
      {meter.map((n, i) => <Glyph key={`m${i}`} x={x0 + (3.7 + Math.abs(sig) + (sig ? 0.5 : 0)) * sp} y={base - (i ? 1 : 3) * sp} sp={sp} g={String.fromCharCode(0xe080 + n)} />)}
      {lines.map((lx, i) => <line key={`b${i}`} className="hm-bar" x1={lx} x2={lx} y1={base - 4 * sp} y2={base} />)}
      {parts}
      {notes.map((n, i) => {
        while (barNo < lines.length && at[i] > lines[barNo]) { barNo += 1; sounding = { ...own }; }
        if (!n.p || n.rest) return <Glyph key={i} x={at[i]} y={base - (n.dur >= 4 ? 3 : 2) * sp} sp={sp} g={n.dur >= 4 ? G.rest1 : n.dur >= 2 ? G.rest2 : n.dur >= 1 ? G.rest4 : G.rest8} />;
        const s = step(n);
        const sign = (sounding[n.p.letter] ?? 0) !== n.p.alter ? SIGN[n.p.alter] : null;
        sounding[n.p.letter] = n.p.alter;
        const ledgers = [...Array.from({ length: Math.max(0, Math.floor(-s / 2)) }, (_, k) => -2 * (k + 1)), ...Array.from({ length: Math.max(0, Math.floor((s - 8) / 2)) }, (_, k) => 10 + 2 * k)];
        const dotted = [3, 1.5, 0.75, 0.375].some((d) => Math.abs(n.dur - d) < 1e-6);
        return (
          <g key={i} className={`hm-note${lit === i ? " on" : ""}`} onClick={onNote && (() => onNote(i))}>
            {onNote && <rect x={at[i] - 0.5 * sp} y="0" width={HEAD + sp} height={height} fill="transparent" stroke="none" />}
            {ledgers.map((l) => <line key={l} className="hm-ledger" x1={at[i] - 0.4 * sp} x2={at[i] + HEAD + 0.4 * sp} y1={y(l)} y2={y(l)} />)}
            {sign && <Glyph x={at[i] - 1.25 * sp} y={y(s)} sp={sp} g={sign} />}
            <Glyph x={at[i]} y={y(s)} sp={sp} g={n.dur >= 4 ? G.whole : n.dur >= 2 ? G.half : G.black} />
            {stems.get(i)}
            {dotted && <circle className="fill" cx={at[i] + HEAD + 0.55 * sp} cy={y(s % 2 === 0 ? s + 1 : s)} r={0.2 * sp} />}
          </g>
        );
      })}
    </svg>
  );
}
