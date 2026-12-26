import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { MINOR_BASSES, minorVoicing } from "../engine/build";

const TONICS = [0, 7, 5, 9];

/** Four notes of a melodic minor that stay, and six basses under them. */
export function MelodicLab() {
  const [t, setT] = useState(0);
  const [k, setK] = useState(0);
  const player = usePlayer();
  const { music, sym } = useMemo(() => minorVoicing(TONICS[t], k), [t, k]);
  return (
    <Widget title="פריסה אחת, שישה בסים">
      <Levels name="הסולם" labels={TONICS.map((x) => `${pcHe(x)} מינור מלודי`)} at={t} onPick={(i) => { player.stop(); setT(i); }} />
      <div className="wb-chips compact tc-acts" role="group" aria-label="הבס">
        {MINOR_BASSES.map((b, i) => (
          <button key={b.degree} className={`wb-chip${k === i ? " sel" : ""}`} aria-pressed={k === i} onClick={() => { player.stop(); setK(i); }}><bdi dir="ltr">{showSymbol(minorVoicing(TONICS[t], i).sym)}</bdi></button>
        ))}
      </div>
      <MusicView music={music} player={player} label="הפריסה והבס שנבחר" />
      <p className="cp-note" aria-live="polite"><Rich text={`*${showSymbol(sym)}.* ${MINOR_BASSES[k].he}. יד ימין לא זזה, ואף צליל לא יצא מהסולם.`} /></p>
    </Widget>
  );
}
