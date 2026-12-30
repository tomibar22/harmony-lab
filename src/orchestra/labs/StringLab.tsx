import { useMemo, useState } from "react";
import { Widget } from "../../components/ui";
import { Tabs } from "../../counterpoint/Choice";
import { Rich } from "../../workbook/Rich";
import { inst } from "../engine/instruments";
import { placesOf, positionOf, stopsOf } from "../engine/strings";
import { tap, useOrchestra } from "../engine/sound";
import { midiName } from "../InstrumentCard";
import type { Hit } from "../engine/score";

const IDS = ["vn", "va", "vc", "cb"];
const BLACK = new Set([1, 3, 6, 8, 10]);
const SPAN = 15;

/** Four strings and a hand: where each note sits, and which notes can sound at once. */
export function StringLab({ start = "vn" }: { start?: string }) {
  const [at, setAt] = useState(IDS.indexOf(start));
  const id = IDS[at];
  const i = inst(id);
  const strings = i.strings!;
  const [picked, setPicked] = useState<number[]>([strings[0] + 7, strings[1] + 4]);
  const player = useOrchestra();
  const verdict = useMemo(() => stopsOf(id, picked), [id, picked]);
  const keys = Array.from({ length: 31 }, (_, k) => strings[0] + k);
  const W = 560, H = 120, left = 34, step = (W - left - 10) / SPAN;
  const yOf = (s: number) => H - 22 - s * 26;
  const dots = picked.length === 1 ? placesOf(i, picked[0]).filter((p) => p.stop <= SPAN) : verdict.on ?? [];
  const choose = (k: number) => {
    setAt(k);
    const s = inst(IDS[k]).strings!;
    setPicked([s[0] + 7, s[1] + 4]);
  };
  const toggle = (m: number) => {
    void tap(id, m, { secs: 0.9, solo: true });
    setPicked((p) => (p.includes(m) ? p.filter((x) => x !== m) : p.length >= 4 ? [...p.slice(1), m] : [...p, m]));
  };
  const together = (): Hit[] => [{ part: 0, inst: id, midi: picked, time: 0, dur: 2.5, dyn: 4, art: "arco", solo: true, start: 0 }];
  const broken = (): Hit[] => [...picked].sort((a, b) => a - b).map((m, k, all) => ({ part: 0, inst: id, midi: [m], time: k * 0.18, dur: k === all.length - 1 ? 2.2 : 0.4, dyn: 5, art: "arco", solo: true, start: k * 0.18 }));
  return (
    <Widget title="על המיתרים">
      <Tabs labels={IDS.map((x) => inst(x).he)} at={at} onPick={choose} />
      <svg viewBox={`0 0 ${W} ${H}`} className="or-board" role="img" aria-label="צוואר הכלי">
        {Array.from({ length: SPAN + 1 }, (_, k) => <line key={k} x1={left + k * step} x2={left + k * step} y1={yOf(3) - 10} y2={yOf(0) + 10} className={k === 0 ? "nut" : "fret"} />)}
        {strings.map((open, s) => (
          <g key={s}>
            <line x1={left} x2={W - 8} y1={yOf(s)} y2={yOf(s)} className="string" strokeWidth={2.4 - s * 0.45} />
            <text x={left - 8} y={yOf(s) + 4} className="open">{midiName(open).replace(/\d/, "")}</text>
          </g>
        ))}
        {dots.map((d, k) => <circle key={k} cx={d.stop === 0 ? left - 0 : left + (d.stop - 0.5) * step} cy={yOf(d.string)} r={7} className={d.stop === 0 ? "dot open" : "dot"} />)}
      </svg>
      <div className="or-mini" dir="ltr">
        {keys.map((m) => (
          <button key={m} className={`or-mk${BLACK.has(m % 12) ? " black" : ""}${picked.includes(m) ? " on" : ""}`} onClick={() => toggle(m)} aria-label={midiName(m)} aria-pressed={picked.includes(m)}>
            {m % 12 === 0 || picked.includes(m) ? midiName(m) : ""}
          </button>
        ))}
      </div>
      <p className="or-span" aria-live="polite">
        {picked.length === 0 ? "בחרו צלילים על המקלדת." : picked.length === 1
          ? <Rich text={`*${midiName(picked[0])}* אפשר לנגן על ${dots.length === 1 ? "מיתר אחד" : `${dots.length} מיתרים`}. ${dots.map((d) => (d.stop === 0 ? `מיתר ${midiName(strings[d.string]).replace(/\d/, "")} פתוח` : `על מיתר ${midiName(strings[d.string]).replace(/\d/, "")} במצב ${positionOf(d.stop)}`)).join(", ")}.`} />
          : <Rich text={`${picked.length === 2 ? "צליל כפול" : picked.length === 3 ? "צליל משולש" : "צליל מרובע"}: *${verdict.ok === "easy" ? "אפשר" : verdict.ok === "hard" ? "קשה" : "אי אפשר"}*. ${verdict.says}`} />}
      </p>
      <div className="wb-actions">
        <button className="play-btn" disabled={!picked.length || verdict.ok === "no"} onClick={() => void player.play(together(), 60)}>יחד</button>
        {picked.length > 2 && <button className="play-btn ghost" disabled={verdict.ok === "no"} onClick={() => void player.play(broken(), 60)}>שבור, מלמטה למעלה</button>}
        <button className="play-opt" onClick={() => setPicked([])}>ניקוי</button>
      </div>
    </Widget>
  );
}
