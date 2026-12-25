import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import type { Music } from "../../twentieth/engine/music";
import { mod12 } from "../../twentieth/engine/sonority";
import { MusicView } from "../../twentieth/View";
import { Wheel } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";
import { pile } from "../engine/cells";

const MINOR = ["C4", "C#4", "D4", "Eb4", "E4", "F4", "F#4", "G4", "G#4", "A4", "Bb4", "B4"];
const MAJOR = ["C4", "Db4", "D4", "Eb4", "E4", "F4", "F#4", "G4", "Ab4", "A4", "Bb4", "B4"];
const triad = (pc: number, minor: boolean) => pile(note((minor ? MINOR : MAJOR)[pc]), minor ? [3, 4] : [4, 3]);

/** A name from the chord for a key of the piano, in the octave of that key. */
const named = (midi: number, from: SpelledPitch[]): SpelledPitch => {
  const p = from.find((x) => mod12(midiOf(x)) === mod12(midi))!;
  return { ...p, octave: p.octave + Math.round((midi - midiOf(p)) / 12) };
};
const low = (p: SpelledPitch): SpelledPitch => ({ ...p, octave: midiOf(p) > 67 ? p.octave - 2 : p.octave - 1 });

/** Two keys that share no note: each voice of one is a semitone away from the other. */
export function TwinLab() {
  const [pc, setPc] = useState(5);
  const [minor, setMinor] = useState(true);
  const player = usePlayer();
  const twinPc = mod12(pc + (minor ? 4 : 8));
  const [one, two] = useMemo(() => [triad(pc, minor), triad(twinPc, !minor)], [pc, twinPc, minor]);
  const music = useMemo<Music>(() => {
    // the voices of the first chord, each moved by a semitone
    const moved = one.map((p, i) => midiOf(p) + (minor ? [-1, 1, 1] : [-1, -1, 1])[i]).map((m) => named(m, two));
    const [a, b] = [one, moved].map((x) => x.map(noteText).join("+"));
    const [x, y] = [one[0], two[0]].map((p) => noteText(low(p)));
    return { meter: [4, 4], s: `h ${a} ${b} | ${a} ${b} | w ${a}`, b: `h ${x} ${y} | ${x} ${y} | w ${x}`, bpm: 72 };
  }, [one, two, minor]);
  const name = (t: SpelledPitch[], m: boolean) => `${nameHeOf(t[0])} ${m ? "מינור" : "מז'ור"}`;
  const pcs = (t: SpelledPitch[]) => t.map((p) => mod12(midiOf(p)));
  return (
    <Widget title="למצוא את התאום">
      <Levels name="מתחילים מאקורד" labels={["מינורי", "מז'ורי"]} at={minor ? 0 : 1} onPick={(i) => { player.stop(); setMinor(i === 0); }} />
      <div className="tc-duo">
        <Wheel order="chromatic" path={[...pcs(one), pc]} also={pcs(two)} onPick={(x) => { player.stop(); setPc(x); }} label={`${name(one, minor)} ו${name(two, !minor)} על עיגול של חצאי טונים`} />
        <MusicView music={music} player={player} label={`${name(one, minor)}, ואחריו ${name(two, !minor)}`} />
      </div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${name(one, minor)} ו${name(two, !minor)}.* ${one.map(nameHeOf).join(", ")}, ומולם ${two.map(nameHeOf).join(", ")}. אין אף צליל משותף, וכל קול זז חצי טון בלבד. שישתם יחד הם מודל 1:3.`} />
      </p>
    </Widget>
  );
}
