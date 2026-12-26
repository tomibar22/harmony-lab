import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { midiOf, nameHeOf } from "../../workbook/pitch";
import { SIX_KEYS, sixChord, sixMusic, sixStep } from "../engine/build";

const VIEWS = ["step", "up", "apart"] as const;

/** Eight steps: a chord that rests, a chord that moves, and so on to the top. */
export function SixthLab() {
  const [k, setK] = useState(0);
  const [minor, setMinor] = useState(0);
  const [view, setView] = useState(0);
  const [at, setAt] = useState(0);
  const player = usePlayer();
  const tonic = SIX_KEYS[k];
  const music = useMemo(() => sixMusic(tonic, !!minor, VIEWS[view], at), [tonic, minor, view, at]);
  const pcs = useMemo(() => Array.from({ length: 8 }, (_, i) => midiOf(sixStep(tonic, !!minor, i)) % 12), [tonic, minor]);
  const set = (f: () => void) => { player.stop(); f(); };
  const rest = at % 2 === 0;
  const chord = sixChord(tonic, !!minor, at).map(nameHeOf).join("–");
  const say = view === 0
    ? `*מדרגה ${at + 1}: ${rest ? `${pcHe(tonic)} ${minor ? "מינור" : "מז'ור"} עם סקסטה` : "אקורד מוקטן"}.* ${chord}. ${rest ? "כאן אפשר לנוח." : "כאן רוצים להמשיך."}`
    : view === 1 ? "*כל הדרך למעלה.* ארבע פעמים אותו אקורד, כל פעם בהיפוך אחר, וביניהן תמיד אותו מוקטן." : "*שתי ידיים.* אחת יורדת ואחת עולה, מדרגה מול מדרגה. בכל רגע שני הצלילים שייכים לאותו אקורד.";
  return (
    <Widget title="שמונה מדרגות">
      <Levels name="הבית" labels={SIX_KEYS.map(pcHe)} at={k} onPick={(i) => set(() => setK(i))} />
      <Levels name="הסוג" labels={["מז'ור", "מינור"]} at={minor} onPick={(i) => set(() => setMinor(i))} />
      <Levels name="התצוגה" labels={["מדרגה אחת", "כל הסולם", "תנועה נגדית"]} at={view} onPick={(i) => set(() => setView(i))} />
      <div className="tc-duo">
        <Wheel order="chromatic" marks={pcs.filter((_, i) => i % 2 === 0)} also={pcs.filter((_, i) => i % 2 === 1)} at={view === 0 ? pcs[at] : null} onPick={view === 0 ? (pc) => { const i = pcs.indexOf(pc); if (i >= 0) set(() => setAt(i)); } : undefined} label="שמונה צלילים: ארבעה של האקורד וארבעה של המוקטן" />
        <MusicView music={music} player={player} label="אקורדים על מדרגות הסולם" />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={say} /></p>
    </Widget>
  );
}
