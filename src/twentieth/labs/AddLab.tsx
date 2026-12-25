import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";
import { MusicView, Xray } from "../View";
import { chordMusic } from "../engine/music";
import { drawerOf, seventhOf } from "../engine/sonority";

const TRIADS = { M: ["C4", "E4", "G4"], m: ["C4", "Eb4", "G4"] } as const;
const EXTRA = [
  { at: "Db4", he: "סקונדה קטנה" },
  { at: "D4", he: "סקונדה" },
  { at: "F4", he: "קוורטה" },
  { at: "F#4", he: "קוורטה מוגדלת" },
  { at: "Ab4", he: "סקסטה קטנה" },
  { at: "A4", he: "סקסטה" },
];

const octaveDown = (p: SpelledPitch): SpelledPitch => ({ ...p, octave: p.octave - 1 });

/** A triad, and notes laid beside it: between its own, or under all of them. */
export function AddLab() {
  const [q, setQ] = useState(0);
  const [on, setOn] = useState<number[]>([1]);
  const [under, setUnder] = useState(0);
  const notes = useMemo(() => {
    const triad = TRIADS[q ? "m" : "M"].map(note);
    const extra = on.map((i) => note(EXTRA[i].at)).map((p) => (under ? octaveDown(p) : p));
    return [...triad, ...extra].sort((a, b) => midiOf(a) - midiOf(b));
  }, [q, on, under]);
  const midis = notes.map(midiOf);
  const name = `משולש דו ${q ? "מינור" : "מז'ור"}`;
  const drawer = drawerOf(midis);
  const about = !on.length
    ? "עוד בלי שום תוספת."
    : drawer === "calm" ? "התוספת מתונה: אין דיסוננס חריף." : drawer === "restless" ? "נוסף טריטון, והאקורד נעשה חסר מנוחה." : "יש כאן חצי טון או ספטימה גדולה, והאקורד חריף.";
  const seventh = seventhOf(midis);
  const other = seventh ? ` אותם צלילים הם גם ספטאקורד על ${nameHeOf(notes.find((p) => midiOf(p) % 12 === seventh.root)!)}. ההקשר יחליט.` : "";
  const flip = (i: number) => setOn((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i].sort((a, b) => a - b).slice(-3)));
  return (
    <Widget title="משולש ואורחים">
      <Levels name="המשולש" labels={["דו מז'ור", "דו מינור"]} at={q} onPick={setQ} />
      <div className="tc-steps" dir="rtl" role="group" aria-label="מה להוסיף">
        {EXTRA.map((e, i) => (
          <button key={e.at} className={`wb-chip${on.includes(i) ? " sel" : ""}`} aria-pressed={on.includes(i)} onClick={() => flip(i)}>
            {e.he}
          </button>
        ))}
      </div>
      <Levels name="איפה התוספת" labels={["בתוך האקורד", "בבס"]} at={under} onPick={setUnder} />
      <div className="tc-pair" key={notes.map(noteText).join()}>
        <MusicView music={chordMusic(notes)} label={name} />
        <Xray notes={notes} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${name}${on.length ? `, ועוד ${on.map((i) => EXTRA[i].he).join(" ו")}` : ""}.* ${about}${other}`} />
      </p>
    </Widget>
  );
}
