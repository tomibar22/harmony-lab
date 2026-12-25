import { useState } from "react";
import { Widget } from "../components/ui";
import { walk } from "./Choice";
import { OneStory, Story } from "./lesson";

/** A passage and its skeleton, with a place in time. */
export type Age = Story & { year: number };

/** One line of years: every stop opens a passage that can be peeled down to its skeleton. */
export function Ages({ title, items }: { title: string; items: Age[] }) {
  const [at, setAt] = useState(0);
  const [from, to] = [Math.floor(items[0].year / 100) * 100, Math.ceil(items[items.length - 1].year / 100) * 100];
  const x = (y: number) => 7 + ((y - from) / (to - from)) * 86;
  return (
    <Widget title={title}>
      <div className="cp-ages" dir="ltr" role="radiogroup" aria-label="ציר הזמן" onKeyDown={walk}>
        <div className="cp-ages-line" />
        {Array.from({ length: (to - from) / 100 + 1 }, (_, i) => from + i * 100).map((y) => (
          <span key={y} className="cp-ages-tick" style={{ left: `${x(y)}%` }}>
            {y}
          </span>
        ))}
        {items.map((e, i) => (
          <button key={e.label} role="radio" tabIndex={i === at ? 0 : -1} aria-checked={i === at} aria-label={`${e.label}, ${e.year}`} className={"cp-ages-stop" + (i === at ? " on" : "")} style={{ left: `${x(e.year)}%` }} onClick={() => setAt(i)} />
        ))}
      </div>
      <div className="cp-ages-now" dir="ltr">
        <button className="cp-ages-go" aria-label="הקודם בזמן" disabled={!at} onClick={() => setAt(at - 1)}>
          ←
        </button>
        <b dir="rtl">{items[at].label}</b>
        <button className="cp-ages-go" aria-label="הבא בזמן" disabled={at === items.length - 1} onClick={() => setAt(at + 1)}>
          →
        </button>
      </div>
      <OneStory key={at} s={items[at]} />
    </Widget>
  );
}
