/** The band on the clock of the sound card: chorus after chorus, written just before it is played. */

import * as Tone from "tone";
import { useCallback, useEffect, useRef, useState } from "react";
import { Band, loadBand } from "../../engine/band";
import { enterStage, leaveStage } from "../../engine/stage";
import { heardAt } from "../../rhythm/engine/loop";
import { Bar, Home } from "../solo/chart";
import { Chorus, FeelId, Hush, Stroke, chorus, ending, feelOf, played, silentAt } from "./groove";

const AHEAD = 0.18;
export type Player = "bass" | "drums" | "piano";
export type Setlist = {
  /** the bars and the key of every chorus, from 0 */
  page: (n: number) => { bars: Bar[]; home: Home };
  feel: FeelId;
  bpm: number;
  on: Record<Player, boolean>;
  hush: Hush;
  seed: number;
};
export type Now = { count: number | null; chorus: number; bar: number; beat: number; silent: boolean; ending: boolean };

class Stand {
  private timer: ReturnType<typeof setInterval> | undefined;
  private anchor = { s: 0, beat: 0 };
  private done = 0;
  private spb = 1;
  private book: { from: number; c: Chorus }[] = [];
  /** the beat of the last chord, once somebody asked for it */
  private stopAt: number | null = null;
  constructor(private band: Band, private set: () => Setlist, private onEnd: () => void) {}

  start() {
    const { feel, bpm } = this.set();
    this.spb = 60 / bpm;
    this.done = -feelOf(feel)!.meter;
    this.anchor = { s: Tone.immediate() + 0.12, beat: this.done };
    this.band.wake();
    this.timer = setInterval(this.fill, 25);
    this.fill();
  }
  stop() {
    clearInterval(this.timer);
    this.band.hush();
  }
  timeOf = (beat: number) => this.anchor.s + (beat - this.anchor.beat) * this.spb;
  beatAt = (s: number) => this.anchor.beat + (s - this.anchor.s) / this.spb;
  private get meter() {
    return feelOf(this.set().feel)!.meter;
  }
  /** the chorus that is played at a beat; it is written when it is first needed */
  private at(beat: number) {
    for (;;) {
      const n = this.book.length;
      const last = this.book[n - 1];
      const hit = this.book.findIndex((x) => beat < x.from + x.c.length - 1e-6);
      if (hit >= 0) return { n: hit, ...this.book[hit] };
      const { page, feel, seed } = this.set();
      const from = last ? last.from + last.c.length : 0;
      this.book.push({ from, c: chorus({ ...page(n), then: page(n + 1).bars, feel, seed: seed + n, from: last?.c.last ?? null, before: from / this.meter }) });
    }
  }
  /** the style changed: what was not played yet is written anew */
  rewrite() {
    const { n, from, c } = this.at(Math.max(0, this.done));
    const { page, feel, seed } = this.set();
    this.book = this.book.slice(0, n);
    this.book.push({ from, c: { ...chorus({ ...page(n), then: page(n + 1).bars, feel, seed: seed + n, from: c.last, before: from / this.meter }), length: c.length } });
  }
  /** go on to the end of this chorus, and land */
  finish() {
    const { from, c } = this.at(Math.max(0, this.beatAt(Tone.immediate()) + 1));
    this.stopAt = from + c.length;
  }
  private hit(s: Stroke, at: number, secs: number, vel = s.vel) {
    if (!this.set().on[s.who]) return;
    if (s.who === "bass") this.band.bass(s.midi, at, secs, vel);
    else if (s.who === "drums") this.band.drum(s.drum, at, vel);
    else this.band.piano(s.midis, at, secs, vel);
  }
  private fill = () => {
    const set = this.set();
    const { feel, bpm, hush, seed } = set;
    const f = feelOf(feel)!;
    const spb = 60 / bpm;
    if (Math.abs(spb - this.spb) > 1e-9) {
      this.anchor = { s: this.timeOf(this.done), beat: this.done };
      this.spb = spb;
    }
    const now = Tone.immediate();
    const to = this.beatAt(now + AHEAD);
    if (to > this.done) {
      const start = Math.max(this.done, this.beatAt(now - 0.02));
      const within = (t: number) => t >= start - 1e-6 && t < to - 1e-6;
      for (let b = -f.meter; b < 0; b++) if (within(b)) this.band.drum("rim", this.timeOf(b), b === -f.meter ? 1.7 : 1.25);
      for (let t = Math.max(0, start); t < to && (this.stopAt === null || t < this.stopAt - 1e-6); ) {
        const { from, c } = this.at(t);
        for (const s of c.strokes) {
          const b = from + s.t;
          if (!within(b)) continue;
          const bar = Math.floor(b / f.meter + 1e-6);
          if (silentAt(bar, hush, seed)) continue;
          // nothing rings into the silence
          const until = silentAt(bar + 1, hush, seed) ? (bar + 1) * f.meter - b : Infinity;
          const at = this.timeOf(played(b, f.swung, bpm));
          this.hit(s, Math.max(now, at), Math.min(s.dur, until) * spb);
          if (s.who === "drums" && s.drum === "kick" && s.t % f.meter === 0 && bar > 0 && silentAt(bar - 1, hush, seed)) this.hit({ who: "drums", drum: "bell", t: 0, dur: 0, vel: 0.5 }, Math.max(now, at), 0.1);
        }
        t = from + c.length;
      }
      if (this.stopAt !== null && within(this.stopAt)) {
        const { n, c } = this.at(this.stopAt - 0.5);
        const { bars, home } = set.page(n);
        for (const s of ending(home, bars[0][0].sym, c.last)) this.hit(s, Math.max(now, this.timeOf(this.stopAt)), s.dur * spb);
      }
      this.done = to;
    }
    if (this.stopAt !== null && this.beatAt(now) > this.stopAt + 4) this.onEnd();
  };
  /** what is heard at this moment of the page */
  see(): Now {
    const { hush, seed } = this.set();
    const beat = this.beatAt(heardAt(performance.now())) + 1e-6;
    const m = this.meter;
    if (beat < 0) return { count: Math.max(1, Math.floor(beat + m) + 1), chorus: 0, bar: 0, beat: 0, silent: false, ending: false };
    const over = this.stopAt !== null && beat >= this.stopAt;
    const { n, from } = this.at(over ? this.stopAt! - 0.5 : beat);
    return { count: null, chorus: n, bar: over ? 0 : Math.floor((beat - from) / m), beat: over ? 0 : Math.floor(beat % m), silent: !over && silentAt(Math.floor(beat / m), hush, seed), ending: over };
  }
}

export function useBand(set: Setlist) {
  const [state, setState] = useState<"off" | "loading" | "on" | "failed">("off");
  const [now, setNow] = useState<Now | null>(null);
  const [last, setLast] = useState(false);
  const latest = useRef(set);
  latest.current = set;
  const stand = useRef<Stand | null>(null);
  const turn = useRef(0);

  const stop = useCallback(() => {
    turn.current++;
    stand.current?.stop();
    stand.current = null;
    leaveStage(stop);
    setState((s) => (s === "failed" ? s : "off"));
    setNow(null);
    setLast(false);
  }, []);
  const start = useCallback(() => {
    enterStage(stop);
    stop();
    enterStage(stop);
    const mine = turn.current;
    setState("loading");
    loadBand().then((band) => {
      if (mine !== turn.current) return;
      stand.current = new Stand(band, () => latest.current, stop);
      stand.current.start();
      setState("on");
      const draw = () => {
        if (mine !== turn.current || !stand.current) return;
        const n = stand.current.see();
        setNow((o) => (o && (Object.keys(n) as (keyof Now)[]).every((k) => o[k] === n[k]) ? o : n));
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }, () => { if (mine === turn.current) { stop(); setState("failed"); } });
  }, [stop]);
  useEffect(() => stop, [stop]);
  const finish = useCallback(() => { stand.current?.finish(); setLast(true); }, []);
  const rewrite = useCallback(() => stand.current?.rewrite(), []);
  return { state, now, last, start, stop, finish, rewrite };
}
