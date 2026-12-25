/** What every engraver shares: theme colours, key signatures, accidentals. */

import { RefObject, useEffect, useLayoutEffect, useState } from "react";
import { Accidental, StaveNote } from "vexflow";

export function cssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Bumps whenever the theme changes, so engraved colours get refreshed,
 *  and when a font arrives late, so numerals are measured again. */
export function useThemeVersion(): number {
  const [v, setV] = useState(0);
  useEffect(() => {
    const bump = () => setV((x) => x + 1);
    const mo = new MutationObserver(bump);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", bump);
    document.fonts?.addEventListener("loadingdone", bump);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", bump);
      document.fonts?.removeEventListener("loadingdone", bump);
    };
  }, []);
  return v;
}

/** The width an engraving's box offers, or 0 before it is known. */
export function useRoom(ref: RefObject<HTMLElement | null>): number {
  const [room, setRoom] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = Math.floor(el.clientWidth);
      if (w > 0) setRoom(w);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return room;
}

/** On a phone, set the notes closer together before shrinking them: the width
 *  asked for, down to the room there is, but never tighter than `least`. */
export const fitWidth = (asked: number, room: number, least: number) =>
  room > 0 && room < asked ? Math.min(asked, Math.max(room, least)) : asked;

const SHARP_ORDER = [3, 0, 4, 1, 5, 2, 6];
const MAJOR_SHARPS: Record<string, number> = {
  C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, "F#": 6, "C#": 7,
  F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6, Cb: -7,
};
const MINOR_SHARPS: Record<string, number> = {
  Am: 0, Em: 1, Bm: 2, "F#m": 3, "C#m": 4, "G#m": 5, "D#m": 6, "A#m": 7,
  Dm: -1, Gm: -2, Cm: -3, Fm: -4, Bbm: -5, Ebm: -6, Abm: -7,
};

/** Alteration each letter gets from a key signature. */
export function signatureAlters(keySig: string): number[] {
  const n = MAJOR_SHARPS[keySig] ?? MINOR_SHARPS[keySig] ?? 0;
  const out = [0, 0, 0, 0, 0, 0, 0];
  if (n > 0) SHARP_ORDER.slice(0, n).forEach((l) => (out[l] = 1));
  if (n < 0) [...SHARP_ORDER].reverse().slice(0, -n).forEach((l) => (out[l] = -1));
  return out;
}

const LETTERS = "cdefgab";
const ALTER: Record<string, number> = { "": 0, n: 0, "#": 1, "##": 2, b: -1, bb: -2 };
const SIGN: Record<number, string> = { [-2]: "bb", [-1]: "b", 0: "n", 1: "#", 2: "##" };

/** One entry of a line: its VexFlow keys, or null for a barline. */
export type AccidentalEntry = string[] | null;

/** Which accidental each notehead needs.
 *
 *  Examples without a metre are rows of chords, not measures: there an altered
 *  note carries its sign every time, so no chord depends on the one before it.
 *  With a metre the ordinary rule holds: a sign lasts to the end of its bar, and
 *  a note altered in the bar before is cancelled with a courtesy sign. */
export function accidentalsFor(entries: AccidentalEntry[], key: string, metred: boolean): (string | null)[][] {
  const sig = signatureAlters(key);
  let bar = new Map<string, number>(); // letter+octave → alteration in force
  let before = new Map<string, number>(); // the same, for the bar before
  return entries.map((keys) => {
    if (!keys) {
      before = bar;
      bar = new Map();
      return [];
    }
    const seen = new Map(bar);
    const signs = keys.map((k) => {
      const m = /^([a-g])(##|bb|#|b|n)?\/(\d)$/i.exec(k);
      if (!m) return null;
      const letter = LETTERS.indexOf(m[1].toLowerCase());
      const alter = ALTER[m[2] ?? ""];
      const at = `${letter}/${m[3]}`;
      const last = seen.get(at) ?? before.get(at) ?? sig[letter];
      bar.set(at, alter);
      const inBar = seen.get(at);
      if (metred && inBar !== undefined) return inBar === alter ? null : SIGN[alter];
      return alter !== sig[letter] || last !== alter ? SIGN[alter] : null;
    });
    return signs;
  });
}

export function addAccidentals(notes: (StaveNote | null)[], entries: AccidentalEntry[], key: string, metred: boolean) {
  accidentalsFor(entries, key, metred).forEach((signs, i) =>
    signs.forEach((s, k) => s && notes[i]?.addModifier(new Accidental(s), k))
  );
}

export function elementOf(note: unknown): SVGGElement | null {
  const n = note as { getSVGElement?: () => SVGGElement | undefined; attrs?: { el?: SVGGElement } };
  return n.getSVGElement?.() ?? n.attrs?.el ?? null;
}
