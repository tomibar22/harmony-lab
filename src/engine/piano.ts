import * as Tone from "tone";

/** The recorded keys, by MIDI number; the ones between are the nearest key, shifted a semitone or two. */
const FILES = import.meta.glob<string>("./piano/*.mp3", { query: "?url", import: "default", eager: true });

type Keys = Record<number, AudioBuffer>;

const URLS: Record<number, string> = Object.fromEntries(Object.entries(FILES).map(([p, url]) => [Number(p.match(/(\d+)\.mp3$/)![1]), url]));
/** The recorded keys, from the middle of the piano outwards. */
export const RECORDED = Object.keys(URLS).map(Number).sort((a, b) => Math.abs(a - 62) - Math.abs(b - 62));

/** The recorded key that a note is played from. The sampler looks for it in this same order, so a piano that is
 *  only partly here sounds exactly like the whole one. */
export function keyFor(midi: number, recorded = RECORDED): number {
  for (let i = 0; i < 128; i++) for (const k of [midi + i, midi - i]) if (recorded.includes(k)) return k;
  return recorded[0];
}

const here: Keys = {};
const coming = new Map<number, Promise<void>>();
function bring(key: number): Promise<void> {
  if (!coming.has(key))
    coming.set(
      key,
      readKey(URLS[key]).then((sound) => { here[key] = sound; }).catch((e) => {
        coming.delete(key);
        throw e;
      })
    );
  return coming.get(key)!;
}
let decoder: OfflineAudioContext | null = null;
async function readKey(url: string): Promise<AudioBuffer> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  decoder ??= new OfflineAudioContext(1, 1, 44100);
  return cutToOnset(await decoder.decodeAudioData(await res.arrayBuffer()));
}

/** Resolves when the keys that these notes need are here, or the whole piano; null when they cannot be had right now. */
export async function loadPiano(midis?: number[]): Promise<Keys | null> {
  try {
    await Promise.all([...new Set(midis ? midis.map((m) => keyFor(m)) : RECORDED)].map(bring));
    return here;
  } catch {
    return null;
  }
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

/** The rest of the piano comes quietly, three keys at a time, so that the first tap is already answered. */
let warming = false;
export async function warmPiano() {
  const net = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (warming || net?.saveData || /2g/.test(net?.effectiveType ?? "")) return;
  warming = true;
  const left = [...RECORDED];
  const work = async () => { for (let k = left.shift(); k !== undefined; k = left.shift()) await bring(k); };
  await Promise.all([work(), work(), work()]).catch(() => { warming = false; });
}

// not on the home page, where many only pass by: there the piano waits for a page with music, or for a tap
if (typeof window !== "undefined") {
  const idle = window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 600));
  const warm = () => idle(() => void warmPiano());
  const inside = () => !/^#?\/?$/.test(window.location.hash);
  const look = () => {
    if (inside()) warm();
    else window.addEventListener("hashchange", look, { once: true });
  };
  if (document.readyState === "complete") look();
  else window.addEventListener("load", look, { once: true });
}
