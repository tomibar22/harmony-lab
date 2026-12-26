/** How the notes of a line divide between their roles, beside the solos of real players. */

import { FAMILY_HE, remark } from "./words";
import { Family, PLAYERS, Sum } from "./roles";

const ORDER: Family[] = ["chord", "colour", "tense", "lead", "shift", "free"];

function Row({ name, of }: { name: string; of: Record<Family, number> }) {
  const all = ORDER.reduce((a, k) => a + of[k], 0);
  const parts = ORDER.filter((k) => of[k] > 0).map((k) => ({ k, pct: Math.round((100 * of[k]) / all) }));
  return (
    <div className="ln-row">
      <span>{name}</span>
      <div className="ln-bar" role="img" aria-label={`${name}: ${parts.map((p) => `${FAMILY_HE[p.k]} ${p.pct}%`).join(", ")}`}>
        {parts.map(({ k, pct }) => (
          <i key={k} className={`ln-part ${k}`} style={{ flexGrow: of[k] }} title={`${FAMILY_HE[k]}: ${pct}%`}>
            {pct >= 8 ? `${pct}%` : ""}
          </i>
        ))}
      </div>
    </div>
  );
}

export function Share({ sum }: { sum: Sum }) {
  const pct = ([a, b]: [number, number]) => (b ? `${Math.round((100 * a) / b)}%` : "אין");
  return (
    <section className="ln-share">
      <h2>הקו שלכם וסולנים</h2>
      <p className="ln-say">{remark(sum)}</p>
      {sum.total > 0 && <Row name="הקו הזה" of={sum.of} />}
      <Row name="סולנים" of={PLAYERS} />
      {sum.total > 0 && (
        <p className="hz-note">
          צלילי אקורד על הפעמה: {pct(sum.on)}. בין הפעמות: {pct(sum.off)}. אצל הסולנים שני המספרים כמעט שווים.
        </p>
      )}
    </section>
  );
}

/** The colours, and the sign that says the same without them. */
export const Legend = () => (
  <ul className="ln-legend" aria-label="הצבעים">
    {ORDER.map((k) => (
      <li key={k}>
        <i className={`ln-dot ${k}`} aria-hidden />
        {FAMILY_HE[k]}
        {k === "lead" && <span dir="ltr">↗↘</span>}
        {k === "shift" && <span dir="ltr">→3</span>}
        {k === "free" && <span>?</span>}
      </li>
    ))}
  </ul>
);
