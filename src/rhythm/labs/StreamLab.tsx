import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { STRESS, stream } from "../engine/build";

/** The same even notes, and one thing that happens every three or every four. */
export function StreamLab() {
  const [k, setK] = useState(0);
  const [n, setN] = useState(0);
  const player = usePlayer();
  const every = n ? 4 : 3;
  const music = useMemo(() => stream(STRESS[k].id, every), [k, every]);
  const pick = (f: () => void) => { player.stop(); f(); };
  return (
    <Widget title="זרם שווה, מבטא אחד">
      <Levels name="סוג המבטא" labels={STRESS.map((s) => s.he)} at={k} onPick={(i) => pick(() => setK(i))} />
      <Levels name="כל כמה צלילים" labels={["כל 3", "כל 4"]} at={n} onPick={(i) => pick(() => setN(i))} />
      <MusicView music={music} player={player} label={`זרם צלילים עם מבטא כל ${every}`} />
      <p className="cp-note" aria-live="polite"><Rich text={STRESS[k].say} /></p>
    </Widget>
  );
}
