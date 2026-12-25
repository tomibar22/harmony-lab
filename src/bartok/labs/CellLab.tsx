import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { CELLS } from "../../twentieth/engine/greek";
import { SEMI_HE, semiHe } from "../../twentieth/engine/sonority";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { note } from "../../workbook/notes";
import { nameHeOf } from "../../workbook/pitch";
import { pile, riseAndRest } from "../engine/cells";

const BRICKS = [2, 3, 5, 8];
const READY: { label: string; steps: number[] }[] = [
  { label: "3+5+3", steps: [3, 5, 3] },
  { label: "2+3+2", steps: [2, 3, 2] },
  { label: "5+8", steps: [5, 8] },
  { label: "8+5+3", steps: [8, 5, 3] },
];
const MOST = 5;
const TOP = 26;

/** Lay bricks of 2, 3, 5 and 8 semitones one over the other and hear the pile. */
export function CellLab() {
  const [steps, setSteps] = useState([3, 5]);
  const player = usePlayer();
  const notes = useMemo(() => pile(note("D4"), steps), [steps]);
  const music = useMemo(() => riseAndRest(notes), [notes]);
  const total = steps.reduce((a, b) => a + b, 0);
  const change = (next: number[]) => { player.stop(); setSteps(next); };
  const same = steps.length > 2 && steps.join() === [...steps].reverse().join();
  return (
    <Widget title="לבנות מלבנים של 2, 3, 5 ו־8">
      <div className="tc-steps" dir="rtl">
        {BRICKS.map((b) => (
          <button key={b} className="wb-chip" disabled={steps.length >= MOST || total + b > TOP} onClick={() => change([...steps, b])} aria-label={`להוסיף ${SEMI_HE[b]} למעלה`}>+{b}</button>
        ))}
        <span className="tc-steps-more">
          <button className="wb-chip" disabled={steps.length < 2} onClick={() => change(steps.slice(0, -1))}>להסיר</button>
          <button className="wb-chip" disabled={steps.length < 2} onClick={() => change([...steps].reverse())}>להפוך סדר</button>
        </span>
      </div>
      <MusicView music={music} player={player} label={`ערימה של ${steps.join(", ")} חצאי טונים מעל רה`} />
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${steps.join("+")} = ${total}.* מרה עד ${nameHeOf(notes[notes.length - 1])}${total <= 14 ? ` יש ${semiHe(total)}` : ""}. ${CELLS.includes(total) ? "גם הסכום שייך לסדרה." : "הסכום לא שייך לסדרה, והלבנים כן."}${same ? " הערימה סימטרית: אותם מרווחים מלמעלה ומלמטה." : ""}`} />
      </p>
      <div className="wb-chips compact tc-acts" role="group" aria-label="ערימות מוכנות">
        {READY.map((r) => <button key={r.label} className={"wb-chip" + (steps.join("+") === r.label ? " sel" : "")} aria-pressed={steps.join("+") === r.label} onClick={() => change(r.steps)}>{r.label}</button>)}
      </div>
    </Widget>
  );
}
