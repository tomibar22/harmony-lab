import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { FNS, FN_HE, axisOf } from "../../twentieth/engine/axis";
import { walkAlong } from "../../twentieth/engine/chords";
import { MusicView } from "../../twentieth/View";
import { pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { AxisWheel } from "../AxisWheel";

/** The names of the three colours, under a wheel. */
export const FnKey = () => (
  <p className="bb-fns" dir="rtl">{FNS.map((f) => <span key={f} className={f}>{FN_HE[f]}</span>)}</p>
);

/** Choose a home on the wheel, and look at the four places of every function. */
export function AxisLab() {
  const [home, setHome] = useState(0);
  const [k, setK] = useState(0);
  const player = usePlayer();
  const fn = FNS[k];
  const roots = axisOf(fn, home);
  const music = useMemo(() => ({ ...walkAlong(axisOf(fn, home), ["M"]), words: axisOf(fn, home).map(pcHe) }), [fn, home]);
  const [a, b, c, d] = roots.map(pcHe);
  return (
    <Widget title="שלושה צירים על מעגל הקווינטות">
      <Levels name="התפקיד" labels={FNS.map((f) => FN_HE[f])} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <div className="tc-duo">
        <div>
          <AxisWheel tonic={home} show={[fn]} at={player.index === null ? null : roots[player.index]} onPick={(pc) => { player.stop(); setHome(pc); }} label="מעגל הקווינטות. הקשה על צליל הופכת אותו לבית" />
          <FnKey />
        </div>
        <MusicView music={music} player={player} about label={`ארבעת המקומות של ה${FN_HE[fn]}`} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*הבית הוא ${pcHe(home)}.* ה${FN_HE[fn]} נמצאת על ${a} ועל ${b}, וגם על ${c} ועל ${d}. הקו המלא הוא הענף הראשי, והמקווקו הוא הענף המשני. הקישו על צליל אחר בגלגל, והבית יעבור אליו.`} />
      </p>
    </Widget>
  );
}
