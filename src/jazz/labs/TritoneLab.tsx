import { useMemo, useState } from "react";
import { Widget, usePlayer } from "../../components/ui";
import { showSymbol } from "../../twentieth/engine/symbols";
import { MusicView } from "../../twentieth/View";
import { Wheel } from "../../twentieth/Wheel";
import { Rich } from "../../workbook/Rich";
import { subMusic } from "../engine/build";

const PLAIN = [4, 9, 2, 7];
const NAMES = [["E7", "Bb7"], ["A7", "Eb7"], ["D7", "Ab7"], ["G7", "Db7"]];

/** Four dominants on the way home. Each has a switch, and only the bass moves. */
export function TritoneLab() {
  const [swap, setSwap] = useState([false, false, false, true]);
  const player = usePlayer();
  const music = useMemo(() => subMusic(swap), [swap]);
  const roots = [...PLAIN.map((x, i) => (x + (swap[i] ? 6 : 0)) % 12), 0];
  const steps = roots.slice(1).filter((x, i) => (roots[i] - x + 12) % 12 === 1).length;
  const text = steps === 4 ? "הבס יורד כולו בחצאי טונים, ממי עד דו." : steps === 0 ? "הבס קופץ בקווינטות. זה המעגל הרגיל." : `הבס יורד בחצי טון ${steps === 1 ? "פעם אחת" : `${steps} פעמים`}.`;
  return (
    <Widget title="מתג לכל דומיננטה">
      <div className="wb-chips compact tc-acts" role="group" aria-label="הקשה מחליפה דומיננטה בזו שבמרחק טריטון">
        {NAMES.map(([a, b], i) => (
          <button key={a} className={`wb-chip${swap[i] ? " sel" : ""}`} aria-pressed={swap[i]} onClick={() => { player.stop(); setSwap((l) => l.map((x, k) => (k === i ? !x : x))); }}><bdi dir="ltr">{showSymbol(swap[i] ? b : a)}</bdi></button>
        ))}
      </div>
      <div className="tc-duo">
        <Wheel path={roots} at={player.index === null ? null : roots[player.index]} label="השורשים על מעגל הקווינטות" />
        <MusicView music={music} player={player} about label="ארבע דומיננטות וסיום" />
      </div>
      <p className="cp-note" aria-live="polite"><Rich text={`*יד ימין לא זזה ממקומה.* ${text}`} /></p>
    </Widget>
  );
}
