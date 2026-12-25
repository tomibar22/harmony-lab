import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { ScaleId, scaleOf } from "../../twentieth/engine/scales";
import { spellMidi } from "../../twentieth/engine/rows";
import { mod12 } from "../../twentieth/engine/sonority";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { midiOf } from "../../workbook/pitch";

const MODELS: { label: string; id: ScaleId; tell: string }[] = [
  { label: "1:2", id: "octatonic", tell: "שני צירים שלמים. הצליל התחתון של כל חצי טון שייך לציר של הבית." },
  { label: "1:3", id: "hexaSymmetric", tell: "שני משולשים מוגדלים. יש בו מז'ור ומינור על שלושה שורשים." },
  { label: "1:5", id: "oneFive", tell: "שני טריטונים. ארבעה צלילים בלבד, והחריף שבשלושה." },
];
const ROOTS = ["C4", "C#4", "D4", "Eb4", "E4", "F4", "F#4", "G4", "Ab4", "A4", "Bb4", "B4"];

/** Scales that repeat one small step and one large one, round a circle of semitones. */
export function ModelLab() {
  const [k, setK] = useState(0);
  const [home, setHome] = useState(0);
  const player = usePlayer();
  const m = MODELS[k];
  const semis = scaleOf(m.id).semis;
  const music = useMemo(() => {
    const root = note(ROOTS[home]);
    // the names of the circle beside it, so that no root brings double sharps or flats
    const up = [...scaleOf(m.id).semis, 12].map((s) => noteText(spellMidi(midiOf(root) + s, mod12(midiOf(root) + s) !== 6)));
    return { s: `q ${up.join(" ")}`, bpm: 116 };
  }, [home, m]);
  const pcs = semis.map((s) => mod12(home + s));
  const [low, high] = [pcs.filter((_, i) => i % 2 === 0), pcs.filter((_, i) => i % 2 === 1)];
  const sounding = player.index === null ? null : player.index >= pcs.length ? home : pcs[player.index];
  return (
    <Widget title="שלושה מודלים">
      <Levels name="המודל" labels={MODELS.map((x) => x.label)} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <div className="tc-duo">
        <Wheel order="chromatic" path={[...low, low[0]]} also={high} at={sounding} onPick={(pc) => { player.stop(); setHome(pc); }} label={`המודל על עיגול של חצאי טונים: ${pcs.map(pcHe).join(", ")}`} />
        <MusicView music={music} player={player} label={`מודל ${m.label} על ${pcHe(home)}`} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*מודל ${m.label} על ${pcHe(home)}.* ${m.tell} אם מתחילים מ${low.slice(1).map(pcHe).join(", מ").replace(/, (מ[^,]*)$/, " או $1")}, מקבלים בדיוק אותם צלילים.`} />
      </p>
    </Widget>
  );
}
