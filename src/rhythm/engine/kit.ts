/** The sounds of the rhythm book: the piano of the other books for what is played,
 *  a soft block of wood for the timeline, and a foot on the floor for the beat. */

import * as Tone from "tone";
import { loadPiano, pianoRoom, pianoVoice } from "../../engine/piano";
import type { Sound } from "./sounds";

export type Kit = { hit: (voice: Sound["voice"], at: number, vel: number) => void };

const NOTE = { high: 67, low: 60 } as const;
let kit: Promise<Kit> | null = null;

export async function loadKit(): Promise<Kit> {
  await Tone.start();
  return (kit ??= build());
}

async function build(): Promise<Kit> {
  const keys = await loadPiano(Object.values(NOTE));
  const room = pianoRoom();
  const piano = keys ? pianoVoice(keys) : new Tone.PolySynth(Tone.Synth, { volume: -9, oscillator: { type: "triangle" }, envelope: { attack: 0.005, decay: 0.2, sustain: 0.1, release: 0.4 } });
  piano.connect(room);
  if (!keys) kit = null; // the recordings did not arrive: try again next time
  const wood = new Tone.Synth({ volume: -9, oscillator: { type: "sine" }, envelope: { attack: 0.001, decay: 0.075, sustain: 0, release: 0.03 } }).connect(room);
  const skin = new Tone.MembraneSynth({ volume: -7, pitchDecay: 0.025, octaves: 1.4, oscillator: { type: "triangle" }, envelope: { attack: 0.002, decay: 0.14, sustain: 0, release: 0.04 } });
  skin.chain(new Tone.Filter(900, "lowpass"), room);
  const last = { wood: 0, skin: 0 }; // one string of time for each voice of one note
  const after = (v: keyof typeof last, at: number) => (last[v] = at <= last[v] ? last[v] + 0.001 : at);
  return {
    hit(voice, at, vel) {
      if (voice === "high" || voice === "low") piano.triggerAttackRelease(Tone.Frequency(NOTE[voice], "midi").toFrequency(), 0.22, at, vel * 0.85);
      else if (voice === "foot") skin.triggerAttackRelease("G2", 0.1, after("skin", at), vel);
      else wood.triggerAttackRelease(voice === "wood" ? 830 : voice === "one" ? 1245 : 990, 0.05, after("wood", at), vel);
    },
  };
}
