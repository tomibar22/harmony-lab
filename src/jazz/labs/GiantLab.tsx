import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { placeIn, symbolAt } from "../../twentieth/engine/changes";
import { readSymbol, rootPc } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { CENTRES, GIANT, centresOf, chartMusic, giantChanges } from "../engine/forms";
import { Chart } from "./Chart";

/** From one home to three. The wheel shows the triangle, the chart shows the road. */
export function GiantLab() {
  const [t, setT] = useState(0);
  const [k, setK] = useState(0);
  const player = usePlayer();
  const tonic = CENTRES[t];
  const changes = giantChanges(tonic, k);
  const music = useMemo(() => chartMusic(changes, 104), [changes]);
  const now = player.index;
  const homes = k ? centresOf(tonic) : [tonic];
  const set = (f: () => void) => { player.stop(); f(); };
  return (
    <Widget title="מבית אחד לשלושה">
      <Levels name="מתחילים מ" labels={CENTRES.map(pcHe)} at={t} onPick={(i) => set(() => setT(i))} />
      <Levels name="השלב" labels={GIANT.map((x) => x.he)} at={k} onPick={(i) => set(() => setK(i))} />
      <div className="tc-duo">
        <Wheel order="chromatic" marks={homes} at={now === null ? null : rootPc(readSymbol(symbolAt(music, now)!))} label={`הבתים: ${homes.map(pcHe).join(", ")}`} />
        <Chart changes={changes} on={now === null ? null : placeIn(music, now).bar} label={GIANT[k].he} />
      </div>
      <MusicView music={music} player={player} label={GIANT[k].he} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${homes.map(pcHe).join(", ")}.* ${GIANT[k].say}`} /></p>
    </Widget>
  );
}
