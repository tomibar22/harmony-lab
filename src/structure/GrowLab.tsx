import { useMemo, useState } from "react";
import { CellTone } from "../components/Passage";
import { PlayButton, usePlayer } from "../components/ui";
import { MusicView, bpmOf } from "../twentieth/View";
import { readMusic, seqOf } from "../twentieth/engine/music";
import { Rich } from "../workbook/Rich";
import { Graph } from "./Graph";
import { OPS, OP_HE, Op, Seed, Tune, graft, grown, planted } from "./engine/grow";
import { depthOf, layerSeq, notesOf, surfaceOf } from "./engine/layers";

/** A skeleton that grows into a melody. Touch a note, choose what comes after it. */
export function Grower({ seed, tune, onChange, picture = true }: { seed: Seed; tune: Tune; onChange: (t: Tune) => void; picture?: boolean }) {
  const [at, setAt] = useState(0);
  const [past, setPast] = useState<Tune[]>([]);
  const player = usePlayer();
  const music = useMemo(() => grown(seed, tune), [seed, tune]);
  const surface = useMemo(() => surfaceOf(music), [music]);
  const r = readMusic(surface);
  const mine = notesOf(music).filter((n) => n.voice === "s");
  const cursor = Math.min(at, tune.length - 2);
  const next = (col: number) => { let k = 0; mine.forEach((n, i) => { if (n.col <= col) k = i; }); setAt(Math.min(k, tune.length - 2)); };
  const can = useMemo(() => OPS.map((op) => [op, graft(seed, tune, cursor, op)] as const).filter((x): x is [Op, Tune] => !!x[1]), [seed, tune, cursor]);
  const go = (t: Tune) => { setPast((p) => [...p, tune]); onChange(t); };
  const surprise = () => {
    const all = tune.flatMap((_, i) => OPS.map((op) => graft(seed, tune, i, op)).filter((t): t is Tune => !!t).map((t) => [i, t] as const));
    if (!all.length) return;
    const [i, t] = all[Math.floor(Math.random() * all.length)];
    setAt(i);
    go(t);
  };
  const tones = r.voices.map((v, vi) => {
    let n = -1; let tied = false;
    return v.notes.map((c): CellTone | null => { if (!c.p || r.names[vi] !== "s") return null; if (!tied) n += 1; tied = !!c.tie; return n === cursor ? "active" : tune[n]?.lv === 0 ? "ok" : null; });
  });
  return (
    <div className="st-grow" data-cols={JSON.stringify(mine.map((n) => n.col))}>
      <MusicView music={surface} tones={tones} onTap={next} player={player} silent label="המנגינה שלכם" />
      <div className="wb-chips st-ops" dir="rtl" role="group" aria-label="מה להוסיף אחרי הצליל המסומן">
        {can.length ? can.map(([op, t]) => <button key={op} data-op={op} className="wb-chip" onClick={() => go(t)}>{OP_HE[op]}</button>) : <span className="wb-hint">אין כאן מקום לעוד צלילים. בחרו צליל אחר.</span>}
      </div>
      {picture && <Graph music={music} depth={depthOf(music)} highlight={player.index} />}
      <div className="wb-actions">
        <PlayButton label="השמעה" events={seqOf(surface)} bpm={bpmOf(seed)} player={player} />
        <button className="play-btn ghost" onClick={() => void player.play(layerSeq(music, 0), bpmOf(seed))}>רק השלד</button>
        <button className="wb-quiet" onClick={surprise}>הפתיעו אותי</button>
        {past.length > 0 && <button className="wb-quiet" onClick={() => { onChange(past[past.length - 1]); setPast(past.slice(0, -1)); }}>צעד אחורה</button>}
        {past.length > 0 && <button className="wb-quiet" onClick={() => { onChange(planted(seed)); setPast([]); setAt(0); }}>מההתחלה</button>}
      </div>
    </div>
  );
}

export function GrowLab({ seed, note }: { seed: Seed; note?: string }) {
  const [tune, setTune] = useState<Tune>(() => planted(seed));
  return (
    <>
      <Grower seed={seed} tune={tune} onChange={setTune} />
      {note && <p className="cp-note"><Rich text={note} /></p>}
    </>
  );
}
