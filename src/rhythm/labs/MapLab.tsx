import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { placeIn } from "../../twentieth/engine/changes";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { KIND_HE, PARTS, PIECE, PIECE_BEAT, musicOf } from "../engine/piece";

/** A whole piece on one line: the kind of clash in every bar, how hard it pulls, and the music itself. */
export function MapLab() {
  const [k, setK] = useState(0);
  const [as, setAs] = useState(0);
  const player = usePlayer();
  const part = k ? PARTS[k - 1] : null;
  const music = useMemo(() => (part ? musicOf(part) : PIECE), [part]);
  const from = part?.bars[0] ?? 0;
  const on = as || player.index === null ? null : from + placeIn(music, player.index).bar;
  const set = (i: number) => { player.stop(); setK(i); };
  return (
    <Widget title="שש־עשרה תיבות במבט אחד">
      <div className="rh-map" role="group" aria-label="מפת הקטע, תיבה אחר תיבה" dir="ltr">
        {PARTS.flatMap((p, pi) =>
          p.kind.map((kind, i) => {
            const bar = p.bars[0] + i;
            return (
              <button key={bar} className={`k-${kind}${on === bar ? " on" : ""}${part && part !== p ? " off" : ""}`} onClick={() => set(k === pi + 1 ? 0 : pi + 1)} aria-label={`תיבה ${bar + 1}, ${KIND_HE[kind]}. ${p.he}`} aria-pressed={k === pi + 1}>
                <i style={{ height: `${18 + p.pull[i] * 24}%` }} />
                <span>{bar + 1}</span>
              </button>
            );
          })
        )}
      </div>
      <p className="rh-key" aria-hidden>
        {(["agree", "shift", "group"] as const).map((x) => <span key={x} className={`k-${x}`}><i />{KIND_HE[x]}</span>)}
      </p>
      <Levels name="איזה חלק" labels={["הכול", ...PARTS.map((p) => p.he)]} at={k} onPick={set} />
      <Levels name="איך לשמוע" labels={["תווים", "רק המקצב"]} at={as} onPick={(i) => { player.stop(); setAs(i); }} />
      <p className="cp-note" aria-live="polite"><Rich text={part ? part.say : "*עמודה לכל תיבה.* הגובה הוא המתח, והצבע הוא הסוג. לחצו על חלק כדי לשמוע רק אותו."} /></p>
      {as ? <BeatView key={k} beat={part ? part.beat : PIECE_BEAT} ways={["grid"]} /> : <MusicView music={music} player={player} label={part ? part.he : "הקטע כולו"} />}
    </Widget>
  );
}
