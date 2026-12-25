import { ReactNode } from "react";
import { FigText, bidi } from "../components/ui";
import { CP_UNITS } from "./registry";

/** Card at the end of a counterpoint lesson, leading to its workbook. */
export function CpWorkbookCta({ unitId, blurb }: { unitId: string; blurb: string }) {
  return (
    <div className="wb-cta">
      <div className="wb-cta-text">
        <b>ספר עבודה</b>
        <p>{blurb}</p>
      </div>
      <a className="next-link" href={`#/counterpoint/${unitId}/workbook`}>
        לתרגול ←
      </a>
    </div>
  );
}

export function CpNextUnit({ current, children }: { current: number; children: ReactNode }) {
  const next = CP_UNITS.find((u) => u.num === current + 1);
  return (
    <div className="next-unit">
      <p style={{ margin: 0 }}>{bidi(children)}</p>
      {next?.ready && (
        <a className="next-link" href={`#/counterpoint/${next.id}`}>
          המשיכו ליחידה {next.num}: <FigText text={next.title} /> ←
        </a>
      )}
    </div>
  );
}
