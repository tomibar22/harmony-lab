import { PointerEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { strikes } from "../engine/midi";
import { Rich } from "../workbook/Rich";
import { Beat, barOf, beatsOf, bpmOf, linesOf } from "./engine/line";
import { Hand, Tap, Verdict, judge, sayVerdict, targetsOf } from "./engine/judge";
import { LoopState, useLoop } from "./engine/loop";
import type { Spec } from "./engine/sounds";

/** How long to play, and what is taken away on the way. */
export type Session = {
  /** bars to play, after the count */
  bars: number;
  /** bars at the start in which the pattern itself is heard too */
  lead?: number;
  /** bars, from 0, in which everything is silent and only the player goes on */
  silent?: number[];
};

/** Twice with the pattern, twice without it, and the last time alone. */
export function sessionOf(beat: Beat): Session {
  const round = Math.max(1, Math.round(beatsOf(beat) / barOf(beat)));
  const rounds = round >= 4 ? 3 : round === 1 ? 6 : 4;
  const bars = round * rounds;
  return { bars, lead: round === 1 ? 2 : round, silent: Array.from({ length: round === 1 ? 2 : round }, (_, i) => bars - 1 - i).reverse() };
}

const LEFT = new Set(["KeyF", "KeyD", "KeyS", "KeyA"]);
const RIGHT = new Set(["KeyJ", "KeyK", "KeyL", "Space", "Enter"]);

/** Play along: a bar is counted, the hands join, and every stroke is weighed. */
export function useDrum(beat: Beat, session: Session, onVerdict: (v: Verdict) => void) {
  const taps = useRef<Tap[]>([]);
  const [struck, setStruck] = useState<{ hand: Hand; n: number } | null>(null);
  const two = linesOf(beat).length > 1;
  const spec = useMemo((): Spec => ({ beat, count: true, bars: session.bars, lead: session.lead ?? 0, silent: session.silent }), [beat, session]);
  const end = useCallback(() => onVerdict(judge(targetsOf(beat, session.bars), taps.current, 60 / bpmOf(beat), session.silent)), [beat, session, onVerdict]);
  const loop = useLoop(spec, end);
  const { playing, since, strike } = loop;
  const hit = useCallback((hand: Hand, page: number, quiet = false) => {
    const s = since(page);
    if (s === null) return;
    if (!quiet) strike(hand ? "low" : "high");
    setStruck((x) => ({ hand, n: (x?.n ?? 0) + 1 }));
    // a hand that joins during the count is only warming up
    if (s > -0.2) taps.current.push({ s, ...(two && { hand }) });
  }, [since, strike, two]);
  const begin = () => { taps.current = []; loop.start(); };

  useEffect(() => {
    if (!playing) return;
    const key = (e: KeyboardEvent) => {
      if (e.code === "Escape") { loop.stop(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const left = LEFT.has(e.code);
      if (!left && !RIGHT.has(e.code)) return;
      e.preventDefault();
      if (!e.repeat) hit(left && two ? 1 : 0, e.timeStamp);
    };
    window.addEventListener("keydown", key, { capture: true });
    const off = strikes((midi, _, at) => hit(two && midi < 60 ? 1 : 0, at, true));
    return () => { window.removeEventListener("keydown", key, { capture: true }); off(); };
  }, [playing, hit, two]); // eslint-disable-line react-hooks/exhaustive-deps
  return { loop, begin, hit, struck, two };
}
export type DrumState = ReturnType<typeof useDrum>;

const Bars = ({ session, bar }: { session: Session; bar: number | null }) => (
  <div className="rh-bars" dir="ltr" aria-hidden>
    {Array.from({ length: session.bars }, (_, i) => (
      <span key={i} className={`${session.silent?.includes(i) ? "alone" : i < (session.lead ?? 0) ? "led" : "with"}${bar === i ? " on" : ""}`} />
    ))}
  </div>
);
const phase = (session: Session, loop: LoopState): string => {
  if (loop.count !== null) return String(loop.count);
  if (loop.bar === null || loop.bar < 0) return "";
  return session.silent?.includes(loop.bar) ? "לבד" : loop.bar < (session.lead ?? 0) ? "יחד עם הדפוס" : "רק עם הליווי";
};

/** The place to strike. Two hands have a pad each, the left one on the left. */
export function Pads({ drum, session }: { drum: DrumState; session: Session }) {
  const { loop, hit, struck, two } = drum;
  const pad = (hand: Hand, name: string) => (
    <button type="button" className={`rh-pad${hand ? " low" : ""}${struck?.hand === hand ? (struck.n % 2 ? " a" : " b") : ""}`}
      onPointerDown={(e: PointerEvent) => { e.preventDefault(); hit(hand, e.timeStamp); }}
      aria-label={name}>
      <span>{two ? name : phase(session, loop)}</span>
    </button>
  );
  return (
    <div className="rh-play">
      <Bars session={session} bar={loop.bar} />
      {two && <p className="rh-phase" aria-live="polite">{phase(session, loop)}</p>}
      <div className="rh-pads" dir="ltr">
        {two && pad(1, "שמאל")}
        {pad(0, two ? "ימין" : "הקשה")}
      </div>
    </div>
  );
}

/** Where every stroke fell, against where it belongs. */
export function Traces({ verdict, beat, session }: { verdict: Verdict; beat: Beat; session: Session }) {
  const bar = barOf(beat);
  const spb = 60 / bpmOf(beat);
  const round = beatsOf(beat);
  const long = round * Math.max(1, Math.floor(8 / round));
  const bars = Math.max(...verdict.heard.map((h) => h.bar)) + 1;
  const rows = Math.ceil((bars * bar) / long);
  const [W, H] = [640, 26];
  const x = (t: number) => 14 + ((t % long) / long) * (W - 28);
  const row = (t: number) => Math.min(rows - 1, Math.max(0, Math.floor(t / long + 1e-6)));
  const y = (t: number, hand: Hand) => row(t) * H + 13 + (hand ? 5 : linesOf(beat).length > 1 ? -4 : 0);
  return (
    <svg className="rh-traces" viewBox={`0 0 ${W} ${rows * H}`} role="img" aria-label="ההקשות שלכם מול הדפוס">
      {session.silent?.map((b) => <rect key={b} className="alone" x={x(b * bar) - 6} y={row(b * bar) * H + 1} width={(bar / long) * (W - 28)} height={H - 2} rx="5" />)}
      {Array.from({ length: rows }, (_, i) => <line key={i} className="row" x1="6" x2={W - 6} y1={i * H + 13} y2={i * H + 13} />)}
      {verdict.heard.map((h, i) => {
        const [cx, cy] = [x(h.t), y(h.t, h.hand)];
        return (
          <g key={i}>
            <line className="mark" x1={cx} x2={cx} y1={cy - 8} y2={cy + 8} />
            {h.late === undefined ? <circle className="miss" cx={cx} cy={cy} r="4" /> : <circle className={Math.abs(h.late) <= 0.045 ? "good" : "far"} cx={cx + (h.late / spb / long) * (W - 28)} cy={cy} r="4.5" />}
          </g>
        );
      })}
      {verdict.extra.map((s, i) => { const t = Math.max(0, s / spb); return row(t) < rows ? <path key={i} className="extra" d={`M ${x(t) - 3.5} ${y(t, 0) - 3.5} l 7 7 m 0 -7 l -7 7`} /> : null; })}
    </svg>
  );
}

export const Said = (x: { verdict: Verdict; beat: Beat; session: Session }) => (
  <div className="rh-verdict" aria-live="polite">
    <Traces {...x} />
    <p className={x.verdict.ok ? "wb-ok" : "wb-bad"}><Rich text={sayVerdict(x.verdict)} /></p>
  </div>
);
