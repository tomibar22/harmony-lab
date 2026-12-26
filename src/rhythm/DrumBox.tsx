import { StopIcon } from "../components/icons";
import { useCallback, useEffect, useState } from "react";
import { Pads, Said, Session, useDrum } from "./Drum";
import type { Beat } from "./engine/line";
import type { Verdict } from "./engine/judge";
import { Shape, Way } from "./BeatView";

/** Playing along, from the count to the verdict. */
export function Drum({ beat, session, way, onClose, onOk, auto = true }: { beat: Beat; session: Session; way: Way; onClose?: () => void; onOk?: () => void; /** begin at once, when the button was pressed elsewhere */ auto?: boolean }) {
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const done = useCallback((v: Verdict) => { setVerdict(v); if (v.ok) onOk?.(); }, [onOk]);
  const drum = useDrum(beat, session, done);
  const { loop, begin } = drum;
  const go = () => { setVerdict(null); begin(); };
  useEffect(() => { if (auto) go(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div>
      <Shape way={way} beat={beat} at={loop.at} />
      {loop.playing && <Pads drum={drum} session={session} />}
      {verdict && !loop.playing && <Said verdict={verdict} beat={beat} session={session} />}
      <div className="wb-actions">
        {loop.playing ? <button className="play-btn playing" onClick={loop.stop}><StopIcon /> עצרו</button> : <button className="play-btn" onClick={go}>{verdict ? "עוד פעם" : "ספירה, ומתחילים"}</button>}
        {onClose && <button className="play-btn ghost" onClick={() => { loop.stop(); onClose(); }}>חזרה להקשבה</button>}
      </div>
    </div>
  );
}
