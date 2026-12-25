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
      return [Number(path.match(/(\d+)\.mp3$/)![1]), fromOnset(sound)] as const;
    })
  );
  return Object.fromEntries(keys);
}

/** Browsers leave different amounts of silence before a decoded mp3: cut it, so notes start on time. */
function fromOnset(sound: AudioBuffer): AudioBuffer {
  const data = sound.getChannelData(0);
  let peak = 0;
  for (const v of data) peak = Math.max(peak, Math.abs(v));
  let start = data.findIndex((v) => Math.abs(v) > peak * 0.02);
  start = Math.max(0, start - Math.round(sound.sampleRate * 0.002));
  const cut = new AudioBuffer({ length: data.length - start, numberOfChannels: 1, sampleRate: sound.sampleRate });
  cut.copyToChannel(data.subarray(start), 0);
  return cut;
}

export function pianoVoice(keys: Keys): Tone.Sampler {
  return new Tone.Sampler({ urls: keys, release: 0.7, curve: "exponential", volume: 0 });
}

/** A small, warm living room around the piano. */
export function pianoRoom(): Tone.Gain {
  const input = new Tone.Gain(1);
  const out = new Tone.Limiter(-1.5).toDestination();
  input.connect(out);
  const walls = new Tone.Reverb({ decay: 1.3, preDelay: 0.012, wet: 1 });
  input.chain(new Tone.Filter(1800, "lowpass"), walls, new Tone.Gain(0.3), out);
  return input;
}

// have the piano ready before the first tap, without holding up the page
if (typeof window !== "undefined") {
  const idle = window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 600));
  const warm = () => idle(() => void loadPiano());
  if (document.readyState === "complete") warm();
  else window.addEventListener("load", warm, { once: true });
}
