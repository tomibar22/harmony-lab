import { CSSProperties, KeyboardEvent, useSyncExternalStore } from "react";
import { Beat, Layer, ROLE_HE, Role, barOf, countOf, layersOf } from "./engine/line";

export type Tone = "ok" | "bad" | "active" | "soft" | "given";
export type CellAt = { role: Role; cell: number };
export type Tones = (x: CellAt) => Tone | null | undefined;

const SIGN_HE = { x: "הקשה", o: "הקשה נמוכה", X: "הקשה מודגשת", O: "הקשה נמוכה מודגשת", g: "נגיעה חרישית", b: "שתי ידיים", ".": "שקט" } as const;
/** the most places that stand on one line of a phone */
const MOST = 16;

/** Bars that go together on one line. Half a bar, when fingers need room for sixteen boxes. */
function systemsOf(layers: Layer[], bar: number, wide = false): { from: number; to: number; /** beats missing at the end of the last line */ short: number }[] {
  const beats = layers[0].line.beats;
  const bars = Math.ceil(beats / bar - 1e-6);
  const inBar = (l: Layer, i: number) => l.line.groups.filter((g) => g.t >= i * bar - 1e-6 && g.t < (i + 1) * bar - 1e-6).reduce((n, g) => n + g.cells.length, 0);
  const most = Math.max(1, ...layers.filter((l) => l.role !== "pulse").flatMap((l) => Array.from({ length: bars }, (_, i) => inBar(l, i))));
  const mid = bar / 2;
  const splits = layers.every((l) => l.line.groups.every((g) => Math.floor(g.t / mid + 1e-6) === Math.floor((g.t + g.span) / mid - 1e-6)));
  if (wide && most > 10 && Number.isInteger(mid) && splits)
    return Array.from({ length: bars * 2 }, (_, i) => ({ from: i * mid, to: Math.min(beats, (i + 1) * mid), short: 0 })).filter((s) => s.to > s.from + 1e-6);
  let per = Math.max(1, Math.min(Math.floor(MOST / most), Math.floor(8 / bar)));
  while (per > 1 && bars % per) per--;
  return Array.from({ length: Math.ceil(bars / per) }, (_, i) => ({ from: i * per * bar, to: Math.min(beats, (i + 1) * per * bar), short: bars > per ? Math.max(0, (i + 1) * per * bar - beats) : 0 }));
}

const NARROW = "(max-width: 480px)";
const usePhone = () => useSyncExternalStore(
  (f) => { const m = matchMedia(NARROW); m.addEventListener("change", f); return () => m.removeEventListener("change", f); },
  () => matchMedia(NARROW).matches,
  () => false,
);

/** Arrows walk along the places of a line, over the ends of beats. */
function walkCells(e: KeyboardEvent<HTMLElement>) {
  const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!by || !(document.activeElement instanceof HTMLElement)) return;
  const row = [...e.currentTarget.querySelectorAll<HTMLElement>(`button[data-role="${document.activeElement.dataset.role}"]`)];
  const next = row[row.indexOf(document.activeElement) + by];
  if (!next) return;
  e.preventDefault();
  next.focus();
}

/** A groove as rows of boxes: the beats above, and under them a row for every layer.
 *  A box that can be touched is a button. */
export function Grid({ beat, at, onCell, touch, tones, label = "רשת הדפוס" }: { beat: Beat; at?: number | null; onCell?: (x: CellAt) => void; /** the rows that can be touched; what is played, unless said */ touch?: Role[]; tones?: Tones; label?: string }) {
  const layers = layersOf(beat);
  const bar = barOf(beat);
  const phone = usePhone();
  const count = countOf(beat);
  const foot = layers.find((l) => l.role === "pulse");
  const feet = foot?.line.strokes.map((s) => s.t) ?? [];
  // a foot between the beats has a row of its own
  const rows = layers.filter((l) => l.role !== "pulse" || feet.some((t) => Math.abs(t - Math.round(t)) > 1e-6));
  const named = rows.length > 1;
  // two rows of unlike boxes: a stroke stands where its box begins, so that what sounds together stands together
  const unlike = named && rows.some((r) => r.line.groups.map((g) => g.cells.length / g.span).join() !== rows[0].line.groups.map((g) => g.cells.length / g.span).join());
  const hot = (t: number, len: number) => at !== null && at !== undefined && at >= t - 1e-6 && at < t + len - 1e-6;
  const can = (r: Role) => !!onCell && (touch ? touch.includes(r) : r !== "pulse" && r !== "time");
  return (
    <div className={`rh-grid${unlike ? " unlike" : ""}`} dir="ltr" role="group" aria-label={label} onKeyDown={walkCells}>
      {systemsOf(layers, bar, phone && !!onCell).map(({ from, to, short }) => (
        <div key={from} className="rh-sys">
          <div className="rh-row rh-beats" aria-hidden>
            {named && <span className="rh-name" />}
            {Array.from({ length: Math.ceil(to - from - 1e-6) }, (_, i) => from + i).map((t) => {
              const n = count.indexOf(t % bar);
              const struck = feet.some((x) => Math.abs(x - t) < 1e-6);
              return <span key={t} className={`rh-beat${struck ? " foot" : ""}${struck && hot(t, 1) ? " on" : ""}${t % bar === 0 ? " one" : ""}`}><i>{n >= 0 ? n + 1 : "·"}</i></span>;
            })}
            {short > 0 && <span style={{ flexGrow: short }} />}
          </div>
          {rows.map(({ role, line }) => (
            <div key={role} className={`rh-row ${role}`}>
              {named && <span className="rh-name">{ROLE_HE[role]}</span>}
              {line.groups.filter((g) => g.t >= from - 1e-6 && g.t < to - 1e-6).map((g) => (
                <span key={g.first} className={`rh-group${g.t % bar < 1e-6 ? " one" : ""}${(beat.feel ? !count.includes(g.t % bar) : g.cells.length === 1 && g.t % bar > 1e-6) ? " weak" : ""}`} style={{ flexGrow: g.span } as CSSProperties}>
                  {g.cells.map((sign, i) => {
                    const cell = g.first + i;
                    const len = g.span / g.cells.length;
                    const tone = tones?.({ role, cell });
                    const cls = `rh-cell s-${sign === "." ? "none" : sign === "X" ? "x loud" : sign === "O" ? "o loud" : sign}${hot(g.t + i * len, len) ? " on" : ""}${tone ? ` t-${tone}` : ""}`;
                    const say = `${ROLE_HE[role]}, פעמה ${Math.floor((g.t + i * len) % bar + 1e-6) + 1}, מקום ${i + 1} מתוך ${g.cells.length}: ${SIGN_HE[sign]}`;
                    return can(role) ? (
                      <button key={i} type="button" className={cls} data-role={role} data-cell={cell} aria-label={say} aria-pressed={sign !== "."} onClick={() => onCell!({ role, cell })}><i /></button>
                    ) : (
                      <span key={i} className={cls} data-role={role} data-cell={cell}><i /></span>
                    );
                  })}
                </span>
              ))}
              {short > 0 && <span className="rh-short" style={{ flexGrow: short }} />}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
