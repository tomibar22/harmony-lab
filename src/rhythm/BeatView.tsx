import { PlayIcon, StopIcon } from "../components/icons";
import { ReactNode, useCallback, useMemo, useState } from "react";
import { Levels } from "../counterpoint/Choice";
import { Drum } from "./DrumBox";
import { Session, sessionOf } from "./Drum";
import { Grid, CellAt, Tones } from "./Grid";
import { RhythmStaff } from "./RhythmStaff";
import { Ring } from "./Ring";
import { Beat, beatsOf, bpmOf, layersOf } from "./engine/line";
import { LoopState, useLoop } from "./engine/loop";
import type { Spec } from "./engine/sounds";

export type Way = "grid" | "ring" | "staff";
const WAY_HE: Record<Way, string> = { grid: "רשת", ring: "מעגל", staff: "תווים" };

/** The ways in which a groove can be seen without crowding. */
export const waysOf = (b: Beat): Way[] => {
  const cells = Math.max(...layersOf(b).filter((l) => l.role !== "pulse").map((l) => l.line.cells));
  return ["grid", ...(cells <= 24 && beatsOf(b) <= 8 ? (["ring"] as const) : []), ...(b.bend ? [] : (["staff"] as const))];
};

export const LoopButton = ({ loop, label = "השמעה", ghost }: { loop: LoopState; label?: string; ghost?: boolean }) => (
  <button className={`play-btn${ghost ? " ghost" : ""}${loop.playing ? " playing" : ""}`} onClick={loop.playing ? loop.stop : loop.start}>
    {loop.playing ? <StopIcon /> : <PlayIcon />} {loop.playing ? "עצרו" : label}
  </button>
);

/** The speed, in beats of the groove. */
export const Tempo = ({ bpm, onBpm, fast }: { bpm: number; onBpm: (x: number) => void; /** the beats are short ones, eighths in groups */ fast?: boolean }) => (
  <label className="rh-tempo">
    <span>טמפו</span>
    <input type="range" dir="ltr" min={fast ? 120 : 44} max={fast ? 400 : 168} step={2} value={bpm} onChange={(e) => onBpm(Number(e.target.value))} aria-label="טמפו" />
    <b dir="ltr">{bpm}</b>
  </label>
);

/** A groove that can be seen, heard at any speed, and played along with. */
export function BeatView({ beat, ways, onCell, touch, tones, extra, spec, loop: given, practice = true, session, label }: {
  beat: Beat;
  ways?: Way[];
  onCell?: (x: CellAt) => void;
  touch?: ("play" | "right" | "left" | "time" | "pulse")[];
  tones?: Tones;
  extra?: ReactNode;
  /** what else is to be said to the player: silent bars, layers that sound */
  spec?: Omit<Spec, "beat">;
  loop?: LoopState;
  /** may be played along with, there and then */
  practice?: boolean;
  session?: Session;
  label?: string;
}) {
  const all = ways ?? waysOf(beat);
  const [way, setWay] = useState<Way>(all[0]);
  const [bpm, setBpm] = useState<number | null>(null);
  const [drum, setDrum] = useState(false);
  const now = useMemo((): Beat => ({ ...beat, bpm: bpm ?? bpmOf(beat) }), [beat, bpm]);
  const own = useLoop({ ...spec, beat: now });
  const loop = given ?? own;
  const seen = all.includes(way) ? way : all[0];
  const close = useCallback(() => setDrum(false), []);
  return (
    <div className="rh-beatview">
      {all.length > 1 && <Levels name="צורת התצוגה" labels={all.map((w) => WAY_HE[w])} at={all.indexOf(seen)} onPick={(i) => setWay(all[i])} />}
      {drum ? (
        <Drum beat={now} session={session ?? sessionOf(now)} way={seen} onClose={close} />
      ) : (
        <>
          <Shape way={seen} beat={now} at={loop.at} onCell={onCell} touch={touch} tones={tones} label={label} />
          <div className="wb-actions">
            <LoopButton loop={loop} />
            {practice && <button className="play-btn ghost" onClick={() => { loop.stop(); setDrum(true); }}>לנגן את זה</button>}
            {!given && <Tempo bpm={now.bpm!} onBpm={setBpm} fast={beat.unit === "e"} />}
            {extra}
          </div>
        </>
      )}
    </div>
  );
}

export function Shape({ way, ...x }: { way: Way; beat: Beat; at?: number | null; onCell?: (x: CellAt) => void; touch?: ("play" | "right" | "left" | "time" | "pulse")[]; tones?: Tones; label?: string }) {
  return way === "grid" ? <Grid {...x} /> : way === "ring" ? <Ring {...x} /> : <RhythmStaff beat={x.beat} at={x.at} label={x.label} />;
}
