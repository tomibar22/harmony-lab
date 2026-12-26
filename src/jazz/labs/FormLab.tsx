import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { placeIn } from "../../twentieth/engine/changes";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { FORMS, chartMusic } from "../engine/forms";
import { Chart, freshBars } from "./Chart";

/** A form that thickens, stage by stage. What changed since the last stage is marked. */
export function FormLab({ only }: { /** the forms this lab opens with */ only: number[] }) {
  const [f, setF] = useState(0);
  const [k, setK] = useState(0);
  const player = usePlayer();
  const form = FORMS[only[f]];
  const stage = form.stages[k];
  const music = useMemo(() => chartMusic(stage.changes, 138, form.sig), [stage, form]);
  const bar = player.index === null ? null : placeIn(music, player.index).bar;
  const set = (g: () => void) => { player.stop(); g(); };
  return (
    <Widget title={only.length > 1 ? "הצורה מתעבה" : `${form.he} שמתעבה`}>
      {only.length > 1 && <Levels name="הקטע" labels={only.map((i) => FORMS[i].he)} at={f} onPick={(i) => set(() => { setF(i); setK(0); })} />}
      <Levels name="השלב" labels={form.stages.map((s) => s.he)} at={k} onPick={(i) => set(() => setK(i))} />
      <Chart changes={stage.changes} on={bar} fresh={freshBars(stage.changes, form.stages[k - 1]?.changes)} label={`${form.he}, ${stage.he}`} />
      <p className="cp-note" aria-live="polite"><Rich text={`*${stage.he}.* ${stage.say}${k ? " התיבות המסומנות השתנו." : ""}`} /></p>
      <MusicView music={music} player={player} label={`${form.he}, ${stage.he}`} />
    </Widget>
  );
}
