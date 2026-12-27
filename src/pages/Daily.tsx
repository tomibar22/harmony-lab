import { ReactNode, useEffect, useMemo, useState } from "react";
import { CheckIcon, PlayIcon, StopIcon } from "../components/icons";
import { FigText } from "../components/text";
import { DayBeat, PARTS, PART_HE, Part, beatOfDay, dayOf, doneOn, earOf, keysOf, mark } from "../daily";
import { Round } from "../ear/Round";
import type { Question } from "../ear/pool";
import { useProgressVersion } from "../progress";
import { dueNow } from "../review";
import { DrumTask } from "../rhythm/workbook/taskViews";
import { ChartView } from "../tools/solo/Chart";
import { carryChart, chartText, homeKey, readChart } from "../tools/solo/chart";
import { linkOf } from "../tools/solo/mine";
import { feelOf } from "../tools/band/groove";
import { useBand } from "../tools/band/useBand";

/** Three short things to do today. */
export function Daily() {
  useProgressVersion();
  const [day] = useState(() => dayOf());
  const done = doneOn(day);
  const due = dueNow().length;
  const week = Array.from({ length: 7 }, (_, i) => doneOn(day - 6 + i).length);
  return (
    <div className="page daily">
      <h1>עשר דקות להיום</h1>
      <p className="lede">חמש שאלות לאוזן, מקצב אחד ומהלך אחד. מחר יחכו אחרים.</p>
      <Card part="ear" title="חמש שאלות לאוזן" done={done}><Ear day={day} /></Card>
      <Card part="beat" title="מקצב אחד" done={done}><Beat day={day} /></Card>
      <Card part="keys" title="מהלך אחד" done={done}><Road day={day} /></Card>
      <p className="page-note" aria-live="polite">
        {done.length === PARTS.length ? "זהו להיום. " : ""}
        {due > 0 && <a href="#/review">{due === 1 ? "תרגיל אחד מחכה לחזרה" : `${due} תרגילים מחכים לחזרה`}</a>}
      </p>
      {week.some(Boolean) && (
        <div className="week" role="img" aria-label={`בשבעת הימים האחרונים תרגלתם ב־${week.filter(Boolean).length}`}>
          {week.map((n, i) => <i key={i} style={{ "--n": n / PARTS.length } as React.CSSProperties} />)}
        </div>
      )}
    </div>
  );
}

function Card({ part, title, done, children }: { part: Part; title: string; done: Part[]; children: ReactNode }) {
  const ok = done.includes(part);
  return (
    <section className={"day-card" + (ok ? " done" : "")} aria-label={PART_HE[part]}>
      <h2>{title}{ok && <span className="ear-tick" role="img" aria-label="נעשה"><CheckIcon /></span>}</h2>
      {children}
    </section>
  );
}

function Ear({ day }: { day: number }) {
  const [qs, setQs] = useState<Question[] | null>(null);
  const [right, setRight] = useState<boolean[] | null>(null);
  const [open, setOpen] = useState(() => !doneOn(day).includes("ear"));
  useEffect(() => void earOf(day).then(setQs), [day]);
  if (right) return <p>{right.filter(Boolean).length} מתוך {right.length} מהפעם הראשונה. {right.includes(false) && "מה שלא הצליח יחזור מחר."} <a href="#/tool/ear">עוד שאלות</a></p>;
  if (!open) return <button className="wb-quiet" onClick={() => setOpen(true)}>שוב</button>;
  return qs && <Round questions={qs} onDone={(r) => { setRight(r); mark(day, "ear"); }} />;
}

function Beat({ day }: { day: number }) {
  const [it, setIt] = useState<DayBeat | null>(null);
  const [solved, setSolved] = useState(false);
  useEffect(() => void beatOfDay(day).then(setIt), [day]);
  if (!it) return null;
  return (
    <>
      <DrumTask item={it.item} solved={solved} markSolved={() => { setSolved(true); mark(day, "beat"); }} />
      <p className="day-from"><a href={it.href}>מקצב ומשקל, יחידה {it.num}: <FigText text={it.unit} /></a></p>
    </>
  );
}

function Road({ day }: { day: number }) {
  const { road, home, feel, hush } = useMemo(() => keysOf(day), [day]);
  const bars = useMemo(() => carryChart(readChart(road.text, road.home).bars, road.home, home), [road, home]);
  const f = feelOf(feel)!;
  const [bpm, setBpm] = useState(f.bpm);
  const band = useBand({ page: () => ({ bars, home }), feel, bpm, on: { bass: true, drums: true, piano: false }, hush, seed: day });
  const { now } = band;
  const going = band.state === "on" || band.state === "loading";
  const bar = now && now.count === null && !now.silent ? now.bar : null;
  // two times through is what the day asks
  useEffect(() => { if (now && now.chorus >= 2) mark(day, "keys"); }, [now?.chorus]);
  const spot = bar === null ? null : { bar, k: Math.min(bars[bar].length - 1, Math.floor((now!.beat * bars[bar].length) / f.meter)) };
  return (
    <>
      <p><b><FigText text={road.name} /></b>. {homeKey(home).nameHe}, {f.name}. שני סיבובים עם הקצביה, בכל דרך שתבחרו.{hush !== "none" && " בשתי התיבות האחרונות מכל שמונה היא משתתקת."}</p>
      <div className={"bd-chart" + (now?.silent ? " hush" : "")}>
        <ChartView bars={bars} at={null} now={spot} onPick={() => undefined} />
        {now?.silent && <p className="bd-hush">לבד</p>}
      </div>
      <div className="so-play bd-play">
        <button className={`play-btn${going ? " playing" : ""}`} onClick={() => (going ? band.stop() : band.start())}>{going ? <StopIcon /> : <PlayIcon />}{going ? "עצרו" : "לנגן"}</button>
        <span className="bd-beats" dir="ltr" aria-hidden>{Array.from({ length: f.meter }, (_, i) => <i key={i} className={now && !now.silent && !now.ending && (now.count === null ? now.beat === i : now.count - 1 === i) ? (now.count === null ? "on" : "count") : ""} />)}</span>
        <label className="ct-tempo">מהירות <input type="range" dir="ltr" min={f.range[0]} max={f.range[1]} step={2} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} /> <span>{bpm}</span></label>
      </div>
      {band.state === "failed" && <p className="hz-note" role="status">הדגימות לא הגיעו. בדקו את החיבור, ונסו שוב.</p>}
      <p className="day-from">
        <a href={linkOf({ name: road.name, text: chartText(bars), home }).replace("/solo?", `/band?f=${feel}&`)}>לשנות סגנון או סולם</a>
        <a href={linkOf({ name: road.name, text: chartText(bars), home })}>לראות יד שמאל כתובה</a>
      </p>
    </>
  );
}
