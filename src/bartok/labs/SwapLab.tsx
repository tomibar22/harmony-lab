import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { FN_HE, TIE_HE, axisOf, fnOf, tieOf } from "../../twentieth/engine/axis";
import { walkAlong } from "../../twentieth/engine/chords";
import { mod12, SEMI_HE } from "../../twentieth/engine/sonority";
import { MusicView } from "../../twentieth/View";
import { pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { AxisWheel } from "../AxisWheel";
import { FnKey } from "./AxisLab";

const ROADS = [
  { label: "שרשרת קווינטות", roots: [4, 9, 2, 7, 0] },
  { label: "קדנצה", roots: [0, 5, 7, 0] },
  { label: "סולם בס", roots: [0, 11, 9, 7, 5, 7, 0] },
];
const NTH = ["הראשון", "השני", "השלישי", "הרביעי", "החמישי", "השישי", "השביעי"];
/** One root, and the three that may stand in its place: across the circle, and on the other branch. */
const placesOf = (root: number) => axisOf("T", root);

/** A chain of chords in which every root can move to another place of its own axis. */
export function SwapLab() {
  const [road, setRoad] = useState(0);
  const [roots, setRoots] = useState(ROADS[0].roots);
  const [pick, setPick] = useState(2);
  const player = usePlayer();
  const first = ROADS[road].roots;
  const music = useMemo(() => ({ ...walkAlong(roots, ["M"]), words: roots.map((r) => fnOf(r, 0)) }), [roots]);
  const change = (next: number[]) => { player.stop(); setRoots(next); };
  const swap = (to: number) => change(roots.map((r, i) => (i === pick ? to : r)));
  const places = placesOf(first[pick]);
  const small = roots.slice(1).filter((r, i) => [1, 2, 10, 11].includes(mod12(r - roots[i]))).length;
  const moved = roots.filter((r, i) => r !== first[i]).length;
  return (
    <Widget title="להחליף מקום באותו ציר">
      <Levels name="השרשרת" labels={ROADS.map((x) => x.label)} at={road} onPick={(i) => { setRoad(i); setPick(Math.min(pick, ROADS[i].roots.length - 1)); change(ROADS[i].roots); }} />
      <div className="tc-duo">
        <div>
          <AxisWheel tonic={0} show={["T", "D", "S"]} only={roots} path={roots} at={player.index === null ? null : roots[player.index]} label={`השורשים על המעגל: ${roots.map(pcHe).join(", ")}`} />
          <FnKey />
        </div>
        <MusicView music={music} player={player} activeCol={pick} onTap={setPick} label="שרשרת האקורדים. הקשה בוחרת אקורד" />
      </div>
      <p className="tc-half">האקורד {NTH[pick]} הוא {FN_HE[fnOf(roots[pick], 0)]}. באיזה מקום של הציר הוא יעמוד?</p>
      <div className="wb-chips compact tc-acts" role="group" aria-label="ארבעת המקומות של הציר">
        {places.map((pc) => (
          <button key={pc} className={"wb-chip" + (roots[pick] === pc ? " sel" : "")} aria-pressed={roots[pick] === pc} onClick={() => swap(pc)}>
            {pcHe(pc)}{pc !== first[pick] && <small> · {TIE_HE[tieOf(first[pick], pc)]}</small>}
          </button>
        ))}
        <button className="wb-chip" disabled={!moved} onClick={() => change(first)}>לחזור למקור</button>
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*בבס: ${roots.map(pcHe).join(", ")}.* ${!moved ? "זו השרשרת הרגילה. הקישו על אקורד ושלחו אותו לקוטב הנגדי." : `${small ? `${small === 1 ? "צעד אחד הוא" : `${small} צעדים הם`} של טון או פחות` : "אין כאן צעדים קטנים"}, והתפקידים לא השתנו.`}${pick ? ` אל האקורד ${NTH[pick]} מגיעים ב${SEMI_HE[Math.min(mod12(roots[pick] - roots[pick - 1]), mod12(roots[pick - 1] - roots[pick]))]}.` : ""}`} />
      </p>
    </Widget>
  );
}
