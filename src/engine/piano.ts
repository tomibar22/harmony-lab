import * as Tone from "tone";

/** The recorded keys, by MIDI number; the ones between are the nearest key, shifted a semitone or two. */
const FILES = import.meta.glob<string>("./piano/*.mp3", { query: "?url", import: "default", eager: true });

type Keys = Record<number, AudioBuffer>;

let loading: Promise<Keys | null> | null = null;

/** Fetches and decodes the piano once; null when it cannot be had right now. */
export function loadPiano(): Promise<Keys | null> {
  loading ??= readKeys().catch(() => {
    loading = null;
    return null;
  });
  return loading;
}

async function readKeys(): Promise<Keys> {
  const decoder = new OfflineAudioContext(1, 1, 44100);
  const keys = await Promise.all(
    Object.entries(FILES).map(async ([path, url]) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url}: ${res.status}`);
      const sound = await decoder.decodeAudioData(await res.arrayBuffer());
      return [Number(path.match(/(\d+)\.mp3$/)![1]), cutToOnset(sound)] as const;
    })
  );
  return Object.fromEntries(keys);
}

/** Browsers leave different amounts of silence before a decoded mp3: cut it, so notes start on time. */
export function cutToOnset(sound: AudioBuffer): AudioBuffer {
  const sides = Array.from({ length: sound.numberOfChannels }, (_, c) => sound.getChannelData(c));
  let peak = 0;
  for (const side of sides) for (const v of side) peak = Math.max(peak, Math.abs(v));
  let start = Math.min(...sides.map((side) => side.findIndex((v) => Math.abs(v) > peak * 0.02)).filter((i) => i >= 0));
  start = Math.max(0, start - Math.round(sound.sampleRate * 0.002));
  const cut = new AudioBuffer({
    length: sound.length - start,
    numberOfChannels: sound.numberOfChannels,
    sampleRate: sound.sampleRate,
  });
  sides.forEach((side, c) => cut.copyToChannel(side.subarray(start), c));
  return cut;
}

export function pianoVoice(keys: Keys): Tone.Sampler {
  return new Tone.Sampler({ urls: keys, release: 0.55, curve: "exponential", volume: -2 });
}

/** A small, quiet room around the piano. */
export function pianoRoom(): Tone.Gain {
  const input = new Tone.Gain(1);
  const out = new Tone.Limiter(-1.5).toDestination();
  input.connect(out);
  const walls = new Tone.Reverb({ decay: 1.3, preDelay: 0.015, wet: 1 });
  // no lows in the room, or the deeper notes seem to resonate on their own
  input.chain(new Tone.Filter(300, "highpass"), new Tone.Filter(2600, "lowpass"), walls, new Tone.Gain(0.26), out);
  return input;
}

// have the piano ready before the first tap, without holding up the page
if (typeof window !== "undefined") {
  const idle = window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 600));
  const warm = () => idle(() => void loadPiano());
  if (document.readyState === "complete") warm();
  else window.addEventListener("load", warm, { once: true });
}
