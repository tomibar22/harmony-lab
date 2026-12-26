/** A piano keyboard connected to the computer (Web MIDI).
 *
 *  One keyboard serves the whole page. Every place where notes are written may
 *  register to receive what is played; the one that was touched last gets it, and
 *  if none was, or it is out of sight, the one nearest the middle of the screen.
 *  Where the browser knows no MIDI (Safari, for one) nothing of this is shown. */

import { useSyncExternalStore } from "react";
import { pressNote, releaseNote } from "./audio";

export type KeysStatus = "none" | "off" | "asking" | "on" | "denied";
export type KeysState = { status: KeysStatus; /** the keyboards that are connected now */ names: string[]; /** the app sounds what is played */ sound: boolean };

const STORE = "hl-midi";
const SILENT = "hl-midi-silent";
/** notes struck this close together are a chord */
const TOGETHER = 60;

const kept = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const keep = (key: string, value: string | null) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* private mode */
  }
};

export type Played = { on: true; midi: number; vel: number } | { on: false; midi: number };
/** What a MIDI message says about a key; null for pedals, clocks and the rest. */
export function readMessage(data: ArrayLike<number>): Played | null {
  const kind = data[0] & 0xf0;
  if (data.length < 3 || (kind !== 0x90 && kind !== 0x80)) return null;
  // many keyboards let go of a key by striking it with no force
  return kind === 0x90 && data[2] > 0 ? { on: true, midi: data[1], vel: data[2] / 127 } : { on: false, midi: data[1] };
}

const possible = () => typeof navigator !== "undefined" && typeof navigator.requestMIDIAccess === "function";
let state: KeysState = { status: possible() ? "off" : "none", names: [], sound: kept(SILENT) !== "1" };
const watchers = new Set<() => void>();
const say = (patch: Partial<KeysState>) => {
  state = { ...state, ...patch };
  watchers.forEach((f) => f());
};

/* ---- who receives ---- */

export type Receiver = { el: () => HTMLElement | null; take: (midis: number[]) => void };
const receivers = new Set<Receiver>();
let holder: Receiver | null = null;

/** How far the middle of a place is from the middle of the screen; null when it cannot be seen. */
const distance = (r: Receiver): number | null => {
  const box = r.el()?.getBoundingClientRect();
  if (!box || !box.height || box.bottom < 0 || box.top > innerHeight) return null;
  return Math.abs((box.top + box.bottom) / 2 - innerHeight / 2);
};
function receiver(): Receiver | null {
  if (holder && distance(holder) !== null) return holder;
  const seen = [...receivers].flatMap((r) => { const d = distance(r); return d === null ? [] : [{ r, d }]; });
  return seen.sort((a, b) => a.d - b.d)[0]?.r ?? null;
}
export function claim(r: Receiver) {
  if (holder === r || !receivers.has(r)) return;
  holder = r;
  watchers.forEach((f) => f());
}
export function register(r: Receiver): () => void {
  receivers.add(r);
  if (receivers.size === 1) remember();
  return () => {
    receivers.delete(r);
    if (holder === r) holder = null;
  };
}

/** While someone plays along in time, every key counts at the moment it is struck, and not as a chord. */
type Strike = (midi: number, vel: number, at: number) => void;
let striker: Strike | null = null;
export function strikes(f: Strike): () => void {
  striker = f;
  if (!receivers.size) remember();
  return () => {
    if (striker === f) striker = null;
  };
}

/* ---- the keyboard ---- */

let access: MIDIAccess | null = null;
let pending: number[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;

function hear(e: MIDIMessageEvent) {
  const x = e.data && readMessage(e.data);
  if (!x || document.hidden || state.status !== "on") return;
  if (!x.on) {
    releaseNote(x.midi);
    return;
  }
  if (state.sound) void pressNote(x.midi, 0.25 + 0.7 * x.vel);
  if (striker) {
    striker(x.midi, x.vel, e.timeStamp);
    return;
  }
  if (!pending.includes(x.midi)) pending.push(x.midi);
  clearTimeout(timer);
  timer = setTimeout(() => {
    const chord = pending.sort((a, b) => a - b);
    pending = [];
    const to = receiver();
    if (!to) return;
    claim(to);
    to.take(chord);
  }, TOGETHER);
}

function listen() {
  if (!access) return;
  const names: string[] = [];
  access.inputs.forEach((input) => {
    if (input.state !== "connected") return;
    input.onmidimessage = hear;
    names.push(input.name?.trim() || "קלידים");
  });
  say({ status: "on", names });
}

/** Ask for the keyboards. The browser may put a question to the person. */
export async function connectKeys() {
  if (!possible() || state.status === "asking" || state.status === "on") return;
  say({ status: "asking" });
  try {
    access = await navigator.requestMIDIAccess();
    access.onstatechange = listen;
    keep(STORE, "1");
    listen();
  } catch {
    say({ status: "denied" });
  }
}
export function disconnectKeys() {
  access?.inputs.forEach((input) => (input.onmidimessage = null));
  if (access) access.onstatechange = null;
  access = null;
  keep(STORE, null);
  say({ status: "off", names: [] });
}
export function setKeysSound(sound: boolean) {
  keep(SILENT, sound ? null : "1");
  say({ sound });
}

/** Someone who has connected before finds the keyboard ready, but is never asked again out of nowhere. */
let looked = false;
function remember() {
  if (looked || !possible() || kept(STORE) !== "1") return;
  looked = true;
  navigator.permissions
    ?.query({ name: "midi" as PermissionName })
    .then((p) => (p.state === "granted" ? connectKeys() : undefined))
    .catch(() => undefined);
}

const watch = (f: () => void) => {
  watchers.add(f);
  return () => watchers.delete(f);
};
export const useKeysState = (): KeysState => useSyncExternalStore(watch, () => state);
export const useHolds = (r: Receiver): boolean => useSyncExternalStore(watch, () => holder === r);
