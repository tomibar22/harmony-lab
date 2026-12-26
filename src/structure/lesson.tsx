import { ReactNode, useState } from "react";
import { FigText, Widget, bidi } from "../components/ui";
import { Tabs } from "../counterpoint/Choice";
import { TcWorkbookPage } from "../twentieth/workbook/TcWorkbookPage";
import { Rich } from "../workbook/Rich";
import { GrowLab } from "./GrowLab";
import { LayersView } from "./LayersView";
import type { Seed } from "./engine/grow";
import type { Layered } from "./engine/layers";
import { ST_UNITS } from "./registry";
import { GrowTask, NameTask, PeelTask, ReadTask, SkelTask } from "./workbook/taskViews";
import { StWorkbook, isOwn } from "./workbook/tasks";

export { Review, S, Examples } from "../twentieth/lesson";
export type { Example } from "../twentieth/lesson";

const HREF = "#/structure/";

/** A passage with its layers, and what to notice in them. */
export type Peeled = Layered & {
  label: string;
  note: string;
  /** whose music it is */
  credit?: string;
  /** the layer one begins with */
  start?: number;
};
/** A skeleton to grow, and a word about it. */
export type Planted = Seed & { label: string; note: string };

/** One idea in several passages, side by side under tabs. Each can be peeled. */
export function Layers({ title, items }: { title: string; items: Peeled[] }) {
  const [at, setAt] = useState(0);
  const e = items[at];
  return (
    <Widget title={title}>
      <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} />
      {e.credit && <p className="wb-solution-label" dir="auto">{e.credit}</p>}
      <LayersView key={at} music={e} start={e.start} label={e.label} />
      <p className="cp-note"><Rich text={e.note} /></p>
    </Widget>
  );
}

export function Garden({ title, items }: { title: string; items: Planted[] }) {
  const [at, setAt] = useState(0);
  return (
    <Widget title={title}>
      <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} />
      <GrowLab key={at} seed={items[at]} note={items[at].note} />
    </Widget>
  );
}

export const Lesson = ({ num, title, lede, children }: { num: number; title: string; lede: ReactNode; children: ReactNode }) => (
  <div>
    <div className="lesson-hero">
      <div className="unit-label">שמיעה מבנית · יחידה {num}</div>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </div>
    {children}
  </div>
);

export const Workbook = ({ data }: { data: StWorkbook }) => (
  <TcWorkbookPage
    data={data}
    home={{ label: "שמיעה מבנית", href: HREF, store: "st" }}
    own={(item, { saveKey, ...on }) => {
      if (!isOwn(item)) return null;
      switch (item.kind) {
        case "peel": return <PeelTask item={item} {...on} />;
        case "name": return <NameTask item={item} saveKey={saveKey} {...on} />;
        case "skel": return <SkelTask item={item} {...on} />;
        case "grow": return <GrowTask item={item} saveKey={saveKey} {...on} />;
        case "read": return <ReadTask item={item} {...on} />;
      }
    }}
  />
);

/** The end of a lesson: its workbook, and the unit after it. */
export function Onward({ unitId, blurb, children }: { unitId: string; blurb: string; children: ReactNode }) {
  const next = ST_UNITS.find((u) => u.num === Number(unitId) + 1);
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
