import * as Tone from "tone";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadPiano, pianoRoom, pianoVoice } from "./piano";
import { enterStage, leaveStage, onStage } from "./stage";

/** A scheduled event: midi note(s) at `time` beats lasting `dur` beats.
 *  `idx` links the event to a rendered note for highlight sync (omit for accompaniment).
 *  `perc` plays the event as a non-pitched metronome click instead of a tone -
 *  for purely rhythmic material where pitch would only distract; "wood" is the soft block of wood
 *  that keeps the clave. */
export type SeqEvent = {
  midi: number | number[];
  time: number;
  dur: number;
  vel?: number;
  idx?: number;
  perc?: boolean | "wood";
};

type Voice = Tone.Sampler | Tone.PolySynth<Tone.Synth>;

let voice: Voice | null = null;
let room: Tone.Gain | null = null;
let click: Tone.NoiseSynth | null = null;
let clickFilter: Tone.Filter | null = null;
let wood: Tone.Synth | null = null;

/** the recorded keys that the voice already holds */
let strung = new Set<string>();

/** The voice every example plays on: a grand piano with felt on its hammers (see engine/piano).
 *  Only the keys that these notes need have to be here. */
async function ensureAudio(midis: number[]): Promise<Voice> {
  await Tone.start();
  const keys = await loadPiano(midis);
  if (!room) room = pianoRoom();
  if (!voice) {
    voice = keys
      ? pianoVoice(keys)
      : // the recordings did not arrive: a plain soft tone, and another try next time
        new Tone.PolySynth(Tone.Synth, {
          volume: -9,
          oscillator: { type: "triangle" },
          envelope: { attack: 0.01, decay: 0.28, sustain: 0.18, release: 1 },
        });
    voice.connect(room);
    strung = new Set(Object.keys(keys ?? {}));
  } else if (keys && voice instanceof Tone.Sampler) {
    for (const [key, sound] of Object.entries(keys)) {
      if (strung.has(key)) continue;
      voice.add(Number(key) as Tone.Unit.MidiNote, sound);
      strung.add(key);
    }
  }
  return voice;
}

/** Non-pitched metronome click: a short, dull tap that sits beside the piano,
 *  with accent carried by velocity, no sense of pitch. */
async function ensureClick(): Promise<Tone.NoiseSynth> {
  await Tone.start();
  if (!clickFilter) clickFilter = new Tone.Filter({ type: "bandpass", frequency: 1300, Q: 0.9 }).toDestination();
  if (!click) {
    click = new Tone.NoiseSynth({
      volume: 4,
      noise: { type: "pink" },
      envelope: { attack: 0.002, decay: 0.045, sustain: 0, release: 0.02 },
    }).connect(clickFilter);
  }
  return click;
}

/** The timeline of the rhythm book: a short sound of wood, high above the piano. */
async function ensureWood(): Promise<Tone.Synth> {
  await Tone.start();
  if (!room) room = pianoRoom();
  return (wood ??= new Tone.Synth({ volume: -9, oscillator: { type: "sine" }, envelope: { attack: 0.001, decay: 0.075, sustain: 0, release: 0.03 } }).connect(room));
}

/** Fade a voice down over a few ms and dispose just after, so a hard stop
 *  mid-waveform never clicks. Returns nothing; the caller nulls the slot. */
function fadeDispose(node: { volume: Tone.Param<"decibels">; dispose: () => void } | null) {
  if (!node) return;
  try {
    const t = Tone.now();
    node.volume.cancelScheduledValues(t);
    node.volume.rampTo(-Infinity, 0.03, t);
    setTimeout(() => node.dispose(), 70);
  } catch {
    node.dispose();
  }
}

/** Hard stop: events are pre-scheduled on the audio clock, and releaseAll only
 *  frees notes already sounding - disposing the voices is what cancels the rest.
 *  The next play lazily rebuilds them. */
function cancelScheduled() {
  fadeDispose(voice);
  fadeDispose(click);
  fadeDispose(wood);
  voice = null;
  click = null;
  wood = null;
}

export async function playNote(midi: number | number[], durSec = 0.9, vel = 0.8) {
  const midis = Array.isArray(midi) ? midi : [midi];
  const s = await ensureAudio(midis);
  const now = Tone.now();
  midis.forEach((m) =>
    s.triggerAttackRelease(Tone.Frequency(m, "midi").toFrequency(), durSec, now, vel / Math.sqrt(midis.length))
  );
}

/** Keys held down on a connected keyboard. */
const held = new Set<number>();

/** A key goes down and sounds until it is let go. */
export async function pressNote(midi: number, vel = 0.8) {
  // before the first tap on the page the browser keeps silent; do not let notes pile up
  if (typeof navigator !== "undefined" && navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  held.add(midi);
  const s = await ensureAudio([midi]);
  const note = Tone.Frequency(midi, "midi").toFrequency();
  if (held.has(midi)) s.triggerAttack(note, Tone.now(), vel);
  else s.triggerAttackRelease(note, 0.3, Tone.now(), vel);
}
export function releaseNote(midi: number) {
  if (!held.delete(midi) || !voice) return;
  voice.triggerRelease(Tone.Frequency(midi, "midi").toFrequency(), Tone.now());
}

/** Hook: play a sequence with per-event highlight callbacks. */
export function useSequencePlayer() {
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);
  const turn = useRef(0); // a stop while the piano is still loading cancels the start

  const stop = useCallback(() => {
    turn.current++;
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    // a silent player that leaves the page must not cut off the one that plays
    if (onStage(stop)) cancelScheduled();
    leaveStage(stop);
    setPlaying(false);
    setIndex(null);
  }, []);

  useEffect(() => stop, [stop]);

  const play = useCallback(
    async (events: SeqEvent[], bpm = 100, /** asked near the end of every round: once more? */ again?: () => boolean) => {
      enterStage(stop);
      stop();
      enterStage(stop);
      const mine = turn.current;
      setPlaying(true);
      const s = await ensureAudio(events.flatMap((e) => (e.perc ? [] : e.midi)));
      const c = events.some((e) => e.perc === true) ? await ensureClick() : null;
      const w = events.some((e) => e.perc === "wood") ? await ensureWood() : null;
      if (mine !== turn.current) return;
      const spb = 60 / bpm;
      const round = (now: number) => {
        const wait = (now - Tone.now()) * 1000;
        let end = 0;
        for (const ev of events) {
          const at = now + ev.time * spb;
          const dur = ev.dur * spb * 0.95;
          end = Math.max(end, ev.time * spb + ev.dur * spb);
          if (ev.perc === "wood") w?.triggerAttackRelease(830, 0.05, at, ev.vel ?? 0.5);
          else if (ev.perc) {
            // non-pitched tick; a fixed short duration reads cleaner than the note's length
            c?.triggerAttackRelease(0.03, at, ev.vel ?? 0.8);
          } else {
            const midis = Array.isArray(ev.midi) ? ev.midi : [ev.midi];
            midis.forEach((m) =>
              s.triggerAttackRelease(
                Tone.Frequency(m, "midi").toFrequency(),
                dur,
                at,
                (ev.vel ?? 0.8) / Math.sqrt(midis.length)
              )
            );
          }
          if (ev.idx !== undefined) {
            const i = ev.idx;
            timeouts.current.push(setTimeout(() => setIndex(i), ev.time * spb * 1000 + wait));
          }
        }
        // the next round begins on a beat
        const whole = Math.ceil(end / spb - 1e-6) * spb;
        timeouts.current.push(
          setTimeout(() => {
            if (again?.()) {
              timeouts.current = timeouts.current.slice(-24);
              return round(Math.max(now + whole, Tone.now() + 0.05));
            }
            timeouts.current.push(
              setTimeout(() => {
                setPlaying(false);
                setIndex(null);
              }, 420)
            );
          }, Math.max(0, end * 1000 + wait - 250))
        );
      };
      round(Tone.now() + 0.08);
    },
    [stop]
  );

  return { playing, index, play, stop };
}
