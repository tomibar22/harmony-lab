import { ReactNode } from "react";
import { FigText, bidi } from "../components/ui";
import { TC_UNITS } from "./registry";

/** Card at the end of a lesson of this book, leading to its workbook. */
export function TcWorkbookCta({ unitId, blurb }: { unitId: string; blurb: string }) {
  return (
    <div className="wb-cta">
      <div className="wb-cta-text">
        <b>ספר עבודה</b>
        <p>{blurb}</p>
      </div>
      <a className="next-link" href={`#/twentieth/${unitId}/workbook`}>
        לתרגול ←
      </a>
    </div>
  );
}

export function TcNextUnit({ current, children }: { current: number; children: ReactNode }) {
  const next = TC_UNITS.find((u) => u.num === current + 1);
  return (
    <div className="next-unit">
      <p style={{ margin: 0 }}>{bidi(children)}</p>
      {next?.ready && (
        <a className="next-link" href={`#/twentieth/${next.id}`}>
          המשיכו ליחידה {next.num}: <FigText text={next.title} /> ←
        </a>
      )}
    </div>
  );
}
