import { useState } from "react";
import { Widget } from "../../components/ui";
import { Tabs } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { Ruler } from "../Ruler";
import { Form, PHI } from "../engine/golden";

/** Real works as lengths on a ruler. Where one event is watched, it is compared with the exact section. */
export function FormLab({ title, forms }: { title: string; forms: Form[] }) {
  const [at, setAt] = useState(0);
  const f = forms[at];
  const exact = f.part.len * PHI;
  const off = f.event && Math.abs(f.event.at - exact);
  return (
    <Widget title={title}>
      <Tabs labels={forms.map((x) => x.label)} at={at} onPick={setAt} />
      <Ruler part={f.part} pins={f.event ? [{ at: exact }] : []} label={`${f.label}: ${f.part.parts?.map((p) => p.len).join(" ועוד ")}`} />
      <p className="cp-note" aria-live="polite">
        <Rich text={`${f.note}${f.event ? ` *${f.part.len} ${f.unit} כפול 0.618 הם ${exact.toFixed(1)}.* ${f.event.name}: ${f.event.at}. ${off! < 0.6 ? "ההפרש קטן מיחידה אחת." : `ההפרש הוא ${off!.toFixed(1)}.`}` : ""}`} />
      </p>
    </Widget>
  );
}
