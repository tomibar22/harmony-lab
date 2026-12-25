import { ReactNode, useMemo } from "react";
import { CellTone, Passage, gridOf } from "../components/Passage";
import { Player, PlayButton, usePlayer } from "../components/ui";
import { passageSeq } from "../workbook/passage";
import { midiOf } from "../workbook/pitch";
import { vertical } from "../engine/counterpoint";
import { Piece } from "./engine/piece";
import { Remark, Role, analyse } from "./engine/species";
import { ROLE_HE, barsOf, bpmOf, clefsOf, colsOf, figureRow, intervalRow, meterOf, pieceVoices } from "./workbook/pieceLogic";

export const pieceSeq = (piece: Piece, only?: number) => {
  const v = pieceVoices(piece);
  const { onsets } = gridOf(v, barsOf(piece));
  return passageSeq(only === undefined ? v : [v[only]], onsets);
};

/** Colours of the notes the remarks are about; an error wins over advice. */
export const paintPiece = (piece: Piece, remarks: Remark[]): (CellTone | null)[][] => {
  const out = piece.parts.map((p) => p.notes.map((): CellTone | null => null));
  for (const r of [...remarks].reverse()) for (const { voice, note } of r.at) if (r.severity === "error" || out[voice][note] !== "bad") out[voice][note] = r.severity === "error" ? "bad" : "warn";
  return out;
};

export type Numbers = "intervals" | "figures" | "roles" | false;

/** What stands under (or over) the notes. */
export function useNumbers(piece: Piece, numbers: Numbers) {
  return useMemo(() => {
    if (numbers === "intervals") return piece.parts.length === 2 ? { numerals: intervalRow(piece) } : { figures: figureRow(piece) };
    if (numbers === "figures") return { figures: figureRow(piece) };
    if (numbers === "roles") {
      const cols = colsOf(piece);
      const marks: (string | null)[] = [];
      analyse(piece).roles.forEach((l, v) => l.forEach((r, i) => r && r !== "free" && (marks[cols[v][i]] = SHORT[r])));
      return { marks: Array.from({ length: Math.max(...cols.flat()) + 1 }, (_, c) => marks[c] ?? null) };
    }
    return {};
  }, [piece, numbers]);
}
const SHORT: Record<Role, string> = { ...ROLE_HE, double: "שכן" };

export function PieceView({
  piece,
  numbers = false,
  tones,
  marks,
  caption,
  extra,
  onTap,
  activeCol,
  silent,
  player: outer,
  label,
}: {
  piece: Piece;
  numbers?: Numbers;
  tones?: (CellTone | null)[][];
  marks?: (string | null)[];
  caption?: ReactNode;
  extra?: ReactNode;
  onTap?: (col: number) => void;
  activeCol?: number | null;
  silent?: boolean;
  player?: Player;
  label?: string;
}) {
  const own = usePlayer();
  const player = outer ?? own;
  const voices = useMemo(() => pieceVoices(piece), [piece]);
  const seq = useMemo(() => pieceSeq(piece), [piece]);
  const under = useNumbers(piece, numbers);
  const clefs = useMemo(() => clefsOf(piece.parts), [piece]);
  return (
    <div className="pv">
      {caption && <div className="wb-solution-label">{caption}</div>}
      <Passage
        voices={voices}
        keySig={piece.key.vex}
        meter={meterOf(piece)}
        clefs={clefs}
        tight={!("marks" in under) && !marks}
        bars={barsOf(piece)}
        tones={tones}
        {...under}
        {...(marks ? { marks } : {})}
        highlight={player.index}
        activeCol={activeCol}
        onTap={onTap ? ({ col }) => onTap(col) : undefined}
        label={`${label ?? (piece.parts.length === 2 ? "שני קולות" : "שלושה קולות")}, ${piece.key.nameHe}, ${piece.bars} תיבות`}
      />
      {!silent && (
        <div className="wb-actions">
          <PlayButton ghost label="השמעה" player={player} events={seq} bpm={bpmOf(piece)} />
          {extra}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * The same music as lines in space: height is pitch, width is time, and the
 * colour between the voices tells what kind of interval they make
 * ========================================================================= */

type Kind = "perfect" | "imperfect" | "dissonant";

export function Roll({ piece, player }: { piece: Piece; player: Player }) {
  const { bars, bar, parts } = piece;
  const W = 640;
  const H = 210;
  const pad = 14;
  const data = useMemo(() => {
    const voices = pieceVoices(piece);
    const grid = gridOf(voices, barsOf(piece));
    const lines = parts.map((p) => {
      let t = 0;
      return p.notes.map((n, i) => {
        const x = { p: n, t, end: t + p.durs[i] };
        t = x.end;
        return x;
      });
    });
    const midis = lines.flat().flatMap((n) => (n.p ? [midiOf(n.p)] : []));
    return { grid, lines, lo: Math.min(...midis) - 1, hi: Math.max(...midis) + 1 };
  }, [piece, parts]);
  const x = (t: number) => pad + (t / (bars * bar)) * (W - 2 * pad);
  const y = (m: number) => H - pad - ((m - data.lo) / (data.hi - data.lo)) * (H - 2 * pad);
  const { onsets } = data.grid;
  const spans = onsets.flatMap((t, c) => {
    const end = onsets[c + 1] ?? bars * bar;
    const s = data.lines.map((l) => l.find((n) => n.t <= t + 1e-6 && n.end > t + 1e-6)?.p).filter((p) => !!p);
    if (s.length < 2) return [];
    const sorted = [...s].sort((a, b) => midiOf(a!) - midiOf(b!));
    const above = sorted.slice(1).map((p) => vertical(sorted[0]!, p!));
    const kind: Kind = above.some((v) => !v.consonant) ? "dissonant" : above.every((v) => v.perfect) ? "perfect" : "imperfect";
    return [{ c, t, end, kind, lo: midiOf(sorted[0]!), hi: midiOf(sorted[sorted.length - 1]!) }];
  });
  const now = player.index;
  return (
    <div className="cp-roll" dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="שני הקווים במרחב: גובה הוא צליל, רוחב הוא זמן">
        {Array.from({ length: bars + 1 }, (_, b) => (
          <line key={b} x1={x(b * bar)} x2={x(b * bar)} y1={4} y2={H - 4} className="cp-roll-bar" />
        ))}
        {spans.map((s) => (
          <rect key={s.c} x={x(s.t) + 1} width={Math.max(1, x(s.end) - x(s.t) - 2)} y={y(s.hi)} height={Math.max(2, y(s.lo) - y(s.hi))} className={`cp-roll-gap ${s.kind}${now === s.c ? " on" : ""}`} />
        ))}
        {data.lines.map((l, v) => {
          const d = l.filter((n) => n.p).map((n, i) => `${i ? "L" : "M"} ${x(n.t) + 2} ${y(midiOf(n.p!))} L ${x(n.end) - 2} ${y(midiOf(n.p!))}`).join(" ");
          return <path key={v} d={d} className={`cp-roll-line v${v}`} />;
        })}
      </svg>
      <div className="cp-roll-key" dir="rtl">
        <span className="imperfect">קונסוננס לא זך</span>
        <span className="perfect">קונסוננס זך</span>
        <span className="dissonant">דיסוננס</span>
      </div>
    </div>
  );
}
