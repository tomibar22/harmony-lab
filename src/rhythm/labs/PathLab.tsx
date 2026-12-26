import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { BeatView } from "../BeatView";
import { Beat, layOut, shift, signsOf, withSigns } from "../engine/line";
import { CASCARA } from "../engine/patterns";
import { tellPath } from "../engine/vary";

const WAYS = [
  { he: "רק בודדים", text: "x..x ..x. .x.. x.x." },
  { he: "רק זוגות", text: "xx.x x.xx .xx. xx.." },
  { he: "מעורב", text: CASCARA },
];
/** A path of singles and pairs, always with a breath between them. */
function wander(): string {
  for (;;) {
    const cells: string[] = [];
    while (cells.length < 16) cells.push(...(Math.random() < 0.5 ? "x." : "xx."), ...(Math.random() < 0.3 ? "." : ""));
    const s = shift(layOut(cells.slice(0, 16), 4, 4), Math.floor(Math.random() * 4));
    const { sizes, on } = tellPath(s);
    if (sizes.every((x) => x <= 2) && on <= 2) return s;
  }
}

/** A road round the beat: touch the grid, and hear what it is made of. */
export function PathLab() {
  const [text, setText] = useState(WAYS[2].text);
  const beat = useMemo((): Beat => ({ play: text, bpm: 76 }), [text]);
  const { sizes, on } = tellPath(text);
  const [one, two, more] = [sizes.filter((x) => x === 1).length, sizes.filter((x) => x === 2).length, sizes.filter((x) => x > 2).length];
  const parts = [one && (one === 1 ? "בודד אחד" : `${one} בודדים`), two && (two === 1 ? "זוג אחד" : `${two} זוגות`), more && (more === 1 ? "גוש אחד ארוך" : `${more} גושים ארוכים`)].filter(Boolean);
  const feet = ["*לא דורך על הפעמה אף פעם.*", "*דורך על הפעמה פעם אחת.*", "*דורך על הפעמה פעמיים.*", "*דורך על הפעמה שלוש פעמים.*", "*דורך על כל הפעמות.*"][on];
  return (
    <Widget title="מסלול בין הפעמות">
      <Levels name="מסלול לדוגמה" labels={WAYS.map((x) => x.he)} at={WAYS.findIndex((x) => x.text === text)} onPick={(i) => setText(WAYS[i].text)} />
      <BeatView
        beat={beat}
        onCell={({ cell }) => setText(withSigns(text, signsOf(text).map((s, i) => (i === cell ? (s === "." ? "x" : ".") : s))))}
        extra={<button className="play-btn ghost" onClick={() => setText(wander())}>מסלול חדש</button>}
      />
      <p className="cp-note" aria-live="polite"><Rich text={parts.length ? `${parts.join(", ")}. ${feet}` : "שקט. הקישו על המשבצות."} /></p>
    </Widget>
  );
}
