import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { LoopButton, Tempo } from "../BeatView";
import { Grid } from "../Grid";
import type { Beat } from "../engine/line";
import { STEPS } from "../engine/layers";
import { useLoop } from "../engine/loop";

const PLANS = [
  { he: "להדק", at: [0, 1, 2, 3] },
  { he: "לשחרר", at: [4, 3, 1, 0] },
  { he: "גל", at: [0, 2, 3, 0] },
  { he: "הפתעה", at: [0, 0, 0, 4] },
];
/** Four bars, a clash for each, and the shape that they draw together. */
export function TightenLab() {
  const [bars, setBars] = useState(PLANS[0].at);
  const [bpm, setBpm] = useState(84);
  const beat = useMemo((): Beat => ({ play: bars.map((i) => STEPS[i].line).join(" | "), bpm }), [bars, bpm]);
  const loop = useLoop({ beat });
  const pull = bars.map((i) => STEPS[i].pull);
  const now = loop.at === null ? null : Math.floor(loop.at / 4);
  const [W, H] = [400, 84];
  const y = (v: number) => H - 12 - (v / 4) * (H - 26);
  const x = (i: number) => (i + 0.5) * (W / 4);
  const end = pull[3] === 0;
  const up = pull.slice(1).every((v, i) => v >= pull[i]);
  return (
    <Widget title="ארבע תיבות, קו אחד של מתח">
      <Levels name="מהלך" labels={PLANS.map((p) => p.he)} at={PLANS.findIndex((p) => p.at.join() === bars.join())} onPick={(i) => setBars(PLANS[i].at)} />
      <svg className="rh-pull" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`המתח בכל תיבה, מאפס עד ארבע: ${pull.join(", ")}`}>
        <polyline points={pull.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
        {pull.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={now === i ? 9 : 6} className={now === i ? "on" : ""} />)}
      </svg>
      <div className="rh-steps">
        {bars.map((b, i) => (
          <button key={i} className={`wb-chip${now === i ? " sel" : ""}`} onClick={() => setBars((old) => old.map((o, j) => (j === i ? (o + 1) % STEPS.length : o)))} aria-label={`תיבה ${i + 1}: ${STEPS[b].he}. לחצו כדי להחליף`}>{STEPS[b].he}</button>
        ))}
      </div>
      <Grid beat={beat} at={loop.at} />
      <div className="wb-actions"><LoopButton loop={loop} /><Tempo bpm={bpm} onBpm={setBpm} /></div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`${up && !end ? "*המתח רק עולה,* והאוזן מחכה לפתרון." : end && pull.some((v) => v) ? "*המתח נפתר.* התיבה האחרונה חוזרת לרגל." : end ? "*אין מתח בכלל.* יציב, וקצת משעמם." : "*המתח נשאר פתוח.*"} ${pull.some((v) => v) ? `השיא בתיבה ${pull.indexOf(Math.max(...pull)) + 1}: ${STEPS[bars[pull.indexOf(Math.max(...pull))]].say}.` : ""}`} />
      </p>
    </Widget>
  );
}
