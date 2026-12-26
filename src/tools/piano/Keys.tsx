/** The part of a piano that one hand plays on. Keys stay down until they are lifted. */

import { useEffect, useRef, useState } from "react";
import { mod12 } from "../../engine/chords";

export type Tone = "down" | "ok" | "bad" | "show" | "lock";
type Props = { from: number; to: number; tones: Record<number, Tone>; onKey?: (midi: number) => void; label: string; names: (midi: number) => string };

const WHITE = [0, 2, 4, 5, 7, 9, 11];
const isWhite = (m: number) => WHITE.includes(mod12(m));

export function Keys({ from, to, tones, onKey, label, names }: Props) {
  const lo = isWhite(from) ? from : from - 1;
  const hi = isWhite(to) ? to : to + 1;
  const all = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const whites = all.filter(isWhite);
  const w = 100 / whites.length;
  // one stop of the Tab key; arrows walk from key to key
  const [at, setAt] = useState(whites[0]);
  const box = useRef<HTMLDivElement>(null);
  const walking = useRef(false);
  useEffect(() => {
    if (walking.current) box.current?.querySelector<HTMLButtonElement>(`[data-key="${at}"]`)?.focus();
    walking.current = false;
  }, [at]);
  const stop = at >= lo && at <= hi ? at : whites[0];
  return (
    <div className="pn-keys" dir="ltr" role="group" aria-label={label} ref={box}
      onKeyDown={(e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        walking.current = true;
        setAt(Math.max(lo, Math.min(hi, stop + step)));
      }}>
      {all.map((m) => {
        const white = isWhite(m);
        const before = whites.filter((x) => x < m).length;
        return (
          <button key={m} data-key={m} type="button" tabIndex={m === stop ? 0 : -1}
            className={`pn-key ${white ? "white" : "black"}${tones[m] ? ` ${tones[m]}` : ""}`}
            style={white ? { left: `${before * w}%`, width: `${w}%` } : { left: `${before * w - w * 0.3}%`, width: `${w * 0.6}%` }}
            aria-label={names(m)} aria-pressed={!!tones[m] && tones[m] !== "show"} disabled={!onKey}
            onClick={() => { setAt(m); onKey?.(m); }}>
            {mod12(m) === 0 && <small>{`C${m / 12 - 1}`}</small>}
          </button>
        );
      })}
    </div>
  );
}
