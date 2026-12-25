import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { mod12 } from "../../twentieth/engine/sonority";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { note } from "../../workbook/notes";
import { midiOf, nameHeOf } from "../../workbook/pitch";
import { pile, riseAndRest } from "../engine/cells";
import { describe } from "../engine/describe";

const READY: { label: string; steps: number[] }[] = [
  { label: "4+3+4", steps: [4, 3, 4] },
  { label: "3+4+4", steps: [3, 4, 4] },
  { label: "3+4+3", steps: [3, 4, 3] },
  { label: "המגדל המלא", steps: [4, 3, 4, 3, 4, 3] },
];
const MOST = 6;
const HOW_MANY = ["", "", "שתי", "שלוש", "ארבע", "חמש"];

/** Thirds, large and small, laid one on the other from D. */
export function TowerLab() {
  const [steps, setSteps] = useState([4, 3, 4]);
  const player = usePlayer();
  const notes = useMemo(() => pile(note("D4"), steps), [steps]);
  const music = useMemo(() => riseAndRest(notes, 100), [notes]);
  const change = (next: number[]) => { player.stop(); setSteps(next); };
  const pcs = notes.map((p) => mod12(midiOf(p)));
  // a note that was already there an octave lower
  const again = pcs.length !== new Set(pcs).size;
  const fifths = steps.slice(1).filter((s, i) => s + steps[i] === 7).length;
  const said = describe(notes);
  return (
    <Widget title="מגדל של טרצות">
      <div className="tc-steps" dir="rtl">
        <button className="wb-chip" disabled={steps.length >= MOST} onClick={() => change([...steps, 4])}>+4, גדולה</button>
        <button className="wb-chip" disabled={steps.length >= MOST} onClick={() => change([...steps, 3])}>+3, קטנה</button>
        <span className="tc-steps-more">
          <button className="wb-chip" disabled={steps.length < 2} onClick={() => change(steps.slice(0, -1))}>להסיר</button>
        </span>
      </div>
      <MusicView music={music} player={player} label={`מגדל של טרצות מרה: ${steps.join(", ")}`} />
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${notes.map(nameHeOf).join(", ")}.* ${said ? `${said}. ` : ""}${again ? "אחד הצלילים כבר היה, והמגדל התחיל לחזור על עצמו." : fifths === 0 ? "אין כאן אף קווינטה זכה, ולכן הוא לא נשען על כלום." : fifths === 1 ? "קווינטה זכה אחת מחזיקה אותו." : `${HOW_MANY[fifths]} קווינטות זכות שזורות בו, ולכן הוא יציב ורחב.`}`} />
      </p>
      <div className="wb-chips compact tc-acts" role="group" aria-label="מגדלים מוכנים">
        {READY.map((r) => <button key={r.label} className={"wb-chip" + (steps.join() === r.steps.join() ? " sel" : "")} aria-pressed={steps.join() === r.steps.join()} onClick={() => change(r.steps)}>{r.label}</button>)}
      </div>
    </Widget>
  );
}
