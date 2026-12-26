import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { MOVERS, moveMusic } from "../engine/build";

/** A voicing that walks along its scale, and one voice that comes late. */
export function MoveLab() {
  const [k, setK] = useState(0);
  const [borrow, setBorrow] = useState(0);
  const player = usePlayer();
  const music = useMemo(() => moveMusic(k, borrow ? 4 - borrow : null), [k, borrow]);
  const m = MOVERS[k];
  return (
    <Widget title="אקורד אחד, שלוש תיבות">
      <Levels name="האקורד" labels={MOVERS.map((x) => showSymbol(x.sym))} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <Levels name="צליל מושאל" labels={["בלי", "עליון", "שני", "שלישי", "תחתון"]} at={borrow} onPick={(i) => { player.stop(); setBorrow(i); }} />
      <MusicView music={music} player={player} label="פריסה שזזה בסולם שלה" />
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${showSymbol(m.sym)} הוא ${showSymbol(m.six)}${k === 3 ? " מעל סול" : ""}.* ${borrow ? "קול אחד מתחיל מדרגה אחת גבוה מדי, בצליל של האקורד השכן, ואז יורד למקומו. שלושת האחרים מחכים לו." : "כל הקולות עולים מדרגה, ושוב מדרגה, וחוזרים. הבס לא זז, ולכן נשאר אקורד אחד."}`} />
      </p>
    </Widget>
  );
}
