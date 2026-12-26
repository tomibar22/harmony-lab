import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import type { CellTone } from "../../components/Passage";
import { Levels } from "../../counterpoint/Choice";
import { readMusic } from "../../twentieth/engine/music";
import { memberOf, readSymbol, showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Rich } from "../../workbook/Rich";
import { note } from "../../workbook/notes";
import { midiOf } from "../../workbook/pitch";
import { HALVES, halfMusic } from "../engine/build";

/** Where a line starts, which semitones are added, and what falls on the beats. */
export function HalfLab() {
  const [which, setWhich] = useState(0);
  const [from, setFrom] = useState(0);
  const [adds, setAdds] = useState([false, false, false]);
  const player = usePlayer();
  const h = HALVES[which];
  const num = (n: string) => memberOf(readSymbol(h.sym), midiOf(note(`${n}4`))).replace("13", "6").replace("11", "4").replace("9", "2");
  const { music, good } = useMemo(() => halfMusic(which, from, adds), [which, from, adds]);
  const beats = [0, 2, 4, 6, 8];
  const hits = beats.filter((c) => good[c]).length;
  const tones = useMemo(() => readMusic(music).voices.map((v, vi) => v.notes.map((_, i): CellTone | null => (vi === 0 && beats.includes(i) ? (good[i] ? "ok" : "bad") : null))), [music, good]);
  const set = (f: () => void) => { player.stop(); f(); };
  const n = adds.filter(Boolean).length;
  return (
    <Widget title="מה נופל על הפעמה">
      <Levels name="הסולם" labels={["G7", "דו מז׳ור"]} at={which} onPick={(i) => set(() => { setWhich(i); setFrom(0); setAdds([false, false, false]); })} />
      <Levels name="מתחילים מ" labels={h.names.map(num)} at={from} onPick={(i) => set(() => setFrom(i))} />
      <div className="wb-chips compact tc-acts" role="group" aria-label="חצאי טונים להוספה">
        {h.gaps.map((g, i) => (
          <button key={g} className={`wb-chip${adds[i] ? " sel" : ""}`} aria-pressed={adds[i]} onClick={() => set(() => setAdds(adds.map((x, k) => (k === i ? !x : x))))}>
            חצי טון בין <bdi>{num(h.names[g])}</bdi> ל־<bdi>{num(h.names[(g + 1) % 7])}</bdi>
          </button>
        ))}
      </div>
      <MusicView music={music} player={player} tones={tones} marks={beats.map((c) => (good[c] ? "✓" : "✕")).flatMap((m, i) => (i < 4 ? [m, null] : [m]))} markTones={beats.map((c) => (good[c] ? "ok" as const : "bad" as const)).flatMap((m, i) => (i < 4 ? [m, null] : [m]))} paced label="סולם יורד בשמיניות" />
      <p className="cp-note" aria-live="polite">
        <Rich text={`*${hits} מתוך 5 פעמות על צלילי ${showSymbol(h.sym)}.* ${hits === 5 ? "הכול במקום. הקשיבו כמה ברור האקורד, גם בלי יד שמאל." : n ? "עדיין לא. נסו להוסיף או להוריד אחד." : "שבעה צלילים בשמונה שמיניות: משהו חייב לזוז. איפה תוסיפו חצי טון?"}`} />
      </p>
    </Widget>
  );
}
