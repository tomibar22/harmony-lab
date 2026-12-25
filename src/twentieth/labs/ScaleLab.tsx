import { useMemo, useState } from "react";
import type { CellTone } from "../../components/Passage";
import { Widget } from "../../components/ui";
import { playNote } from "../../engine/audio";
import { Levels } from "../../counterpoint/Choice";
import { NumeralText, Rich } from "../../workbook/Rich";
import { noteText } from "../../workbook/notes";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";
import { MusicView } from "../View";
import type { Music } from "../engine/music";
import { ScaleId, numeral, scaleOf, spell, triadsOn } from "../engine/scales";
import { TRIAD_HE } from "../engine/sonority";

const TONICS = ["C4", "D4", "E4", "F4", "G4", "A4", "Bb3"];

/** One octave of a scale to hear and to look at, with the triad on every degree. */
export function ScaleView({ notes, tell, name, about, chords = true }: { notes: SpelledPitch[]; /** place of the tell-tale note, 1-based */ tell?: number; name: string; about: string; chords?: boolean }) {
  const [chord, setChord] = useState<number | null>(null);
  const music = useMemo((): Music => ({ s: `q ${notes.map(noteText).join(" ")} h ${noteText({ ...notes[0], octave: notes[0].octave + 1 })}`, tight: true, bpm: 132 }), [notes]);
  const triads = useMemo(() => (chords && notes.length === 7 ? triadsOn(notes) : []), [notes, chords]);
  const at = tell ? tell - 1 : -1;
  const inChord = (i: number) => chord !== null && [chord, (chord + 2) % 7, (chord + 4) % 7].includes(i);
  const tones = [notes.map((_, i): CellTone | null => (chord !== null ? (inChord(i) ? "active" : null) : i === at ? "mark" : null)).concat(chord === 0 ? "active" : null)];
  const main = (i: number) => at >= 0 && i > 0 && [i, (i + 2) % 7, (i + 4) % 7].includes(at) && (triads[i].q === "M" || triads[i].q === "m");
  const t = chord === null ? null : triads[chord];
  return (
    <>
      <MusicView music={music} tones={tones} label={name} play="הסולם" />
      {triads.length > 0 && (
        <div className="tc-degrees" dir="ltr" role="group" aria-label="אקורד על כל דרגה">
          {triads.map((x, i) => (
            <button key={i} className={`pe-rn${chord === i ? " on" : ""}${main(i) ? " main" : ""}${x.q ? "" : " odd"}`} aria-pressed={chord === i} onClick={() => { setChord(chord === i ? null : i); void playNote(x.notes.map(midiOf), 1.4); }}>
              <NumeralText n={numeral(i + 1, x.q)} />
            </button>
          ))}
        </div>
      )}
      <p className="cp-note" aria-live="polite">
        {t ? (
          <Rich text={`${t.notes.map(nameHeOf).join("–")}: ${t.q ? `משולש ${TRIAD_HE[t.q]}` : "לא אחד מארבעת המשולשים הרגילים"}.${main(chord!) ? " הצליל האופייני נמצא בו, ולכן הוא מאקורדי היסוד של הסולם." : ""}`} />
        ) : (
          <Rich text={about} />
        )}
      </p>
    </>
  );
}

/** Scales side by side from one tonic. */
export function ScaleLab({ title, scales, notes, chords = true, tonics = TONICS }: { title: string; scales: ScaleId[]; /** a sentence about each scale */ notes: Partial<Record<ScaleId, string>>; chords?: boolean; tonics?: string[] }) {
  const [at, setAt] = useState(0);
  const [from, setFrom] = useState(0);
  const id = scales[at];
  const s = scaleOf(id);
  const up = useMemo(() => spell(tonics[from], id), [id, from, tonics]);
  return (
    <Widget title={title}>
      <Levels name="סולם" labels={scales.map((x) => scaleOf(x).he)} at={at} onPick={setAt} />
      <div className="tc-tonic" dir="rtl">
        <span>הבית:</span>
        {tonics.map((x, i) => (
          <button key={x} className={"wb-chip" + (i === from ? " sel" : "")} aria-pressed={i === from} onClick={() => setFrom(i)}>{nameHeOf(spell(x, "ionian")[0])}</button>
        ))}
      </div>
      <ScaleView key={`${id}${from}`} notes={up} tell={s.tell} name={s.he} about={notes[id] ?? ""} chords={chords} />
    </Widget>
  );
}
