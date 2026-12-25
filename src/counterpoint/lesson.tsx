import { ReactNode, useMemo, useState } from "react";
import { CellTone } from "../components/Passage";
import { Widget, usePlayer } from "../components/ui";
import { RuleId } from "../engine/voiceLeading";
import { Rich } from "../workbook/Rich";
import { nameHeOf } from "../workbook/pitch";
import { note } from "../workbook/notes";
import { PieceText, readPiece } from "./engine/piece";
import { checkPiece } from "./engine/species";
import { Reduction, boneNotes } from "./engine/surface";
import { Numbers, PieceView, Roll, Span, Tag, paintPiece } from "./PieceView";

/** A short passage shown in a lesson, with what to notice in it. */
export type Example = PieceText & {
  label: string;
  note: string;
  /** notes to point at: [voice, note] */
  mark?: [number, number][];
  /** the rule it breaks on purpose; the tests hold it to that */
  breaks?: RuleId;
  /** remarks a fragment may have though nobody speaks of them */
  allow?: RuleId[];
  spans?: Span[];
  tags?: Tag[];
};

export const Tabs = ({ labels, at, onPick }: { labels: string[]; at: number; onPick: (i: number) => void }) => (
  <div className="tabs" role="tablist" style={{ direction: "rtl" }}>
    {labels.map((x, i) => (
      <button key={x} role="tab" aria-selected={at === i} onClick={() => onPick(i)}>
        <Rich text={x} />
      </button>
    ))}
  </div>
);

/** One idea in several versions, side by side under tabs. */
export function Examples({ title, items, numbers = "intervals", roll }: { title: string; items: Example[]; numbers?: Numbers; roll?: boolean }) {
  const [at, setAt] = useState(0);
  const e = items[at];
  return (
    <Widget title={title} foot={items.length > 1 ? <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} /> : undefined}>
      <One key={at} e={e} numbers={numbers} roll={roll} />
      <p className="cp-note">
        <Rich text={e.note} />
      </p>
    </Widget>
  );
}

function One({ e, numbers, roll }: { e: Example; numbers: Numbers; roll?: boolean }) {
  const player = usePlayer();
  const piece = useMemo(() => readPiece(e), [e]);
  const [lines, setLines] = useState(!!roll);
  const tones = useMemo(() => {
    const out = piece.parts.map((p) => p.notes.map((): CellTone | null => null));
    e.mark?.forEach(([v, i]) => (out[v][i] = e.breaks ? "bad" : "ok"));
    if (!e.mark && e.breaks) return paintPiece(piece, checkPiece(piece).filter((r) => r.rule === e.breaks));
    return out;
  }, [e, piece]);
  return (
    <>
      <PieceView
        piece={piece}
        numbers={numbers}
        tones={tones}
        player={player}
        spans={e.spans}
        tags={e.tags}
        label={e.label}
        extra={
          <button className="wb-quiet" aria-pressed={lines} onClick={() => setLines((x) => !x)}>
            {lines ? "בלי ציור הקווים" : "ציור הקווים"}
          </button>
        }
      />
      {lines && <Roll piece={piece} player={player} />}
    </>
  );
}

/** One note is missing. Try each candidate, hear it, and read what it does. */
export type Fit = PieceText & {
  label: string;
  /** voice and number of the missing note; the model holds a good one */
  gap: [number, number];
  tries: string[];
  allow?: RuleId[];
  /** a word on the ones that work */
  good?: Record<string, string>;
};

export const fillGap = (f: Fit, text: string): PieceText => ({
  ...f,
  voices: f.voices.map((v, i) => {
    if (i !== f.gap[0]) return v;
    let k = -1;
    return v
      .split(/\s+/)
      .map((t, j) => {
        if (j === 0 || t === "|") return t;
        k += 1;
        return k === f.gap[1] ? text + (/[whqe]$/.exec(t)?.[0] ?? "") : t;
      })
      .join(" ");
  }),
});

export function WhatFits({ title, items }: { title: string; items: Fit[] }) {
  const [at, setAt] = useState(0);
  const f = items[at];
  return (
    <Widget title={title} foot={items.length > 1 ? <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} /> : undefined}>
      <OneFit key={at} f={f} />
    </Widget>
  );
}

function OneFit({ f }: { f: Fit }) {
  const [tried, setTried] = useState<string[]>([]);
  const now = tried[tried.length - 1] ?? null;
  const verdict = (t: string) => checkPiece(readPiece(fillGap(f, t))).filter((r) => !f.allow?.includes(r.rule));
  const piece = useMemo(() => {
    const p = readPiece(now ? fillGap(f, now) : f);
    return now ? p : { ...p, parts: p.parts.map((x, v) => (v === f.gap[0] ? { ...x, notes: x.notes.map((n, i) => (i === f.gap[1] ? null : n)) } : x)) };
  }, [f, now]);
  const found = now ? verdict(now) : [];
  const bad = found.some((r) => r.severity === "error");
  const tones = piece.parts.map((p, v) => p.notes.map((_, i): CellTone | null => (now && v === f.gap[0] && i === f.gap[1] ? (bad ? "bad" : found.length ? "warn" : "ok") : null)));
  return (
    <>
      <PieceView piece={piece} tones={tones} numbers={now ? "intervals" : false} />
      <div className="cp-tries" role="group" aria-label="צלילים לניסיון">
        {f.tries.map((t) => {
          const r = tried.includes(t) ? verdict(t) : null;
          const state = !r ? "" : r.some((x) => x.severity === "error") ? " bad" : r.length ? " warn" : " ok";
          return (
            <button key={t} className={`wb-option${state}`} aria-pressed={now === t} onClick={() => setTried((l) => [...l.filter((x) => x !== t), t])}>
              {nameHeOf(note(t))}
              {f.tries.filter((x) => x[0] === t[0]).length > 1 && <small> {Number(t.slice(-1)) >= 5 ? "גבוה" : "נמוך"}</small>}
            </button>
          );
        })}
      </div>
      <p className="cp-note" aria-live="polite">
        {!now ? "צליל אחד חסר. נסו כל אחד מהצלילים ושמעו מה הוא עושה." : found.length ? found[0].message + "." : <Rich text={f.good?.[now] ?? "מתאים."} />}
      </p>
    </>
  );
}

export const Note = ({ children }: { children: ReactNode }) => <p className="cp-note">{children}</p>;

/** A piece of music, and what is left of it once the ornaments are taken away. */
export type Story = {
  label: string;
  /** whose music it is; original passages say so */
  credit: string;
  note: string;
  music: PieceText;
  /** letters of the chord in each equal stretch, e.g. "GBD CEG": the tests hold the ornaments to them */
  chords?: string;
  spans?: Span[];
  tags?: Tag[];
  /** simpler and simpler versions, down to the skeleton */
  steps: (Reduction & { label: string; note: string; spans?: Span[]; tags?: Tag[]; numbers?: Numbers; allow?: RuleId[]; /** a version with notes of its own, not drawn from the music */ loose?: true })[];
};

export function Layers({ title, items }: { title: string; items: Story[] }) {
  const [at, setAt] = useState(0);
  return (
    <Widget title={title} foot={items.length > 1 ? <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} /> : undefined}>
      <OneStory key={at} s={items[at]} />
    </Widget>
  );
}

export function OneStory({ s }: { s: Story }) {
  const [level, setLevel] = useState(0);
  const player = usePlayer();
  const music = useMemo(() => readPiece(s.music), [s]);
  const steps = useMemo(() => s.steps.map((x) => readPiece(x)), [s]);
  // the simplest version that still goes bar by bar with the music
  const last = s.steps.reduce((k, x, i) => (x.loose ? k : i), 0);
  const bones = s.steps[last];
  const drawn = !bones.loose;
  const kept = useMemo(() => (drawn ? boneNotes(s.music, bones) : music.parts.map(() => new Set<number>())), [s, bones, drawn, music]);
  const step = level ? s.steps[level - 1] : null;
  const pick = (i: number) => {
    player.stop();
    setLevel(i);
  };
  return (
    <>
      <div className="cp-levels" dir="rtl" role="radiogroup" aria-label="שכבות">
        {["המוזיקה", ...s.steps.map((x) => x.label)].map((x, i) => (
          <button key={x} role="radio" aria-checked={level === i} className={"wb-chip" + (level === i ? " sel" : "")} onClick={() => pick(i)}>
            {x}
          </button>
        ))}
      </div>
      {step ? (
        <PieceView key={level} piece={steps[level - 1]} numbers={step.numbers ?? "intervals"} spans={step.spans} tags={step.tags} player={player} label={step.label} />
      ) : (
        <PieceView key="music" piece={music} tones={music.parts.map((p, v) => p.notes.map((_, i): CellTone | null => (kept[v].has(i) ? "mark" : null)))} spans={s.spans} tags={s.tags} player={player} label="המוזיקה" caption={s.credit} />
      )}
      <Roll key={`r${level}`} piece={step ? steps[level - 1] : music} bones={step?.loose || !drawn ? undefined : steps[last]} player={player} />
      <p className="cp-note">
        <Rich text={step ? step.note : s.note} />
      </p>
    </>
  );
}
