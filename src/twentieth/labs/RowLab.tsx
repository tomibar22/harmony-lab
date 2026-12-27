import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { note, noteText } from "../../workbook/notes";
import { midiOf } from "../../workbook/pitch";
import { MusicView } from "../View";
import { Wheel, pcHe } from "../Wheel";
import { closeAbove } from "../engine/chords";
import { spellLine, turnMotif } from "../engine/motif";
import type { Music } from "../engine/music";
import { FORM_HE, Form, shapeOf, spellMidi } from "../engine/rows";
import { mod12 } from "../engine/sonority";

type Row = { he: string; /** the notes with a shape that sings */ notes: string; beats: 3 | 4; says: string };
const ROWS: Row[] = [
  { he: "שנברג, אופוס 25", notes: "E4 F4 G4 Db4 Gb4 Eb4 Ab4 D4 B4 C5 A4 Bb4", beats: 4, says: "השורה של הסוויטה לפסנתר. ארבעת הצלילים האחרונים, מהסוף, הם השם של באך." },
  { he: "תא של שלושה", notes: "C4 Eb4 E4 C#4 D4 F4 F#4 A4 Bb4 B4 G#4 G4", beats: 3, says: "כל שלושה צלילים הם אותו תא, בגובה אחר או בהיפוך." },
  { he: "טרצות", notes: "C4 Eb4 G4 B4 D5 F5 A5 C#5 E5 G#5 A#5 F#5", beats: 3, says: "רוב הצעדים הם טרצות, ולכן מציצים מתוכה משולשים מוכרים." },
  { he: "קוורטות", notes: "C4 F4 Bb4 E4 A4 D5 G#4 C#5 F#5 B4 D#5 G5", beats: 3, says: "רוב הצעדים הם קוורטות. צליל פתוח וקשיח." },
];
const FORMS: Form[] = ["O", "R", "I", "RI"];
const TURN: Record<Form, string> = {
  O: "כל המרווחים בסדר המקורי.",
  R: "אותם צלילים, מהאחרון לראשון.",
  I: "כל מה שעלה יורד, ובאותו מספר חצאי טונים.",
  RI: "גם הכיוון וגם הסדר התהפכו.",
};

/** A row, its four forms, and the twelve places it can start from. */
export function RowLab() {
  const [which, setWhich] = useState(0);
  const [form, setForm] = useState(0);
  const [from, setFrom] = useState<number | null>(null);
  const player = usePlayer();
  const row = ROWS[which];
  const id = FORMS[form];
  const { music, pcs, start } = useMemo(() => {
    const own = row.notes.split(" ").map((t) => midiOf(note(t)));
    const start = from ?? mod12(own[0]);
    let line = turnMotif(own.map((midi) => ({ midi: midi + start - mod12(own[0]), dur: 1 })), id);
    const middle = (Math.max(...line.map((n) => n.midi)) + Math.min(...line.map((n) => n.midi))) / 2;
    const lift = 12 * Math.round((71 - middle) / 12);
    line = line.map((n) => ({ ...n, midi: n.midi + lift }));
    const words = line.map((_, i) => String(id === "R" || id === "RI" ? 12 - i : i + 1));
    // at home the row keeps its own letters; Schoenberg's keeps to flats, so that G–Db stays in sight
    const midis = line.map((n) => n.midi);
    const letters = which === 0 ? midis.map((x) => spellMidi(x, true)) : spellLine(midis);
    const home = row.notes.split(" ").map(note);
    const names = letters.map((p) => (start === mod12(own[0]) && (id === "O" || id === "R") ? home.map((q) => ({ ...q, octave: q.octave + (midis[0] - midiOf(id === "O" ? home[0] : home[11])) / 12 })).find((q) => mod12(midiOf(q) - midiOf(p)) === 0)! : p));
    const s = names.map((p, i) => `${i && i % row.beats === 0 ? "| " : ""}q ${noteText(p)}`).join(" ");
    const m: Music = { meter: [row.beats, 4], bpm: 116, s, words };
    return { music: m, pcs: line.map((n) => mod12(n.midi)), start };
  }, [row, which, id, from]);
  const pick = (f: () => void) => { player.stop(); f(); };
  const home = which === 0 && (start === 4 || start === 10);
  const extra = which !== 0 ? row.says : home ? "צלילים 3 ו־4 הם סול ורה♭. כך בכל הצורות ששנברג בחר לסוויטה, וזה החוט שקושר ביניהן." : "שנברג השתמש בסוויטה רק בצורות שמתחילות ממי או מסי♭. בחרו אחת מהן וחפשו למה.";
  return (
    <Widget title="שורה אחת, ארבע צורות">
      <Levels name="השורה" labels={ROWS.map((x) => x.he)} at={which} onPick={(i) => pick(() => { setWhich(i); setFrom(null); })} />
      <Levels name="הצורה" labels={FORMS.map((f) => FORM_HE[f])} at={form} onPick={(i) => pick(() => setForm(i))} />
      <div className="tc-duo">
        <Wheel order="chromatic" path={pcs} at={player.index === null ? null : pcs[player.index]} onPick={(pc) => pick(() => setFrom(pc))} label="הדרך של השורה בין שנים־עשר הצלילים. הקישו כדי לבחור את צליל מספר 1" />
        <MusicView key={music.s} music={music} player={player} label={`${row.he}, ${FORM_HE[id]}`} />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*${FORM_HE[id]}, צליל מספר 1 הוא ${pcHe(start)}.* ${TURN[id]} ${extra}`} /></p>
    </Widget>
  );
}

const SIZES = [2, 3, 4, 6];
/** The row cut into chords: the order inside every chord is gone, the order of the chords stays. */
export function SliceLab() {
  const [which, setWhich] = useState(2);
  const [size, setSize] = useState(1);
  const { music, kinds } = useMemo(() => {
    const own = ROWS[which].notes.split(" ").map(note);
    const n = SIZES[size];
    const groups = Array.from({ length: 12 / n }, (_, i) => own.slice(i * n, i * n + n));
    const hands = groups.map((g) => {
      const c = closeAbove(g, 46);
      const up = (k: number) => ({ ...c[k], octave: c[k].octave + 1 });
      return n === 2 ? { b: [c[0]], s: [up(1)] } : n === 3 ? { b: [c[0]], s: [up(1), up(2)] } : { b: c.filter((_, k) => k % 2 === 0), s: c.map((_, k) => up(k)).filter((_, k) => k % 2 === 1) };
    });
    const line = (hand: "s" | "b") => hands.map((h, i) => `${i && i % 2 === 0 ? "| " : ""}h ${h[hand].map(noteText).join("+")}`).join(" ");
    const words = groups.map((_, i) => `${i * n + 1}–${i * n + n}`);
    return { music: { meter: [4, 4], bpm: 66, s: line("s"), b: line("b"), words } as Music, kinds: new Set(groups.map((g) => shapeOf(g.map(midiOf)))).size };
  }, [which, size]);
  const n = 12 / SIZES[size];
  const same = kinds === 1 ? "כולם אותו מבנה, בגובה אחר או בהיפוך." : kinds === n ? "לכל אחד מבנה אחר." : kinds === 2 ? "יש ביניהם רק שני מבנים." : `יש ביניהם ${kinds} מבנים שונים.`;
  return (
    <Widget title="לחתוך שורה לאקורדים">
      <Levels name="השורה" labels={ROWS.map((x) => x.he)} at={which} onPick={setWhich} />
      <Levels name="כמה צלילים באקורד" labels={SIZES.map(String)} at={size} onPick={setSize} />
      <MusicView key={music.s} music={music} about label="האקורדים שיוצאים מהשורה" />
      <p className="cp-note" aria-live="polite"><Rich text={`*${{ 2: "שני אקורדים", 3: "שלושה אקורדים", 4: "ארבעה אקורדים", 6: "שישה אקורדים" }[n]}, כל צליל פעם אחת.* ${same}`} /></p>
    </Widget>
  );
}
