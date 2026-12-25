import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { midiOf } from "../../workbook/pitch";
import { MusicView, Xray } from "../View";
import { invert, spread, stackOn } from "../engine/chords";
import { describe } from "../engine/describe";
import { chordMusic } from "../engine/music";
import { SEMI_HE, mod12 } from "../engine/sonority";

const FORM = { thirds: { sizes: [4, 3], letters: 2 }, fourths: { sizes: [5, 6], letters: 3 }, seconds: { sizes: [2, 1], letters: 1 } } as const;
const NTH = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי"];

/** A chord piled up of one sort of interval: choose the size of every step, turn it over, open it up. */
export function StackLab({ title, of, start, max = 4, root = "C4", tell }: { title: string; of: keyof typeof FORM; start: number[]; /** most steps */ max?: number; root?: string; /** a sentence about the pile as it stands */ tell?: (steps: number[], inversion: number, open: boolean) => string }) {
  const { sizes, letters } = FORM[of];
  const [steps, setSteps] = useState(start);
  const [inv, setInv] = useState(0);
  const [open, setOpen] = useState(0);
  const base = useMemo(() => stackOn(note(root), steps, letters), [root, steps, letters]);
  const notes = useMemo(() => (open ? spread(invert(base, inv)) : invert(base, inv)).sort((a, b) => midiOf(a) - midiOf(b)), [base, inv, open]);
  const twice = new Set(base.map((p) => mod12(midiOf(p)))).size < base.length;
  const resize = (next: number[]) => { setSteps(next); setInv((i) => Math.min(i, next.length)); };
  const music = useMemo(() => chordMusic(notes), [notes]);
  return (
    <Widget title={title}>
      <div className="tc-steps" dir="rtl">
        {steps.map((s, i) => (
          <button key={i} className="wb-chip" onClick={() => resize(steps.map((x, k) => (k === i ? sizes[x === sizes[0] ? 1 : 0] : x)))} aria-label={`המרווח ה${NTH[i]}: ${SEMI_HE[s]}. הקישו להחלפה`}>
            {SEMI_HE[s]}
          </button>
        ))}
        <span className="tc-steps-more">
          <button className="wb-chip" onClick={() => resize([...steps, sizes[0]])} disabled={steps.length >= max} aria-label="להוסיף מרווח למעלה">+</button>
          <button className="wb-chip" onClick={() => resize(steps.slice(0, -1))} disabled={steps.length <= 2} aria-label="להסיר את המרווח העליון">−</button>
        </span>
      </div>
      <Levels name="מה בבס" labels={["מצב יסוד", ...base.slice(1).map((_, i) => `היפוך ${i + 1}`)]} at={inv} onPick={setInv} />
      <Levels name="פיזור" labels={["צפוף", "מפוזר"]} at={open} onPick={setOpen} />
      <div className="tc-pair" key={notes.map(noteText).join()}>
        <MusicView music={music} label={describe(notes) ?? "אקורד"} />
        <Xray notes={notes} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${describe(notes)}.*${twice ? " אחד הצלילים חוזר, ולכן הערימה לא באמת גדלה." : ""} ${tell?.(steps, inv, !!open) ?? ""}`} />
      </p>
    </Widget>
  );
}
