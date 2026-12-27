import { KeyboardEvent, ReactNode, useState } from "react";
import { named } from "../lang";
import { Rich } from "../workbook/Rich";

/** Arrow keys walk along a row of buttons, and the row is one stop of the Tab key. */
export function walk(e: KeyboardEvent<HTMLElement>) {
  const row = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
  const at = row.indexOf(document.activeElement as HTMLButtonElement);
  if (at < 0) return;
  const forward = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
  const back = forward === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
  const to = { [forward]: at + 1, ArrowDown: at + 1, [back]: at - 1, ArrowUp: at - 1, Home: 0, End: row.length - 1 }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  const next = row[(to + row.length) % row.length];
  next.focus();
  next.click();
}

/** The versions of one idea, above the music so that they stay in place when it changes. */
export const Tabs = ({ labels, at, onPick }: { labels: string[]; at: number; onPick: (i: number) => void }) =>
  labels.length < 2 ? null : (
    <div className="tabs cp-tabs" role="tablist" dir="rtl" onKeyDown={walk}>
      {labels.map((x, i) => (
        <button key={x} role="tab" aria-selected={at === i} tabIndex={at === i ? 0 : -1} onClick={() => onPick(i)}>
          <Rich text={named(x)} />
        </button>
      ))}
    </div>
  );

/** Ways to look at one passage: its layers, its pairs of voices, its stages. */
export const Levels = ({ name, labels, at, onPick }: { name: string; labels: string[]; at: number; onPick: (i: number) => void }) => (
  <div className="cp-levels" dir="rtl" role="radiogroup" aria-label={name} onKeyDown={walk}>
    {labels.map((x, i) => (
      <button key={x} role="radio" aria-checked={at === i} tabIndex={at === i ? 0 : -1} className={"wb-chip" + (at === i ? " sel" : "")} onClick={() => onPick(i)}>
        {named(x)}
      </button>
    ))}
  </div>
);

/** Music that is answered by touching it, for those who use the keyboard:
 *  arrows move along the notes, Enter or Space marks. */
export function TapKeys({ count, onTap, say, children }: { count: number; onTap?: (col: number) => void; /** the notes at a column, in words */ say: (col: number) => string; children: (cursor: number | null) => ReactNode }) {
  const [col, setCol] = useState<number | null>(null);
  if (!onTap) return <>{children(null)}</>;
  return (
    <div
      className="cp-tapkeys"
      role="group"
      tabIndex={0}
      aria-label="התווים. חצים לתנועה, אנטר לסימון."
      onBlur={() => setCol(null)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return; // a button inside has keys of its own
        const at = col ?? -1;
        const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: count - 1 }[e.key];
        if (to !== undefined) setCol(Math.max(0, Math.min(count - 1, to)));
        else if ((e.key === "Enter" || e.key === " ") && col !== null) onTap(col);
        else return;
        e.preventDefault();
      }}
    >
      {children(col)}
      <span className="cp-say" aria-live="polite">{col === null ? "" : say(col)}</span>
    </div>
  );
}
