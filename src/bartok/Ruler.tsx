import { Part, rowsOf } from "./engine/golden";

/** Lengths on a line, left to right like the music: the whole on top, its parts below. */
export function Ruler({ part, at, pins = [], label }: {
  part: Part;
  /** how much has passed, in the units of the lengths */
  at?: number | null;
  /** thin lines across all the rows */
  pins?: { at: number; soft?: boolean }[];
  label: string;
}) {
  return (
    <div className="bb-ruler" role="img" aria-label={label}>
      {rowsOf(part).map((row, r) => {
        let from = 0;
        return (
          <div className="row" key={r}>
            {row.map(({ len, part: p }, i) => {
              const start = from;
              from += len;
              const on = at !== null && at !== undefined && at >= start && at < from;
              return (
                <div key={i} className={`seg${p ? (p.way ? ` ${p.way}` : "") : " none"}${on && p ? " on" : ""}`} style={{ flex: `${len} 1 0` }}>
                  {p && len}
                  {p?.name && len / part.len > 0.13 && <small>{p.name}</small>}
                </div>
              );
            })}
          </div>
        );
      })}
      {pins.map((x, i) => <span key={i} className={`pin${x.soft ? " soft" : ""}`} style={{ left: `${(x.at / part.len) * 100}%` }} />)}
    </div>
  );
}
