import { useMemo, useState } from "react";
import { PlayButton, Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { SeqEvent, playNote } from "../../engine/audio";
import { nameHeOf } from "../../workbook/pitch";
import { KeyTone, Piano } from "../Piano";
import { spellMidi } from "../engine/rows";
import { SEMI_HE, mod12 } from "../engine/sonority";

const WHITE = new Set([0, 2, 4, 5, 7, 9, 11]);
const [FROM, TO] = [60, 83];
const FILL = [
  { he: "לבנים", in: (m: number) => WHITE.has(mod12(m)), say: "טונים וחצאי טונים מעורבים. צבע של סולם דיאטוני שלם." },
  { he: "שחורים", in: (m: number) => !WHITE.has(mod12(m)), say: "סולם פנטטוני, בלי אף חצי טון. הרך מכולם." },
  { he: "כל הקלידים", in: () => true, say: "רק חצאי טונים. הגבהים כמעט נעלמים, ונשאר רעש צבעוני." },
];

/** A cluster between two keys. A tap moves the nearer edge. */
export function ClusterLab() {
  const [[lo, hi], setFrame] = useState([60, 67]);
  const [fill, setFill] = useState(0);
  const together = usePlayer();
  const entries = usePlayer();
  const hush = () => (together.stop(), entries.stop());
  const notes = useMemo(() => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter(FILL[fill].in), [lo, hi, fill]);
  const events = (one: boolean): SeqEvent[] => (one ? notes.map((m, i) => ({ midi: m, time: i * 0.5, dur: notes.length * 0.5 + 2 - i * 0.5, idx: i })) : [{ midi: notes, time: 0, dur: 3, idx: notes.length - 1 }]);
  const press = (m: number) => {
    hush();
    void playNote(m);
    setFrame(([a, b]) => (m < a || (m < b && m - a < b - m) ? [m, b] : [a, m]));
  };
  const tones: Record<number, KeyTone> = {};
  notes.forEach((m, i) => (tones[m] = together.index !== null || (entries.index !== null && i <= entries.index) ? "ok" : "on"));
  const span = hi - lo > 12 ? "יותר מאוקטבה" : SEMI_HE[hi - lo];
  return (
    <Widget title="קלאסטר על הקלידים">
      <Levels name="אילו קלידים" labels={FILL.map((f) => f.he)} at={fill} onPick={(i) => { hush(); setFill(i); }} />
      <Piano from={FROM} to={TO} tones={tones} onKey={press} say={(m) => nameHeOf(spellMidi(m, false))} label="מקלדת לבחירת הקצוות" />
      <div className="wb-actions">
        <PlayButton label="בבת אחת" events={events(false)} bpm={72} player={together} />
        <PlayButton ghost label="אחד אחרי השני" events={events(true)} bpm={96} player={entries} />
      </div>
      <p className="cp-note" aria-live="polite">
        <b>
          {notes.length === 1 ? "צליל אחד" : `${notes.length} צלילים`}
          {hi > lo && `, במסגרת של ${span}`}.
        </b>{" "}
        {notes.length > 1 ? FILL[fill].say : "הקישו על קליד רחוק יותר כדי לפתוח את המסגרת."}
      </p>
    </Widget>
  );
}
