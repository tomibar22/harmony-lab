/** The bass and the drums that play with the piano. The strokes are recordings of Fluid R3 by
 *  Frank Wen (MIT licence), prepared by scripts/band.py; they are fetched when a band first plays. */

import * as Tone from "tone";
import { cutToOnset, loadPiano, pianoRoom, pianoVoice } from "./piano";

const FILES = import.meta.glob("./band/*.mp3", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

/** how loud each stroke stands in the band, and where: -1 is left */
const PLACE = {
  ride: [0.34, 0.3], bell: [0.36, 0.3], foot: [0.36, -0.25], hat: [0.3, -0.25], kick: [0.85, 0], snare: [0.6, -0.05], rim: [0.5, -0.05],
  tap: [0.6, -0.05], slap: [0.6, -0.05], swish: [0.62, -0.05], shaker: [0.3, 0.35], clave: [0.4, 0.2], cowbell: [0.3, 0.15],
  "conga-open": [0.62, -0.2], "conga-slap": [0.5, -0.2], "conga-low": [0.62, -0.25], guiro: [0.26, 0.35], timbale: [0.35, 0.1],
} as const;
export type Drum = keyof typeof PLACE;

export type Band = {
  bass: (midi: number, at: number, secs: number, vel: number) => void;
  drum: (what: Drum, at: number, vel: number) => void;
  piano: (midis: number[], at: number, secs: number, vel: number) => void;
  /** silence at once, without a click; `wake` opens the sound again */
  hush: () => void;
  wake: () => void;
};

let band: Promise<Band> | null = null;
export async function loadBand(): Promise<Band> {
  await Tone.start();
  return (band ??= build().catch((e) => {
    band = null;
    throw e;
  }));
}

async function build(): Promise<Band> {
  const decoder = new OfflineAudioContext(1, 1, 44100);
  const [keys, ...sounds] = await Promise.all([
    loadPiano(),
    ...Object.entries(FILES).map(async ([path, url]) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url}: ${res.status}`);
      return [path.match(/([\w-]+)\.mp3$/)![1], cutToOnset(await decoder.decodeAudioData(await res.arrayBuffer()))] as const;
    }),
  ]);
  const master = new Tone.Gain(1);
  master.connect(pianoRoom());
  const low: Record<number, AudioBuffer> = {};
  const strokes = new Map<string, Tone.ToneAudioBuffer>();
  for (const [name, sound] of sounds) {
    const n = /^bass-(\d+)$/.exec(name);
    if (n) low[Number(n[1])] = sound;
    else strokes.set(name, new Tone.ToneAudioBuffer(sound));
  }
  const bass = new Tone.Sampler({ urls: low, release: 0.09, attack: 0.002, curve: "exponential", volume: -1 }).connect(master);
  const piano = keys ? pianoVoice(keys) : null;
  piano?.connect(master);
  const sides = new Map<number, Tone.Panner>();
  const side = (pan: number) => {
    if (!sides.has(pan)) sides.set(pan, new Tone.Panner(pan).connect(master));
    return sides.get(pan)!;
  };
  const note = (m: number) => Tone.Frequency(m, "midi").toFrequency();
  return {
    bass: (midi, at, secs, vel) => void bass.triggerAttackRelease(note(midi), Math.max(0.05, secs), at, vel),
    drum(what, at, vel) {
      const [level, pan] = PLACE[what];
      const out = new Tone.Gain(level * vel).connect(side(pan));
      const src = new Tone.ToneBufferSource({ url: strokes.get(what)!, onended: () => { src.dispose(); out.dispose(); } }).connect(out);
      src.start(at);
    },
    piano: (midis, at, secs, vel) => midis.forEach((m) => piano?.triggerAttackRelease(note(m), secs, at, vel / Math.sqrt(midis.length))),
    hush() {
      const t = Tone.immediate();
      master.gain.cancelScheduledValues(t);
      master.gain.rampTo(0, 0.05, t);
      bass.releaseAll(t + 0.05);
      piano?.releaseAll(t + 0.05);
    },
    wake() {
      const t = Tone.immediate();
      master.gain.cancelScheduledValues(t);
      master.gain.rampTo(1, 0.01, t);
    },
  };
}
