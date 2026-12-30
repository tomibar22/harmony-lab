import { useState } from "react";
import { Widget } from "../../components/ui";
import { Rich } from "../../workbook/Rich";
import { tap, useOrchestra } from "../engine/sound";
import type { Hit } from "../engine/score";
import { midiName } from "../InstrumentCard";

/** Four drums, largest first: the size in inches, and the notes its pedal reaches. */
const DRUMS = [
  { size: 32, lo: 38, hi: 45 },
  { size: 29, lo: 41, hi: 48 },
  { size: 26, lo: 46, hi: 53 },
  { size: 23, lo: 50, hi: 57 },
];

/** Tune four timpani with their pedals, strike them, roll them. */
export function TimpaniLab() {
  const [tuned, setTuned] = useState([38, 45, 50, 53]);
  const player = useOrchestra();
  const move = (k: number, by: number) => setTuned((t) => t.map((m, j) => (j === k ? Math.max(DRUMS[j].lo, Math.min(DRUMS[j].hi, m + by)) : m)));
  const roll = (k: number) => void player.play([{ part: 0, inst: "timp", midi: [tuned[k]], time: 0, dur: 3, dyn: 3, dynTo: 6, art: "trem", start: 0 } as Hit], 60);
  // a short pattern over the four drums, low to high and back
  const pattern = (): Hit[] => [0, 3, 2, 3, 0, 3, 2, 1, 0].map((d, k): Hit => ({ part: 0, inst: "timp", midi: [tuned[d]], time: k * 0.5, dur: k === 8 ? 2 : 0.5, dyn: k === 8 ? 6 : 4, art: "arco", start: k * 0.5 }));
  return (
    <Widget title="ארבעה טימפני">
      <div className="or-timps" dir="ltr">
        {DRUMS.map((d, k) => (
          <div key={k} className="or-timp">
            <button className="or-drum" style={{ width: `${3 + d.size / 8}rem`, height: `${3 + d.size / 8}rem` }} onClick={() => void tap("timp", tuned[k], { secs: 2 })} aria-label={`תוף ${d.size} אינץ׳, ${midiName(tuned[k])}`}>
              <b>{midiName(tuned[k])}</b>
              <small>{d.size}״</small>
            </button>
            <div className="or-pedal-row">
              <button onClick={() => move(k, -1)} aria-label="להוריד">−</button>
              <button onClick={() => move(k, 1)} aria-label="להעלות">+</button>
            </div>
            <button className="play-opt" onClick={() => roll(k)}>רעם</button>
            <small className="or-timp-range">{midiName(d.lo)}–{midiName(d.hi)}</small>
          </div>
        ))}
      </div>
      <div className="wb-actions">
        <button className={`play-btn${player.playing ? " playing" : ""}`} onClick={() => (player.playing ? player.stop() : void player.play(pattern(), 108))}>{player.playing ? "עצרו" : "משפט קצר"}</button>
        <button className="play-opt" onClick={() => setTuned([38, 45, 50, 53])}>טוניקה ודומיננטה ברה</button>
        <button className="play-opt" onClick={() => setTuned([41, 48, 48, 53])}>טוניקה ודומיננטה בפה</button>
      </div>
      <p className="cp-note"><Rich text="הקישו על תוף כדי להכות בו, ועל + או − כדי ללחוץ על הדוושה ולשנות את הגובה. כל תוף מגיע רק לטווח קטן, בערך קווינטה. *רעם* הוא טרמולו: מכות מהירות שנשמעות כצליל אחד שמתחזק." /></p>
    </Widget>
  );
}
