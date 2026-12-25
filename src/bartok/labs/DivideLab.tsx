import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { FNS, FN_HE, fnOf } from "../../twentieth/engine/axis";
import { walkAlong } from "../../twentieth/engine/chords";
import { SEMI_HE } from "../../twentieth/engine/sonority";
import { MusicView } from "../../twentieth/View";
import { pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { AxisWheel } from "../AxisWheel";
import { FnKey } from "./AxisLab";

const PARTS = [2, 3, 4, 6];
const HE = ["שניים", "שלושה", "ארבעה", "שישה"];

/** Cut the octave into equal parts and see which functions the cuts land on. */
export function DivideLab() {
  const [k, setK] = useState(1);
  const [down, setDown] = useState(false);
  const [home, setHome] = useState(0);
  const player = usePlayer();
  const step = 12 / PARTS[k];
  const roots = useMemo(() => Array.from({ length: PARTS[k] + 1 }, (_, i) => (home + (down ? 12 * step - i * step : i * step)) % 12), [k, down, home, step]);
  const music = useMemo(() => ({ ...walkAlong(roots, ["M"]), words: roots.map((r) => fnOf(r, home)) }), [roots, home]);
  const met = FNS.filter((f) => roots.some((r) => fnOf(r, home) === f));
  return (
    <Widget title="לחלק את האוקטבה">
      <Levels name="לכמה חלקים" labels={HE} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <Levels name="לאן הולכים" labels={["למעלה", "למטה"]} at={down ? 1 : 0} onPick={(i) => { player.stop(); setDown(i === 1); }} />
      <div className="tc-duo">
        <div>
          <AxisWheel tonic={home} show={FNS} only={roots} path={roots} at={player.index === null ? null : roots[player.index]} onPick={(pc) => { player.stop(); setHome(pc); }} label={`חלוקה ל${HE[k]}: ${roots.map(pcHe).join(", ")}`} />
          <FnKey />
        </div>
        <MusicView music={music} player={player} label={`השורשים: ${roots.map(pcHe).join(", ")}`} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*צעדים של ${SEMI_HE[step]}: ${roots.map(pcHe).join(", ")}.* ${met.length === 1 ? `כולם ${FN_HE.T}. זו חלוקה שמחליפה צבע ולא תפקיד.` : `הסדר הוא ${roots.map((r) => fnOf(r, home)).join(" ")}. ${down === (step === 4) ? "הדומיננטה באה ממש לפני הטוניקה, ולכן הסיום חזק." : "הסובדומיננטה באה ממש לפני הטוניקה, ולכן הסיום רך."}`}`} />
      </p>
    </Widget>
  );
}
