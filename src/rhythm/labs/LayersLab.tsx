import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { LoopButton, Tempo } from "../BeatView";
import type { Beat, Role } from "../engine/line";
import { useLoop } from "../engine/loop";
import { Pulses } from "./Pulses";

const DIV = [{ he: "לשתיים", n: 2, name: "פשוט" }, { he: "לשלוש", n: 3, name: "מורכב" }];
const GROUP = [{ he: "2", n: 2, name: "זוגי" }, { he: "3", n: 3, name: "משולש" }, { he: "4", n: 4, name: "מרובע" }];
const LAYERS: { he: string; role: Role }[] = [{ he: "חלוקה", role: "play" }, { he: "פעמה", role: "time" }, { he: "תיבה", role: "pulse" }];
const signature = (d: number, g: number) => (d === 2 ? `${g}/4` : `${3 * g}/8`);
const FAMILIAR: Record<string, string> = { "2/4": "מארש, פולקה.", "3/4": "ואלס, מינואט.", "4/4": "רוב השירים שאתם מכירים.", "6/8": "שיר ערש, טרנטלה.", "9/8": "״ישו, שמחת אדם״ של באך.", "12/8": "בלוז איטי, סיציליאנה." };

/** Three layers of pulse: change one, and the meter has another name. */
export function LayersLab() {
  const [d, setD] = useState(0);
  const [g, setG] = useState(1);
  const [off, setOff] = useState<Role[]>([]);
  const [bpm, setBpm] = useState(92);
  const [div, group] = [DIV[d].n, GROUP[g].n];
  const beat = useMemo((): Beat => {
    const each = (f: (i: number) => string) => Array.from({ length: 12 }, (_, i) => f(i)).join(" ");
    return { play: each(() => "x".repeat(div)), time: each(() => "X"), pulse: each((i) => (i % group ? "." : "x")), bar: group, bpm };
  }, [div, group, bpm]);
  const loop = useLoop({ beat, roles: LAYERS.map((l) => l.role).filter((r) => !off.includes(r)) });
  const sig = signature(div, group);
  return (
    <Widget title="שלוש שכבות של זמן">
      <Levels name="איך מתחלקת הפעמה" labels={DIV.map((x) => `פעמה מתחלקת ${x.he}`)} at={d} onPick={setD} />
      <Levels name="כמה פעמות בתיבה" labels={GROUP.map((x) => `${x.he} פעמות`)} at={g} onPick={setG} />
      <Pulses rows={[{ he: "חלוקה", every: 1 / div, off: off.includes("play") }, { he: "פעמה", every: 1, off: off.includes("time") }, { he: "תיבה", every: group, off: off.includes("pulse") }]} total={12} at={loop.at} numbers={Array.from({ length: 12 }, (_, i) => String((i % group) + 1))} />
      <div className="wb-actions">
        <LoopButton loop={loop} />
        <Tempo bpm={bpm} onBpm={setBpm} />
      </div>
      <div className="rh-toggles" role="group" aria-label="מה נשמע">
        <span>מה שומעים:</span>
        {LAYERS.map((l) => (
          <button key={l.role} className={`wb-chip${off.includes(l.role) ? "" : " sel"}`} aria-pressed={!off.includes(l.role)} onClick={() => setOff((o) => (o.includes(l.role) ? o.filter((x) => x !== l.role) : [...o, l.role]))}>{l.he}</button>
        ))}
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={off.length === 0 ? `*${sig}: משקל ${DIV[d].name} ו${GROUP[g].name}.* ${FAMILIAR[sig]}` : off.includes("pulse") && off.length === 1 ? "*בלי שכבת התיבה* נשארת פעמה שמתחלקת, אבל אין ״אחת״. נסו לספור עליה פעם שלוש ופעם ארבע." : off.includes("play") && off.length === 1 ? `*בלי החלוקה* אי אפשר לדעת אם זה ${signature(2, group)} או ${signature(3, group)}.` : "*שכבה אחת היא רק פעימה.* כדי לתת שם למשקל צריך את שלושתן."} />
      </p>
    </Widget>
  );
}
