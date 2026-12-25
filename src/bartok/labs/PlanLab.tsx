import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Tabs } from "../../counterpoint/Choice";
import { fnOf } from "../../twentieth/engine/axis";
import { walkAlong } from "../../twentieth/engine/chords";
import { MusicView } from "../../twentieth/View";
import { pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { AxisWheel } from "../AxisWheel";
import type { Plan } from "../engine/plans";
import { FnKey } from "./AxisLab";

/** The centres of whole works, walked on the wheel. */
export function PlanLab({ title, plans }: { title: string; plans: Plan[] }) {
  const [at, setAt] = useState(0);
  const p = plans[at];
  const player = usePlayer();
  const music = useMemo(() => ({ ...walkAlong(p.roots, p.roots.map((_, i) => (p.minor?.includes(i) ? "m" : "M"))), words: p.words, bpm: 60 }), [p]);
  const used = [...new Set(p.roots.map((r) => fnOf(r, p.tonic)))];
  return (
    <Widget title={title}>
      <Tabs labels={plans.map((x) => x.label)} at={at} onPick={(i) => { player.stop(); setAt(i); }} />
      <div className="tc-duo" key={at}>
        <div>
          <AxisWheel tonic={p.tonic} show={used} only={p.roots} path={p.roots} at={player.index === null ? null : p.roots[player.index]} label={`המרכזים על המעגל: ${p.roots.map(pcHe).join(", ")}`} />
          <FnKey />
        </div>
        <MusicView music={music} player={player} play="השמעת המרכזים" label={`המרכזים: ${p.roots.map(pcHe).join(", ")}`} />
      </div>
      <p className="cp-note"><Rich text={p.note} /></p>
    </Widget>
  );
}
