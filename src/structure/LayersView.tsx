import { ReactNode, useMemo, useState } from "react";
import { CellTone } from "../components/Passage";
import { PlayButton, Player, usePlayer } from "../components/ui";
import { playNote } from "../engine/audio";
import { midiOf } from "../workbook/pitch";
import { Rich } from "../workbook/Rich";
import { Levels } from "../counterpoint/Choice";
import { MusicView, bpmOf } from "../twentieth/View";
import { readMusic, seqOf } from "../twentieth/engine/music";
import { Graph } from "./Graph";
import { LNote, Layered, depthOf, layer, layerSeq, notesOf, outSeq, surfaceOf, tell } from "./engine/layers";

/** The names of the layers, from the skeleton up. */
export const layerNames = (deepest: number) => (deepest === 1 ? ["השלד", "הכול"] : deepest === 2 ? ["השלד", "אמצע", "הכול"] : deepest === 3 ? ["השלד", "אמצע", "פרטים", "הכול"] : ["השלד", "עומק", "אמצע", "פרטים", "הכול"]);

/** Colours for the notes that stand in a layer, in the printed music. */
export function tonesFor(x: Layered, pick: (n: LNote) => CellTone | null): (CellTone | null)[][] {
  const r = readMusic(x);
  const notes = notesOf(x);
  return r.names.map((name, v) => {
    let n = -1;
    let tied = false;
    return r.voices[v].notes.map((c) => {
      if (!c.p) { tied = false; return null; }
      if (!tied) n += 1;
      tied = !!c.tie;
      const mine = notes.find((m) => m.voice === name && m.n === n);
      return mine ? pick(mine) : null;
    });
  });
}

/** The music, and under it the same music in layers. The two move together. */
export function LayersView({ music, start, score = true, player: given, extra, label, onNote, marked }: { music: Layered; /** the layer one begins with */ start?: number; /** the printed music above the picture */ score?: boolean; player?: Player; extra?: ReactNode; label?: string; onNote?: (n: LNote) => void; marked?: Set<string> }) {
  const deepest = depthOf(music);
  const [depth, setDepth] = useState(start ?? deepest);
  const own = usePlayer();
  const player = given ?? own;
  const [touched, setTouched] = useState<LNote | null>(null);
  const surface = useMemo(() => surfaceOf(music), [music]);
  const ids = useMemo(() => new Set(layer(music, depth).map((n) => n.id)), [music, depth]);
  const tones = useMemo(() => tonesFor(music, (n) => (depth < deepest && ids.has(n.id) ? "ok" : null)), [music, ids, depth, deepest]);
  const full = useMemo(() => seqOf(surface), [surface]);
  const seq = useMemo(() => (depth === deepest ? full : layerSeq(music, depth)), [music, depth, deepest, full]);
  const over = useMemo(() => outSeq(full, music, depth), [full, music, depth]);
  const bpm = bpmOf(music);
  const touch = (n: LNote) => {
    setTouched(n);
    void playNote(midiOf(n.p));
    onNote?.(n);
  };
  return (
    <div className="st-layers">
      {score && <MusicView music={surface} tones={tones} player={player} silent label={label} />}
      <Levels name="שכבה" labels={layerNames(deepest)} at={depth} onPick={(i) => { player.stop(); setDepth(i); }} />
      <Graph music={music} depth={depth} highlight={player.index} onNote={touch} marked={marked} />
      <p className="tc-about" aria-live="polite">{touched && touched.lv <= depth ? <Rich text={tell(touched)} /> : "הקישו על צליל כדי לשאול מה הוא עושה."}</p>
      <div className="wb-actions">
        <PlayButton label={depth === deepest ? "השמעה" : "רק השכבה הזאת"} events={seq} bpm={depth === 0 ? bpm * 1.6 : bpm} player={player} />
        {depth < deepest && <button className="play-btn ghost" onClick={() => void player.play(over, bpm)}>הכול, והשכבה בולטת</button>}
        {extra}
      </div>
    </div>
  );
}
