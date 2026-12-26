/** Writing by playing: what every place for notes needs to receive a connected keyboard. */

import { RefObject, useEffect, useRef, useState } from "react";
import { SpelledPitch, midiOf, nameHeOf } from "./pitch";
import { Receiver, claim, connectKeys, disconnectKeys, register, setKeysSound, useHolds, useKeysState } from "../engine/midi";

/** `take` receives what was struck together, from the lowest key up. */
export function usePianoKeys(host: RefObject<HTMLElement | null>, active: boolean, take: (midis: number[]) => void): Receiver {
  const latest = useRef(take);
  latest.current = take;
  const [me] = useState<Receiver>(() => ({ el: () => host.current, take: (midis) => latest.current(midis) }));
  useEffect(() => {
    if (!active) return;
    const leave = register(me);
    const mine = () => claim(me);
    // the staff and its toolbar are one place
    const el = host.current?.parentElement;
    el?.addEventListener("pointerdown", mine);
    el?.addEventListener("focusin", mine);
    return () => {
      leave();
      el?.removeEventListener("pointerdown", mine);
      el?.removeEventListener("focusin", mine);
    };
  }, [active, me, host]);
  return me;
}

const statusText = (names: string[]) => (names.length ? names.join(", ") : "לא נמצאו קלידים. חברו אותם בכבל או בבלוטות', והם יופיעו כאן.");

/** The small sign of a keyboard, in the toolbar of every staff; nothing where the browser cannot listen. */
export function PianoKeysButton({ me, className = "pe-key", other, onRename }: {
  me: Receiver;
  className?: string;
  /** the other name of the active note: a key of the piano cannot tell which one was meant */
  other?: SpelledPitch | null;
  onRename?: (p: SpelledPitch) => void;
}) {
  const { status, names, sound } = useKeysState();
  const holds = useHolds(me);
  const [open, setOpen] = useState(false);
  if (status === "none") return null;
  const on = status === "on";
  // a white key is hardly ever meant by its other name
  const twoNames = other && [1, 3, 6, 8, 10].includes(midiOf(other) % 12);
  return (
    <>
      {on && twoNames && (
        <button className="wb-chip mk-rename" onClick={() => onRename?.(other)} aria-label={`לכתוב את אותו קליד בשם ${nameHeOf(other)}`}>
          = {nameHeOf(other)}
        </button>
      )}
      <button
        className={`${className} mk-button${on && names.length ? " on" : ""}${on && holds ? " live" : ""}`}
        aria-expanded={open}
        aria-label={on ? "קלידים מחוברים" : "חיבור קלידים"}
        title={on ? "קלידים" : "חיבור קלידים"}
        onClick={() => {
          setOpen(!open);
          if (!on) void connectKeys();
        }}
      >
        <svg viewBox="0 0 24 18" width="22" height="17" aria-hidden>
          <rect x="1" y="1" width="22" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.3 9v8M15.7 9v8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6.6 1h3.4v8.6H6.6zM14 1h3.4v8.6H14z" fill="currentColor" />
        </svg>
      </button>
      {open && status !== "off" && (
        <div className="mk-panel" dir="rtl" role="status">
          <span>
            {status === "asking" && "הדפדפן מבקש אישור…"}
            {status === "denied" && "הדפדפן חסם את הגישה לקלידים. אפשר לאשר אותה בהגדרות האתר."}
            {on && statusText(names)}
          </span>
          {on && (
            <span className="mk-actions">
              {names.length > 0 && (
                <button className={"wb-chip" + (sound ? " sel" : "")} aria-pressed={sound} onClick={() => setKeysSound(!sound)}>
                  צליל מהאפליקציה
                </button>
              )}
              <button className="wb-chip" onClick={() => { disconnectKeys(); setOpen(false); }}>
                ניתוק
              </button>
            </span>
          )}
          {on && names.length > 0 && <span className="mk-hint">נגנו צליל והוא ייכתב במקום המסומן. בכמה קולות אפשר לנגן אקורד שלם.</span>}
        </div>
      )}
    </>
  );
}
