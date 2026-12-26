/** The twenty-four keys in a circle: where one is, and where one has already played. */

import { useRef } from "react";
import { Mode, keyOf, nameHeOf } from "../../workbook/pitch";
import { TOUR } from "./drills";

type At = { sharps: number; mode: Mode };
export const keyId = (k: At) => `${k.sharps}${k.mode === "major" ? "M" : "m"}`;

export function Wheel({ at, done, can, onPick }: { at: At; done: string[]; can: (mode: Mode) => boolean; onPick: (k: At) => void }) {
  const box = useRef<SVGSVGElement>(null);
  const open = TOUR.filter((k) => can(k.mode));
  const go = (k: At) => {
    onPick(k);
    requestAnimationFrame(() => box.current?.querySelector<SVGGElement>('[aria-checked="true"]')?.focus());
  };
  return (
    <svg className="pn-wheel" ref={box} viewBox="0 0 260 260" role="radiogroup" aria-label="הסולם"
      onKeyDown={(e) => {
        const step = { ArrowRight: -1, ArrowUp: -1, ArrowLeft: 1, ArrowDown: 1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const i = open.findIndex((k) => keyId(k) === keyId(at));
        go(open[(i + step + open.length) % open.length]);
      }}>
      {TOUR.map((k) => {
        const [r, dot] = k.mode === "major" ? [108, 20] : [66, 16];
        const a = ((k.sharps * 30 - 90) * Math.PI) / 180;
        const [x, y] = [130 + r * Math.cos(a), 130 + r * Math.sin(a)];
        const here = keyId(k) === keyId(at);
        const key = keyOf(k.sharps, k.mode);
        const live = can(k.mode);
        return (
          <g key={keyId(k)} role="radio" aria-checked={here} aria-disabled={!live} tabIndex={here ? 0 : -1} aria-label={`${key.nameHe}${done.includes(keyId(k)) ? ", כבר נוגן" : ""}`}
            className={`pn-spot${here ? " here" : ""}${done.includes(keyId(k)) ? " done" : ""}${live ? "" : " off"}`} onClick={() => live && onPick(k)}>
            <circle cx={x} cy={y} r={dot} />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={k.mode === "major" ? 13 : 11.5}>{`\u200f${nameHeOf(key.tonic)}\u200f`}</text>
          </g>
        );
      })}
      <text x={130} y={127} textAnchor="middle" fontSize={12} className="pn-count">{done.length || ""}</text>
      <text x={130} y={142} textAnchor="middle" fontSize={11} className="pn-count">{done.length ? `מתוך ${open.length}` : ""}</text>
    </svg>
  );
}
