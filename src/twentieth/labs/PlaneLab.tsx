import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { SpelledPitch, diaOf, midiOf, pitchFromDia } from "../../workbook/pitch";
import { MusicView } from "../View";
import { scalePcs } from "../engine/scales";
import { mod12 } from "../engine/sonority";

/** What hangs below each note of the tune: [semitones, letters]. */
const SHAPES: { he: string; below: [number, number][] }[] = [
  { he: "משולשים", below: [[5, 3], [8, 5]] },
  { he: "ספטאקורדים", below: [[2, 1], [5, 3], [8, 5]] },
  { he: "קוורטות", below: [[5, 3], [10, 6]] },
  { he: "קווינטות", below: [[7, 4]] },
];
const TUNE = ["G5", "A5", "F5", "G5", "E5", "D5", "C5"].map(note);
const BASS = [undefined, "w C3 | w C3", "q F2 E2 G2 F2 | A2 B2 h C3"];
const BASS_HE = ["", " הבס עומד על דו, והאקורדים חולפים מעליו.", " הבס זז תמיד לצד השני, ומחזיר קצת עצמאות."];

/** One tune, thickened: the same chord under every note, exactly or within the scale. */
export function PlaneLab() {
  const [shape, setShape] = useState(0);
  const [real, setReal] = useState(0);
  const [bass, setBass] = useState(0);
  const chords = useMemo(
    () => TUNE.map((top) => [...SHAPES[shape].below].reverse().map(([semis, letters]): SpelledPitch => {
      const p = pitchFromDia(diaOf(top) - letters, 0);
      return real ? { ...p, alter: midiOf(top) - semis - midiOf(p) } : p;
    }).concat(top)),
    [shape, real]
  );
  const music = useMemo(() => {
    const c = chords.map((x) => x.map(noteText).join("+"));
    return { meter: [4, 4] as [number, number], s: `q ${c.slice(0, 4).join(" ")} | ${c.slice(4, 6).join(" ")} h ${c[6]}`, ...(BASS[bass] && { b: BASS[bass] }), bpm: 92 };
  }, [chords, bass]);
  const white = scalePcs("C4", "ionian");
  const outside = new Set(chords.flat().map((p) => mod12(midiOf(p))).filter((x) => !white.includes(x))).size;
  const forms = new Set(chords.map((c) => c.map((p) => midiOf(p) - midiOf(c[0])).join())).size;
  return (
    <Widget title="מנגינה עבה">
      <Levels name="מה תלוי מתחת למנגינה" labels={SHAPES.map((s) => s.he)} at={shape} onPick={setShape} />
      <Levels name="איך האקורד זז" labels={["בתוך הסולם", "בדיוק אותו מבנה"]} at={real} onPick={setReal} />
      <Levels name="בס" labels={["בלי בס", "בס עומד", "בס נגדי"]} at={bass} onPick={setBass} />
      <MusicView music={music} label={`${SHAPES[shape].he} במקביל`} />
      <p className="cp-note" aria-live="polite">
        <Rich text={`${real ? `*אמיתית.* המבנה זהה בכל צליל. ${outside === 1 ? "צליל אחד נמצא" : `${outside} צלילים נמצאים`} מחוץ לדו מז'ור, והסולם נחלש.` : `*סולמית.* כל הצלילים מדו מז'ור, ולכן האקורד מופיע ב־${forms} צורות שונות.`}${BASS_HE[bass]}`} />
      </p>
    </Widget>
  );
}
