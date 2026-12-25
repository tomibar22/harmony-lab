import { FigText } from "../components/ui";

/** Card at the end of a unit linking to its interactive workbook page. */
export function WorkbookCta({ unitId, blurb }: { unitId: string; blurb?: string }) {
  return (
    <div className="wb-cta">
      <div className="wb-cta-text">
        <b>ספר עבודה</b>
        <p>{blurb ? <FigText text={blurb} /> : "תרגילים על חומר היחידה: כתיבה על החמשה, זיהוי ובדיקה מיידית."}</p>
      </div>
      <a className="next-link" href={`#/unit/${unitId}/workbook`}>
        לתרגול ←
      </a>
    </div>
  );
}
