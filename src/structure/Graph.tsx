import { useEffect, useRef } from "react";
import { cssVar, signatureAlters, useRoom, useThemeVersion } from "../components/engraveBase";
import { drawDegree, drawNumeral } from "../components/engraveText";
import { diaOf } from "../workbook/pitch";
import { readMusic, vexSig } from "../twentieth/engine/music";
import { LNote, Layered, Role, degreeOf, depthOf, notesOf, rootsOf } from "./engine/layers";

/* The layers of a passage in one picture. Notes stand where they stand in time; how deep
 * a note reaches is seen in its shape: open and beamed for the skeleton, stemmed for the
 * layer above it, a bare head for the rest. A thinner layer is the same picture with fewer notes. */

const SP = 9; // a staff space
const HALF = SP / 2;
const FONT = SP * 4;
const LOW = { 0: 30, 1: 18 } as const; // E4 and G2, the bottom lines
const G = { head: "\ue0a4", open: "\ue0a3", treble: "\ue050", bass: "\ue062", sharp: "\ue262", flat: "\ue260", natural: "\ue261", dsharp: "\ue263", dflat: "\ue264" };
const ACC: Record<number, string> = { 1: G.sharp, [-1]: G.flat, 0: G.natural, 2: G.dsharp, [-2]: G.dflat };
const SIG_AT = { sharp: [38, 35, 39, 36, 33, 37, 34], flat: [34, 37, 33, 36, 32, 35, 31] }; // on the treble staff
const BOUND = new Set<Role>(["P", "N", "I", "A", "H", "E", "R"]);

type Props = {
  music: Layered;
  /** what is deeper than this, and this, is seen */
  depth: number;
  highlight?: number | null;
  /** notes to point at, by id */
  marked?: Set<string>;
  onNote?: (n: LNote) => void;
  label?: string;
};

function Label({ kind, text, x, y, on }: { kind: "roman" | "degree"; text: string; x: number; y: number; on: boolean }) {
  const ref = useRef<SVGGElement>(null);
  const theme = useThemeVersion();
  useEffect(() => {
    const g = ref.current;
    if (!g) return;
    g.replaceChildren();
    if (kind === "roman") drawNumeral(g, text, x, y, cssVar("--ink"), 14);
    else drawDegree(g, text, x, y, cssVar("--accent"), 13);
  }, [kind, text, x, y, theme]);
  return <g ref={ref} className="st-fade" style={{ opacity: on ? 1 : 0 }} />;
}

export function Graph({ music, depth, highlight = null, marked, onNote, label = "שכבות הקטע" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const room = useRoom(box);
  const notes = notesOf(music);
  const read = readMusic(music);
  const deepest = depthOf(music);
  const roots = rootsOf(music);
  const cols = [...new Set([...notes.map((n) => n.col), ...roots.map((r) => r.col)])].sort((a, b) => a - b);
  const sig = signatureAlters(vexSig(music));
  const signs = Math.abs(music.sig ?? 0);

  /* ---- columns and lines ---- */
  const lead = 36 + signs * 9 + 14;
  // on a wide card everything is drawn larger
  const zoom = room >= 520 ? 1.22 : 1;
  const width = Math.max(room / zoom, 280);
  const altered = (c: number) => notes.some((n) => n.col === c && n.p.alter !== sig[n.p.letter]);
  // a long numeral reaches to the right, so the column after it stands further
  const wide = (c: number) => 25 + (altered(c) ? 9 : 0) + Math.max(0, ...roots.filter((r) => r.col === cols[cols.indexOf(c) - 1]).map((r) => (r.label.length > 3 ? 7 + (r.label.length - 4) * 3.5 : 0)));
  // a picture that needs several lines draws together when its thin layers are seen alone
  const long = cols.reduce((a, c) => a + wide(c), 0) > width - lead - 10;
  const there = (c: number) => notes.some((n) => n.col === c && n.lv <= depth) || roots.some((r) => r.col === c && r.lv <= depth);
  const need = cols.map((c) => (long && !there(c) ? 2.5 : wide(c)));
  // few lines, evenly filled, each opening at a barline when one is near and none of them empty
  const starts = new Set<number>([cols[0]]);
  if (read.bars) { let t = 0; for (const b of read.bars) { const c = read.onsets.findIndex((o) => Math.abs(o - t) < 1e-6); if (c >= 0) starts.add(c); t += b; } }
  const space = width - lead - 10;
  const best: { cost: number; from: number }[] = [{ cost: 0, from: 0 }];
  for (let to = 1; to <= cols.length; to++) {
    best[to] = { cost: Infinity, from: to - 1 };
    let sum = 0;
    for (let from = to - 1; from >= 0; from--) {
      sum += need[from];
      if (sum > space && from < to - 1) break;
      const slack = Math.max(0, 1 - sum / space);
      const cost = best[from].cost + 1 + slack * slack * (to === cols.length ? 0.6 : 1) + (starts.has(cols[from]) ? 0 : 0.3) + (cols.slice(from, to).some(there) ? 0 : 5);
      if (cost < best[to].cost) best[to] = { cost, from };
    }
  }
  const cuts = [cols.length];
  while (cuts[0] > 0) cuts.unshift(best[cuts[0]].from);
  const place = new Map<number, { x: number; line: number }>();
  const ends: number[] = [];
  cuts.slice(0, -1).forEach((from, l) => {
    const to = cuts[l + 1];
    const sum = need.slice(from, to).reduce((a, b) => a + b, 0);
    const stretch = Math.min(2.1, (width - lead - 10) / Math.max(1, sum));
    let x = lead;
    for (let k = from; k < to; k++) { x += need[k] * stretch; place.set(cols[k], { x: x - 12, line: l }); }
    ends.push(x + 4);
  });

  /* ---- heights ---- */
  // one line that hides several voices: each of them takes the staff that suits it
  const alone = read.names.length === 1;
  const sits = new Map<string, 0 | 1>();
  if (alone) for (const k of new Set(notes.map((n) => n.stream))) { const own = notes.filter((n) => n.stream === k).map((n) => diaOf(n.p)); sits.set(k, own.reduce((a, b) => a + b, 0) / own.length < 27 ? 1 : 0); }
  const isTop = (n: LNote) => n.voice === "s" && !n.stream;
  const isLow = (n: LNote) => (n.voice === "b" && !n.stream) || (alone && n.stream === "b");
  const staffOf = (n: LNote): 0 | 1 => alone ? sits.get(n.stream)! : (n.voice === "s" || n.voice === "a" || (n.voice === "t" && diaOf(n.p) > 30) ? 0 : 1);
  const upper = notes.filter((n) => staffOf(n) === 0).map((n) => diaOf(n.p));
  const lower = notes.filter((n) => staffOf(n) === 1).map((n) => diaOf(n.p));
  const both = lower.length > 0;
  const top = Math.max(38, ...upper);
  const beamTop = 24;
  const treble = beamTop + 30 + (top - 38) * HALF + 8 * HALF; // the bottom line of the upper staff
  const dip = Math.max(0, 30 - Math.min(30, ...upper)) * HALF;
  const rise = Math.max(0, Math.max(26, ...lower) - 26) * HALF;
  const bass = treble + 46 + Math.max(0, dip + rise - 12) + 8 * HALF;
  const sink = Math.max(0, 18 - Math.min(18, ...lower)) * HALF;
  const beamLow = bass + sink + 30;
  const romanY = (both ? beamLow : treble + dip + 26) + 24;
  const H = romanY + (roots.length ? 16 : -6);
  const y = (n: LNote, p = n.p) => (staffOf(n) ? bass : treble) - (diaOf(p) - LOW[staffOf(n)]) * HALF;
  const X = (n: LNote) => place.get(n.col)!.x;
  const L = (n: LNote) => place.get(n.col)!.line;
  const seen = (n: LNote) => n.lv <= depth;

  /* ---- one line of the picture ---- */
  const beam = (l: number, voice: "s" | "b") => {
    const row = notes.filter((n) => (voice === "s" ? isTop(n) : isLow(n)) && n.lv === 0);
    if (row.length < 2) return null;
    const by = voice === "s" ? beamTop : beamLow;
    const pieces: [number, number][] = [];
    row.slice(1).forEach((b, i) => {
      const a = row[i];
      if (music.cut?.some((c) => a.col < c && b.col >= c)) return;
      if (L(a) > l || L(b) < l) return;
      const side = voice === "s" ? 4.7 : -4.7;
      pieces.push([L(a) < l ? lead - 20 : X(a) + side, L(b) > l ? width - 2 : X(b) + side]);
    });
    return pieces.map(([a, b], i) => <rect key={`${voice}${i}`} x={a - 0.6} y={by - (voice === "s" ? 0 : 3.4)} width={Math.max(0, b - a + 1.2)} height="3.4" className="st-beam" />);
  };
  const slur = (n: LNote, l: number) => {
    const { from: a, to: b } = n;
    if (!a || !b || !n.role || !BOUND.has(n.role)) return null;
    // one arc for a whole run
    if (notes.some((m) => m.voice === n.voice && m.stream === n.stream && m.lv === n.lv && m.n < n.n && m.n > a.n)) return null;
    if (L(a) > l || L(b) < l) return null;
    const down = staffOf(a) === 0 && n.voice !== "t";
    const s = down ? 1 : -1;
    const x1 = L(a) < l ? lead - 18 : X(a) + 1;
    const x2 = L(b) > l ? width - 4 : X(b) - 1;
    const y1 = y(a) + s * 7;
    const y2 = y(b) + s * 7;
    const mid = notes.filter((m) => m.voice === n.voice && m.stream === n.stream && m.n > a.n && m.n < b.n && L(m) === l).map((m) => y(m) + s * 8);
    const far = down ? Math.max(y1, y2, ...mid) : Math.min(y1, y2, ...mid);
    const c = far + s * Math.min(20, 5 + (x2 - x1) * 0.09);
    const dx = Math.min(26, (x2 - x1) / 3.2);
    return <path key={`${n.id}~`} d={`M ${x1} ${y1} C ${x1 + dx} ${c}, ${x2 - dx} ${c}, ${x2} ${y2}`} className="st-slur st-fade" strokeDasharray={n.role === "H" || n.role === "R" ? "3 3" : undefined} style={{ opacity: seen(n) ? 1 : 0 }} />;
  };
  const head = (n: LNote) => {
    const [cx, cy] = [X(n), y(n)];
    const low = isLow(n);
    const inner = !low && !isTop(n);
    const lead0 = n.lv === 0 && !inner;
    const tone = highlight === n.col ? "on" : marked?.has(n.id) ? "mark" : lead0 ? "deep" : "";
    const stem = lead0 ? (low ? beamLow : beamTop) : n.lv <= 1 && !inner ? cy + (low ? 24 : -24) : null;
    const ledger: number[] = [];
    const st = staffOf(n);
    const base = st ? bass : treble;
    for (let d = LOW[st] - 2; d >= diaOf(n.p); d -= 2) ledger.push(base - (d - LOW[st]) * HALF);
    for (let d = LOW[st] + 10; d <= diaOf(n.p); d += 2) ledger.push(base - (d - LOW[st]) * HALF);
    const sign = n.p.alter !== sig[n.p.letter] ? ACC[n.p.alter] : null;
    return (
      <g key={n.id} data-note={n.id} className={`st-note st-fade ${tone}`} style={{ opacity: seen(n) ? 1 : 0, pointerEvents: seen(n) ? undefined : "none" }}
        {...(onNote && { role: "button", tabIndex: seen(n) ? 0 : -1, "aria-label": `${n.voice === "b" ? "בס" : "קול עליון"}, צליל ${n.n + 1}`, onClick: () => onNote(n), onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onNote(n); } } })}>
        {onNote && <rect x={cx - 11} y={cy - 14} width="22" height="28" fill="transparent" />}
        {ledger.map((ly) => <line key={ly} x1={cx - 8} x2={cx + 8} y1={ly} y2={ly} className="st-ledger" />)}
        {stem !== null && <line x1={cx + (low ? -4.7 : 4.7)} x2={cx + (low ? -4.7 : 4.7)} y1={cy + (low ? 1.2 : -1.2)} y2={stem} className="st-stem" />}
        <text className="st-glyph" x={cx - 5.3} y={cy} fontSize={FONT}>{n.lv === 0 ? G.open : G.head}</text>
        {sign && <text className="st-glyph" x={cx - 16} y={cy} fontSize={FONT * 0.9}>{sign}</text>}
      </g>
    );
  };

  const row = (l: number) => {
    const right = l === cuts.length - 2 ? Math.min(width, ends[l] + 4) : width;
    const staves = both ? [treble, bass] : [treble];
    const mine = notes.filter((n) => L(n) === l);
    const marks = roots.filter((r) => place.get(r.col)!.line === l && r.lv <= deepest);
    const shown = roots.filter((r) => r.lv <= depth);
    return (
      <svg key={l} viewBox={`${cuts.length === 2 ? -Math.max(0, width - right) / 2 : 0} 0 ${width} ${H}`} width={width * zoom} height={H * zoom} className="st-graph" role="group" aria-label={label}>
        {staves.map((b, s) => [0, 1, 2, 3, 4].map((i) => <line key={`${s}${i}`} x1="0" x2={right} y1={b - i * SP} y2={b - i * SP} className="st-line" />))}
        {both && <line x1="0.5" x2="0.5" y1={treble - 4 * SP} y2={bass} className="st-bar solid" />}
        <text x="5" y={treble - SP} fontSize={FONT} className="st-clef">{G.treble}</text>
        {both && <text x="5" y={bass - 3 * SP} fontSize={FONT} className="st-clef">{G.bass}</text>}
        {staves.flatMap((b, s) => Array.from({ length: signs }, (_, i) => {
          const sharp = (music.sig ?? 0) > 0;
          const d = SIG_AT[sharp ? "sharp" : "flat"][i] - 30;
          return <text key={`k${s}${i}`} x={35 + i * 9} y={b - (d - (s ? 2 : 0)) * HALF} fontSize={FONT * 0.95} className="st-clef">{sharp ? G.sharp : G.flat}</text>;
        }))}
        {[...starts].filter((c) => c !== cols[0] && place.get(c)?.line === l && c !== cols[cuts[l]] && (!long || there(c))).map((c) => { const x = place.get(c)!.x - 13 - (altered(c) ? 7 : 0); return <line key={`b${c}`} x1={x} x2={x} y1={treble - 4 * SP} y2={both ? bass : treble} className="st-bar" />; })}
        {music.cut?.filter((c) => place.get(c)?.line === l).map((c) => { const was = place.get(cols[cols.indexOf(c) - 1]); const x = was && was.line === l ? (was.x + place.get(c)!.x) / 2 + 3 : place.get(c)!.x - 14; return <g key={`cut${c}`} className="st-cut"><line x1={x - 2.5} x2={x - 2.5} y1={beamTop - 9} y2={beamTop + 13} /><line x1={x + 2.5} x2={x + 2.5} y1={beamTop - 9} y2={beamTop + 13} /></g>; })}
        {music.cross?.map(([c, d]) => {
          const find = (v: string, col: number) => notes.find((n) => n.voice === v && n.col === col);
          const [a, b, p, q] = [find("s", c), find("b", d), find("b", c), find("s", d)];
          if (!a || !b || !p || !q || L(a) !== l || L(b) !== l) return null;
          const on = [a, b, p, q].every(seen);
          return <g key={`x${c}`} className="st-cross st-fade" style={{ opacity: on ? 1 : 0 }}><line x1={X(a) + 5} y1={y(a) + 7} x2={X(b) - 5} y2={y(b) - 7} /><line x1={X(p) + 5} y1={y(p) - 7} x2={X(q) - 5} y2={y(q) + 7} /></g>;
        })}
        {/* the same figure, small and large: one stroke of a marker through its notes */}
        {music.figures?.map((f, i) => {
          const own = notes.filter((n) => n.voice === (f.voice ?? "s") && f.notes.includes(n.n));
          const pts = own.flatMap((n, k) => {
            const [a, b] = [own[k - 1], own[k + 1]];
            if (L(n) === l) return [[X(n), y(n)]];
            if (b && L(n) < l && L(b) >= l) return [[lead - 22, y(b)]];
            return a && L(n) > l && L(a) <= l ? [[width - 4, y(a)]] : [];
          });
          return pts.length > 1 && <polyline key={`f${i}`} points={pts.map((q) => q.join(",")).join(" ")} className="st-figure st-fade" style={{ opacity: own.every(seen) ? 1 : 0 }} />;
        })}
        {notes.map((n) => slur(n, l))}
        {beam(l, "s")}
        {both && beam(l, "b")}
        {mine.map(head)}
        {mine.filter((n) => isTop(n) && n.lv === 0 && (n.role === "S" || n.role === "P")).map((n) => <Label key={`d${n.id}`} kind="degree" text={String(degreeOf(music, n.p))} x={X(n) + 4} y={beamTop - 6} on />)}
        {marks.map((r) => <Label key={`r${r.col}`} kind="roman" text={r.label} x={place.get(r.col)!.x} y={romanY} on={r.lv <= depth} />)}
        {shown.map((r, i) => {
          const next = shown[i + 1];
          const [p, q] = [place.get(r.col)!, next && place.get(next.col)!];
          if (!next || p.line > l || q.line < l) return null;
          const half = (s: string) => (s.replace(/[^IViv]/g, "").length * 6.4 + (/\d/.test(s) ? 7 : 0) + (/[°ø+]/.test(s) ? 5 : 0)) / 2 + 7;
          const x1 = p.line < l ? lead - 18 : p.x + 4 + half(r.label);
          const x2 = q.line > l ? width - 4 : q.x + 4 - half(next.label);
          return x2 - x1 > 14 ? <line key={`e${r.col}`} x1={x1} x2={x2} y1={romanY - 4} y2={romanY - 4} className="st-hold" /> : null;
        })}
      </svg>
    );
  };
  return <div ref={box} className="st-box" dir="ltr">{room > 0 && cuts.slice(0, -1).map((_, l) => row(l))}</div>;
}
