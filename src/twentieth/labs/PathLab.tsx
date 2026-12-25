import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { MusicView } from "../View";
import { Wheel, pcHe } from "../Wheel";
import { Q, walkAlong } from "../engine/chords";
import { Cycle, cycleOf } from "../engine/sonority";

type Stop = { root: number; q: Q };
const START: Stop[] = [{ root: 9, q: "m" }, { root: 2, q: "m" }, { root: 5, q: "M" }, { root: 0, q: "M" }];
const MOST = 8;
const COUNT: Record<Cycle, [string, string]> = { fifths: ["קווינטה אחת", "קווינטות"], thirds: ["טרצה אחת", "טרצות"], seconds: ["סקונדה אחת", "סקונדות"], tritone: ["טריטון אחד", "טריטונים"], none: ["חזרה אחת", "חזרות"] };
const FEEL: Record<Cycle, string> = {
  fifths: "הקווינטות מושכות קדימה. הכיוון ברור גם בלי מנגינה.",
  thirds: "הטרצות רכות. הצבע משתנה, והדחיפה קטנה.",
  seconds: "הסקונדות מחליקות. הקולות החיצוניים יצטרכו לומר לאן הולכים.",
  tritone: "הטריטונים מבלבלים את הכיוון. כל מקום יכול להיות הבא.",
  none: "השורש עומד במקום.",
};

/** A road of roots, picked one after the other on the wheel, that can be walked back. */
export function PathLab() {
  const [road, setRoad] = useState<Stop[]>(START);
  const [q, setQ] = useState<Q>("M");
  const player = usePlayer();
  const roots = road.map((s) => s.root);
  const music = useMemo(() => walkAlong(road.map((s) => s.root), road.map((s) => s.q)), [road]);
  const change = (next: Stop[]) => { player.stop(); setRoad(next); };
  const steps = roots.slice(1).map((r, i) => cycleOf(roots[i], r));
  const tally = (["fifths", "thirds", "seconds", "tritone", "none"] as Cycle[]).map((c) => [c, steps.filter((x) => x === c).length] as const).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
  const text = tally.map(([c, n]) => (n === 1 ? COUNT[c][0] : `${n} ${COUNT[c][1]}`)).join(", ");
  return (
    <Widget title="דרך של שורשים">
      <Levels name="האקורד הבא" labels={["מז'ורי", "מינורי"]} at={q === "M" ? 0 : 1} onPick={(i) => setQ(i ? "m" : "M")} />
      <div className="tc-duo">
        <Wheel path={roots} at={player.index === null ? null : roots[player.index]} onPick={(root) => road.length < MOST && change([...road, { root, q }])} label="גלגל השורשים, לפי קווינטות. כל הקשה מוסיפה אקורד לדרך" />
        <MusicView music={music} player={player} about label={`הדרך: ${roots.map(pcHe).join(", ")}`} />
      </div>
      <div className="wb-chips compact tc-acts" role="group" aria-label="מה לעשות עם הדרך">
        <button className="wb-chip" disabled={road.length < 2} onClick={() => change([...road].reverse())}>מהסוף להתחלה</button>
        <button className="wb-chip" disabled={road.length < 3} onClick={() => change(road.filter((_, i) => i !== road.length - 2))}>להשמיט את שלפני האחרון</button>
        <button className="wb-chip" disabled={road.length < 2} onClick={() => change(road.slice(0, 1))}>להתחיל מחדש</button>
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={road.length < 2 ? "הקישו על צליל בגלגל כדי להוסיף אקורד." : `*${text}.* ${tally[1]?.[1] === tally[0][1] ? "כאן אין צעד אחד ששולט, והדרך מתחלפת כל הזמן." : FEEL[tally[0][0]]}${road.length === MOST ? " זה האורך המרבי." : ""}`} />
      </p>
    </Widget>
  );
}
