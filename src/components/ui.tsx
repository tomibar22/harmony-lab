import { ReactNode, useEffect, useRef, useState } from "react";
import { SeqEvent, useSequencePlayer } from "../engine/audio";
import { RATES, paceNow, setPace, usePace } from "../engine/pace";
import { EN } from "../lang";
import { LoopIcon, PlayIcon, StopIcon } from "./icons";
import { FigText, bidi } from "./text";

export { Deg, Fig, FigText, Rn, bidi } from "./text";

export type Player = ReturnType<typeof useSequencePlayer>;

/* ---------- play button bound to a sequence player ---------- */
export function PlayButton({
  label,
  events,
  bpm = 100,
  player,
  ghost,
}: {
  label: ReactNode;
  events: SeqEvent[];
  bpm?: number;
  player: Player;
  ghost?: boolean;
}) {
  return (
    <button
      className={`play-btn${ghost ? " ghost" : ""}${player.playing ? " playing" : ""}`}
      onClick={() => (player.playing ? player.stop() : void player.play(events, bpm))}
    >
      {player.playing ? <StopIcon /> : <PlayIcon />}
      {player.playing ? "עצרו" : label}
    </button>
  );
}

/** The play button of an example, with two small companions: slower, and round and round. */
export function PlayRow({ label, events, bpm = 100, player, ghost }: { label: ReactNode; events: SeqEvent[]; bpm?: number; player: Player; ghost?: boolean }) {
  const { rate, loop } = usePace();
  const start = () => void player.play(events, bpm * paceNow().rate, () => paceNow().loop);
  return (
    <span className="play-row">
      <button className={`play-btn${ghost ? " ghost" : ""}${player.playing ? " playing" : ""}`} onClick={() => (player.playing ? player.stop() : start())}>
        {player.playing ? <StopIcon /> : <PlayIcon />}
        {player.playing ? "עצרו" : label}
      </button>
      <button
        className={"play-opt" + (rate < 1 ? " on" : "")}
        aria-label={`מהירות ${Math.round(rate * 100)} אחוז`}
        title="מהירות"
        onClick={() => { setPace({ rate: RATES[(RATES.indexOf(rate) + 1) % RATES.length] }); if (player.playing) start(); }}
      >
        <span dir="ltr">{Math.round(rate * 100)}%</span>
      </button>
      <button className={"play-opt" + (loop ? " on" : "")} aria-pressed={loop} aria-label="שוב ושוב" title="שוב ושוב" onClick={() => setPace({ loop: !loop })}>
        <LoopIcon />
      </button>
    </span>
  );
}

/** Convenience: a widget-local player. */
export function usePlayer() {
  return useSequencePlayer();
}

/* ---------- widget frame ---------- */
export function Widget({
  title,
  children,
  foot,
  legend,
}: {
  title: string;
  children: ReactNode;
  foot?: ReactNode;
  legend?: ReactNode;
}) {
  return (
    <figure className="widget" style={{ margin: "1.6rem 0" }}>
      <div className="w-head">
        <figcaption className="w-title"><FigText text={title} /></figcaption>
        {legend && <div className="legend">{legend}</div>}
      </div>
      <div className="w-body">{children}</div>
      {foot && <div className="w-foot">{foot}</div>}
    </figure>
  );
}

/* ---------- lesson scaffolding ---------- */
export function Section({
  id,
  num,
  title,
  children,
}: {
  id: string;
  num: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id={id} ref={ref} className={`lesson-section reveal${visible ? " visible" : ""}`} data-toc={title}>
      <h2>
        <span className="secnum">{num}</span>
        <span><FigText text={title} /></span>
      </h2>
      <div className="prose">{bidi(children)}</div>
    </section>
  );
}

export function Callout({ label, children, insight }: { label: string; children: ReactNode; insight?: boolean }) {
  return (
    <aside className={`callout${insight ? " insight" : ""}`}>
      <span className="c-label">{label}</span>
      {children}
    </aside>
  );
}

/* ---------- glossary term: Hebrew + inline English gloss, hover for the definition ---------- */
export function Term({ he, en, def }: { he: string; en: string; def: string }) {
  const tip = useRef<HTMLSpanElement>(null);
  const placeRef = useRef<() => void>(() => {});

  // keep the bubble inside the screen: near an edge it slides sideways
  useEffect(() => {
    const place = () => {
      const el = tip.current;
      if (!el) return;
      el.style.transition = "none"; // measure the resting place, not a frame of the animation
      el.style.setProperty("--shift", "0px");
      const r = el.getBoundingClientRect();
      const room = document.documentElement.clientWidth - 8;
      const shift = r.left < 8 ? 8 - r.left : r.right > room ? room - r.right : 0;
      el.style.setProperty("--shift", `${Math.round(shift)}px`);
      el.getBoundingClientRect();
      el.style.transition = "";
    };
    placeRef.current = place;
    place();
    const ro = new ResizeObserver(place);
    ro.observe(document.documentElement);
    void document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, []);

  return (
    <span className="term" tabIndex={0} onPointerEnter={() => placeRef.current()} onFocus={() => placeRef.current()}>
      <span className="term-he">{he}</span>
      {he !== en && !EN && <> <span className="term-en" dir="ltr">{en}</span></>}
      <span className="tip" role="tooltip" ref={tip}><FigText text={def} /></span>
    </span>
  );
}
