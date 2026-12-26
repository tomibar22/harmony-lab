import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { DIMS, dimMusic } from "../engine/build";
import { KEYS } from "../engine/voicings";

/** Four notes, and what each of them opens when it falls a semitone. */
export function DimLab() {
  const [dim, setDim] = useState(0);
  const [low, setLow] = useState(3);
  const player = usePlayer();
  const { music, sym, names } = useMemo(() => dimMusic(dim, low), [dim, low]);
  const he = (n: string) => pcHe(KEYS.indexOf(n));
  return (
    <Widget title="מורידים צליל אחד">
      <Levels name="האקורד המוקטן" labels={DIMS.map((d) => showSymbol(`${d}dim7`))} at={dim} onPick={(i) => { player.stop(); setDim(i); }} />
      <div className="wb-chips compact tc-acts" role="group" aria-label="איזה צליל יורד">
        {names.map((n, i) => (
          <button key={n} className={`wb-chip${low === i ? " sel" : ""}`} aria-pressed={low === i} onClick={() => { player.stop(); setLow(i); }}>{he(n)} יורד</button>
        ))}
      </div>
      <MusicView music={music} player={player} label="האקורד המוקטן, והדומיננטה שיצאה ממנו" />
      <p className="cp-note" aria-live="polite"><Rich text={`*${showSymbol(sym)}.* הצליל שירד נעשה השורש. שלושת האחרים לא זזו, והם 3, 5 ו־7 של הדומיננטה החדשה.`} /></p>
    </Widget>
  );
}
