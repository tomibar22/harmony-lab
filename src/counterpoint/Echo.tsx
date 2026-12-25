import { useMemo, useState } from "react";
import { CellTone, gridOf } from "../components/Passage";
import { Player, Widget, usePlayer } from "../components/ui";
import { Rich } from "../workbook/Rich";
import { diaOf, midiOf } from "../workbook/pitch";
import { Example, Tabs } from "./lesson";
import { PieceView } from "./PieceView";
import { Echo, From, Heard, echoOf, heard, shiftHe } from "./engine/imitation";
import { Piece, readPiece } from "./engine/piece";
import { lengthOf } from "./engine/surface";
import { barsOf, pieceVoices } from "./workbook/pieceLogic";

/* =========================================================================
 * An imitation, and the answer laid over what it repeats
 * ========================================================================= */

export type EchoItem = Example & {
  credit?: string;
  lead: From;
  answer: From;
  /** how many notes are repeated; the tests count them */
  count: number;
};

export function Echoes({ title, items }: { title: string; items: EchoItem[] }) {
  const [at, setAt] = useState(0);
  return (
    <Widget title={title} foot={items.length > 1 ? <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} /> : undefined}>
      <OneEcho key={at} e={items[at]} />
    </Widget>
  );
}

/** "אחרי חצי תיבה" */
export const delayHe = (delay: number, bar: number): string => {
  const n = delay / bar;
  const words: Record<string, string> = { "0.25": "רבע תיבה", "0.5": "חצי תיבה", "1": "תיבה", "1.5": "תיבה וחצי", "2": "שתי תיבות", "3": "שלוש תיבות" };
  return `אחרי ${words[String(n)] ?? `${delay} רבעים`}`;
};

function OneEcho({ e }: { e: EchoItem }) {
  const player = usePlayer();
  const [over, setOver] = useState(false);
  const piece = useMemo(() => readPiece(e), [e]);
  const echo = useMemo(() => echoOf(piece, e.lead, e.answer), [piece, e]);
  const tones = useMemo(() => {
    const out = piece.parts.map((p) => p.notes.map((): CellTone | null => null));
    const paint = (v: number, l: Heard[], tone: CellTone) => l.slice(0, echo.count).forEach((n) => (out[v][n.i] = tone));
    paint(e.lead.voice, echo.lead, "ok");
    paint(e.answer.voice, echo.answer, "warn");
    return out;
  }, [piece, echo, e]);
  const facts = [delayHe(echo.delay, piece.bar), shiftHe(echo.by), `${echo.count} צלילים`, echo.tonal.length ? "תשובה טונלית" : echo.strict ? "מדויק" : "חופשי"];
  return (
    <>
      <PieceView piece={piece} tones={tones} player={player} spans={e.spans} tags={e.tags} label={e.label} caption={e.credit} />
      <Overlay piece={piece} echo={echo} lead={e.lead.voice} answer={e.answer.voice} over={over} player={player} />
      <div className="cp-echo-row" dir="rtl">
        <button className={"wb-chip" + (over ? " sel" : "")} aria-pressed={over} onClick={() => setOver((x) => !x)}>
          {over ? "להחזיר למקום" : "להניח זה על זה"}
        </button>
        <ul className="cp-facts">
          {facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
      <p className="cp-note">
        <Rich text={e.note} />
      </p>
    </>
  );
}

const W = 640;
const H = 190;
const PAD = 16;

/** Both lines in the steps of the scale; the answer can slide over the first voice. */
function Overlay({ piece, echo, lead, answer, over, player }: { piece: Piece; echo: Echo; lead: number; answer: number; over: boolean; player: Player }) {
  const total = lengthOf(piece);
  const lines = useMemo(() => [heard(piece, lead), heard(piece, answer)], [piece, lead, answer]);
  const { onsets } = useMemo(() => gridOf(pieceVoices(piece), barsOf(piece)), [piece]);
  const all = lines.flat().map((n) => diaOf(n.p));
  const [lo, hi] = [Math.min(...all) - 1, Math.max(...all) + 1];
  const x = (t: number) => PAD + (t / total) * (W - 2 * PAD);
  const y = (d: number) => H - PAD - ((d - lo) / (hi - lo)) * (H - 2 * PAD);
  const path = (l: Heard[]) => l.map((n, k) => `${k ? "L" : "M"} ${x(n.t) + 2} ${y(diaOf(n.p))} L ${x(n.t + n.dur) - 2} ${y(diaOf(n.p))}`).join(" ");
  const cut = (l: Heard[]) => l.slice(0, echo.count);
  // where a step of the answer has another size than the one it repeats
  const odd = cut(echo.answer).filter((n, k) => k && midiOf(n.p) - midiOf(echo.answer[k - 1].p) !== midiOf(echo.lead[k].p) - midiOf(echo.lead[k - 1].p));
  const slide = over ? `translate(${x(0) - x(echo.delay)}px, ${y(0) - y(echo.by)}px)` : "none";
  const now = player.index !== null && player.index !== undefined ? onsets[player.index] : undefined;
  const walls = barsOf(piece).reduce<number[]>((s, d) => [...s, s[s.length - 1] + d], [0]);
  return (
    <div className="cp-roll" dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="הקול הראשון והחיקוי: גובה הוא צליל, רוחב הוא זמן">
        {walls.map((t) => (
          <line key={t} x1={x(t)} x2={x(t)} y1={4} y2={H - 4} className="cp-roll-bar" />
        ))}
        {now !== undefined && !over && <line x1={x(now)} x2={x(now)} y1={4} y2={H - 4} className="cp-echo-now" />}
        <g className={over ? "cp-echo-rest off" : "cp-echo-rest"}>
          {lines.map((l, v) => (
            <path key={v} d={path(l)} className="cp-roll-line thin away" />
          ))}
        </g>
        <path d={path(cut(echo.lead))} className="cp-echo-line lead" />
        <g className="cp-echo-slide" style={{ transform: slide }}>
          <path d={path(cut(echo.answer))} className="cp-echo-line answer" />
          {odd.map((n) => (
            <circle key={n.i} cx={x(n.t) + 2} cy={y(diaOf(n.p))} r={6} className="cp-echo-odd" />
          ))}
        </g>
      </svg>
      <div className="cp-roll-key" dir="rtl">
        <span className="imperfect">הקול הראשון</span>
        <span className="perfect">החיקוי</span>
        {odd.length > 0 && <span className="dissonant">מרווח בגודל אחר</span>}
      </div>
    </div>
  );
}

/* =========================================================================
 * Who moves when
 * ========================================================================= */

export function Weave({ title, items }: { title: string; items: Example[] }) {
  const [at, setAt] = useState(0);
  return (
    <Widget title={title} foot={items.length > 1 ? <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} /> : undefined}>
      <OneWeave key={at} e={items[at]} />
    </Widget>
  );
}

function OneWeave({ e }: { e: Example }) {
  const player = usePlayer();
  const piece = useMemo(() => readPiece(e), [e]);
  const total = lengthOf(piece);
  const { onsets } = useMemo(() => gridOf(pieceVoices(piece), barsOf(piece)), [piece]);
  const rows = piece.parts.flatMap((p, v) => (p.sp === "cf" ? [] : [heard(piece, v)]));
  const beats = [...new Set(rows.flat().map((n) => n.t))].sort((a, b) => a - b);
  const now = player.index !== null && player.index !== undefined ? onsets[player.index] : undefined;
  const x = (t: number) => 10 + (t / total) * (W - 20);
  return (
    <>
      <PieceView piece={piece} player={player} tags={e.tags} spans={e.spans} label={e.label} />
      <div className="cp-roll" dir="ltr">
        <svg viewBox={`0 0 ${W} 150`} role="img" aria-label="מתי כל קול זז">
          {Array.from({ length: Math.round(total / piece.bar) + 1 }, (_, b) => (
            <line key={b} x1={x(b * piece.bar)} x2={x(b * piece.bar)} y1={6} y2={144} className="cp-roll-bar" />
          ))}
          {rows.map((l, v) => (
            <g key={v}>
              {l.map((n) => (
                <rect key={n.i} x={x(n.t) + 1.5} width={Math.max(2, x(n.t + n.dur) - x(n.t) - 3)} y={14 + v * 44} height={34} rx={5} className={`cp-weave v${v}${now !== undefined && n.t <= now + 1e-6 && n.t + n.dur > now + 1e-6 ? " on" : ""}`} />
              ))}
            </g>
          ))}
          {beats.map((t) => (
            <circle key={t} cx={x(t) + 6} cy={122} r={now === t ? 8 : 5} className={"cp-weave-beat" + (now === t ? " on" : "")} />
          ))}
        </svg>
        <div className="cp-roll-key" dir="rtl">
          <span className="imperfect">קול עליון</span>
          <span className="perfect">קול תחתון</span>
          <span className="beats">כל כניסה של צליל</span>
        </div>
      </div>
      <p className="cp-note">
        <Rich text={e.note} />
      </p>
    </>
  );
}

/* =========================================================================
 * A passage in the making
 * ========================================================================= */

export type StageItem = Example & {
  /** how many notes of every voice are there already, and what was just done */
  stages: { label: string; upto: number[]; note: string }[];
};

/** The passage as it stands after so many notes. */
export function upTo(piece: Piece, upto: number[]): Piece {
  const ends = piece.parts.map((p, v) => p.durs.slice(0, upto[v]).reduce((a, b) => a + b, 0));
  const bars = Math.ceil(Math.max(...ends) / piece.bar - 1e-6);
  const parts = piece.parts.map((p, v) => {
    let t = 0;
    const kept = p.durs.filter((d) => (t += d) <= bars * piece.bar + 1e-6).length;
    return { ...p, notes: p.notes.slice(0, kept).map((n, i) => (i < upto[v] ? n : null)), durs: p.durs.slice(0, kept), rests: p.rests.slice(0, kept) };
  });
  return { ...piece, bars, ends: piece.ends && bars === piece.bars, parts };
}

export function Stages({ title, item }: { title: string; item: StageItem }) {
  const player = usePlayer();
  const [at, setAt] = useState(0);
  const whole = useMemo(() => readPiece(item), [item]);
  const stage = item.stages[at];
  const piece = useMemo(() => upTo(whole, stage.upto), [whole, stage]);
  const before = at ? item.stages[at - 1].upto : stage.upto.map(() => 0);
  const tones = piece.parts.map((p, v) => p.notes.map((n, i): CellTone | null => (n && i >= before[v] && at < item.stages.length ? "ok" : null)));
  return (
    <Widget title={title}>
      <div className="cp-levels" dir="rtl" role="radiogroup" aria-label="שלבים">
        {item.stages.map((s, i) => (
          <button key={s.label} role="radio" aria-checked={i === at} className={"wb-chip" + (i === at ? " sel" : "")} onClick={() => (player.stop(), setAt(i))}>
            {i + 1}. {s.label}
          </button>
        ))}
      </div>
      <PieceView key={at} piece={piece} tones={tones} player={player} label={item.label} />
      <p className="cp-note">
        <Rich text={stage.note} />
      </p>
    </Widget>
  );
}
