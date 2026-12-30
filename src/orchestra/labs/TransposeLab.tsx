import { useState } from "react";
import { Widget } from "../../components/ui";
import { Rich } from "../../workbook/Rich";
import { midiOf } from "../../workbook/pitch";
import { note, noteText } from "../../workbook/notes";
import { inst, partName } from "../engine/instruments";
import { sounding, written } from "../engine/score";
import { tap } from "../engine/sound";

const IDS = ["cl", "eh", "hn", "tpt", "asax", "bcl", "picc", "cb"];
const SOUNDS = ["C4", "D4", "E4", "F4", "G4", "A4", "Bb4", "C5", "D5", "E5", "F5", "G5"];
const pretty = (t: string) => t.replace("#", "♯").replace(/^([A-G])b/, "$1♭");

/** A machine: one sounding note in, what each instrument reads out. */
export function TransposeLab() {
  const [id, setId] = useState("cl");
  const [s, setS] = useState("C5");
  const i = inst(id);
  const w = noteText(written(i, note(s)));
  const back = noteText(sounding(i, note(w)));
  return (
    <Widget title="מכונת ההעתקה">
      <div className="or-chips">
        {IDS.map((x) => <button key={x} className={"or-chip" + (x === id ? " on" : "")} onClick={() => setId(x)}>{partName(inst(x))}</button>)}
      </div>
      <div className="or-chips" dir="ltr">
        {SOUNDS.map((x) => <button key={x} className={"or-chip" + (x === s ? " on" : "")} onClick={() => { setS(x); void tap(id, midiOf(note(x)), { secs: 0.9 }); }}>{pretty(x)}</button>)}
      </div>
      <div className="or-machine" dir="ltr">
        <span><small>נשמע</small><b>{pretty(s)}</b></span>
        <span className="arrow">→</span>
        <span><small>כתוב</small><b>{pretty(w)}</b></span>
      </div>
      <p className="or-span"><Rich text={i.writes ? `ל${partName(i)} כותבים ${i.writes[1] > 0 ? "גבוה" : "נמוך"} ממה שנשמע. ובחזרה: מה שכתוב *${pretty(w)}* נשמע *${pretty(back)}*.` : "הכלי הזה כותב מה שנשמע."} /></p>
    </Widget>
  );
}
