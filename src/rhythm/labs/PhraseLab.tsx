import { useMemo, useState } from "react";
import type { CellTone } from "../../components/Passage";
import { Widget, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { MusicView } from "../../twentieth/View";
import { readMusic } from "../../twentieth/engine/music";
import { Rich } from "../../workbook/Rich";
import { STRETCH, stretched } from "../engine/build";

/** Four bars that can be made longer in several ways. The numbers count bars; what was added is coloured. */
export function PhraseLab() {
  const [k, setK] = useState(0);
  const player = usePlayer();
  const x = STRETCH[k];
  const music = useMemo(() => stretched(x.id), [x]);
  const tones = useMemo(() => {
    const r = readMusic(music);
    const barAt = (t: number) => Math.floor(t / 4 + 1e-6);
    return r.voices.map((v, vi) => v.notes.map((_, i): CellTone | null => (x.added.includes(barAt(r.onsets[r.cols[vi][i]])) ? "ok" : null)));
  }, [music, x]);
  return (
    <Widget title="משפט אחד, שבעה אורכים">
      <Levels name="איך המשפט מתארך" labels={STRETCH.map((s) => s.he)} at={k} onPick={(i) => { player.stop(); setK(i); }} />
      <MusicView music={music} tones={tones} player={player} label={x.he} />
      <p className="cp-note" aria-live="polite"><Rich text={x.say} /></p>
    </Widget>
  );
}
