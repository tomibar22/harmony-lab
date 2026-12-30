import * as Tone from "tone";
import { useCallback, useEffect, useRef, useState } from "react";
import { enterStage, leaveStage, onStage } from "../../engine/stage";
import { cutToOnset } from "../../engine/piano";
import { Art, inst } from "./instruments";
import { brightness, loudness } from "./balance";
import { Hit } from "./score";

/** The orchestra's sounds: one folder for each instrument or way of playing, one file for every few semitones
 *  (scripts/orchestra.py). Held sounds loop from 1.0 s to 2.8 s, so a note lasts as long as it is written. */
const FILES = import.meta.glob<string>("../sounds/*/*.mp3", { query: "?url", import: "default", eager: true });
const PIANO = import.meta.glob<string>("../../engine/piano/*.mp3", { query: "?url", import: "default", eager: true });

const URLS: Record<string, Record<string, string>> = {};
for (const [path, url] of Object.entries(FILES)) {
  const [, folder, key] = path.match(/sounds\/([^/]+)\/([^/]+)\.mp3$/)!;
  (URLS[folder] ??= {})[key] = url;
}
for (const [path, url] of Object.entries(PIANO)) (URLS.piano ??= {})[path.match(/(\d+)\.mp3$/)![1]] = url;

/** The folders whose sound dies away by itself. */
const RINGS = new Set(["vnsP", "vasP", "vcsP", "cbsP", "hp", "timp", "glk", "xyl", "mar", "vib", "chm", "cel", "hpsd", "gtr", "mand", "drums", "piano"]);
const LOOP: [number, number] = [1.0, 2.8];
/** ringing sounds that the player stops when the note is over */
const DAMPED = new Set(["xyl", "mar", "glk", "cel", "hpsd", "gtr", "mand"]);

export const keysOf = (folder: string) => Object.keys(URLS[folder] ?? {}).filter((k) => /^\d+$/.test(k)).map(Number).sort((a, b) => a - b);
export function nearest(folder: string, midi: number): number {
  const keys = keysOf(folder);
  return keys.reduce((b, k) => (Math.abs(k - midi) < Math.abs(b - midi) ? k : b), keys[0]);
}

const here = new Map<string, AudioBuffer>();
const coming = new Map<string, Promise<AudioBuffer>>();
let decoder: OfflineAudioContext | null = null;
function bring(folder: string, key: string | number): Promise<AudioBuffer> {
  const id = `${folder}/${key}`;
  if (!coming.has(id)) {
    const url = URLS[folder]?.[String(key)];
    if (!url) return Promise.reject(new Error(`no sound: ${id}`));
    coming.set(id, fetch(url).then(async (res) => {
      if (!res.ok) throw new Error(`${url}: ${res.status}`);
      decoder ??= new OfflineAudioContext(1, 1, 44100);
      const b = await decoder.decodeAudioData(await res.arrayBuffer());
      // what the encoder puts before the sound: the loop points are counted from the sound
      const cut = folder === "piano" ? cutToOnset(b) : trimSilence(b);
      here.set(id, cut);
      return cut;
    }).catch((e) => { coming.delete(id); throw e; }));
  }
  return coming.get(id)!;
}
function trimSilence(b: AudioBuffer): AudioBuffer {
  const d = b.getChannelData(0);
  let i = 0;
  while (i < d.length && Math.abs(d[i]) < 1e-4) i++;
  if (i === 0) return b;
  const out = new AudioBuffer({ length: b.length - i, numberOfChannels: 1, sampleRate: b.sampleRate });
  out.copyToChannel(d.subarray(i), 0);
  return out;
}

/** Which folder a hit is played from. */
export function folderOf(h: Pick<Hit, "inst" | "art" | "solo">): string {
  const i = inst(h.inst);
  if (i.family === "strings") {
    if (h.art === "pizz") return i.sound.pizz!;
    if (h.art === "trem") return i.sound.trem!;
    if (h.solo) return i.sound.solo!;
  }
  if (h.art === "mute" && i.sound.mute) return i.sound.mute;
  return i.sound.arco;
}

/** Loads what these hits need. */
export async function loadHits(hits: Pick<Hit, "inst" | "art" | "solo" | "midi">[]): Promise<boolean> {
  const need = new Set<string>();
  for (const h of hits) {
    const f = folderOf(h);
    const drum = inst(h.inst).drum;
    for (const m of h.midi) need.add(`${f}/${drum ?? nearest(f, m)}`);
  }
  try {
    await Promise.all([...need].map((id) => { const [f, k] = id.split("/"); return bring(f, k); }));
    return true;
  } catch {
    return false;
  }
}

// ——— the hall ———
let hall: { input: Tone.Gain; out: Tone.Gain } | null = null;
let live: AudioScheduledSourceNode[] = [];
function theHall() {
  if (hall) return hall;
  const out = new Tone.Gain(1);
  out.chain(new Tone.Limiter(-1), Tone.getDestination());
  const input = new Tone.Gain(0.55);
  input.connect(out);
  const walls = new Tone.Reverb({ decay: 2.4, preDelay: 0.025, wet: 1 });
  input.chain(new Tone.Filter(180, "highpass"), walls, new Tone.Gain(0.32), out);
  hall = { input, out };
  return hall;
}
function silence() {
  if (!hall) return;
  const old = hall;
  const t = Tone.now();
  old.out.gain.cancelScheduledValues(t);
  old.out.gain.rampTo(0, 0.04, t);
  const stopped = live;
  live = [];
  setTimeout(() => {
    stopped.forEach((s) => { try { s.stop(); } catch { /* already done */ } });
    old.input.dispose();
    old.out.dispose();
  }, 90);
  hall = null;
}

const db = (x: number) => 10 ** (x / 20);

/** One note, on the audio clock: `at` and `dur` in seconds. */
function sound(h: Hit, at: number, dur: number, midi: number) {
  const ctx = Tone.getContext().rawContext as AudioContext;
  const i = inst(h.inst);
  const folder = folderOf(h);
  const key = i.drum ?? nearest(folder, midi);
  const buf = here.get(`${folder}/${key}`);
  if (!buf) return;
  const rings = RINGS.has(folder);
  const art: Art = h.art;
  const short = h.stacc || art === "spicc" || art === "legno";
  const len = short ? Math.min(dur, art === "legno" ? 0.09 : 0.14) : dur;

  let src: AudioScheduledSourceNode;
  if (art === "harm" && i.family === "strings") {
    // a flageolet: almost a pure tone, with a slow vibrato
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    const wob = ctx.createOscillator();
    const depth = ctx.createGain();
    wob.frequency.value = 5.2;
    depth.gain.value = o.frequency.value * 0.004;
    wob.connect(depth).connect(o.frequency);
    wob.start(at); wob.stop(at + len + 0.6);
    live.push(wob);
    src = o;
  } else {
    const b = ctx.createBufferSource();
    b.buffer = buf;
    b.playbackRate.value = typeof key === "string" ? 1 : 2 ** ((midi - key) / 12);
    if (!rings) { b.loop = true; b.loopStart = LOOP[0]; b.loopEnd = LOOP[1]; }
    // a slide: the pitch moves all through the note, a little slowly at first
    if (h.glide) {
      const r = b.playbackRate.value;
      b.playbackRate.setValueAtTime(r, at + len * 0.15);
      b.playbackRate.exponentialRampToValueAtTime(r * 2 ** (h.glide / 12), at + len * 0.95);
    }
    src = b;
  }

  // the filter: how bright the dynamic is, and what the way of playing takes away or adds
  const f = ctx.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = brightness(i, h.dyn);
  f.Q.value = 0.5;
  let last: AudioNode = f;
  const colour = (type: BiquadFilterType, freq: number, q: number, gain = 0) => {
    const g = ctx.createBiquadFilter();
    g.type = type; g.frequency.value = freq; g.Q.value = q; g.gain.value = gain;
    last.connect(g);
    last = g;
  };
  let level = loudness(i, midi, h.dyn, { solo: h.solo, players: h.players }) + (h.accent ? 4 : 0);
  if (art === "pont") { colour("highpass", 700, 0.7); colour("peaking", 3200, 1.2, 9); level -= 2; }
  if (art === "tasto") { f.frequency.value = Math.min(f.frequency.value, 1300); level -= 3; }
  if (art === "sord") { f.frequency.value = Math.min(f.frequency.value, 2000); colour("peaking", 900, 1, -4); level -= 4; }
  if (art === "legno") { colour("highpass", 900, 0.7); level -= 6; }
  if (art === "harm") level -= 10;
  if (art === "stopped") { colour("highpass", 500, 0.7); colour("peaking", 2400, 3, 12); level -= 4; }
  if (art === "mute" && !i.sound.mute) { colour("bandpass", 1300, 0.9); level -= 3; }
  if (art === "mute" && i.sound.mute) level -= 2;

  const g = ctx.createGain();
  const peak = db(level - 6);
  const attack = rings || short ? 0.004 : h.legato ? 0.05 : i.family === "strings" ? 0.03 : 0.012;
  const release = rings ? 0.04 : short ? 0.05 : i.family === "brass" ? 0.12 : 0.2;
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + attack);
  if (h.dynTo !== undefined) g.gain.linearRampToValueAtTime(db(loudness(i, midi, h.dynTo, { solo: h.solo, players: h.players }) - 6), at + len);
  const end = rings ? at + Math.max(len, buf.duration * 0.98) : at + len + (h.legato ? 0.06 : 0);
  // a ringing sound is damped only when it is short on purpose (pizzicato, harp) or longer than the note
  const damp = rings && (short || DAMPED.has(folder)) ? Math.min(end, at + len + 0.25) : end;
  g.gain.setValueAtTime(h.dynTo !== undefined ? db(loudness(i, midi, h.dynTo) - 6) : peak, Math.max(at + attack, damp - release));
  g.gain.linearRampToValueAtTime(0, damp);

  // flutter-tongue: the air stops and starts twenty times a second
  if (art === "flz") {
    const lfo = ctx.createOscillator();
    const amt = ctx.createGain();
    lfo.frequency.value = 21; amt.gain.value = peak * 0.45;
    lfo.connect(amt).connect(g.gain);
    lfo.start(at); lfo.stop(damp + 0.05);
    live.push(lfo);
  }

  src.connect(f);
  last.connect(g);
  Tone.connect(g, theHall().input);
  src.start(at);
  src.stop(damp + 0.05);
  live.push(src);
}

/** Plays hits; `beat` is told each moment something starts. Returns a stop. */
export async function playHits(hits: Hit[], bpm: number, beat?: (t: number) => void, timers: ReturnType<typeof setTimeout>[] = []): Promise<number> {
  await Tone.start();
  await loadHits(hits.flatMap((h) => h.art === "trem" && inst(h.inst).family !== "strings" ? [] : [h]));
  const spb = 60 / bpm;
  const now = Tone.now() + 0.1;
  let end = 0;
  for (const h of hits) {
    const at = now + h.time * spb;
    const dur = Math.max(0.06, h.dur * spb * (h.legato ? 1 : 0.94));
    // a roll on a drum, or a tremolo on anything but strings, is many quick strokes
    if (h.art === "trem" && inst(h.inst).family !== "strings") {
      const step = 0.07;
      for (let t = 0; t < dur - 0.02; t += step) for (const m of h.midi) sound({ ...h, dyn: Math.max(0, h.dyn - 1), stacc: false }, at + t, step * 1.6, m);
    } else for (const m of h.midi) sound(h, at, dur, m);
    end = Math.max(end, (h.time + h.dur) * spb);
  }
  if (beat) {
    const lead = (now - Tone.now()) * 1000;
    for (const t of [...new Set(hits.map((h) => h.start))]) timers.push(setTimeout(() => beat(t), t * spb * 1000 + lead));
  }
  return end;
}

/** Hook: a score that plays, with the moment that sounds now. */
export function useOrchestra() {
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState<number | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const turn = useRef(0);

  const stop = useCallback(() => {
    turn.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (onStage(stop)) silence();
    leaveStage(stop);
    setPlaying(false);
    setAt(null);
  }, []);
  useEffect(() => stop, [stop]);

  const play = useCallback(async (hits: Hit[], bpm = 80) => {
    enterStage(stop);
    stop();
    enterStage(stop);
    const mine = ++turn.current;
    setPlaying(true);
    await Tone.start();
    await loadHits(hits);
    if (mine !== turn.current) return;
    const end = await playHits(hits, bpm, (t) => setAt(t), timers.current);
    timers.current.push(setTimeout(() => { if (mine === turn.current) { setPlaying(false); setAt(null); leaveStage(stop); } }, end * 1000 + 700));
  }, [stop]);

  return { playing, at, play, stop };
}

/** One note now, as a tap on an instrument. */
export async function tap(id: string, midi: number, x: { art?: Art; dyn?: number; solo?: boolean; secs?: number } = {}) {
  await Tone.start();
  const h: Hit = { part: 0, inst: id, midi: [midi], time: 0, dur: x.secs ?? 1.2, dyn: x.dyn ?? 4, art: x.art ?? "arco", solo: x.solo, start: 0 };
  await playHits([h], 60);
}
