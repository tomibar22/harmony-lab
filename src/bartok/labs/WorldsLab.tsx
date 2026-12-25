import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import type { Music } from "../../twentieth/engine/music";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";

/** One shape in the 1:2 model and in the acoustic scale, both from C. */
const LINES = [["C5", "Eb5", "Db5", "E5", "Eb5", "Bb4", "Db5", "C5"], ["C5", "E5", "D5", "F#5", "E5", "Bb4", "D5", "C5"]];
const CHORDS = ["E3+G3+C4+Eb4", "C3+G3+Bb3+E4"];
const SWITCHES: { name: string; sides: [string, string] }[] = [
  { name: "מנגינה", sides: ["מנגינה 1:2", "מנגינה אקוסטית"] },
  { name: "אקורד", sides: ["אקורד גמא", "אקורד עילי"] },
  { name: "משקל", sides: ["שלוש, סיום חזק", "שתיים, סיום חלש"] },
];
const TELL = [
  "הכול סגור. מכאן ברטוק אוהב להתחיל.",
  "כמעט הכול סגור, ובמקום אחד כבר נכנס אור.",
  "כמעט הכול פתוח, ומשהו קטן עוד מושך אחורה.",
  "הכול פתוח. לכאן הוא אוהב להגיע.",
];

/** Three switches between the closed world and the open one. */
export function WorldsLab() {
  const [at, setAt] = useState([0, 0, 0]);
  const player = usePlayer();
  const music = useMemo<Music>(() => {
    const [a, b, c, d, e, f, g, h] = LINES[at[0]];
    const x = CHORDS[at[1]];
    return at[2]
      ? { meter: [2, 4], s: `e ${a} ${b} ${c} ${d} | q ${e} ${f} | q ${g} ${h}`, b: `h ${x} | ${x} | ${x}`, accents: [0, 4, 6], bpm: 100 }
      : { meter: [3, 4], s: `e ${a} ${b} ${c} ${d} q ${e} | h ${f} q ${g} | h. ${h}`, b: `h. ${x} | ${x} | ${x}`, accents: [0, 5, 7], bpm: 100 };
  }, [at]);
  const open = at.reduce((n, x) => n + x, 0);
  return (
    <Widget title="שלושה מתגים, שני עולמות">
      {SWITCHES.map((w, i) => (
        <Levels key={w.name} name={w.name} labels={w.sides} at={at[i]} onPick={(x) => { player.stop(); setAt((l) => l.map((y, j) => (j === i ? x : y))); }} />
      ))}
      <MusicView music={music} player={player} label={SWITCHES.map((w, i) => `${w.name}: ${w.sides[at[i]]}`).join(". ")} />
      <p className="cp-note" aria-live="polite"><Rich text={TELL[open]} /></p>
    </Widget>
  );
}
