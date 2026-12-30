import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Rich } from "../../workbook/Rich";
import { inst } from "../engine/instruments";
import { moveOctave } from "../engine/arrange";
import { loudness, sum } from "../engine/balance";
import type { OrchScore } from "../engine/score";
import { ScoreView } from "../ScoreView";
import { ODE, ODE_HE } from "../tunes";

const TUNE = ODE.s.split("|").slice(0, 4).join("|");
/** Every instrument with the octave in which it plays this melody best, top down. */
const ALL: { id: string; oct: number }[] = [
  { id: "picc", oct: 1 }, { id: "fl", oct: 0 }, { id: "ob", oct: 0 }, { id: "cl", oct: 0 }, { id: "tpt", oct: 0 },
  { id: "vn", oct: 0 }, { id: "hn", oct: -1 }, { id: "va", oct: -1 }, { id: "bn", oct: -1 }, { id: "vc", oct: -2 },
  { id: "tbn", oct: -2 }, { id: "tba", oct: -3 }, { id: "cb", oct: -3 },
];
const START = ["vn"];

/** One melody, and instrument after instrument joins it, each in its own octave. */
export function TuttiLab() {
  const [on, setOn] = useState<string[]>(START);
  const score = useMemo((): OrchScore => ({
    meter: [4, 4], bpm: 92, sig: 2,
    parts: ALL.filter((x) => on.includes(x.id)).map((x) => ({ inst: x.id, s: `f ${moveOctave(TUNE, x.oct)}` })),
  }), [on]);
  const chosen = ALL.filter((x) => on.includes(x.id));
  const weight = chosen.length ? sum(chosen.map((x) => loudness(x.id, 78 + 12 * x.oct, 5))) : -Infinity;
  const octaves = new Set(chosen.map((x) => x.oct)).size;
  const fams = new Set(chosen.map((x) => inst(x.id).family)).size;
  return (
    <Widget title="מוסיפים כלים">
      <div className="or-chips">
        {ALL.map((x) => (
          <button key={x.id} className={"or-chip" + (on.includes(x.id) ? " on" : "")} onClick={() => setOn((o) => (o.includes(x.id) ? (o.length > 1 ? o.filter((y) => y !== x.id) : o) : [...o, x.id]))}>
            {inst(x.id).he}{x.oct ? <small dir="ltr"> {x.oct > 0 ? `+${x.oct}` : x.oct}</small> : null}
          </button>
        ))}
      </div>
      <p className="or-span" aria-live="polite">
        <Rich text={`${chosen.length === 1 ? "כלי אחד" : `*${chosen.length}* כלים`}, ${octaves === 1 ? "באוקטבה אחת" : `ב־*${octaves}* אוקטבות`}, ${fams === 1 ? "ממשפחה אחת" : `מ־${fams} משפחות`}. משקל משוער: *${Math.round(weight + 10)}* (כינורות לבד: 10).`} />
      </p>
      <ScoreView key={on.join()} score={score} caption={ODE_HE} />
      <p className="cp-note"><Rich text="הוסיפו כלים אחד אחד, והקשיבו: איך הצבע משתנה, ומתי זה נעשה *מסה*. המספר מתחת לכלים הוא האוקטבה שבה הכלי מנגן, ביחס למנגינה המקורית." /></p>
    </Widget>
  );
}
