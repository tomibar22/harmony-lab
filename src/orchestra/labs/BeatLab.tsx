import { useState } from "react";
import { Widget } from "../../components/ui";
import { Tabs } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { inst } from "../engine/instruments";
import { useOrchestra } from "../engine/sound";
import type { Hit } from "../engine/score";

const ROWS = ["cym", "tri", "tamb", "cast", "wood", "snare", "tom", "bd"];
const grid = (rows: Partial<Record<string, string>>) => Object.fromEntries(ROWS.map((r) => [r, (rows[r] ?? "................").split("").map((c) => c === "x")]));
const STYLES: { he: string; bpm: number; says: string; rows: Partial<Record<string, string>> }[] = [
  { he: "מרש", bpm: 112, says: "תוף סנר בקצב של צעידה, תוף גדול על הפעמות, ומצלתיים יחד איתו. *השילוב של תוף גדול ומצלתיים* מגיע מהתזמורות הצבאיות של הצבא העות׳מאני, וכך נכנס לתזמורת של מוצרט ובטהובן.", rows: { snare: "x.xxx.x.x.xxx.x.", bd: "x...x...x...x...", cym: "x.......x......." } },
  { he: "ספרד", bpm: 120, says: "קסטנייטות וטמבורין: *צבע של מקום*. כמה מכות קטנות מספיקות כדי להעביר את המוזיקה לארץ אחרת.", rows: { cast: "x.xxx.x.x.xxx.x.", tamb: "x...x.x.x...x.x.", bd: "x.......x......." } },
  { he: "נצנוץ", bpm: 96, says: "משולש ומצלה, מעט ובשקט. *מכה אחת של משולש בזמן הנכון* נשמעת דרך כל התזמורת, כמו נקודת אור.", rows: { tri: "x.......x.......", tamb: "....x.......x...", cym: "x..............." } },
  { he: "שקט", bpm: 96, says: "דף ריק. הקישו על המשבצות ובנו דפוס משלכם.", rows: {} },
];

/** Eight instruments without pitch, sixteen steps, and a few patterns to start from. */
export function BeatLab() {
  const [at, setAt] = useState(0);
  const [cells, setCells] = useState(() => grid(STYLES[0].rows));
  const player = useOrchestra();
  const style = STYLES[at];
  const pick = (k: number) => { setAt(k); setCells(grid(STYLES[k].rows)); player.stop(); };
  const hits = (): Hit[] => ROWS.flatMap((r) => cells[r].flatMap((on, s): Hit[] => (on ? [{ part: 0, inst: r, midi: [60], time: s * 0.5, dur: 0.5, dyn: s % 4 === 0 ? 5 : 4, art: "arco", start: s * 0.5 }] : [])));
  return (
    <Widget title="כלי הקשה בלי גובה">
      <Tabs labels={STYLES.map((s) => s.he)} at={at} onPick={pick} />
      <div className="or-beat" dir="ltr" role="grid" aria-label="רשת של כלי הקשה">
        {ROWS.map((r) => (
          <div key={r} className="or-beat-row">
            <span>{inst(r).he}</span>
            {cells[r].map((on, s) => (
              <button key={s} className={(on ? "on" : "") + (s % 4 === 0 ? " beat" : "")} aria-pressed={on} aria-label={`${inst(r).he} ${s + 1}`}
                onClick={() => setCells((c) => ({ ...c, [r]: c[r].map((x, j) => (j === s ? !x : x)) }))} />
            ))}
          </div>
        ))}
      </div>
      <div className="wb-actions">
        <button className={`play-btn${player.playing ? " playing" : ""}`} onClick={() => (player.playing ? player.stop() : void player.play(hits(), style.bpm))}>{player.playing ? "עצרו" : "השמיעו"}</button>
      </div>
      <p className="cp-note"><Rich text={style.says} /></p>
    </Widget>
  );
}
