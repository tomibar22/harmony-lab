import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { playNote } from "../../engine/audio";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { midiOf, nameHeOf } from "../../workbook/pitch";
import { KeyTone, Piano } from "../Piano";
import { MusicView } from "../View";
import { chordMusic } from "../engine/music";
import { reflect, reflectSpelled, spellMidi } from "../engine/rows";
import { SCALES, ScaleId, scaleOf, spell } from "../engine/scales";
import { TRIAD_HE, mod12, triadOf } from "../engine/sonority";

const AXES = [{ he: "רה", midi: 62, start: [65, 69] }, { he: "לה♭", midi: 68, start: [70, 75] }];
const REACH = 12;

/** Whatever one hand holds, the other holds upside down round the axis. */
export function MirrorKeys() {
  const [axis, setAxis] = useState(0);
  const [on, setOn] = useState<number[]>(AXES[0].start);
  const { midi: mid, he } = AXES[axis];
  const all = [...new Set(on.flatMap((m) => [m, reflect(m, mid)]))].sort((a, b) => a - b);
  const press = (m: number) => {
    void playNote([...new Set([m, reflect(m, mid)])]);
    setOn((l) => (l.includes(m) || l.includes(reflect(m, mid)) ? l.filter((x) => x !== m && x !== reflect(m, mid)) : [...l, m]));
  };
  const nameOf = (m: number) => nameHeOf(spellMidi(m, axis === 1));
  const tones: Record<number, KeyTone> = { [mid]: "soft" };
  all.forEach((m) => (tones[m] = on.includes(m) ? "on" : "ok"));
  const music = useMemo(() => (all.length ? chordMusic(all.map((m) => spellMidi(m, axis === 1))) : null), [all.join(), axis]); // eslint-disable-line react-hooks/exhaustive-deps
  const [up, down] = [all.filter((m) => m > mid), all.filter((m) => m < mid)].map(triadOf);
  const pair = up && down ? `*למעלה ${pcName(up.root, axis)} ${TRIAD_HE[up.q]}, ובמראה ${pcName(down.root, axis)} ${TRIAD_HE[down.q]}.*` : "";
  return (
    <Widget title="יד מול יד">
      <Levels name="ציר" labels={AXES.map((a) => a.he)} at={axis} onPick={(i) => { setAxis(i); setOn(AXES[i].start); }} />
      <Piano from={mid - REACH} to={mid + REACH} tones={tones} names={{ [mid]: he, ...Object.fromEntries(all.map((m) => [m, nameOf(m)])) }} onKey={press} say={nameOf} label="מקלדת עם ציר באמצע" />
      <div className="tc-built">{music ? <MusicView music={music} label="האקורד והמראה שלו" /> : <p className="tc-about">הקישו על קליד. הקליד שמולו יצטרף.</p>}</div>
      <p className="cp-note" aria-live="polite">
        <Rich text={`${pair} סביב ${he} המקלדת עצמה סימטרית: מול כל קליד לבן יש לבן, ומול כל שחור שחור.`} />
      </p>
    </Widget>
  );
}
const pcName = (pc: number, axis: number) => nameHeOf(spellMidi(60 + pc, axis === 1));

const LIST: ScaleId[] = ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian", "doubleHarmonic", "harmonicMinor"];

/** A scale going up, and its mirror going down from the same note. */
export function MirrorScales() {
  const [at, setAt] = useState(0);
  const id = LIST[at];
  const { music, other } = useMemo(() => {
    const d = note("D4");
    const up = [...spell("D4", id), note("D5")];
    const down = up.map((p) => reflectSpelled(p, d));
    const semis = down.slice(0, -1).map((p) => mod12(midiOf(p) - 62)).sort((a, b) => a - b).join();
    return {
      music: { s: `q ${up.map(noteText).join(" ")}`, b: `q ${down.map(noteText).join(" ")}`, tight: true, bpm: 108 },
      other: (Object.keys(SCALES) as ScaleId[]).find((k) => SCALES[k].semis.join() === semis),
    };
  }, [id]);
  const he = scaleOf(id).he;
  return (
    <Widget title="סולם והמראה שלו">
      <Levels name="הסולם שעולה" labels={LIST.map((x) => scaleOf(x).he)} at={at} onPick={setAt} />
      <MusicView key={id} music={music} label={`${he} עולה, והמראה שלו יורד`} />
      <p className="cp-note" aria-live="polite">
        <Rich text={other === id ? `*${he} הוא המראה של עצמו.* הוא נשאר אותו סולם בשני הכיוונים.` : other ? `*${he} מתהפך ל${scaleOf(other).he}.* היד שיורדת מנגנת את כל צליליו מלמעלה למטה.` : `*${he} מתהפך לסולם שאין לו שם ברשימה שלנו.* גם הוא חומר לכל דבר.`} />
      </p>
    </Widget>
  );
}
