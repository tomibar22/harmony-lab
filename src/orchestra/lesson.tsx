import { ReactNode, useState } from "react";
import { FigText, Widget, bidi } from "../components/ui";
import { Tabs } from "../counterpoint/Choice";
import { Rich } from "../workbook/Rich";
import { OR_UNITS } from "./registry";
import { ScoreView } from "./ScoreView";
import type { OrchScore } from "./engine/score";
import { TcWorkbookPage } from "../twentieth/workbook/TcWorkbookPage";
import { OrWorkbook, isOwn } from "./workbook/tasks";
import { AssignTask, HearTask, ReachTask, TransposeTask } from "./workbook/views";

export { Review, S } from "../twentieth/lesson";

export const HREF = "#/orchestra/";

/** A score shown in a lesson, with what to listen for. */
export type Version = OrchScore & { label: string; note: string; credit?: string };

/** The same music in several colours, side by side under tabs. The heart of the book. */
export function Versions({ title, items }: { title: string; items: Version[] }) {
  const [at, setAt] = useState(0);
  const e = items[at];
  return (
    <Widget title={title}>
      {items.length > 1 && <Tabs labels={items.map((x) => x.label)} at={at} onPick={setAt} />}
      <ScoreView key={at} score={e} caption={e.credit} />
      <p className="cp-note"><Rich text={e.note} /></p>
    </Widget>
  );
}

/** A lesson of this book, from its title to its last line. */
export const Lesson = ({ num, title, lede, children }: { num: number; title: string; lede: ReactNode; children: ReactNode }) => (
  <div>
    <div className="lesson-hero">
      <div className="unit-label">תזמור · יחידה {num}</div>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </div>
    {children}
  </div>
);

/** The end of a lesson: its workbook, and the unit after it. */
export function Onward({ unitId, blurb, children }: { unitId: string; blurb: string; children: ReactNode }) {
  const next = OR_UNITS.find((u) => u.num === Number(unitId) + 1);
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

/** Works to hear, by name only. */
export const Listen = ({ items }: { items: [string, string][] }) => (
  <ul className="or-listen">
    {items.map(([work, what]) => (
      <li key={work}><b dir="auto">{work}</b> · {what}</li>
    ))}
  </ul>
);

export const Workbook = ({ data }: { data: OrWorkbook }) => (
  <TcWorkbookPage
    data={data}
    home={{ label: "תזמור", href: HREF, store: "or" }}
    own={(item, { saveKey: _, ...on }) => {
      if (!isOwn(item)) return null;
      switch (item.kind) {
        case "hear": return <HearTask item={item} {...on} />;
        case "reach": return <ReachTask item={item} {...on} />;
        case "transpose": return <TransposeTask item={item} {...on} />;
        case "assign": return <AssignTask item={item} {...on} />;
      }
    }}
  />
);
