import { useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { note } from "../../workbook/notes";
import { midiOf, nameHeOf } from "../../workbook/pitch";

/** The nearest keys of the piano to the first sixteen partials of a low C. */
const KEYS = ["C2", "C3", "G3", "C4", "E4", "G4", "Bb4", "C5", "D5", "E5", "F#5", "G5", "A5", "Bb5", "B5", "C6"].map(note);
const LOW = midiOf(KEYS[0]);
const pure = (n: number) => LOW + 12 * Math.log2(n);
const cents = (n: number) => Math.round((pure(n) - midiOf(KEYS[n - 1])) * 100);

const TELL: Record<number, string> = {
  1: "זה הצליל שניגנו. כל השאר כבר נשמעים בתוכו, בשקט.",
  2: "אוקטבה. המיתר רוטט גם בשני חצאים.",
  3: "הצליל החדש הראשון: קווינטה מעל האוקטבה.",
  5: "הטרצה הגדולה. מכאן בא המז'ור.",
  7: "הספטימה הקטנה.",
  9: "הסקונדה הגדולה, אוקטבה גבוה יותר.",
  11: "כאן נולדת הקוורטה המוגדלת של הסולם האקוסטי. בטבע הצליל נמצא בערך באמצע, בין פה לפה♯.",
  13: "גם זה צליל של בין לבין, קצת יותר קרוב ללה♭ מאשר ללה. ברטוק בוחר בלה.",
  15: "צליל מוביל, גבוה ורחוק. לסולם האקוסטי הוא כבר לא נכנס.",
};
const tell = (n: number) => {
  let odd = n;
  while (odd % 2 === 0) odd /= 2;
  if (TELL[n]) return TELL[n];
  return `אותו צליל כמו מספר ${n / 2}, אוקטבה מעליו.`;
};
const off = (n: number) => {
  const c = cents(n);
  return Math.abs(c) < 3 ? "הפסנתר מנגן אותו כמעט בדיוק." : `בפסנתר הוא ${c < 0 ? "גבוה" : "נמוך"} ב־${Math.abs(c)} מאיות של חצי טון.`;
};
const CLIMB = [6, 13, 16];

/** The sixteen partials of one low note, in nature's tuning or in the piano's. */
export function OvertoneLab() {
  const [n, setN] = useState(7);
  const [tuned, setTuned] = useState(0);
  const player = usePlayer();
  const midi = (k: number) => (tuned === 0 ? pure(k) : midiOf(KEYS[k - 1]));
  const pick = (k: number) => {
    setN(k);
    // the string first, and then the partial on its own
    void player.play([{ midi: LOW, time: 0, dur: 4, idx: 0, vel: 0.5 }, { midi: midi(k), time: 0.75, dur: 3.25, idx: k - 1 }], 120);
  };
  const climb = (to: number) =>
    void player.play(Array.from({ length: to }, (_, i) => ({ midi: midi(i + 1), time: i * 0.75, dur: (to - i) * 0.75 + 3, idx: i, vel: 0.55 })), 120);
  return (
    <Widget title="מה יש בתוך דו אחד">
      <Levels name="הכוונון" labels={["כמו בטבע", "כמו בפסנתר"]} at={tuned} onPick={(i) => { player.stop(); setTuned(i); }} />
      <div className="bb-partials" role="group" aria-label="הצלילים העיליים, מהנמוך לגבוה">
        {KEYS.map((p, i) => (
          <button key={i} className={[i > 6 && i < 14 ? "in" : "", player.index === i ? "on" : ""].join(" ")} aria-label={`צליל ${i + 1}, ${nameHeOf(p)}`} aria-pressed={n === i + 1} onClick={() => pick(i + 1)}>
            <b>{i + 1}</b>
            <small>{nameHeOf(p)}</small>
          </button>
        ))}
      </div>
      <div className="wb-chips compact tc-acts" role="group" aria-label="לעלות בסולם העיליים">
        {CLIMB.map((k) => <button key={k} className="wb-chip" onClick={() => climb(k)}>לעלות עד {k}</button>)}
        <button className="wb-chip" disabled={!player.playing} onClick={player.stop}>עצירה</button>
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*${n}: ${nameHeOf(KEYS[n - 1])}.* ${tell(n)} ${n > 1 ? off(n) : ""}`} /></p>
      <p className="cp-note">הצלילים 8 עד 14, במסגרת הירוקה, הם הסולם האקוסטי.</p>
    </Widget>
  );
}
