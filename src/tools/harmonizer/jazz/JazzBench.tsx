import { useMemo, useState } from "react";
import { Passage } from "../../../components/Passage";
import { PlayButton, usePlayer } from "../../../components/ui";
import { SeqEvent, playNote } from "../../../engine/audio";
import { JZ_UNITS } from "../../../jazz/registry";
import { groove } from "../../../twentieth/engine/music";
import { showSymbol } from "../../../twentieth/engine/symbols";
import { Rich } from "../../../workbook/Rich";
import { midiOf } from "../../../workbook/pitch";
import { saveMusicXml } from "../musicxml";
import { Chart, Lock, Swap, Tune, idOf, swapIn, swapsAt, symOf } from "./changes";
import { WAYS_HE, sayChart, shortJob, storyOf, titlesOf } from "./explain";
import { Sheet, Way, layJazz, soundOf } from "./ways";

type Part = "line" | "chords";
const Link = ({ unit }: { unit: string }) => {
  const u = JZ_UNITS.find((x) => x.id === unit);
  return u?.ready ? <a className="hz-link" href={`#/jazz/${u.id}`}>{u.title}</a> : null;
};
const Symbol = ({ s }: { s: string }) => <span dir="ltr">{showSymbol(s)}</span>;

export function JazzBench({ tune, charts, dry, busy, player, onMore, onAround }: {
  tune: Tune;
  charts: Chart[];
  dry: boolean;
  busy: boolean;
  player: ReturnType<typeof usePlayer>;
  onMore: () => void;
  onAround: (locks: Lock[]) => void;
}) {
  const [at, setAt] = useState(0);
  const [way, setWay] = useState<Way>("rootless");
  /** every version of every chart: the last one is on the page */
  const [versions, setVersions] = useState<Record<number, Chart[]>>({});
  const [locks, setLocks] = useState<Record<number, Lock[]>>({});
  const [col, setCol] = useState<number | null>(null);
  const [heard, setHeard] = useState<Record<Part, boolean>>({ line: true, chords: true });
  const [swing, setSwing] = useState(true);
  const [bpm, setBpm] = useState(100);

  const history = versions[at] ?? [];
  const chart = history[history.length - 1] ?? charts[at];
  const { changes } = chart;
  const sheet = useMemo(() => layJazz(tune, changes, way), [tune, changes, way]);
  const titles = useMemo(() => titlesOf(charts, tune.key), [charts, tune]);
  const swaps = useMemo(() => (col === null ? [] : swapsAt(tune, chart, col)), [tune, chart, col]);
  const held = locks[at] ?? [];
  const isHeld = (i: number) => held.some((l) => l.start === changes[i].start && l.dur === changes[i].dur && idOf(l) === idOf(changes[i]));

  const [bar, lead] = [tune.meter[0], tune.upbeat ? tune.meter[0] - tune.upbeat : 0];
  const events = useMemo(() => groove(soundOf(sheet, heard), { bar, total: tune.total, lead, swing, click: swing, count: true }), [sheet, heard, bar, lead, swing, tune]);
  /** a few chords, without the count */
  const some = (s: Sheet, from: number, to: number): SeqEvent[] =>
    groove(soundOf(s, { line: true, chords: true }), { bar, total: tune.total, lead, swing }).filter((e) => e.time >= from - 1e-6 && e.time < to - 1e-6).map((e) => ({ ...e, time: e.time - from }));

  const choose = (i: number) => { player.stop(); setAt(i); setCol(null); };
  const put = (s: Swap) => {
    if (col === null) return;
    const next = swapIn(chart, col, s);
    setVersions({ ...versions, [at]: [...history, next] });
    const [a, b] = [next.changes[Math.max(0, col - 1)], next.changes[Math.min(next.changes.length - 1, col + s.change.length)]];
    void player.play(some(layJazz(tune, next.changes, way), a.start, b.start + b.dur), bpm);
  };
  const perCol = <T,>(xs: T[]): (T | null)[] => sheet.slotOf.map((i, c) => (sheet.colOf[i] === c ? xs[i] : null));
  const about = WAYS_HE.find((w) => w.id === way)!;
  const story = col === null ? null : storyOf(tune, chart, col, sheet.symbols[col]);

  return (
    <>
      <h2>{charts.length === 1 ? "הצעה אחת" : `${charts.length} הצעות`}</h2>
      <div className="hz-ideas" role="radiogroup" aria-label="ההצעות">
        {charts.map((c, i) => (
          <button key={i} role="radio" aria-checked={i === at} className={"hz-idea" + (i === at ? " on" : "")} onClick={() => choose(i)}>
            <b>{titles[i]}</b>
            <span className="hz-idea-text"><Rich text={sayChart(c, tune.key)} /></span>
          </button>
        ))}
        {!dry && (
          <button className="hz-idea hz-idea-more" onClick={onMore} disabled={busy}>
            עוד רעיונות
          </button>
        )}
      </div>

      <div className="hz-stage">
        <div className="hz-row">
          <span className="wb-chips-label">עיבוד</span>
          <div className="wb-chips compact" role="group" aria-label="איך לנגן את האקורדים">
            {WAYS_HE.map((w) => (
              <button key={w.id} className={"wb-chip" + (way === w.id ? " sel" : "")} aria-pressed={way === w.id} onClick={() => { player.stop(); setWay(w.id); }}>
                {w.label}
              </button>
            ))}
          </div>
        </div>
        <p className="hz-note hz-hint">{about.hint} <Link unit={about.unit} /></p>
        <Passage
          voices={sheet.voices}
          keySig={tune.key.vex}
          meter={tune.meter}
          bars={sheet.bars}
          roomy
          spaced
          symbols={perCol(sheet.symbols.map(showSymbol))}
          marks={held.length ? perCol(changes.map((_, i) => (isHeld(i) ? "נעול" : null))) : undefined}
          highlight={player.index}
          activeCol={col === null ? null : sheet.colOf[col]}
          onTap={({ col: c }) => {
            const i = sheet.slotOf[c];
            setCol(i);
            if (!player.playing) void playNote([...new Set(sheet.sounds.filter((s) => s.at <= changes[i].start + 1e-6 && s.at + s.dur > changes[i].start + 1e-6).flatMap((s) => s.ps.map(midiOf)))]);
          }}
          label={`${titles[at]}: המנגינה והאקורדים`}
        />
        <div className="wb-actions">
          <PlayButton label="נגנו" events={events} bpm={bpm} player={player} />
          <label className="ct-tempo">
            <span>מהירות</span>
            <input type="range" dir="ltr" min={60} max={200} step={2} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} aria-valuetext={`${bpm} רבעים בדקה`} />
          </label>
          <button className={"wb-chip" + (swing ? " sel" : "")} aria-pressed={swing} onClick={() => { player.stop(); setSwing(!swing); }}>
            סווינג
          </button>
          <div className="wb-chips compact" role="group" aria-label="מה נשמע">
            {(["line", "chords"] as Part[]).map((p) => (
              <button key={p} className={"wb-chip" + (heard[p] ? " sel" : "")} aria-pressed={heard[p]}
                onClick={() => { player.stop(); const next = { ...heard, [p]: !heard[p] }; if (next.line || next.chords) setHeard(next); }}>
                {p === "line" ? "המנגינה" : "האקורדים"}
              </button>
            ))}
          </div>
          {history.length > 0 && (
            <button className="wb-chip" onClick={() => { player.stop(); setCol(null); setVersions({ ...versions, [at]: history.slice(0, -1) }); }}>
              ביטול ההחלפה
            </button>
          )}
          {held.length > 0 && (
            <button className="wb-chip" disabled={busy} onClick={() => onAround(held)}>
              הצעות חדשות סביב הנעולים
            </button>
          )}
          <button className="wb-chip" onClick={() => saveMusicXml({ key: tune.key, meter: tune.meter, page: sheet, labels: sheet.symbols, symbols: sheet.symbols, ends: new Set(), title: titles[at], part: "Piano" }, `harmony-jazz-${at + 1}`)}>
            הורדה כ־MusicXML
          </button>
        </div>

        {col === null || !story ? (
          <p className="hz-note hz-tip">לחצו על אקורד כדי לשמוע אותו, לראות מה המנגינה עושה מעליו ובמה אפשר להחליף אותו.</p>
        ) : (
          <div className="hz-chord">
            <div className="hz-chord-head">
              <span className="hz-chord-name"><Symbol s={sheet.symbols[col]} /></span>
              <b><Rich text={story.role} /></b>
              <button className={"wb-chip" + (isHeld(col) ? " sel" : "")} aria-pressed={isHeld(col)}
                onClick={() => {
                  const { start, dur, rel, q } = changes[col];
                  // a lock on a chord that has been changed since goes with it
                  const rest = held.filter((l) => l.start + l.dur <= start || l.start >= start + dur);
                  setLocks({ ...locks, [at]: isHeld(col) ? rest : [...rest, { start, dur, rel, q }] });
                }}>
                {isHeld(col) ? "נעול" : "נעילה"}
              </button>
              <button className="wb-chip" onClick={() => setCol(null)} aria-label="סגירה">
                ✕
              </button>
            </div>
            <p>
              <Rich text={story.lines.join(" ")} /> <Link unit={story.unit} />
            </p>
            {swaps.length > 0 && (
              <div className="hz-swaps" role="group" aria-label="במקום האקורד הזה">
                {swaps.map((s, k) => (
                  <button key={k} className="hz-swap" onClick={() => put(s)}>
                    <span dir="ltr">{s.change.map((c) => showSymbol(symOf(c))).join("  ")}</span>
                    <small><Rich text={s.he || shortJob(swapIn(chart, col, s).changes, col, tune.key)} /></small>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
