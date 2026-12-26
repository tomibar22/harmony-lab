import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import type { Music } from "../../twentieth/engine/music";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { bassName, slashOf } from "../engine/slash";
import { KEYS, bassOf, voicing } from "../engine/voicings";

const TRIADS = [5, 0, 10, 7];

/** One major triad in the right hand, and every bass there is under it. */
export function SlashLab() {
  const [t, setT] = useState(0);
  const [bass, setBass] = useState(7);
  const player = usePlayer();
  const triad = TRIADS[t];
  const name = bassName(triad, bass);
  const x = slashOf(triad, bass);
  const slash = bass === triad ? KEYS[triad] : `${KEYS[triad]}/${name}`;
  const music = useMemo((): Music => {
    const right = voicing(KEYS[triad], triad === 5 ? "1 3 5" : triad === 0 ? "5 1 3" : "3 5 1", 62);
    return { s: `w ${right}`, b: `w ${bassOf(name, 36)}`, changes: slash, bpm: 60 };
  }, [triad, name, slash]);
  const own = x.as && x.as !== "/" ? ` אפשר לכתוב גם ${showSymbol(name + x.as)}.` : "";
  return (
    <Widget title="משולש אחד, שנים־עשר בסים">
      <Levels name="המשולש ביד ימין" labels={TRIADS.map((pc) => `${pcHe(pc)} מז'ור`)} at={t} onPick={(i) => { player.stop(); setBass((bass - triad + TRIADS[i] + 12) % 12); setT(i); }} />
      <div className="tc-duo">
        <Wheel order="chromatic" marks={[triad]} at={bass} onPick={(pc) => { player.stop(); setBass(pc); }} label="שנים־עשר צלילים. הקשה בוחרת את הבס" />
        <MusicView music={music} player={player} label={`משולש ${pcHe(triad)} מעל ${pcHe(bass)}`} />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*${showSymbol(slash)}: ${x.feel}.* ${x.he}.${own}`} /></p>
    </Widget>
  );
}
