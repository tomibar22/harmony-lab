import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { upperOver } from "../engine/build";

/** Any triad over the tritone of C7. */
export function UpperLab() {
  const [pc, setPc] = useState(2);
  const [minor, setMinor] = useState(0);
  const player = usePlayer();
  const u = useMemo(() => upperOver(pc, !!minor), [pc, minor]);
  const good = Array.from({ length: 12 }, (_, i) => i).filter((i) => upperOver(i, !!minor).sym);
  const text = u.sym
    ? `המשולש נותן ${u.members.join("–")}. ביחד יוצא ${showSymbol(u.sym)}.`
    : u.members.includes("11") ? "במשולש יש פה, 11 רגילה, והוא מתנגש בטרצה מי. לא מתאים לדומיננטה." : "במשולש יש סי, והוא מתנגש בספטימה סי♭. לא מתאים לדומיננטה.";
  return (
    <Widget title="משולש מעל C7">
      <Levels name="סוג המשולש" labels={["מז'ורי", "מינורי"]} at={minor} onPick={(i) => { player.stop(); setMinor(i); }} />
      <div className="tc-duo">
        <Wheel order="chromatic" marks={good} at={pc} onPick={(x) => { player.stop(); setPc(x); }} label="שורש המשולש. הזהובים מתאימים לדומיננטה" />
        <MusicView music={u.music} player={player} label={`משולש על ${pcHe(pc)} מעל דומיננטה על דו`} />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*משולש ${u.name}: ${pcHe(pc)} ${minor ? "מינור" : "מז'ור"}.* ${text}`} /></p>
    </Widget>
  );
}
