import { useState } from "react";
import { Widget } from "../../components/ui";
import { Tabs } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { tap } from "../engine/sound";
import { midiName } from "../InstrumentCard";

/** Semitones above the fundamental for each partial: 1 is the fundamental itself. */
const PARTIAL = [0, 0, 12, 19, 24, 28, 31, 34, 36];

const PIPES = [
  { he: "צינור פתוח: חליל", inst: "fl", base: 60, all: true, says: "צינור פתוח בשני הקצוות, כמו החליל (וכמו צינור חרוטי, כמו האבוב והבסון): כל העליונים נשמעים. נשיפה חזקה יותר קופצת *אוקטבה*." },
  { he: "צינור סגור: קלרינט", inst: "cl", base: 50, all: false, says: "צינור גלילי שסגור בקצה אחד, כמו הקלרינט: רק העליונים *האי־זוגיים* נשמעים. נשיפה חזקה יותר קופצת *דואודצימה*, אוקטבה וקווינטה." },
];

/** Overblowing, heard: the same fingering, more and more air, and what each pipe gives. */
export function PipeLab() {
  const [at, setAt] = useState(0);
  const [on, setOn] = useState<number | null>(null);
  const p = PIPES[at];
  const partials = [1, 2, 3, 4, 5, 6, 7].filter((n) => p.all || n % 2 === 1);
  return (
    <Widget title="לנשוף חזק יותר">
      <Tabs labels={PIPES.map((x) => x.he)} at={at} onPick={(k) => { setAt(k); setOn(null); }} />
      <div className="or-chips" dir="ltr">
        {[1, 2, 3, 4, 5, 6, 7].map((n) => {
          const ok = partials.includes(n);
          const m = p.base + PARTIAL[n];
          return (
            <button key={n} className={"or-chip" + (on === n ? " on" : "") + (ok ? "" : " or-off")} disabled={!ok || m > 98}
              onClick={() => { setOn(n); void tap(p.inst, m, { secs: 1.2 }); }}>
              {n}: {midiName(m)}
            </button>
          );
        })}
      </div>
      <p className="or-span"><Rich text={p.says} /></p>
      <p className="cp-note"><Rich text={on === null ? "הקישו על מספר כדי לשמוע את העליון הזה, באותה אצבוע." : `העליון ה־${on}: *${midiName(p.base + PARTIAL[on])}*. ${on === 1 ? "הצליל היסודי." : on === 2 ? "אוקטבה מעל." : on === 3 ? "אוקטבה וקווינטה מעל: הדואודצימה." : "גבוה יותר, וקשה יותר לשלוט בו."}`} /></p>
    </Widget>
  );
}
