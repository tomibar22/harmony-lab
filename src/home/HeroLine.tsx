import { Suspense, lazy, useMemo, useRef, useState } from "react";
import { PlayIcon, StopIcon } from "../components/icons";
import { useRoom } from "../components/room";
import { readMusic } from "../twentieth/engine/music";
import { LINES, Line, barsOf, firstBars } from "./lines";
import { StaffLine, roomOf } from "./staff";

/** What the page draws; the sound arrives a moment later. */
export type HeroView = { line: Line; lit: number | null; playing: boolean; onPlay?: () => void; onNote?: (i: number) => void; onNext: () => void; room: number };
const Silent = (view: Pick<HeroView, "line" | "onNext" | "room">) => <HeroStaff {...view} lit={null} playing={false} />;
/** Without a network the sound may not come at all: the line is still there to be read. */
const Sounding = lazy(() => import("./HeroSound").then((m) => ({ default: m.HeroSound }), () => ({ default: Silent })));

const TURN = "hl-line";
/** a new line for every visit; within a visit it stays */
function firstLine(): number {
  try {
    const now = sessionStorage.getItem(TURN);
    if (now !== null) return Number(now) % LINES.length;
    const next = (Number(localStorage.getItem(TURN) ?? -1) + 1) % LINES.length;
    localStorage.setItem(TURN, String(next));
    sessionStorage.setItem(TURN, String(next));
    return next;
  } catch {
    return 0;
  }
}

const sizeFor = (room: number) => (room < 560 ? 9 : room < 960 ? 11 : 13);
/** as many bars as the page has room for */
function fit(line: Line, room: number): Line {
  const sp = sizeFor(room);
  for (let n = barsOf(line); n > 1; n--) {
    const m = firstBars(line, n);
    const r = readMusic(m);
    if (roomOf(r.voices[0].notes, r.bars!, m.sig ?? 0) * sp <= room) return m;
  }
  return firstBars(line, 1);
}

export function HeroLine() {
  const box = useRef<HTMLDivElement>(null);
  const width = useRoom(box);
  const [at, setAt] = useState(firstLine);
  const inner = Math.min(1180, width) - (width < 560 ? 40 : 72);
  const line = useMemo(() => fit(LINES[at], inner), [at, inner]);
  const next = () => {
    const to = (at + 1) % LINES.length;
    try {
      sessionStorage.setItem(TURN, String(to));
      localStorage.setItem(TURN, String(to));
    } catch {
      /* it simply starts over next time */
    }
    setAt(to);
  };
  const view = { line, onNext: next, room: width };
  return (
    <div className="hero-line" ref={box}>
      {width > 0 && (
        <Suspense fallback={<Silent {...view} />}>
          <Sounding key={`${at}-${line.s}`} {...view} />
        </Suspense>
      )}
    </div>
  );
}

export function HeroStaff({ line, lit, playing, onPlay, onNote, onNext, room }: HeroView) {
  const r = readMusic(line);
  const inner = Math.min(1180, room) - (room < 560 ? 40 : 72);
  const x0 = (room - inner) / 2;
  const [top, unit] = line.meter!;
  return (
    <>
      <StaffLine notes={r.voices[0].notes} bars={r.bars!} sig={line.sig ?? 0} meter={line.meter!} sp={sizeFor(room)} x0={x0} x1={x0 + inner} width={room} lit={lit} onNote={onNote} label={`${line.by}, ${top}/${unit}`} />
      <div className="hero-foot">
        <button className="hero-play" onClick={onPlay} disabled={!onPlay} aria-label={playing ? "עצירה" : `השמעה: ${line.by}`}>
          {playing ? <StopIcon /> : <PlayIcon />}
        </button>
        <p>
          <b>{line.by}</b>
          <a href={line.href}>{line.from}</a>
        </p>
        <button className="hero-next" onClick={onNext}>שורה אחרת</button>
      </div>
    </>
  );
}
