import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { CELLS } from "../../twentieth/engine/greek";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { note } from "../../workbook/notes";
import { midiOf, nameHeOf } from "../../workbook/pitch";

const NOTES = ["E4", "G4", "A4", "B4", "D5", "E5", "G5"];
/** The same line a fifth lower, spelled in the same letters. */
const DOWN: Record<string, string> = { E4: "A3", G4: "C4", A4: "D4", B4: "E4", D5: "G4", E5: "A4", G5: "C5" };
const START = ["E5", "D5", "E5", "G5", "E5", "D5", "B4", "A4"];
const MOST = 8;

/** Write a line of eight notes on five; the song goes on by itself, a fifth lower. */
export function SongLab() {
  const [notes, setNotes] = useState(START);
  const [form, setForm] = useState(0);
  const player = usePlayer();
  const music = useMemo(() => {
    if (notes.length < MOST) return { s: `q ${notes.join(" ")}`, bpm: 132 };
    const low = notes.map((n) => DOWN[n]);
    const bars = (x: string[]) => `q ${x.slice(0, 4).join(" ")} | ${x.slice(4).join(" ")}`;
    const parts = form === 0 ? [notes, low] : form === 1 ? [notes, notes, low, low] : [notes, low, low, notes];
    return { meter: [4, 4] as [number, number], s: parts.map(bars).join(" | "), bpm: 132 };
  }, [notes, form]);
  const steps = notes.slice(1).map((n, i) => Math.abs(midiOf(note(n)) - midiOf(note(notes[i]))));
  const inside = steps.filter((s) => CELLS.includes(s)).length;
  const change = (next: string[]) => { player.stop(); setNotes(next); };
  return (
    <Widget title="שיר שיורד בקווינטה">
      <div className="bb-row" role="group" aria-label="צלילי הסולם. הקשה מוסיפה צליל למשפט">
        {NOTES.map((n) => <button key={n} disabled={notes.length >= MOST} className={notes.includes(n) ? "on" : ""} onClick={() => change([...notes, n])}>{nameHeOf(note(n))}</button>)}
      </div>
      <div className="wb-chips compact tc-acts" role="group" aria-label="עריכת המשפט">
        <button className="wb-chip" disabled={notes.length < 2} onClick={() => change(notes.slice(0, -1))}>למחוק צליל</button>
        <button className="wb-chip" disabled={notes.length < 2} onClick={() => change(notes.slice(0, 1))}>להתחיל מחדש</button>
      </div>
      {notes.length === MOST && <Levels name="הצורה" labels={["פעם אחת", "כל משפט פעמיים", "חוזר לגובה"]} at={form} onPick={(i) => { player.stop(); setForm(i); }} />}
      <MusicView music={music} player={player} label={`המשפט: ${notes.map((n) => nameHeOf(note(n))).join(", ")}`} />
      <p className="cp-note" aria-live="polite">
        <Rich text={notes.length < MOST ? `*עוד ${MOST - notes.length === 1 ? "צליל אחד" : `${MOST - notes.length} צלילים`}.* כשיהיו שמונה, המשפט ישיב לעצמו קווינטה למטה.` : `*${inside === 7 ? "כל שבעת הצעדים הם תאים" : `${inside} מתוך 7 צעדים הם תאים`} של 2, 3, 5 או 8.* ${steps.includes(7) ? "קפיצה של קווינטה, 7, לא שייכת לסדרה. " : ""}${steps.includes(0) ? "צליל שחוזר לא נספר. " : ""}המשפט השני הוא אותה מנגינה, קווינטה למטה.`} />
      </p>
    </Widget>
  );
}
