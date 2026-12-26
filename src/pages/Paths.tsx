import { useState } from "react";
import { CheckIcon } from "../components/icons";
import { FigText } from "../components/text";
import { PATHS, stopOf } from "../paths";
import { unitState, useProgressVersion } from "../progress";

/** Three ways through the books. The stops keep the progress of the units they lead to. */
export function Paths() {
  useProgressVersion();
  const asked = new URLSearchParams(window.location.hash.split("?")[1]).get("p");
  const [id, setId] = useState(PATHS.some((p) => p.id === asked) ? asked! : PATHS[0].id);
  const path = PATHS.find((p) => p.id === id)!;
  const stops = path.stops.map(stopOf).map((s) => ({ ...s, state: s.key.startsWith("tool:") ? null : unitState(s.key) }));
  const next = stops.findIndex((s) => s.state && !s.state.read && !s.state.done);
  return (
    <div className="page paths">
      <h1>שלושה מסלולים</h1>
      <p className="lede">כל מסלול עובר בין כמה ספרים. אפשר לעזוב, לדלג ולחזור.</p>
      <div className="tabs" role="tablist" aria-label="מסלול">
        {PATHS.map((p) => (
          <button key={p.id} role="tab" aria-selected={p.id === id} onClick={() => { setId(p.id); window.history.replaceState(null, "", `#/paths?p=${p.id}`); }}>
            {p.title}
          </button>
        ))}
      </div>
      <p className="paths-line">{path.line}</p>
      <ol className="trail">
        {stops.map((s, i) => (
          <li key={s.key} className={(s.state?.read || s.state?.done ? "done" : "") + (i === next ? " now" : "")}>
            <a href={s.href}>
              <span className="trail-dot" aria-hidden>{s.state?.read || s.state?.done ? <CheckIcon /> : i + 1}</span>
              <span>
                <b><FigText text={s.title} /></b>
                <span>{s.of}{s.state?.read || s.state?.done ? ", נקרא" : i === next ? ", התחנה הבאה" : ""}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
