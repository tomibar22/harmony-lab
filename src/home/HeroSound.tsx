import { useMemo } from "react";
import { usePlayer } from "../components/ui";
import { playNote } from "../engine/audio";
import { readMusic, seqOf } from "../twentieth/engine/music";
import { midiOf } from "../workbook/pitch";
import { HeroStaff, HeroView } from "./HeroLine";

/** The same line, once it can be heard. */
export function HeroSound(view: Pick<HeroView, "line" | "onNext" | "room">) {
  const player = usePlayer();
  const r = readMusic(view.line);
  const seq = useMemo(() => seqOf(view.line), [view.line]);
  const mine = r.cols[0];
  const lit = player.index === null ? null : mine.reduce((at, c, i) => (c <= player.index! ? i : at), 0);
  return (
    <HeroStaff
      {...view}
      lit={lit}
      playing={player.playing}
      onPlay={() => (player.playing ? player.stop() : void player.play(seq, view.line.bpm))}
      onNote={(i) => {
        const p = r.voices[0].notes[i].p;
        if (p) void playNote(midiOf(p), 1.4);
      }}
    />
  );
}
