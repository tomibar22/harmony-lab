import { ReactNode, useState } from "react";
import { FigText, Widget, bidi } from "../components/ui";
import { Tabs } from "../counterpoint/Choice";
import { Example, Examples as TcExamples } from "../twentieth/lesson";
import { TcWorkbookPage } from "../twentieth/workbook/TcWorkbookPage";
import { Rich } from "../workbook/Rich";
import { BeatView, Way } from "./BeatView";
import type { Session } from "./Drum";
import type { Beat } from "./engine/line";
import type { BeatRule, BeatWant } from "./engine/rules";
import { RH_UNITS } from "./registry";
import { AskTask, BuildTask, DrumTask, SlipTask, SpotTask, WhichTask } from "./workbook/taskViews";
import { RhWorkbook, isOwn, slipOptions } from "./workbook/tasks";

export { Review, S } from "../twentieth/lesson";
export type { Example } from "../twentieth/lesson";

const HREF = "#/rhythm/";

/** A groove shown in a lesson, with what to notice in it. */
export type BeatExample = Beat & {
  label: string;
  note: string;
  ways?: Way[];
  /** how it is played along with, when the usual way does not fit */
  session?: Session;
  /** what is true of it: the tests hold it to that */
  is?: BeatWant[];
  /** and what it breaks on purpose */
  breaks?: BeatRule;
};

/** One idea in several grooves, side by side under tabs. Each can be heard and played. */
export function Beats({ title, items }: { title: string; items: BeatExample[] }) {
  const [at, setAt] = useState(0);
  const e = items[at];
  return (
    <Widget title={title}>
      <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} />
      <BeatView key={at} beat={e} ways={e.ways} session={e.session} label={e.label} />
      <p className="cp-note"><Rich text={e.note} /></p>
    </Widget>
  );
}

/** A lesson of this book, from its title to its last line. */
export const Lesson = ({ num, title, lede, children }: { num: number; title: string; lede: ReactNode; children: ReactNode }) => (
  <div>
    <div className="lesson-hero">
      <div className="unit-label">מקצב ומשקל · יחידה {num}</div>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </div>
    {children}
  </div>
);

export const Workbook = ({ data }: { data: RhWorkbook }) => (
  <TcWorkbookPage
    data={data}
    home={{ label: "מקצב ומשקל", href: HREF, store: "rh" }}
    own={(item, { saveKey, ...on }, ex) => {
      if (!isOwn(item)) return null;
      switch (item.kind) {
        case "build": return <BuildTask item={item} saveKey={saveKey} {...on} />;
        case "drum": return <DrumTask item={item} {...on} />;
        case "which": return <WhichTask item={item} {...on} />;
        case "spot": return <SpotTask item={item} {...on} />;
        case "slip": return <SlipTask item={item} options={slipOptions(ex.items)} {...on} />;
        case "ask": return <AskTask item={item} {...on} />;
      }
    }}
  />
);

/** The end of a lesson: its workbook, and the unit after it. */
export function Onward({ unitId, blurb, children }: { unitId: string; /** what waits in the workbook */ blurb: string; /** a word about the next unit */ children: ReactNode }) {
  const next = RH_UNITS.find((u) => u.num === Number(unitId) + 1);
  return (
    <>
      <div className="wb-cta">
        <div className="wb-cta-text">
          <b>ספר עבודה</b>
          <p>{blurb}</p>
        </div>
        <a className="next-link" href={`${HREF}${unitId}/workbook`}>לתרגול ←</a>
      </div>
      <div className="next-unit">
        <p style={{ margin: 0 }}>{bidi(children)}</p>
        {next?.ready && (
          <a className="next-link" href={`${HREF}${next.id}`}>
            המשיכו ליחידה {next.num}: <FigText text={next.title} /> ←
          </a>
        )}
      </div>
    </>
  );
}

/** Music in notes. This book listens to time, so it does not name the chords. */
export const Examples = (x: { title: string; items: Example[] }) => <TcExamples {...x} about={false} />;
