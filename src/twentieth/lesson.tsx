import { ReactNode, useMemo, useState } from "react";
import { CellTone } from "../components/Passage";
import { Widget } from "../components/ui";
import { Tabs } from "../counterpoint/Choice";
import { Rich } from "../workbook/Rich";
import { note } from "../workbook/notes";
import { chordMusic, Music, readMusic } from "./engine/music";
import { RuleId, Want } from "./engine/rules";
import type { VoiceName } from "../engine/voiceLeading";
import { MusicView, Xray } from "./View";

/** A passage shown in a lesson, with what to notice in it. */
export type Example = Music & {
  label: string;
  note: string;
  /** whose music it is, when it comes from the repertoire */
  credit?: string;
  /** columns to point at */
  mark?: number[];
  /** only in this voice */
  markIn?: VoiceName;
  /** no line of tension under this one, when its story is another */
  level?: false;
  /** what is true of it: the tests hold it to that */
  is?: Want[];
  /** and what it breaks on purpose */
  breaks?: RuleId;
};

/** One idea in several versions, side by side under tabs. */
export function Examples({ title, items, curve, about = true }: { title: string; items: Example[]; curve?: boolean; /** says what a tapped chord is */ about?: boolean }) {
  const [at, setAt] = useState(0);
  const e = items[at];
  const tones = useMemo(() => {
    const r = readMusic(e);
    return e.mark ? r.voices.map((v, vi) => v.notes.map((_, i): CellTone | null => (e.mark!.includes(r.cols[vi][i]) && (!e.markIn || r.names[vi] === e.markIn) ? (e.breaks ? "bad" : "ok") : null))) : undefined;
  }, [e]);
  // colour alone does not reach every eye: the notes it points at carry a sign as well
  const marks = useMemo(() => {
    if (!e.mark || e.words) return undefined;
    return readMusic(e).onsets.map((_, c) => (e.mark!.includes(c) ? (e.breaks ? "✕" : "•") : null));
  }, [e]);
  return (
    <Widget title={title}>
      <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} />
      <MusicView key={at} music={e} tones={tones} marks={marks} markTones={marks?.map((m) => m && (e.breaks ? "bad" : "ok"))} paced caption={e.credit} about={about && !e.beat} curve={curve && e.level !== false} label={e.label} />
      <p className="cp-note"><Rich text={e.note} /></p>
    </Widget>
  );
}

/** One chord at a time, seen from the inside. */
export type Chord = { label: string; notes: string; note: string; sig?: number };

export function XrayTabs({ title, items }: { title: string; items: Chord[] }) {
  const [at, setAt] = useState(0);
  const c = items[at];
  const music = useMemo(() => chordMusic(c.notes, c.sig), [c]);
  const notes = useMemo(() => c.notes.split(/\s+/).map(note), [c]);
  return (
    <Widget title={title}>
      <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} />
      <div className="tc-pair" key={at}>
        <MusicView music={music} label={c.label} />
        <Xray notes={notes} />
      </div>
      <p className="cp-note"><Rich text={c.note} /></p>
    </Widget>
  );
}

export const S = ({ children }: { children: string }) => <span dir="ltr">{children}</span>;

export const Hero = ({ num, title, children }: { num: number; title: string; children: ReactNode }) => (
  <div className="lesson-hero">
    <div className="unit-label">המאה העשרים · יחידה {num}</div>
    <h1>{title}</h1>
    <p className="lede">{children}</p>
  </div>
);

export const Review = ({ items }: { items: [string, ReactNode][] }) => (
  <div className="review-grid">
    {items.map(([b, text]) => (
      <div key={b} className="review-chip"><b>{b}</b>{text}</div>
    ))}
  </div>
);
