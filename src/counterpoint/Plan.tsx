import { useMemo, useState } from "react";
import { gridOf } from "../components/Passage";
import { Deg, PlayButton, Widget, usePlayer } from "../components/ui";
import { noteText } from "../workbook/notes";
import { Rich } from "../workbook/Rich";
import { PieceText, excerpt, readPiece } from "./engine/piece";
import { PieceView, pieceSeq } from "./PieceView";
import { Tabs, walk } from "./Choice";
import { barsOf, bpmOf, pieceVoices, soundingAt } from "./workbook/pieceLogic";

/** A whole chorale, and where each of its phrases comes to rest. */
export type PlanItem = {
  label: string;
  credit: string;
  note: string;
  /** every phrase ends under a fermata (`halts`) */
  music: PieceText;
  /** for each phrase: the scale degree its bass lands on, a name for it, and a word about the way there */
  goals: { d: number; name: string; note: string }[];
};

/** Start and end of every phrase, in quarters: a new one begins right after the fermata. */
export function phrasesOf(p: PieceText): [number, number][] {
  const piece = readPiece(p);
  const { notes, durs } = piece.parts[0];
  const ends = p.halts!.map((h) => {
    let t = 0;
    for (let i = 0; i < notes.length; i++) {
      if (Math.abs(t - h) < 1e-6) return t + durs[i];
      t += durs[i];
    }
    throw new Error(`no note begins at ${h}`);
  });
  return ends.map((e, i) => [i ? ends[i - 1] : 0, e]);
}

/** The opening chord and the chord under every fermata, one after the other. */
export function goalsOnly(p: PieceText): PieceText {
  const piece = readPiece(p);
  const { onsets } = gridOf(pieceVoices(piece), barsOf(piece));
  const at = soundingAt(piece);
  const cols = [0, ...p.halts!].map((t) => onsets.findIndex((o) => Math.abs(o - t) < 1e-6));
  const voices = piece.parts.map((part, v) => `x ${cols.map((c, i) => `${i && i % 2 === 0 ? "| " : ""}${noteText(part.notes[at[c][v]!]!)}h`).join(" ")}`);
  return { key: p.key, voices, bpm: 72 };
}

export function Plan({ title, items }: { title: string; items: PlanItem[] }) {
  const [at, setAt] = useState(0);
  return (
    <Widget title={title}>
      <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} />
      <OnePlan key={at} s={items[at]} />
    </Widget>
  );
}

function OnePlan({ s }: { s: PlanItem }) {
  const [open, setOpen] = useState(0);
  const [whole, bare, one] = [usePlayer(), usePlayer(), usePlayer()];
  const piece = useMemo(() => readPiece(s.music), [s]);
  const spans = useMemo(() => phrasesOf(s.music), [s]);
  const parts = useMemo(() => spans.map(([a, b]) => readPiece(excerpt(s.music, a, b))), [s, spans]);
  const goals = useMemo(() => readPiece(goalsOnly(s.music)), [s]);
  // while the whole piece plays, the page follows it
  const onsets = useMemo(() => gridOf(pieceVoices(piece), barsOf(piece)).onsets, [piece]);
  const now = whole.index === null || whole.index === undefined || whole.index < 0 ? null : onsets[whole.index];
  const live = now === null ? null : spans.findIndex(([a, b]) => now >= a - 1e-6 && now < b - 1e-6);
  const shown = live ?? open;
  const first = onsets.findIndex((o) => o >= spans[shown][0] - 1e-6);
  const player = live === null ? one : { ...whole, index: whole.index! - first };
  const lit = bare.index === null || bare.index === undefined || bare.index < 0 ? null : bare.index - 1;
  const n = s.goals.length;
  const x = (i: number) => 5 + ((i + 1) / n) * 84;
  const y = (d: number) => 68 - (d - 1) * 7.5;
  const points = [[5, y(1)], ...s.goals.map((g, i) => [x(i), y(g.d)])];
  const pick = (i: number) => {
    [whole, bare, one].forEach((p) => p.stop());
    setOpen(i);
  };
  return (
    <>
      <div className="cp-plan" dir="ltr" role="radiogroup" aria-label="הפרזות והיעדים שלהן" onKeyDown={walk}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {points.slice(1).map(([px, py], i) => {
            const [qx, qy] = points[i];
            const top = Math.min(qy, py) - 26;
            return <path key={i} d={`M ${qx} ${qy} C ${qx + 5} ${top}, ${px - 8} ${top}, ${px} ${py}`} className={shown === i ? "on" : ""} />;
          })}
        </svg>
        <span className="cp-plan-start" style={{ left: `${points[0][0]}%`, top: `${points[0][1]}%` }} />
        {s.goals.map((g, i) => (
          <button key={i} role="radio" tabIndex={shown === i ? 0 : -1} aria-checked={shown === i} aria-label={`פרזה ${i + 1}: ${g.name}`} className={(shown === i ? "on" : "") + (lit === i ? " lit" : "")} style={{ left: `${x(i)}%`, top: `${y(g.d)}%` }} onClick={() => pick(i)}>
            <Deg n={g.d} />
            <small>{g.name}</small>
          </button>
        ))}
      </div>
      <div className="wb-actions" dir="rtl">
        <PlayButton ghost label="כל הכורל" player={whole} events={pieceSeq(piece)} bpm={bpmOf(piece)} />
        <PlayButton ghost label="רק היעדים" player={bare} events={pieceSeq(goals)} bpm={bpmOf(goals)} />
      </div>
      <PieceView key={shown} piece={parts[shown]} numbers="intervals" player={player} silent caption={`פרזה ${shown + 1} · ${s.credit}`} label={`פרזה ${shown + 1}`} />
      <div className="wb-actions">
        <PlayButton ghost label="הפרזה" player={one} events={pieceSeq(parts[shown])} bpm={bpmOf(piece)} />
      </div>
      <p className="cp-note">
        <Rich text={s.goals[shown].note} />
      </p>
      <p className="cp-note">
        <Rich text={s.note} />
      </p>
    </>
  );
}
