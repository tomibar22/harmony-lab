import { ReactNode } from "react";
import { FigText, bidi } from "../components/ui";
import { Tell } from "../twentieth/View";
import { TcWorkbookPage } from "../twentieth/workbook/TcWorkbookPage";
import type { TcWorkbook } from "../twentieth/workbook/tasks";
import { describe } from "./engine/describe";
import { BB_UNITS } from "./registry";

export { Examples, Review, S, XrayTabs } from "../twentieth/lesson";
export type { Chord, Example } from "../twentieth/lesson";

const HREF = "#/bartok/";

/** A lesson of this book, from its title to its last line. */
export const Lesson = ({ num, title, lede, children }: { num: number; title: string; lede: ReactNode; children: ReactNode }) => (
  <Tell.Provider value={describe}>
    <div>
      <div className="lesson-hero">
        <div className="unit-label">השפה של ברטוק · יחידה {num}</div>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
      </div>
      {children}
    </div>
  </Tell.Provider>
);

export const Workbook = ({ data }: { data: TcWorkbook }) => (
  <Tell.Provider value={describe}>
    <TcWorkbookPage data={data} home={{ label: "השפה של ברטוק", href: HREF, store: "bb" }} />
  </Tell.Provider>
);

/** The end of a lesson: its workbook, and the unit after it. */
export function Onward({ unitId, blurb, children }: { unitId: string; /** what waits in the workbook */ blurb: string; /** a word about the next unit */ children: ReactNode }) {
  const next = BB_UNITS.find((u) => u.num === Number(unitId) + 1);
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
