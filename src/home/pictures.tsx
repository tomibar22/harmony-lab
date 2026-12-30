/** The picture of every book and of every tool: small drawings made of what is inside. */

import { ReactNode } from "react";
import type { BookId } from "../books";
import { G, Glyph } from "./staff";

const SP = 9;
/** a staff that runs through the cover from edge to edge; `y` of a step counted from the lowest line */
const BASE = 78;
const Y = (step: number) => BASE - (step * SP) / 2;
const Lines = () => <g className="pic-lines">{[0, 1, 2, 3, 4].map((i) => <line key={i} x1="-80" x2="200" y1={BASE - i * SP} y2={BASE - i * SP} />)}</g>;
const Head = ({ x, s, g = G.black, c }: { x: number; s: number; g?: string; c?: string }) => <Glyph x={x} y={Y(s)} sp={SP} g={g} className={c} />;
const W = 1.18 * SP;
const Stem = ({ x, from, to, up }: { x: number; from: number; to: number; up?: boolean }) => <line x1={x + (up ? W - 0.6 : 0.6)} x2={x + (up ? W - 0.6 : 0.6)} y1={Y(from)} y2={to} strokeWidth="1.1" />;

/** a seventh chord that opens into a triad */
const Harmony = () => (
  <>
    <Lines />
    {[2, 4, 6, 8].map((s) => <Head key={s} x={26} s={s} g={G.half} />)}
    <Stem x={26} from={2} to={Y(8) - 30} up />
    {[2, 5, 7].map((s) => <Head key={s} x={80} s={s} g={G.half} />)}
    <Stem x={80} from={2} to={Y(7) - 30} up />
    <path className="thin" d={`M40 ${Y(4)} L76 ${Y(5)} M40 ${Y(8)} L76 ${Y(7)}`} />
  </>
);
/** a note that is held over the barline and gives way a step down */
const Counterpoint = () => (
  <>
    <Lines />
    <line x1="58" x2="58" y1={Y(8)} y2={Y(0)} strokeWidth="1.1" />
    <Head x={2} s={3} g={G.whole} />
    <Head x={70} s={2} g={G.whole} />
    <Head x={34} s={5} g={G.half} /><Stem x={34} from={5} to={Y(5) - 30} up />
    <Head x={72} s={5} g={G.half} /><Stem x={72} from={5} to={Y(5) - 30} up />
    <Head x={98} s={4} g={G.half} /><Stem x={98} from={4} to={Y(4) - 30} up />
    <path className="thin" d={`M42 ${Y(5) - 7} Q 57 ${Y(5) - 17} 74 ${Y(5) - 7}`} strokeWidth="1.6" />
  </>
);
/** three notes hold the line, the others hang on them */
const Structure = () => {
  const deep: [number, number][] = [[8, 7], [54, 6], [98, 5]];
  const small: [number, number][] = [[23, 8], [38, 9], [68, 5], [83, 4]];
  const beam = Y(12);
  return (
    <>
      <Lines />
      {deep.map(([x, s]) => <g key={x}><Head x={x} s={s} g={G.half} /><Stem x={x} from={s} to={beam} up /></g>)}
      <rect className="fill" x={8 + W - 1.2} y={beam - 4} width={90.6} height="4" />
      {small.map(([x, s]) => <Head key={x} x={x} s={s} c="soft" />)}
      <path className="thin" d={`M14 ${Y(7) + 9} Q 34 ${Y(7) + 26} 58 ${Y(6) + 8} M60 ${Y(6) + 9} Q 80 ${Y(5) + 24} 102 ${Y(5) + 8}`} />
    </>
  );
};
/** a tower of fourths, and a fistful of seconds */
const Twentieth = () => (
  <>
    <Lines />
    {[-1, 2, 5, 8].map((s) => <Head key={s} x={26} s={s} g={G.whole} />)}
    <line x1="24" x2="44" y1={Y(-2)} y2={Y(-2)} strokeWidth="1" opacity="0" />
    {[2, 3, 4, 5, 6].map((s, i) => <Head key={s} x={i % 2 ? 90 : 77} s={s} g={G.whole} />)}
    <Glyph x={66} y={Y(4)} sp={SP} g={G.flat} />
    <Glyph x={13} y={Y(5)} sp={SP} g={G.sharp} />
  </>
);
/** the twelve notes in a ring, and an axis through four of them */
const Bartok = () => {
  const at = (i: number, r = 44) => [60 + r * Math.sin((i * Math.PI) / 6), 60 - r * Math.cos((i * Math.PI) / 6)] as const;
  const line = (a: number, b: number) => `M${at(a).join(" ")} L${at(b).join(" ")}`;
  return (
    <>
      <circle cx="60" cy="60" r="44" className="thin" />
      <path d={`${line(1, 7)} ${line(4, 10)}`} strokeWidth="1.6" fill="none" />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} className={i % 3 === 1 ? "fill" : "hole"} cx={at(i)[0]} cy={at(i)[1]} r={i % 3 === 1 ? 6.4 : 3.6} />)}
    </>
  );
};
/** a symbol, and the Charleston under it */
const Jazz = () => {
  const slash = (x: number) => <path className="fill" d={`M${x} ${Y(2)} l5.5 0 l9 -${2 * SP} l-5.5 0 Z`} />;
  return (
    <>
      <Lines />
      <text x="20" y="26" className="pic-word">C7<tspan dy="-5" fontSize="12">♯11</tspan></text>
      {slash(20)}<line x1="20.6" x2="20.6" y1={Y(2)} y2={Y(-5)} strokeWidth="1.2" /><circle className="fill" cx="42" cy={Y(5)} r="2" />
      {slash(62)}<line x1="62.6" x2="62.6" y1={Y(2)} y2={Y(-5)} strokeWidth="1.2" /><Glyph x={62} y={Y(-5)} sp={SP} g={G.flagDown} />
      <Glyph x={94} y={Y(4)} sp={SP} g={G.rest2} />
    </>
  );
};
/** son clave over two bars, on a grid of eighths */
const Rhythm = () => (
  <>
    {["x..x..x.", "..x.x...", "x.x.x.x."].map((row, r) =>
      [...row].map((c, i) => <circle key={`${r}${i}`} className={c === "x" ? "fill" : "hole"} cx={11 + i * 14} cy={38 + r * 22} r={c === "x" ? (r === 2 ? 3.8 : 5.4) : 1.9} />)
    )}
  </>
);
/** a score page: staves of different lengths, bracketed by family */
const Orchestra = () => (
  <>
    {[22, 34, 46, 64, 76, 94, 104].map((y, k) => <line key={y} x1={k > 4 ? 22 : 22} x2={[96, 88, 100, 96, 80, 100, 92][k]} y1={y} y2={y} strokeWidth={k === 2 || k === 4 ? 1 : 1.2} className={k === 3 ? "thin" : ""} />)}
    <path d="M14 18 L11 18 L11 50 L14 50 M14 60 L11 60 L11 80 L14 80 M14 90 L11 90 L11 108 L14 108" fill="none" strokeWidth="1.6" />
    {[[40, 22], [58, 34], [76, 46], [46, 64], [70, 76], [34, 94], [64, 104]].map(([x, y], k) => <circle key={k} className="fill" cx={x} cy={y} r={k % 3 ? 3.6 : 4.4} />)}
  </>
);
const COVERS: Record<BookId, () => ReactNode> = { harmony: Harmony, counterpoint: Counterpoint, structure: Structure, twentieth: Twentieth, bartok: Bartok, jazz: Jazz, rhythm: Rhythm, orchestra: Orchestra };

export function Cover({ id }: { id: BookId }) {
  const Picture = COVERS[id];
  return (
    <span className={`cover cover-${id}`} aria-hidden>
      <svg viewBox="0 0 120 120"><Picture /></svg>
    </span>
  );
}

/* ---------------- tools: 72 by 48, and they move a little ---------------- */

const dot = (x: number, y: number, k: number, c = "", r = 3) => <circle key={`${x}-${y}`} className={`${c || "a"} t${k}`} cx={x} cy={y} r={r} />;
const TOOLS: Record<string, () => ReactNode> = {
  // a tune, and the chords that gather under it
  harmonizer: () => <>{[10, 14, 7, 11].flatMap((y, i) => [dot(12 + i * 16, y, i, "b"), dot(12 + i * 16, 24 + (i % 2) * 2, i), dot(12 + i * 16, 32 - (i % 3), i), dot(12 + i * 16, 41 - (i % 2) * 3, i)])}</>,
  // a line answered by another
  counterpoint: () => (
    <>
      <path d="M6 18 C 16 8, 24 8, 34 15 S 56 22, 66 8" className="line b" />
      <path d="M6 32 C 16 42, 24 42, 34 34 S 56 26, 66 40" className="line a draw" />
    </>
  ),
  // three notes: as they are, upside down, wider
  motif: () => <>{[[[8, 28], [15, 20], [22, 24]], [[32, 20], [39, 28], [46, 24]], [[54, 34], [60, 14], [66, 24]]].flatMap((g, k) => [<path key={`l${k}`} className={`line thin ${k ? "a" : "b"} t${k}`} d={`M${g.map((p) => p.join(" ")).join(" L")}`} />, ...g.map(([x, y]) => dot(x, y, k, k ? "a" : "b", 2.8))])}</>,
  // a line that climbs through colours and lands
  line: () => <><path className="line thin a draw" d="M8 34 L17 27 L26 30 L35 20 L44 13 L53 17 L64 24" />{[[8, 34], [17, 27], [26, 30], [35, 20], [44, 13], [53, 17], [64, 24]].map(([x, y], i) => dot(x, y, i % 4, i % 3 ? "b" : "a", i === 6 ? 4.2 : 2.9))}</>,
  piano: () => (
    <>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} className={`key${[0, 2, 4].includes(i) ? " t0 press" : ""}`} x={5 + i * 9} y="8" width="8.2" height="33" rx="1.4" />)}
      {[0, 1, 3, 4, 5].map((i) => <rect key={i} className="ebony" x={11 + i * 9} y="8" width="5.4" height="19" rx="1" />)}
    </>
  ),
  regions: () => (
    <>
      {[0, 1, 2, 3].flatMap((c) => [0, 1, 2].map((r) => <rect key={`${c}${r}`} className={"cell" + (c === 1 && r === 1 ? " home" : "")} x={7 + c * 15} y={4 + r * 14} width="12.4" height="11.4" rx="2.6" />))}
      <path className="line a draw" d="M28.2 23.7 H43.2 V9.7 H58.2" />
    </>
  ),
  // stride: down, up, down, up
  solo: () => <>{[0, 1, 2, 3].flatMap((i) => (i % 2 ? [dot(12 + i * 16, 9, i, "b"), dot(12 + i * 16, 16, i, "b"), dot(12 + i * 16, 23, i, "b")] : [dot(12 + i * 16, 40, i, "a", 3.8)]))}</>,
  // the ride above, the bass below
  band: () => <>{[8, 20, 28, 40, 52, 60].map((x, i) => <path key={x} className={`line b t${i % 4}`} d={`M${x} 10 l5 5 m0 -5 l-5 5`} />)}{[10.5, 26, 42, 58].map((x, i) => dot(x, [38, 33, 29, 34][i], i, "a", 3.6))}</>,
  // one line, handed down the score from colour to colour
  orchestrate: () => <>{[10, 20, 30, 40].map((y, i) => <path key={y} className={`line thin ${i % 2 ? "b" : "a"} t${i}`} d={`M8 ${y} L64 ${y}`} />)}{[[14, 10], [26, 20], [38, 30], [50, 40], [62, 30]].map(([x, y], i) => dot(x, y, i % 4, i % 2 ? "b" : "a", 3.4))}</>,
  ear: () => <>{[7, 14, 21].map((r, i) => <path key={r} className={`line a t${i}`} d={`M${30 + r * 0.7} ${24 - r * 0.72} A ${r} ${r} 0 0 1 ${30 + r * 0.7} ${24 + r * 0.72}`} />)}{dot(27, 24, 0, "b", 4)}</>,
  words: () => <text x="36" y="35" textAnchor="middle" className="pic-letters">א–ת</text>,
};
export const ToolPicture = ({ id }: { id: string }) => (
  <svg className="tool-pic" viewBox="0 0 72 48" aria-hidden>{TOOLS[id]?.()}</svg>
);
