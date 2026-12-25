import { useMemo, useState } from "react";
import { CellTone, gridOf } from "../components/Passage";
import { Widget, usePlayer } from "../components/ui";
import { Rich } from "../workbook/Rich";
import { passageSeq } from "../workbook/passage";
import { Example, Tabs } from "./lesson";
import { PieceView, Roll, pieceSeq } from "./PieceView";
import { readPiece } from "./engine/piece";
import { barsOf, pairRow, pieceVoices } from "./workbook/pieceLogic";

/** Three voices are three pairs: pick one, hear only it, and see its intervals. */
export type PairItem = Example & {
  /** a word on every pair, in the order of `pairs` */
  about: { pair: [number, number]; name: string; note: string }[];
};

export function Pairs({ title, items }: { title: string; items: PairItem[] }) {
  const [at, setAt] = useState(0);
  return (
    <Widget title={title} foot={items.length > 1 ? <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} /> : undefined}>
      <OnePair key={at} e={items[at]} />
    </Widget>
  );
}

function OnePair({ e }: { e: PairItem }) {
  const player = usePlayer();
  const [which, setWhich] = useState(-1);
  const piece = useMemo(() => readPiece(e), [e]);
  const about = which < 0 ? null : e.about[which];
  const pair = about?.pair;
  const row = useMemo(() => (pair ? pairRow(piece, pair) : null), [piece, pair]);
  const seq = useMemo(() => {
    const v = pieceVoices(piece);
    return pair ? passageSeq(pair.map((k) => v[k]), gridOf(v, barsOf(piece)).onsets) : pieceSeq(piece);
  }, [piece, pair]);
  const tones = piece.parts.map((p, v) => p.notes.map((_, i): CellTone | null => (!pair ? null : !pair.includes(v) ? "soft" : row!.clash[v]?.has(i) ? "bad" : null)));
  const pick = (i: number) => {
    player.stop();
    setWhich(i);
  };
  return (
    <>
      <div className="cp-levels" dir="rtl" role="radiogroup" aria-label="זוגות קולות">
        {["הכול", ...e.about.map((a) => a.name)].map((x, i) => (
          <button key={x} role="radio" aria-checked={which === i - 1} className={"wb-chip" + (which === i - 1 ? " sel" : "")} onClick={() => pick(i - 1)}>
            {x}
          </button>
        ))}
      </div>
      <PieceView piece={piece} tones={tones} numbers={pair ? false : "intervals"} under={row ? { numerals: row.sizes } : undefined} seq={seq} player={player} tags={e.tags} label={e.label} />
      <Roll piece={piece} player={player} pair={pair} />
      <p className="cp-note">
        <Rich text={about ? about.note : e.note} />
      </p>
    </>
  );
}
