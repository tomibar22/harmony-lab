import { ReactNode, useMemo } from "react";
import { CellTone, Passage, gridOf } from "../components/Passage";
import { Player, PlayButton, usePlayer } from "../components/ui";
import { passageSeq } from "../workbook/passage";
import { midiOf } from "../workbook/pitch";
import { vertical } from "../engine/counterpoint";
import { displayLabel } from "../engine/chords";
import { chordsIn } from "./engine/chorale";
import { Piece } from "./engine/piece";
import { lengthOf } from "./engine/surface";
import { Remark, Role, analyse } from "./engine/species";
import { ROLE_HE, barsOf, bpmOf, clefsOf, colsOf, figureRow, intervalRow, meterOf, pieceVoices } from "./workbook/pieceLogic";

export const pieceSeq = (piece: Piece, only?: number) => {
  const v = pieceVoices(piece);
  const { onsets } = gridOf(v, barsOf(piece));
  return passageSeq(only === undefined ? v : [v[only]], onsets);
};

/** Columns that carry a fermata. */
export const haltCols = (piece: Piece): boolean[] | undefined =>
  piece.halts && gridOf(pieceVoices(piece), barsOf(piece)).onsets.map((o) => piece.halts!.some((h) => Math.abs(h - o) < 1e-6));

/** Colours of the notes the remarks are about; an error wins over advice. */
export const paintPiece = (piece: Piece, remarks: Remark[]): (CellTone | null)[][] => {
  const out = piece.parts.map((p) => p.notes.map((): CellTone | null => null));
  for (const r of [...remarks].reverse()) for (const { voice, note } of r.at) if (r.severity === "error" || out[voice][note] !== "bad") out[voice][note] = r.severity === "error" ? "bad" : "warn";
  return out;
};

export type Span = [from: number, to: number, text: string];
/** "{5}" is a scale degree, anything else a word. */
export type Tag = [at: number, text: string];
const DEGREE = /^\{\d\}$/;

export type Numbers = "intervals" | "figures" | "roles" | false;

/** What stands under (or over) the notes. */
export function useNumbers(piece: Piece, numbers: Numbers) {
  return useMemo(() => {
    if (numbers && piece.chorale && piece.parts.length === 4) return { numerals: chordsIn(piece).map((s) => (s ? displayLabel(s.id) : null)) };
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

export const isClose = (piece: { parts: { durs: number[] }[] }) => piece.parts.some((p) => p.durs.includes(1));

export function PieceView({
  piece,
  numbers = false,
  tones,
  marks,
  caption,
  extra,
  fermatas,
  spans,
  tags,
  onTap,
  activeCol,
  silent,
  player: outer,
  label,
  under: given,
  seq: played,
}: {
  piece: Piece;
  numbers?: Numbers;
  tones?: (CellTone | null)[][];
  marks?: (string | null)[];
  caption?: ReactNode;
  extra?: ReactNode;
  fermatas?: boolean[];
  /** brackets over the music, [from, to, text] in quarters */
  spans?: Span[];
  /** words over single moments, [at, text] in quarters */
  tags?: Tag[];
  onTap?: (col: number) => void;
  activeCol?: number | null;
  silent?: boolean;
  player?: Player;
  label?: string;
  /** numbers of one's own under the notes, and something else to play */
  under?: { numerals: (string | null)[] };
  seq?: ReturnType<typeof pieceSeq>;
}) {
  const own = usePlayer();
  const player = outer ?? own;
  const voices = useMemo(() => pieceVoices(piece), [piece]);
  const seq = useMemo(() => played ?? pieceSeq(piece), [piece, played]);
  const counted = useNumbers(piece, numbers);
  const under = given ?? counted;
  const clefs = useMemo(() => clefsOf(piece.parts), [piece]);
  // quick notes stand a little smaller on a phone, so that two bars share a line
  const close = isClose(piece);
  const above = useMemo(() => {
    const { onsets } = gridOf(voices, barsOf(piece));
    const degrees = (tags ?? []).filter(([, x]) => DEGREE.test(x));
    const words = (tags ?? []).filter(([, x]) => !DEGREE.test(x));
    const at = (l: Tag[]) => onsets.map((o) => l.find(([t]) => Math.abs(t - o) < 1e-6)?.[1] ?? null);
    const first = (t: number) => onsets.findIndex((o) => o >= t - 1e-6);
    return {
      ...(spans && { brackets: spans.map(([from, to, text]) => ({ from: first(from), to: onsets.filter((o) => o < to - 1e-6).length - 1, text })) }),
      ...(words.length && { marks: at(words) }),
      ...(degrees.length && { degrees: at(degrees).map((x) => x && x.slice(1, -1)) }),
    };
  }, [voices, piece, spans, tags]);
  return (
    <div className="pv">
      {caption && <div className="wb-solution-label" dir="rtl">{caption}</div>}
      <Passage
        voices={voices}
        keySig={piece.key.vex}
        meter={meterOf(piece)}
        clefs={clefs}
        tight={!("marks" in under) && !marks && !tags}
        roomy={close}
        bars={barsOf(piece)}
        tones={tones}
        {...under}
        {...(marks ? { marks } : {})}
        {...above}
        fermatas={fermatas ?? haltCols(piece)}
        levelBeams={piece.bar > 4 || piece.parts.some((p) => p.durs.includes(0.25))}
        highlight={player.index}
        activeCol={activeCol}
        onTap={onTap ? ({ col }) => onTap(col) : undefined}
        label={`${label ?? (["", "קול אחד", "שני קולות", "שלושה קולות", "ארבעה קולות"][piece.parts.length])}, ${piece.key.nameHe}, ${piece.bars} תיבות`}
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

export function Roll({ piece, player, bones, pair }: { piece: Piece; player: Player; bones?: Piece; /** look at two of the voices only */ pair?: [number, number] }) {
  const { parts } = piece;
  const total = lengthOf(piece);
  const walls = barsOf(piece).reduce<number[]>((l, d) => [...l, l[l.length - 1] + d], [0]);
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
    const all = [...midis, ...(bones?.parts.flatMap((p) => p.notes.flatMap((n) => (n ? [midiOf(n)] : []))) ?? [])];
    return { grid, lines, lo: Math.min(...all) - 1, hi: Math.max(...all) + 1 };
  }, [piece, parts, bones]);
  const x = (t: number) => pad + (t / total) * (W - 2 * pad);
  const y = (m: number) => H - pad - ((m - data.lo) / (data.hi - data.lo)) * (H - 2 * pad);
  const { onsets } = data.grid;
  const spans = onsets.flatMap((t, c) => {
    const end = onsets[c + 1] ?? total;
    const s = data.lines.filter((_, v) => !pair || pair.includes(v)).map((l) => l.find((n) => n.t <= t + 1e-6 && n.end > t + 1e-6)?.p).filter((p) => !!p);
    if (s.length < 2) return [];
    const sorted = [...s].sort((a, b) => midiOf(a!) - midiOf(b!));
    const above = sorted.slice(1).map((p) => vertical(sorted[0]!, p!));
    // two upper voices may stand a fourth apart: the bass explains it
    const upper = !!pair && !pair.includes(data.lines.length - 1) && data.lines.length > 2;
    const kind: Kind = above.some((v) => !v.consonant && !(upper && v.simple === 4)) ? "dissonant" : above.every((v) => v.perfect) ? "perfect" : "imperfect";
    return [{ c, t, end, kind, lo: midiOf(sorted[0]!), hi: midiOf(sorted[sorted.length - 1]!) }];
  });
  const now = player.index;
  // the skeleton, stretched to the length of the music
  const under = (bones?.parts ?? []).map((p) => {
    // a plain chorale already keeps the time of its music
    const k = bones!.chorale ? 1 : (total - (piece.pickup ?? 0)) / lengthOf(bones!);
    let t = bones!.chorale ? 0 : (piece.pickup ?? 0);
    let d = "";
    p.notes.forEach((n, i) => {
      const end = t + p.durs[i] * k;
      if (n) d += `${d ? "L" : "M"} ${x(t) + 3} ${y(midiOf(n))} L ${x(end) - 3} ${y(midiOf(n))} `;
      t = end;
    });
    return d;
  });
  return (
    <div className="cp-roll" dir="ltr">
      <svg className="cp-roll-fit" preserveAspectRatio="none" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${parts.length === 1 ? "הקו" : "הקולות"} במרחב: גובה הוא צליל, רוחב הוא זמן`}>
        {walls.map((t) => (
          <line key={t} x1={x(t)} x2={x(t)} y1={4} y2={H - 4} className="cp-roll-bar" />
        ))}
        {spans.map((s) => (
          <rect key={s.c} x={x(s.t) + 1} width={Math.max(1, x(s.end) - x(s.t) - 2)} y={y(s.hi)} height={Math.max(2, y(s.lo) - y(s.hi))} className={`cp-roll-gap ${s.kind}${now === s.c ? " on" : ""}`} />
        ))}
        {under.map((d, v) => (
          <path key={v} d={d} className="cp-roll-bone" />
        ))}
        {data.lines.map((l, v) => {
          const d = l.filter((n) => n.p).map((n, i) => `${i ? "L" : "M"} ${x(n.t) + 2} ${y(midiOf(n.p!))} L ${x(n.end) - 2} ${y(midiOf(n.p!))}`).join(" ");
          return <path key={v} d={d} className={`cp-roll-line v${v}${bones ? " thin" : ""}${pair && !pair.includes(v) ? " away" : ""}`} />;
        })}
      </svg>
      <div className="cp-roll-key" dir="rtl">
        {bones && <span className="bone">השלד</span>}
        {spans.length > 0 && (
          <>
            <span className="imperfect">קונסוננס לא זך</span>
            <span className="perfect">קונסוננס זך</span>
            <span className="dissonant">דיסוננס</span>
          </>
        )}
      </div>
    </div>
  );
}
