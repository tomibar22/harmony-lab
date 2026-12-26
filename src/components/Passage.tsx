import { breakLines } from "./lines";
import { useEffect, useRef, useState } from "react";
import {
  Accidental,
  Articulation,
  Beam,
  Dot,
  Formatter,
  GhostNote,
  GraceNote,
  GraceNoteGroup,
  Modifier,
  Ornament,
  Renderer,
  Stave,
  StaveConnector,
  StaveNote,
  StaveTie,
  StemmableNote,
  TickContext,
  Tuplet,
  Voice,
} from "./vex";
import { playNote } from "../engine/audio";
import { keyPath, pivotOf } from "../engine/chords";
import { SpelledPitch, diaOf, midiOf, vexKeyOf } from "../workbook/pitch";
import { CellTone, Clefs, Grid, PNote, PVoice, gridOf } from "./grid";
import { cssVar, signatureAlters, useThemeVersion } from "./engraveBase";
import { drawBracket, drawDegree, drawFigures, drawNumeral, drawSymbol, drawWord, svgEl, symbolWidth } from "./engraveText";

export { gridOf } from "./grid";
export type { CellTone, Clefs, Grid, PNote, PVoice } from "./grid";

/* A multi-measure, multi-voice passage on a grand staff.
 *
 * Unlike `SatbScores` (whole-note chords in one line) it knows rhythm, barlines
 * and system breaks, and it wraps to the width it is given, so a phone gets
 * more systems rather than smaller notes. Column positions are computed here
 * and not by VexFlow's formatter: while a student writes, notes must not dance. */

export type Bracket = { from: number; to: number; text: string };

export type PassageTap = { col: number; staff: 0 | 1 | null; dia: number };

type Props = {
  voices: PVoice[];
  keySig: string;
  /** a new signature from this measure on (counted from 0), which opens a line */
  keyChange?: { at: number; keySig: string };
  meter?: [number, number];
  /** a meter for every measure, when they change; a new one is printed where it begins */
  meters?: [number, number][];
  /** measure lengths in quarters; omit for unbarred notes */
  bars?: number[];
  /** roman numerals per column */
  numerals?: (string | null)[];
  numeralTones?: (CellTone | null)[];
  /** names of the home key and of the keys the pivots lead to: each key
   *  change moves the numerals to the other of two rows */
  numeralKeys?: string[];
  /** figured bass per column */
  figures?: (string[] | null)[];
  /** scale degrees of the soprano per column */
  degrees?: (string | null)[];
  /** short captions above the system, spanning columns */
  brackets?: Bracket[];
  /** a word above single columns, e.g. what a decorating note does */
  marks?: (string | null)[];
  markTones?: (CellTone | null)[];
  /** chord symbols over the first staff, from their column to the right: "B♭7♭9" */
  symbols?: (string | null)[];
  /** colour of one cell: tones[voice][note] */
  tones?: (CellTone | null)[][];
  /** a fermata over these columns, on the first voice: the end of a phrase */
  fermatas?: boolean[];
  /** an accent on these columns, on the first voice */
  accents?: boolean[];
  /** unequal beats, in eighths: [3, 3, 2], or one such list for every measure */
  groups?: number[] | number[][];
  /** let long numerals push the columns apart in barred music too */
  roomy?: boolean;
  highlight?: number | null;
  activeCol?: number | null;
  /** per voice: where to draw the dashed placeholder in the active column */
  placeholders?: { voice: number; at: SpelledPitch; active: boolean }[];
  onTap?: (tap: PassageTap) => void;
  /** keep the staves at a steady distance while notes are being written */
  steady?: boolean;
  /** unbarred notes close together, so that the shape of a line stays in view */
  tight?: boolean;
  /** the signs of the first chord stand clear of the clef, a last chord with seconds clear of the double bar */
  spaced?: boolean;
  /** an excerpt: the music goes on after the last bar */
  excerpt?: boolean;
  /** the clefs of the upper and the lower staff, when they are not the usual two */
  clefs?: Clefs;
  /** level beams, one stem direction to a group: for figures that leap about */
  levelBeams?: boolean;
  label: string;
};

const USUAL: Clefs = ["treble", "bass"];
/** bottom line of a staff: E4 or G2 */
const bottomLine = { treble: 30, bass: 18 } as const;
const DUR: [number, string, number][] = [
  [6, "w", 1],
  [4, "w", 0],
  [3, "h", 1],
  [2, "h", 0],
  [1.5, "q", 1],
  [1, "q", 0],
  [0.75, "8", 1],
  [0.5, "8", 0],
  [0.375, "16", 1],
  [0.25, "16", 0],
  [0.125, "32", 0],
];
const plainDur = (d: number) => DUR.find(([q]) => Math.abs(q - d) < 1e-4);
/** three in the time of two: a third or two thirds of a quarter */
const isTriplet = (d: number) => !plainDur(d) && !!plainDur(d * 1.5);
const vexDur = (d: number) => plainDur(d) ?? plainDur(d * 1.5) ?? DUR[5];
/** an unwritten place in time, of any length */
const ghost = (d: number) => {
  const [, vd, dots] = vexDur(d);
  const g = new GhostNote({ duration: vd, dots });
  if (isTriplet(d)) g.applyTickMultiplier(2, 3);
  return g;
};
const ACC: Record<number, string> = { [-2]: "bb", [-1]: "b", 0: "n", 1: "#", 2: "##" };

const colWidth = (dur: number) =>
  dur >= 4 ? 62 : dur >= 3 ? 56 : dur >= 2 ? 50 : dur >= 1.5 ? 46 : dur >= 1 ? 42 : dur >= 0.5 ? 31 : 26;
const PAD_L = 21;

type SystemBox = {
  y: number;
  upperTop: number;
  lowerTop: number;
  bottom: number;
  colX: Map<number, number>;
};

export function Passage(props: Props) {
  const { voices, keySig, keyChange, meter, bars, highlight, label } = props;
  const hostRef = useRef<HTMLDivElement>(null);
  const [cssWidth, setCssWidth] = useState(0);
  const theme = useThemeVersion();
  const bands = useRef<Map<number, SVGRectElement>>(new Map());
  const colEls = useRef<Map<number, SVGGElement[]>>(new Map());
  const tapRef = useRef(props.onTap);
  tapRef.current = props.onTap;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const measure = () => setCssWidth(Math.floor(host.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  const sig = JSON.stringify([
    voices, keySig, keyChange, meter, props.meters, bars, props.numerals, props.numeralTones, props.numeralKeys, props.figures, props.degrees,
    props.marks, props.markTones, props.brackets, props.tones, props.activeCol, props.placeholders, props.steady, props.fermatas, props.roomy, props.tight, props.clefs, props.levelBeams, props.excerpt, props.spaced, props.accents, props.groups, props.symbols,
  ]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || cssWidth < 40) return;
    host.innerHTML = "";
    bands.current = new Map();
    colEls.current = new Map();

    const color = {
      notation: cssVar("--notation") || "#2a333e",
      ink: cssVar("--ink"),
      soft: cssVar("--ink-soft"),
      ok: cssVar("--stable"),
      bad: cssVar("--accent"),
      warn: cssVar("--gold"),
      active: cssVar("--gold"),
      mark: cssVar("--accent"),
      colour: cssVar("--role-colour"),
      tense: cssVar("--role-tense"),
      lead: cssVar("--role-lead"),
      shift: cssVar("--role-shift"),
      band: cssVar("--gold-soft"),
    };
    let scale = cssWidth < 480 ? (props.tight && props.roomy ? 1 : 1.14) : 1.24;

    const grid = gridOf(voices, bars);
    const { onsets, cols, measures, total } = grid;
    const barred = !!bars;
    const clefs = props.clefs ?? USUAL;
    const BOTTOM = clefs.map((c) => bottomLine[c]);
    const TOP = BOTTOM.map((b) => b + 8);
    const pad = barred ? PAD_L : props.tight ? 13 : 6;
    const durOf = (c: number) => (onsets[c + 1] ?? total) - onsets[c];
    const turn = keyChange && measures[keyChange.at];
    const sigOf = (m: Grid["measures"][number]) => (turn && m.start >= turn.start ? keyChange!.keySig : keySig);
    const staves = [...new Set(voices.map((v) => v.staff))].sort() as (0 | 1)[];
    // three, six, nine or twelve eighths are felt in dotted quarters
    const beatLength = meter && meter[1] === 8 && meter[0] % 3 === 0 ? 1.5 : 1;
    const beatAt = (t: number, bar: number) => {
      const g = props.groups;
      if (!g) return Math.floor(t / beatLength + 1e-6);
      let end = 0;
      return (Array.isArray(g[0]) ? (g as number[][])[bar] : (g as number[])).findIndex((x) => (end += x / 2) > t + 1e-6);
    };

    /* ---- which notes hang under one beam, and which way the stems go ---- */
    const middleOf = (staff: 0 | 1) => (BOTTOM[staff] + TOP[staff]) / 2;
    const headsOf = (n: PNote) => [n.p!, ...(n.more ?? [])].map(diaOf);
    const barOf = (c: number) => measures.findIndex((m) => c >= m.first && c <= m.last);
    const beamed: number[][][] = voices.map((v, vi) => {
      const groups: number[][] = [];
      let group: number[] = [];
      let place = "";
      // four plain eighths of half a bar in 4/4 hang together; anything finer goes by the beat
      const plain = (bar: number, half: number) =>
        v.notes.every((n, i) => {
          const c = cols[vi][i];
          const m = measures[bar];
          if (c < m.first || c > m.last || Math.floor((onsets[c] - m.start) / 2 + 1e-6) !== half) return true;
          return Math.abs(n.dur * 2 - Math.round(n.dur * 2)) < 1e-6;
        });
      const flush = () => {
        if (group.length > 1) groups.push(group);
        group = [];
      };
      v.notes.forEach((n, ni) => {
        if (!n.p || n.rest || vexDur(n.dur)[0] >= 1) return flush();
        const bar = barOf(cols[vi][ni]);
        const t = onsets[cols[vi][ni]] - measures[bar].start;
        const four = (props.meters?.[bar] ?? meter)?.join() === "4,4" && !props.groups && !v.stem;
        const half = Math.floor(t / 2 + 1e-6);
        const now = four && plain(bar, half) ? `${bar}h${half}` : `${bar}b${beatAt(t, bar)}`;
        if (now !== place) flush();
        place = now;
        group.push(ni);
      });
      flush();
      return groups;
    });
    const stems: (1 | -1)[][] = voices.map((v, vi) => {
      const mid = middleOf(v.staff);
      const way = (dias: number[]): 1 | -1 => v.stem ?? (Math.max(...dias) + Math.min(...dias) >= 2 * mid ? -1 : 1);
      const own = v.notes.map((n) => (n.p ? way(headsOf(n)) : 1));
      beamed[vi].forEach((g) => {
        const all = g.flatMap((i) => headsOf(v.notes[i]));
        // where the extremes balance, most of the notes decide
        const lean = all.reduce((s, d) => s + Math.sign(d - mid), 0);
        const dir = v.stem ?? (Math.max(...all) + Math.min(...all) === 2 * mid ? (lean >= 0 ? -1 : 1) : way(all));
        g.forEach((i) => (own[i] = dir));
      });
      return own;
    });

    /* ---- how much room the notes need above and below each staff ---- */
    const reach = (staff: 0 | 1, m0: number, m1: number) => {
      let up = 0;
      let down = 0;
      voices.forEach((v, vi) => {
        if (v.staff !== staff) return;
        v.notes.forEach((n, ni) => {
          if (!n.p || cols[vi][ni] < m0 || cols[vi][ni] > m1) return;
          const group = beamed[vi].find((g) => g.includes(ni));
          const dias = headsOf(n);
          const [d, low] = [Math.max(...dias), Math.min(...dias)];
          const dir = stems[vi][ni];
          // a beam keeps its distance from the farthest of its notes
          const under = group ? group.flatMap((i) => headsOf(v.notes[i])) : dias;
          const stem = n.dur >= 4 ? 0 : group ? 38 : 33;
          const arc = dir === -1 && ((props.tight && props.marks && n.tie) || (props.spaced && (n.tie || v.notes[ni - 1]?.tie))) ? 9 : 0; // words stand clear of a tie
          const high = dir === 1 && stem ? (Math.max(...under) - TOP[staff]) * 5 + stem + 6 : (d - TOP[staff]) * 5 + 6 + arc;
          const above = n.trill || isTriplet(n.dur) || (vi === 0 && (props.fermatas?.[cols[vi][ni]] || props.accents?.[cols[vi][ni]]));
          up = Math.max(up, above ? Math.max(high, 6) + 20 : high);
          down = Math.max(down, dir === -1 && stem ? (BOTTOM[staff] - Math.min(...under)) * 5 + stem + 6 : (BOTTOM[staff] - low) * 5 + (n.more ? 11 : 6));
        });
      });
      return { up, down };
    };

    const samePlace = (p?: SpelledPitch | null, q?: SpelledPitch | null) => !!p && !!q && diaOf(p) === diaOf(q);
    /** A rest stands on the middle line, or clear of the other voice on its staff. */
    const restKey = (v: PVoice, vi: number, c: number): string => {
      const middle = clefs[v.staff] === "treble" ? 34 : 22;
      let at = middle;
      if (v.stem && (props.tight || props.roomy) && barred)
        voices.forEach((u, ui) => {
          if (ui === vi || u.staff !== v.staff) return;
          const k = cols[ui].findIndex((x, i) => x <= c && (cols[ui][i + 1] ?? Infinity) > c);
          const p = u.notes[k]?.p;
          if (p) at = v.stem === 1 ? Math.max(at, diaOf(p) + (props.roomy ? 6 : 4)) : Math.min(at, diaOf(p) - (props.roomy ? 6 : 4));
        });
      if ((at - middle) % 2) at += v.stem ?? 1;
      return `${"cdefgab"[at % 7]}/${Math.floor(at / 7)}`;
    };

    /* ---- break measures into systems ---- */
    const probe = (first: boolean) => {
      const st = new Stave(0, 0, 400);
      st.addClef("treble");
      st.addKeySignature(keySig);
      if (first && meter && barred) st.addTimeSignature(`${meter[0]}/${meter[1]}`);
      Stave.formatBegModifiers([st]);
      return st.getNoteStartX();
    };
    const begFirst = probe(true);
    const begRest = probe(false);
    const X0 = staves.length > 1 ? 15 : 4;
    /** two chords on one staff that touch: the lower one stands beside the upper */
    const BESIDE = 14;
    const beside = (c: number, staff: 0 | 1) => {
      const [upper, lower] = ([1, -1] as const).map((stem) => {
        const vi = voices.findIndex((v) => v.staff === staff && v.stem === stem);
        const n = vi < 0 ? undefined : voices[vi].notes[cols[vi].indexOf(c)];
        return n?.p && n.more ? [n.p, ...n.more].map(diaOf) : [];
      });
      return upper.some((u) => lower.some((l) => Math.abs(u - l) === 1));
    };
    /** two single notes a step apart stand side by side; before a barline that takes room */
    const step = (c: number, staff: 0 | 1) => {
      const [upper, lower] = ([1, -1] as const).map((stem) => {
        const vi = voices.findIndex((v) => v.staff === staff && v.stem === stem);
        const n = vi < 0 ? undefined : voices[vi].notes[cols[vi].indexOf(c)];
        return n?.p ? headsOf(n) : [];
      });
      return upper.some((u) => lower.includes(u - 1)) && measures.some((m) => m.last === c);
    };
    /** how far the signs before a chord, or its grace note, reach to the left */
    const before = (c: number, opens = c === 0) => {
      let need = 0;
      voices.forEach((v, vi) => {
        const n = v.notes[cols[vi].indexOf(c)];
        if (n?.p && props.spaced && opens) {
          // the first signs of all stand clear of the clef
          const own = [n.p, ...(n.more ?? [])];
          const signs = own.filter((p) => p.alter !== signatureAlters(keySig)[p.letter] || own.some((q) => diaOf(q) === diaOf(p) && q.alter !== p.alter)).length;
          const step = own.some((p) => own.some((q) => diaOf(q) === diaOf(p) + 1));
          need = Math.max(need, signs > 2 ? (step ? 20 : 4) + signs * 13 : signs ? (step ? 16 : 8) + signs * 7 : 0);
        }
        if (n?.p && props.spaced && !opens) {
          const signs = [n.p, ...(n.more ?? [])].filter((p) => p.alter !== signatureAlters(keySig)[p.letter]).length;
          need = Math.max(need, signs > 2 ? 14 : signs ? 7 : 0);
          // chords of two voices on one staff, both with signs: the signs stand side by side
          const also = voices.some((u, ui) => { const m = u.notes[cols[ui].indexOf(c)]; return ui !== vi && u.staff === v.staff && !!m?.p && [m.p, ...(m.more ?? [])].some((p) => p.alter !== signatureAlters(keySig)[p.letter]); });
          if (signs && n.more && also) need = Math.max(need, 22);
        }
        // a sign between short notes needs a little room of its own
        if (n?.p && barred && !opens && durOf(c - 1) <= 0.5) {
          const m = measures[barOf(c)];
          const taken = (p: SpelledPitch) => v.notes.some((x, k) => cols[vi][k] >= m.first && cols[vi][k] < c && !!x.p && [x.p, ...(x.more ?? [])].some((q) => diaOf(q) === diaOf(p) && q.alter !== p.alter));
          const signs = [n.p, ...(n.more ?? [])].filter((p) => c > m.first && (p.alter !== signatureAlters(sigOf(m))[p.letter] || taken(p))).length;
          need = Math.max(need, signs > 1 ? 15 : signs ? 12 : 0);
        }
        // the dot of a chord stands clear of the rest after it
        if (n?.rest && barred) {
          const was = v.notes[cols[vi].indexOf(c) - 1];
          if (was?.p && was.dur <= 1.5 && vexDur(was.dur)[2]) need = Math.max(need, 7);
        }
        if (!n?.p || !barred || !props.tight) return;
        if (n.grace) need = Math.max(need, 16);
        const all = [n.p, ...(n.more ?? [])];
        const m = measures.find((x) => c >= x.first && c <= x.last)!;
        const dense = m.last - m.first >= 11;
        if (!n.more && !dense) return;
        // a sign, or the natural that takes back a sign heard earlier in the measure
        const taken = (p: SpelledPitch) => voices.some((u, ui) => u.notes.some((x, k) => cols[ui][k] >= m.first && cols[ui][k] < c && !!x.p && [x.p, ...(x.more ?? [])].some((q) => diaOf(q) === diaOf(p) && q.alter !== p.alter)));
        const signs = all.filter((p) => p.alter !== signatureAlters(sigOf(m))[p.letter] || (n.more && taken(p))).length;
        const second = all.some((p) => all.some((q) => diaOf(q) === diaOf(p) + 1));
        need = Math.max(need, signs > 1 ? signs * 9 : signs && second ? 12 : signs && dense ? 9 : 0);
      });
      return need;
    };
    /** a chord that goes on is written once, and again only where a new line opens */
    const again = (c: number) => {
      if (!barred || !props.symbols?.[c]) return false;
      let k = c - 1;
      while (k >= 0 && !props.symbols[k]) k--;
      return k >= 0 && props.symbols[k] === props.symbols[c];
    };
    /** a column is never narrower than its numeral: "vii°65/III" needs room */
    const wide = (c: number) => {
      const text = barred && !props.roomy ? "" : (props.numerals?.[c] ?? "").split("=")[0];
      const slash = text.indexOf("/");
      let need = slash < 0 ? 0 : 20 + text.replace(/\d+/, "0").length * 5.4;
      // in barred music only what would run into the next one asks for more
      const own = barred ? (props.numerals?.[c] ?? "").split("=")[0] : "";
      if (own) need = Math.max(need, own.replace(/\d+/, "").replace(/i/g, "").length * 7.4 + (own.match(/i/g)?.length ?? 0) * 4.4 + (/\d/.test(own) ? 8 : 0) + 7);
      // columns without a numeral of their own lend it their room
      if (barred) for (let k = c + 1; k < onsets.length && !props.numerals?.[k]; k++) need -= colWidth(durOf(k));
      // a chord symbol reaches to the right as far as the next one
      if (props.symbols?.[c] && !again(c)) {
        let over = symbolWidth(props.symbols[c]!) + 5;
        for (let k = c + 1; k < onsets.length && !props.symbols[k]; k++) over -= props.tight ? (barred ? 28 : 23) : colWidth(durOf(k));
        need = Math.max(need, over);
      }
      // two voices ending on one note stand side by side, clear of the double bar
      const twin = props.tight && barred && c === onsets.length - 1 && voices.some((v, i) => voices.some((u, j) => j < i && u.staff === v.staff && samePlace(u.notes[u.notes.length - 1]?.p, v.notes[v.notes.length - 1]?.p)));
      const next = barred && measures.some((m) => m.first === c + 1) ? 0 : before(c + 1);
      // heads a step apart: one of them stands on the right, clear of the double bar
      const leans = props.spaced && c === onsets.length - 1 && staves.some((staff) => {
        const d = voices.filter((v) => v.staff === staff).flatMap((v) => { const n = v.notes[v.notes.length - 1]; return n?.p ? [n.p, ...(n.more ?? [])].map(diaOf) : []; });
        return d.some((x) => d.includes(x + 1));
      });
      return Math.max(props.tight ? (barred ? 28 : 23) : colWidth(durOf(c)), need) + next + (staves.some((st) => beside(c, st)) ? BESIDE + 6 : barred && staves.some((st) => step(c, st)) ? BESIDE : 0) + (twin ? (durOf(c) >= 4 ? 24 : 12) : 0) + (leans ? 18 : 0);
    };
    // a grace note on the first beat stands between the barline and its note
    const changes = (m: Grid["measures"][number]) => {
      const i = measures.indexOf(m);
      return !!props.meters && i > 0 && props.meters[i]?.join() !== props.meters[i - 1]?.join();
    };
    const padOf = (m: Grid["measures"][number]) =>
      pad + (changes(m) ? 24 : 0) + Math.max(voices.some((v, vi) => v.notes.some((n, ni) => n.grace && cols[vi][ni] === m.first)) ? 16 : 0, before(m.first));
    const natural = (m: Grid["measures"][number]) => {
      let w = padOf(m);
      for (let c = m.first; c <= m.last; c++) w += wide(c);
      return w;
    };
    /** a chord with signs that opens a later line stands clear of the clef as well */
    const clear = (m: Grid["measures"][number]) => (props.spaced && !barred && m.first > 0 ? Math.max(0, before(m.first, true) - before(m.first)) : 0);
    /** signs between short notes, or long numerals under them, leave nothing to squeeze */
    const stiff = (m: Grid["measures"][number]) => {
      if (!barred) return false;
      for (let c = m.first; c <= m.last; c++) if ((c > m.first && durOf(c - 1) <= 0.5 && before(c) > 0) || (props.numerals?.[c] && wide(c) > colWidth(durOf(c)) + 4)) return true;
      return false;
    };
    // measures may be squeezed a little before a line is broken
    const SQUEEZE = 0.86;
    // an upbeat stays on one line with its bar, even if the notes get a little smaller
    if (props.roomy && measures.length > 1 && measures[0].len < measures[1].len) {
      const need = X0 + begFirst + (natural(measures[0]) + natural(measures[1])) * SQUEEZE + 6;
      scale = Math.max(props.tight ? 0.85 : 0.9, Math.min(scale, cssWidth / need));
    }
    // a busy bar that would not fit the page is drawn smaller
    const busy = props.tight && barred && measures.some((m) => m.last - m.first >= 11);
    if (props.levelBeams || busy) scale = Math.max(busy ? 0.85 : 0.7, Math.min(scale, (cssWidth - 6) / Math.max(...measures.map((m, i) => X0 + (i ? begRest : begFirst) + natural(m) * SQUEEZE))));
    // a lone chord in a narrow column keeps its distances and is drawn smaller
    if (props.spaced && measures.length === 1) scale = Math.max(0.72, Math.min(scale, (cssWidth - 6) / (X0 + begFirst + natural(measures[0]))));
    const { lines, scale: sized } = breakLines({
      measures: measures.map((m) => ({ width: natural(m), extra: clear(m), alone: m === turn, stiff: stiff(m) })),
      pickup: measures.length > 1 && measures[0].len < measures[1].len - 1e-6 ? 1 : 0,
      first: X0 + begFirst + 5,
      later: X0 + begRest + 5,
      cssWidth,
      scale,
      least: measures.some(stiff) ? 0.84 : cssWidth < 480 ? 0.92 : 0.94,
      squeeze: SQUEEZE,
    });
    scale = sized;
    const W = cssWidth / scale;
    const limit = W - 5;
    const systems = lines.map(([a, b]) => measures.slice(a, b));

    const renderer = new Renderer(host as HTMLDivElement, Renderer.Backends.SVG);
    renderer.resize(W, 4000);
    const ctx = renderer.getContext();
    const svg = host.querySelector("svg")!;
    const under = svgEl(svg, "g", {}); // column bands sit behind the notes
    svg.insertBefore(under, svg.firstChild);

    const boxes: SystemBox[] = [];
    const noteOf: (StaveNote | null)[][] = voices.map((v) => v.notes.map(() => null));
    const systemOfCol = new Map<number, number>();
    let tripletBar: number | null = null;
    const stretches: number[] = [];
    let spare = 0; // what a single short line leaves free: it stands in the middle

    let y = 2;
    systems.forEach((sys, si) => {
      const c0 = sys[0].first;
      const c1 = sys[sys.length - 1].last;
      const r = { 0: reach(0, c0, c1), 1: reach(1, c0, c1) };
      const hasBracket = props.brackets?.some((b) => b.from <= c1 && b.to >= c0);
      const captions = (props.degrees ? 20 : 0) + (props.marks ? 17 : 0) + (props.symbols ? 21 : 0) + (hasBracket ? 24 : 0);
      const floor = props.steady ? 30 : 12;
      const upTop = Math.max(floor, r[staves[0]].up) + captions;
      const upperTop = y + upTop; // y of the top line of the first staff
      const gap = staves.length > 1 ? Math.max(props.steady ? 62 : 44, r[0].down + r[1].up + 4) : 0;
      const lowerTop = staves.length > 1 ? upperTop + 40 + gap : upperTop;
      const downMost = Math.max(props.steady ? 30 : 12, r[staves[staves.length - 1]].down);
      const lowerBottom = lowerTop + 40;

      const beg = si === 0 ? begFirst : begRest + clear(sys[0]);
      const natTotal = sys.reduce((s, m) => s + natural(m), 0);
      const room = limit - X0 - beg;
      const isLast = si === systems.length - 1;
      // the last line is set like the lines above it, and stays short only when it has much less in it
      const stretch = Math.min(room / natTotal, systems.length === 1 ? 1.35 : isLast ? Math.max(1.35, ...stretches) : 1.8);
      stretches.push(stretch);
      if (systems.length === 1) spare = Math.max(0, W - (X0 + beg + natTotal * stretch + 4));

      const colX = new Map<number, number>();
      let x = X0;
      const first: Stave[] = [];
      sys.forEach((m, mi) => {
        const lead = mi === 0 ? beg : 0;
        const w = lead + natural(m) * stretch;
        const pair = staves.map((staff) => {
          const top = staff === staves[0] ? upperTop : lowerTop;
          const st = new Stave(x, top - 40, w);
          if (mi === 0) {
            st.addClef(clefs[staff]);
            st.addKeySignature(sigOf(m));
            if (si === 0 && meter && barred) st.addTimeSignature(`${meter[0]}/${meter[1]}`);
          }
          if (changes(m)) st.addTimeSignature(props.meters![measures.indexOf(m)].join("/"));
          const final = isLast && mi === sys.length - 1 && !props.excerpt;
          st.setBegBarType(1 + 6); // NONE: the previous measure drew the line
          st.setEndBarType(!barred && !final ? 7 : final ? 3 : 1);
          return st;
        });
        Stave.formatBegModifiers(pair);
        if (mi === 0) first.push(...pair);
        pair.forEach((st) => st.setContext(ctx).draw());

        // column positions, ours and not the formatter's
        let cx = x + lead + padOf(m) * stretch;
        for (let c = m.first; c <= m.last; c++) {
          colX.set(c, cx);
          systemOfCol.set(c, si);
          cx += wide(c) * stretch;
        }

        /* ---- the voices of this measure ---- */
        const all: Voice[] = [];
        const byStaff: { stave: Stave; voices: Voice[] }[] = pair.map((stave) => ({ stave, voices: [] }));
        const beams: Beam[] = [];
        const resting: StaveNote[] = [];
        const tuplets: Tuplet[] = [];
        const alters = signatureAlters(sigOf(m));
        const state = pair.map(() => new Map<number, number>()); // accidentals in force
        const fresh: { col: number; staffIdx: number; sn: StaveNote; p: SpelledPitch; at: number }[] = [];

        voices.forEach((v, vi) => {
          const staffIdx = staves.indexOf(v.staff);
          const ticks: StemmableNote[] = [];
          let triplet: StaveNote[] = [];
          v.notes.forEach((n, ni) => {
            const c = cols[vi][ni];
            if (c < m.first || c > m.last) return;
            const [, vd, dots] = vexDur(n.dur);
            if (!n.p && !n.rest) {
              ticks.push(ghost(n.dur));
              return;
            }
            // a rest that fills its bar is a whole rest in any metre, and stands in the middle
            const full = !!n.rest && barred && c === m.first && n.dur > m.len - 1e-6;
            const sn = n.rest
              ? new StaveNote({ keys: [restKey(v, vi, c)], duration: full ? "wr" : `${vd}r`, dots: full ? 0 : dots, clef: clefs[v.staff] })
              : new StaveNote({
                  keys: [n.p!, ...(n.more ?? [])].sort((p, q) => diaOf(p) - diaOf(q)).map(vexKeyOf),
                  duration: vd,
                  dots,
                  clef: clefs[v.staff],
                  stemDirection: stems[vi][ni],
                });
            if (v.stem === -1 && beside(c, v.staff)) sn.setXShift(BESIDE);
            if (dots && !full) Dot.buildAndAttach([sn], { all: true });
            if (full) resting.push(sn);
            if (vi === 0 && props.fermatas?.[c] && n.p) sn.addModifier(new Articulation("a@a").setPosition(Modifier.Position.ABOVE), 0);
            if (vi === 0 && props.accents?.[c] && n.p) sn.addModifier(new Articulation("a>").setPosition(Modifier.Position.ABOVE), 0);
            if (n.trill) sn.addModifier(new Ornament("tr"), 0);
            if (n.grace) {
              const small = new GraceNote({ keys: [vexKeyOf(n.grace)], duration: "8", slash: true, clef: clefs[v.staff] });
              sn.addModifier(new GraceNoteGroup([small], true), 0);
            }
            ticks.push(sn);
            if (isTriplet(n.dur)) {
              triplet.push(sn);
              if (triplet.length === 3) {
                // the number stands in the first bar of the figure only
                const t = new Tuplet(triplet, { numNotes: 3, notesOccupied: 2, bracketed: false });
                if (tripletBar === null) tripletBar = m.first;
                if (tripletBar === m.first) tuplets.push(t);
                triplet = [];
              }
            }
            if (n.rest) return;
            noteOf[vi][ni] = sn;
            [n.p!, ...(n.more ?? [])]
              .sort((p, q) => diaOf(p) - diaOf(q))
              .forEach((p, at) => fresh.push({ col: c, staffIdx, sn, p, at }));
          });
          beamed[vi].forEach((g) => {
            if (cols[vi][g[0]] < m.first || cols[vi][g[0]] > m.last) return;
            const beam = new Beam(g.map((i) => noteOf[vi][i]!));
            if (props.levelBeams) beam.renderOptions.flatBeams = true;
            beams.push(beam);
          });
          if (!ticks.length) return;
          const voice = new Voice({ numBeats: 4, beatValue: 4 }).setMode(Voice.Mode.SOFT);
          voice.addTickables(ticks);
          all.push(voice);
          byStaff[staffIdx].voices.push(voice);
        });

        // accidentals: a line keeps its alteration until the barline
        fresh.sort((p, q) => p.col - q.col);
        for (const col of new Set(fresh.map((f) => f.col))) {
          const now = fresh.filter((f) => f.col === col);
          const written = new Set<string>();
          // E and E flat in one chord: each carries its own sign, and so does whatever follows
          const split = (f: (typeof now)[number]) => now.some((g) => g.staffIdx === f.staffIdx && diaOf(g.p) === diaOf(f.p) && g.p.alter !== f.p.alter);
          for (const f of now) {
            const dia = diaOf(f.p);
            const inForce = (barred ? state[f.staffIdx].get(dia) : undefined) ?? alters[f.p.letter];
            const id = `${f.staffIdx}:${dia}:${f.p.alter}`;
            if ((inForce !== f.p.alter || split(f)) && !written.has(id)) {
              f.sn.addModifier(new Accidental(ACC[f.p.alter]), f.at);
              written.add(id);
            }
          }
          now.forEach((f) => state[f.staffIdx].set(diaOf(f.p), split(f) ? NaN : f.p.alter));
        }

        const spine = new Voice({ numBeats: 4, beatValue: 4 }).setMode(Voice.Mode.SOFT);
        const spineTicks: GhostNote[] = [];
        for (let c = m.first; c <= m.last; c++) {
          spineTicks.push(ghost(durOf(c)));
        }
        spine.addTickables(spineTicks);

        const fmt = new Formatter();
        byStaff.forEach(({ voices: vs }) => vs.length && fmt.joinVoices(vs));
        fmt.joinVoices([spine]);
        fmt.format([...all, spine], w - lead);
        spineTicks.forEach((g, k) => {
          g.setStave(pair[0]);
          const tc = g.getTickContext() as TickContext;
          tc.setX(tc.getX() + colX.get(m.first + k)! - g.getAbsoluteX());
        });
        byStaff.forEach(({ stave, voices: vs }) => vs.forEach((voice) => {
          voice.setStave(stave);
          voice.getTickables().forEach((n) => {
            if (!resting.includes(n as StaveNote)) return;
            n.setStave(stave);
            (n as StaveNote).setXShift(x + lead + (w - lead) / 2 - 7 - (n as StaveNote).getAbsoluteX());
          });
          voice.draw(ctx, stave);
        }));
        beams.forEach((b) => b.setContext(ctx).draw());
        tuplets.forEach((t) => t.setTupletLocation(t.getNotes()[0].getStemDirection()).setContext(ctx).draw());
        x += w;
      });

      if (staves.length > 1) {
        new StaveConnector(first[0], first[1]).setType(StaveConnector.type.BRACE).setContext(ctx).draw();
        new StaveConnector(first[0], first[1]).setType(StaveConnector.type.SINGLE_LEFT).setContext(ctx).draw();
        // barlines run through both staves
        if (barred) {
          let bx = X0;
          sys.forEach((m, mi) => {
            bx += (mi === 0 ? beg : 0) + natural(m) * stretch;
            // the end is thin and thick, like on the staves themselves
            const strokes = isLast && mi === sys.length - 1 && !props.excerpt ? [[bx - 5, 1], [bx - 2, 3]] : [[bx, 1]];
            strokes.forEach(([at, width]) => svgEl(svg, "rect", { x: at, y: upperTop + 40, width, height: lowerTop - upperTop - 40, fill: color.notation, stroke: "none" }));
          });
        }
      }

      /* ---- text around the system ---- */
      let textY = lowerBottom + downMost + 6;
      if (props.figures) {
        let rows = 1;
        for (let c = c0; c <= c1; c++) {
          const f = props.figures[c];
          if (!f?.length) continue;
          drawFigures(svg, f, colX.get(c)! + 6, textY + 8, color.ink);
          rows = Math.max(rows, f.length);
        }
        textY += rows * 12 + 6;
      }
      if (props.numerals) {
        textY += 12;
        const names = props.numeralKeys;
        const last = (names?.length ?? 1) - 1;
        const path = keyPath(props.numerals).map((k) => Math.min(k, last));
        for (let c = c0; c <= c1; c++) {
          const n = props.numerals[c];
          if (!n) continue;
          const tone = props.numeralTones?.[c];
          const ink = tone ? color[tone] : color.ink;
          const at = colX.get(c)! + 6;
          const put = (label: string, k: number, named: boolean) => {
            const g = drawNumeral(svg, label, at, textY + (k % 2) * 19, ink);
            if (named && names) drawWord(svg, `${names[k]}:`, at - g.getBBox().width / 2 - names[k].length * 3 - 9, textY + (k % 2) * 19 - 0.5, color.soft);
          };
          const pivot = pivotOf(n);
          put(pivot ? pivot[0] : n, path[c], c === c0);
          if (pivot && path[c] < last) put(pivot[1], path[c] + 1, true);
        }
        textY += names ? 26 : 7;
      }
      const capY = upperTop - upTop + captions;
      props.degrees?.forEach((d, c) => {
        if (d && c >= c0 && c <= c1) drawDegree(svg, d, colX.get(c)! + 6, capY - 4, color.soft);
      });
      props.marks?.forEach((w, c) => {
        if (!w || c < c0 || c > c1) return;
        const tone = props.markTones?.[c];
        drawWord(svg, w, colX.get(c)! + 6, capY - (props.degrees ? 20 : 0) - 4, tone ? color[tone] : color.soft);
      });
      const symY = capY - (props.degrees ? 20 : 0) - (props.marks ? 17 : 0) - 6;
      props.symbols?.forEach((x, c) => {
        if (x && c >= c0 && c <= c1 && (c === c0 || !again(c))) drawSymbol(svg, x, colX.get(c)! - 1, symY, color.ink);
      });
      props.brackets?.forEach((b) => {
        const from = Math.max(b.from, c0);
        const to = Math.min(b.to, c1);
        if (from > to) return;
        const by = capY - (props.degrees ? 20 : 0) - (props.marks ? 17 : 0) - (props.symbols ? 21 : 0) - 6;
        drawBracket(svg, colX.get(from)! - 6, colX.get(to)! + 18, by, b.text, color.soft);
      });

      const bottom = textY + 4;
      boxes.push({ y, upperTop, lowerTop, bottom, colX });
      y = bottom + 12;
    });

    /* ---- ties, also across the end of a line ---- */
    voices.forEach((v, vi) => {
      // two voices on a staff: the ties of the upper one arch up, of the lower one down
      const shared = !!v.stem && voices.some((u) => u !== v && u.staff === v.staff);
      v.notes.forEach((n, ni) => {
        const next = v.notes[ni + 1];
        if (!n.tie || !n.p || !next?.p) return;
        const [a, b] = [noteOf[vi][ni]!, noteOf[vi][ni + 1]!];
        const same = systemOfCol.get(cols[vi][ni]) === systemOfCol.get(cols[vi][ni + 1]);
        // in a chord every note that stays is tied to itself
        const heads = (x: PNote) => [x.p!, ...(x.more ?? [])].sort((p, q) => diaOf(p) - diaOf(q)).map((p) => `${diaOf(p)}:${p.alter}`);
        const [from, to] = [heads(n), heads(next)];
        const kept = from.length > 1 ? from.filter((h) => to.includes(h)) : [];
        const firstIndexes = kept.length ? kept.map((h) => from.indexOf(h)) : [0];
        const lastIndexes = kept.length ? kept.map((h) => to.indexOf(h)) : [0];
        const draw = (firstNote: StaveNote | null, lastNote: StaveNote | null) =>
          new StaveTie({ firstNote: firstNote ?? undefined, lastNote: lastNote ?? undefined, firstIndexes, lastIndexes } as never)
            .setDirection(shared ? -v.stem! : (firstNote ?? lastNote)!.getStemDirection())
            .setContext(ctx)
            .draw();
        if (same) draw(a, b);
        else {
          draw(a, null);
          draw(null, b);
        }
      });
    });

    /* ---- theme colours ---- */
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label);
    svg.setAttribute("fill", color.notation);
    svg.setAttribute("stroke", color.notation);
    svg.querySelectorAll('[stroke="#444"],[stroke="#999999"],[stroke="black"]').forEach((el) => el.removeAttribute("stroke"));
    svg.querySelectorAll('[fill="#444"],[fill="black"]').forEach((el) => el.removeAttribute("fill"));

    const paint = (el: SVGGElement | null, c: string) => {
      if (!el) return;
      el.style.fill = c;
      el.style.stroke = c;
    };
    noteOf.forEach((row, vi) =>
      row.forEach((sn, ni) => {
        if (!sn) return;
        const el = (sn as unknown as { getSVGElement?: () => SVGGElement | undefined }).getSVGElement?.() ?? null;
        if (!el) return;
        const tone = props.tones?.[vi]?.[ni];
        if (tone) paint(el, color[tone]);
        el.dataset.base = tone ? color[tone] : "";
        const c = cols[vi][ni];
        colEls.current.set(c, [...(colEls.current.get(c) ?? []), el]);
      })
    );

    /* ---- column bands: the active column, and playback ---- */
    boxes.forEach((box) =>
      box.colX.forEach((cx, c) => {
        const rect = svgEl(under, "rect", {
          x: cx - 9,
          y: box.upperTop - 14,
          width: 30,
          height: (staves.length > 1 ? box.lowerTop : box.upperTop) + 54 - box.upperTop + 14,
          rx: 7,
          fill: color.band,
          stroke: "none",
          opacity: c === props.activeCol ? 1 : 0,
        });
        rect.dataset.on = c === props.activeCol ? "1" : "0";
        rect.dataset.col = String(c);
        bands.current.set(c, rect);
      })
    );

    props.placeholders?.forEach(({ voice, at, active }) => {
      const c = props.activeCol;
      if (c == null) return;
      const box = boxes[systemOfCol.get(c) ?? 0];
      const staff = voices[voice].staff;
      const top = staff === staves[0] ? box.upperTop : box.lowerTop;
      const cy = top + 40 - (diaOf(at) - BOTTOM[staff]) * 5;
      svgEl(svg, "ellipse", {
        cx: box.colX.get(c)! + 6,
        cy,
        rx: 6.6,
        ry: 4.8,
        fill: "none",
        stroke: active ? color.active : color.soft,
        "stroke-width": active ? 1.7 : 1.1,
        "stroke-dasharray": "3 2.4",
        opacity: active ? 1 : 0.55,
      });
    });

    /* ---- size ---- */
    const H = Math.ceil(y - 8);
    const left = -Math.round(spare / 2);
    svg.setAttribute("viewBox", `${left} 0 ${W} ${H}`);
    svg.setAttribute("width", String(cssWidth));
    svg.setAttribute("height", String(Math.round(H * scale)));
    svg.style.width = "";
    svg.style.height = "";

    /* ---- tapping ---- */
    // VexFlow lets only the notes catch the pointer; here blank paper counts too
    svg.setAttribute("pointer-events", "all");
    svg.style.pointerEvents = "all";
    const paper = svgEl(svg, "rect", { x: left, y: 0, width: W, height: H, fill: "transparent", stroke: "none" });
    svg.insertBefore(paper, svg.firstChild);
    svg.addEventListener("click", (ev) => {
      const pt = svg.createSVGPoint();
      pt.x = ev.clientX;
      pt.y = ev.clientY;
      const at = pt.matrixTransform(svg.getScreenCTM()!.inverse());
      const box = boxes.find((b) => at.y <= b.bottom + 6) ?? boxes[boxes.length - 1];
      let col = -1;
      let best = Infinity;
      box.colX.forEach((cx, c) => {
        const d = Math.abs(cx + 6 - at.x);
        if (d < best) {
          best = d;
          col = c;
        }
      });
      if (col < 0) return;
      const mid = (box.upperTop + 40 + box.lowerTop) / 2;
      const staff: 0 | 1 = staves.length > 1 ? (at.y < mid ? 0 : 1) : staves[0];
      const top = staff === staves[0] ? box.upperTop : box.lowerTop;
      const low = (staves.length > 1 ? box.lowerTop : box.upperTop) + 40;
      const dia = BOTTOM[staff] + Math.round((top + 40 - at.y) / 5);
      if (tapRef.current) {
        const inLabels = at.y > low + 34;
        tapRef.current({ col, staff: inLabels ? null : staff, dia });
        return;
      }
      const midis: number[] = [];
      voices.forEach((v, vi) =>
        v.notes.forEach((n, ni) => {
          const c = cols[vi][ni];
          if (n.p && c <= col && onsets[c] + n.dur > onsets[col] + 1e-6) midis.push(midiOf(n.p), ...(n.more ?? []).map(midiOf));
        })
      );
      if (midis.length) void playNote(midis);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig, cssWidth, theme, label]);

  /* playback highlight without re-engraving */
  useEffect(() => {
    const gold = cssVar("--gold");
    colEls.current.forEach((els, c) =>
      els.forEach((el) => {
        const v = c === highlight ? gold : (el.dataset.base ?? "");
        el.style.fill = v;
        el.style.stroke = v;
      })
    );
    bands.current.forEach((rect, c) =>
      rect.setAttribute("opacity", c === highlight || (highlight == null && rect.dataset.on === "1") ? "1" : "0")
    );
  }, [highlight, sig, cssWidth, theme]);

  return <div className={"score passage" + (props.onTap ? " tappable" : "")} ref={hostRef} />;
}
