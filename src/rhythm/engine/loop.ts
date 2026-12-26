/** A groove that goes round on the clock of the sound card. It can be changed while it
 *  plays, and it knows at every moment which beat is being heard. */

import * as Tone from "tone";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { enterStage, leaveStage } from "../../engine/stage";
import { Kit, loadKit } from "./kit";
import { barOf, beatsOf, bpmOf, countOf } from "./line";
import { Spec, momentsOf, soundsIn } from "./sounds";

/** how far ahead sounds are handed to the sound card, in seconds */
const AHEAD = 0.16;

type Clock = { currentTime: number; baseLatency?: number; getOutputTimestamp?: () => { contextTime?: number; performanceTime?: number } };
/** The moment of the sound card that is heard at a moment of the page. */
export function heardAt(page: number): number {
  const c = Tone.getContext().rawContext as unknown as Clock;
  const o = c.getOutputTimestamp?.();
  if (o?.contextTime && o.performanceTime) return o.contextTime + (page - o.performanceTime) / 1000;
  return c.currentTime - (c.baseLatency ?? 0) + (page - performance.now()) / 1000;
}

class Loop {
  private timer: ReturnType<typeof setInterval> | undefined;
  /** a moment of the sound card, and the beat that falls on it */
  private anchor = { s: 0, beat: 0 };
  private done = 0;
  private spb = 1;
  constructor(private kit: Kit, private spec: () => Spec, private onEnd: () => void) {}

  start() {
    const { beat, count } = this.spec();
    this.spb = 60 / bpmOf(beat);
    const from = count ? -barOf(beat) : 0;
    this.anchor = { s: Tone.immediate() + 0.12, beat: from };
    this.done = from;
    this.timer = setInterval(this.fill, 25);
    this.fill();
  }
  stop() {
    clearInterval(this.timer);
    this.timer = undefined;
  }
  /** seconds of the sound card for a beat */
  timeOf = (beat: number) => this.anchor.s + (beat - this.anchor.beat) * this.spb;
  beatAt = (s: number) => this.anchor.beat + (s - this.anchor.s) / this.spb;
  get beatLength() {
    return this.spb;
  }
  private fill = () => {
    const spec = this.spec();
    const spb = 60 / bpmOf(spec.beat);
    if (Math.abs(spb - this.spb) > 1e-9) {
      this.anchor = { s: this.timeOf(this.done), beat: this.done };
      this.spb = spb;
    }
    const now = Tone.immediate();
    const to = this.beatAt(now + AHEAD);
    if (to > this.done) {
      // a page that slept wakes up in time, without a burst of late strokes
      const from = Math.max(this.done, this.beatAt(now - 0.02));
      for (const x of soundsIn(spec, from, to)) this.kit.hit(x.voice, Math.max(now, this.timeOf(x.t)), x.vel);
      this.done = to;
    }
    if (spec.bars !== undefined && this.beatAt(now) > spec.bars * barOf(spec.beat) + 0.6 / this.spb) this.onEnd();
  };
}

export type LoopState = {
  playing: boolean;
  /** the cell that is heard now, as its place within one round, in beats */
  at: number | null;
  /** the bar that is heard, from 0; before the music it is negative */
  bar: number | null;
  /** the number that is counted now, before the music */
  count: number | null;
  start: () => void;
  stop: () => void;
  /** seconds from the first downbeat to a moment of the page, as it is heard */
  since: (page: number) => number | null;
  /** a stroke of one's own, at once */
  strike: (voice: "high" | "low") => void;
};

/** One groove on the page. Starting it silences any other. */
export function useLoop(spec: Spec, onEnd?: () => void): LoopState {
  const [playing, setPlaying] = useState(false);
  const [show, setShow] = useState<{ at: number | null; bar: number | null; count: number | null }>({ at: null, bar: null, count: null });
  const latest = useRef(spec);
  latest.current = spec;
  const ended = useRef(onEnd);
  ended.current = onEnd;
  const loop = useRef<Loop | null>(null);
  const kit = useRef<Kit | null>(null);
  const turn = useRef(0);
  const moments = useMemo(() => ({ list: momentsOf(spec.beat), length: beatsOf(spec.beat) }), [spec.beat]);
  const map = useRef(moments);
  map.current = moments;

  const stop = useCallback(() => {
    turn.current++;
    loop.current?.stop();
    loop.current = null;
    leaveStage(stop);
    setPlaying(false);
    setShow({ at: null, bar: null, count: null });
  }, []);

  const start = useCallback(() => {
    enterStage(stop);
    stop();
    enterStage(stop);
    const mine = turn.current;
    setPlaying(true);
    void loadKit().then((k) => {
      if (mine !== turn.current) return;
      kit.current = k;
      loop.current = new Loop(k, () => latest.current, () => { stop(); ended.current?.(); });
      loop.current.start();
      const draw = () => {
        const l = loop.current;
        if (mine !== turn.current || !l) return;
        const beat = l.beatAt(heardAt(performance.now())) + 1e-6;
        const { beat: b } = latest.current;
        const bar = Math.floor(beat / barOf(b));
        const { list, length } = map.current;
        const pos = ((beat % length) + length) % length;
        const at = beat < 0 ? null : (list.filter((x) => x <= pos + 1e-6).pop() ?? 0);
        const count = beat < 0 && beat >= -barOf(b) ? countOf(b).filter((x) => x <= beat + barOf(b)).length : null;
        setShow((s) => (s.at === at && s.bar === bar && s.count === count ? s : { at, bar, count }));
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    });
  }, [stop]);

  useEffect(() => stop, [stop]);
  const since = useCallback((page: number) => (loop.current ? heardAt(page) - loop.current.timeOf(0) : null), []);
  const strike = useCallback((voice: "high" | "low") => kit.current?.hit(voice, Tone.immediate(), 0.7), []);
  return { playing, ...show, start, stop, since, strike };
}
