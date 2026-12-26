/** The map: home in the middle, major keys on squares and minor keys on circles. */

import { useRef } from "react";
import { NumeralText } from "../../workbook/Rich";
import { nameHeOf } from "../../workbook/pitch";
import { Region } from "./map";
import { RINGS } from "./words";

export type Mark = "ok" | "bad" | "lit";
type Props = {
  regions: Region[];
  /** the regions of the way, in order; the first is home */
  route?: Region[];
  marks?: Record<string, Mark>;
  /** regions that are not in play now */
  dim?: (r: Region) => boolean;
  onPick: (r: Region) => void;
  label: string;
};

export function MapView({ regions, route = [], marks = {}, dim, onPick, label }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const xs = regions.map((r) => r.x);
  const ys = regions.map((r) => r.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const [cols, rows] = [x1 - x0 + 1, y1 - y0 + 1];
  const spot = (r: Region) => [r.x - x0 + 0.5, y1 - r.y + 0.5];
  const stops = (r: Region) => route.flatMap((s, i) => (s.id === r.id && i > 0 && r.ring ? [i] : []));
  return (
    <div className="rg-map" dir="ltr" role="group" aria-label={label} ref={box} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, aspectRatio: `${cols} / ${rows}` }}
      onKeyDown={(e) => {
        const way = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
        const at = regions.find((r) => r.id === (document.activeElement as HTMLElement)?.dataset?.region);
        if (!way || !at) return;
        e.preventDefault();
        // the nearest region on that side
        const next = regions.map((r) => ({ r, along: (r.x - at.x) * way[0] + (r.y - at.y) * way[1], aside: Math.abs((r.x - at.x) * way[1]) + Math.abs((r.y - at.y) * way[0]) }))
          .filter((c) => c.along > 0).sort((a, b) => a.along + 2 * a.aside - (b.along + 2 * b.aside))[0];
        if (next) box.current?.querySelector<HTMLElement>(`[data-region="${next.r.id}"]`)?.focus();
      }}>
      <svg viewBox={`0 0 ${cols} ${rows}`} aria-hidden>
        {route.slice(1).map((to, i) => {
          const [[ax, ay], [bx, by]] = [spot(route[i]), spot(to)];
          const [dx, dy] = [bx - ax, by - ay];
          const len = Math.hypot(dx, dy) || 1;
          // a little bend to one side, so that the way back does not hide the way there
          const [mx, my] = [(ax + bx) / 2 - (dy / len) * 0.28, (ay + by) / 2 + (dx / len) * 0.28];
          return <path key={i} d={`M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`} />;
        })}
      </svg>
      {regions.map((r) => {
        const seen = stops(r);
        return (
          <button key={r.id} data-region={r.id} type="button" tabIndex={r.ring === 0 ? 0 : -1}
            className={`rg-spot ${r.mode} ring${r.ring}${seen.length ? " on" : ""}${marks[r.id] ? ` ${marks[r.id]}` : ""}${dim?.(r) ? " dim" : ""}`}
            style={{ gridColumn: r.x - x0 + 1, gridRow: y1 - r.y + 1 }} aria-label={`${r.key.nameHe}, ${RINGS[r.ring]}${seen.length ? `, תחנה ${seen.join(" ו־")}` : ""}`} aria-pressed={!!seen.length} onClick={() => onPick(r)}>
            <b dir="rtl">{nameHeOf(r.key.tonic)}</b>
            <small>{r.ring === 0 ? "הבית" : <NumeralText n={r.roman} />}</small>
            {seen.length > 0 && <i>{seen.join(",")}</i>}
          </button>
        );
      })}
    </div>
  );
}
