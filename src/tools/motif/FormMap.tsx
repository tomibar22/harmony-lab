import { midiOf } from "../../workbook/pitch";
import { barOf } from "../counterpoint/score";
import { Piece, sing } from "./compose";
import { barAt, isBlues, roleHe } from "./explain";
import { Extra, KIND_HE, Kind } from "./motif";

/** the family each form belongs to, for its colour */
export const TINT: Record<Kind | Extra, string> = {
  O: "own", orn: "own", hold: "own", home: "own", I: "turn", R: "turn", RI: "turn", wide: "size", narrow: "size", aug: "time", dim: "time", head: "bit", tail: "bit", peak: "peak",
};

/** The whole piece at one look: its parts, the line of the melody, and where the golden section falls. */
export function FormMap({ piece, at, picked, onPick }: { piece: Piece; at: number | null; picked: number | null; onPick: (i: number) => void }) {
  const bar = barOf(piece.ask.meter);
  const pre = piece.cells[0].shape.pre;
  const all = piece.chords.length * bar + pre;
  const song = sing(piece);
  const ms = song.map((n) => midiOf(n.p));
  const [low, high] = [Math.min(...ms), Math.max(...ms)];
  const x = (t: number) => `${((t + pre) / all) * 100}%`;
  const w = (d: number) => `${(d / all) * 100}%`;
  const long = piece.chords.length - piece.climax;
  return (
    <div className="mt-map" dir="ltr">
      <div className="mt-line">
        {piece.cells.map((c, i) => {
          const mine = song.filter((n) => n.cell === i);
          const from = mine[0].at;
          const size = mine[mine.length - 1].at + mine[mine.length - 1].dur - from;
          return (
            <button key={i} className={`mt-cell ${TINT[c.shape.kind]}${picked === i ? " sel" : ""}${at === i ? " on" : ""}`} style={{ left: x(from), width: w(size) }}
              aria-label={`${KIND_HE[c.shape.kind]}, תיבה ${barAt(piece, c.at)}`} aria-pressed={picked === i} title={KIND_HE[c.shape.kind]} onClick={() => onPick(i)}>
              {mine.map((n, k) => (
                <span key={k} style={{ left: `${((n.at - from) / size) * 100}%`, width: `calc(${(n.dur / size) * 100}% - 1px)`, bottom: `${8 + ((midiOf(n.p) - low) / Math.max(1, high - low)) * 80}%` }} />
              ))}
            </button>
          );
        })}
        <span className="mt-gold" style={{ left: x(piece.climax * bar) }} aria-hidden />
      </div>
      <div className="mt-parts">
        {piece.phrases.map((f, i) => (
          <span key={i} className={f.from >= piece.climax ? "down" : "up"} style={{ flex: `${f.bars} 1 0` }}>
            <b>{f.bars}</b>
            {f.bars / piece.chords.length > 0.11 && <small dir="rtl">{roleHe(piece, f.role)}</small>}
          </span>
        ))}
      </div>
      <p className="hz-note" dir="rtl">
        {isBlues(piece) ? "שלוש שורות של ארבע תיבות. השיא פותח את השלישית." : `חתך הזהב: ${piece.climax} תיבות עד השיא, ${long} אחריו.`}
      </p>
    </div>
  );
}
