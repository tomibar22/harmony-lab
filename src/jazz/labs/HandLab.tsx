import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Wheel, pcHe } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { rootlessMusic } from "../engine/build";
import { twoFiveOne } from "../engine/voicings";

/** The left hand without roots, in two forms, in every key. */
export function HandLab() {
  const [home, setHome] = useState(0);
  const [form, setForm] = useState(0);
  const [minor, setMinor] = useState(false);
  const [bass, setBass] = useState(false);
  const player = usePlayer();
  const syms = twoFiveOne(home, minor);
  const { music, low, high } = useMemo(() => rootlessMusic(home, form, minor, bass), [home, form, minor, bass]);
  const set = (f: () => void) => { player.stop(); f(); };
  const place = low < 48 ? "המצב הזה יושב נמוך, והאקורדים נשמעים עכורים. נסו את הפריסה השנייה." : high > 70 ? "המצב הזה יושב גבוה, ונכנס למקום של יד ימין. נסו את הפריסה השנייה." : "האזור הזה נוח: מספיק גבוה כדי להישמע נקי, ומספיק נמוך כדי לא להפריע ליד ימין.";
  return (
    <Widget title="יד שמאל בכל סולם">
      <Levels name="הפריסה" labels={["פריסה A", "פריסה B"]} at={form} onPick={(i) => set(() => setForm(i))} />
      <div className="wb-chips compact tc-acts">
        <button className={`wb-chip${minor ? " sel" : ""}`} aria-pressed={minor} onClick={() => set(() => setMinor(!minor))}>מינור</button>
        <button className={`wb-chip${bass ? " sel" : ""}`} aria-pressed={bass} onClick={() => set(() => setBass(!bass))}>עם נגן בס</button>
      </div>
      <div className="tc-duo">
        <Wheel marks={[home]} onPick={(pc) => set(() => setHome(pc))} label="מעגל הקווינטות. הקשה על צליל בוחרת סולם" />
        <MusicView music={music} player={player} about label={`יד שמאל בסולם ${pcHe(home)}`} />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*${syms.map(showSymbol).join("–")}.* ${place}`} /></p>
    </Widget>
  );
}
