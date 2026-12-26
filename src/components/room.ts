/** The size and the colours an engraving has to work with. */

import { RefObject, useEffect, useLayoutEffect, useState } from "react";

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
