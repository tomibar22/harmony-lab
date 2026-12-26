import { StopIcon } from "../../components/icons";
import { useCallback, useMemo, useState } from "react";
import { Chips } from "../../workbook/exercise";
import { Rich } from "../../workbook/Rich";
import { ItemProps, Options, useChoice } from "../../workbook/writing";
import { BeatView, LoopButton, Shape, waysOf } from "../BeatView";
import { Pads, Said, sessionOf, useDrum } from "../Drum";
import { Grid, Tones } from "../Grid";
import { Levels } from "../../counterpoint/Choice";
import type { Verdict } from "../engine/judge";
import { Beat, hits, linesOf } from "../engine/line";
import { useLoop } from "../engine/loop";
import { BEAT_RULE_HE, BeatRemark, BeatRule } from "../engine/rules";
import { AskItem, BuildItem, DrumItem, SlipItem, SpotItem, WhichItem, beatOf, checkBuild, modelOf, slipAnswer, spotAnswer, turned, withLine } from "./tasks";

const Well = ({ why }: { why?: string }) => (
  <>
    <span className="wb-ok">נכון, כל הכבוד!</span> {why && <Rich text={why} />}
  </>
);
const Prompt = ({ text, solved }: { text: string; solved: boolean }) => (
  <p className="wb-task">
    <Rich text={text} />
    {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
  </p>
);
const WAY = { grid: "רשת", ring: "מעגל", staff: "תווים" } as const;

/* =========================================================================
 * Fill the grid
 * ========================================================================= */

/** The groove that the task begins from. */
const Source = ({ beat }: { beat?: Beat }) =>
  beat ? (
    <div className="rh-source">
      <p className="wb-solution-label">הדפוס המקורי</p>
      <BeatView beat={beat} practice={false} ways={["grid"]} />
    </div>
  ) : null;

export function BuildTask({ item, saveKey, solved, markSolved }: ItemProps & { item: BuildItem; saveKey: string }) {
  const [text, setText] = useState<string>(() => {
    try {
      const old = localStorage.getItem(saveKey);
      if (old && old.replace(/[^\s|]/g, ".") === item.start.replace(/[^\s|]/g, ".")) return old;
    } catch {
      /* start clean */
    }
    return item.start;
  });
  const [remarks, setRemarks] = useState<BeatRemark[] | null>(null);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const mine = useMemo(() => withLine(item, text), [item, text]);
  const model = useMemo(() => beatOf(item), [item]);
  const loop = useLoop({ beat: mine });
  const target = useLoop({ beat: model });
  const role = typeof item.play === "string" ? "play" : item.hand ? "left" : "right";
  const ok = remarks?.length === 0;
  const bad = new Set(remarks?.flatMap((r) => r.cells) ?? []);
  const tones: Tones = (x) => (x.role !== role ? null : ok ? "ok" : item.hear ? null : bad.has(x.cell) ? "bad" : item.lock?.includes(x.cell) ? "given" : null);
  const put = (t: string) => {
    setText(t);
    setRemarks(null);
    try {
      localStorage.setItem(saveKey, t);
    } catch {
      /* storage full or blocked */
    }
  };
  const check = () => {
    const r = checkBuild(item, text);
    setRemarks(r);
    if (r.length) setFails((f) => f + 1);
    else markSolved();
  };
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <Source beat={item.from} />
      {item.hear && <div className="wb-actions rh-above"><LoopButton loop={target} label="להקשיב לדפוס" /></div>}
      <Grid beat={mine} at={loop.at} onCell={({ cell }) => put(turned(item, text, cell))} touch={[role]} tones={tones} />
      <div className="wb-actions">
        <button className="play-btn" onClick={check}>בדיקה</button>
        <LoopButton loop={loop} ghost label="לשמוע מה כתבתי" />
        {text !== item.start && <button className="wb-quiet" onClick={() => put(item.start)}>מההתחלה</button>}
        {fails >= 2 && !ok && <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button>}
      </div>
      <div className="wb-feedback" aria-live="polite">{ok ? <Well why={item.why} /> : remarks && <span className="wb-bad"><Rich text={`${remarks[0].message}.`} /></span>}</div>
      {reveal && !ok && <div className="wb-solution"><p className="wb-solution-label">{item.hear ? "הדפוס" : "פתרון אפשרי"}</p><Grid beat={withLine(item, modelOf(item))} at={target.at} /><div className="wb-actions"><LoopButton loop={target} ghost /></div></div>}
    </div>
  );
}

/* =========================================================================
 * Play it
 * ========================================================================= */

export function DrumTask({ item, solved, markSolved }: ItemProps & { item: DrumItem }) {
  const beat = useMemo(() => beatOf(item), [item]);
  const session = useMemo(() => item.session ?? sessionOf(beat), [item, beat]);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const ways = waysOf(beat);
  const [way, setWay] = useState(ways[0]);
  const listen = useLoop({ beat });
  const done = useCallback((v: Verdict) => { setVerdict(v); if (v.ok) markSolved(); }, [markSolved]);
  const drum = useDrum(beat, session, done);
  const on = drum.loop.playing;
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <Source beat={item.from} />
      {ways.length > 1 && <Levels name="צורת התצוגה" labels={ways.map((w) => WAY[w])} at={ways.indexOf(way)} onPick={(i) => setWay(ways[i])} />}
      <Shape way={way} beat={beat} at={on ? drum.loop.at : listen.at} />
      {on && <Pads drum={drum} session={session} />}
      {verdict && !on && <Said verdict={verdict} beat={beat} session={session} />}
      <div className="wb-actions">
        {on ? <button className="play-btn playing" onClick={drum.loop.stop}><StopIcon /> עצרו</button> : <button className="play-btn" onClick={() => { setVerdict(null); drum.begin(); }}>{verdict ? "עוד פעם" : "ספירה, ומתחילים"}</button>}
        {!on && <LoopButton loop={listen} ghost label="להקשיב קודם" />}
      </div>
      <div className="wb-feedback" aria-live="polite">{verdict?.ok && !on && <Well why={item.why} />}</div>
    </div>
  );
}

/* =========================================================================
 * Hear it
 * ========================================================================= */

export function WhichTask({ item, solved, markSolved }: ItemProps & { item: WhichItem }) {
  const choice = useChoice(item.answer, markSolved);
  const beat = useMemo(() => beatOf(item), [item]);
  const loop = useLoop({ beat });
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <Source beat={item.from} />
      {item.shown && <Grid beat={beat} at={loop.at} />}
      <div className="wb-actions"><LoopButton loop={loop} /></div>
      {item.beats && !item.shown ? (
        <div className="cp-scores">
          {item.beats.map((b, i) => (
            <div key={i} className={`cp-score${choice.picked === i && choice.state ? ` ${choice.state}` : ""}`}>
              <button className="wb-option" onClick={() => choice.onPick(i)}><Rich text={item.options[i]} /></button>
              <Grid beat={b} at={choice.state === "ok" && choice.picked === i ? loop.at : null} />
            </div>
          ))}
        </div>
      ) : (
        <Options options={item.options} picked={choice.picked} state={choice.state} onPick={choice.onPick} />
      )}
      <div className="wb-feedback" aria-live="polite">{choice.state === "ok" ? <Well why={item.why} /> : choice.state === "bad" && <span className="wb-bad">לא זה. הקשיבו שוב, והקישו עם הרגל את הפעמה.</span>}</div>
      {choice.state === "ok" && !item.beats && !item.shown && <Grid beat={beat} at={loop.at} />}
    </div>
  );
}

export function AskTask({ item, solved, markSolved }: ItemProps & { item: AskItem }) {
  const choice = useChoice(item.answer, markSolved);
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      {item.beat && <BeatView beat={item.beat} practice={false} />}
      <Options options={item.options} picked={choice.picked} state={choice.state} onPick={choice.onPick} />
      <div className="wb-feedback" aria-live="polite">{choice.state === "ok" ? <Well why={item.why} /> : choice.state === "bad" && <span className="wb-bad">עוד לא. נסו לספור את הדפוס בקול.</span>}</div>
    </div>
  );
}

/* =========================================================================
 * Touch it
 * ========================================================================= */

export function SpotTask({ item, solved, markSolved }: ItemProps & { item: SpotItem }) {
  const answer = useMemo(() => spotAnswer(item), [item]);
  const beat = useMemo(() => beatOf(item), [item]);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const loop = useLoop({ beat });
  const role = typeof item.play === "string" ? "play" : "right";
  const struck = hits(linesOf(item)[0]);
  const extra = picked.filter((c) => !answer.includes(c)).length;
  const short = answer.filter((c) => !picked.includes(c)).length;
  const ok = checked && !extra && !short;
  const tones: Tones = (x) => (x.role !== role ? null : reveal ? (answer.includes(x.cell) ? "ok" : null) : !picked.includes(x.cell) ? null : checked ? (answer.includes(x.cell) ? "ok" : "bad") : "active");
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <Grid beat={beat} at={loop.at} touch={[role]} tones={tones}
        onCell={({ cell }) => { if (!struck.includes(cell) && !("cells" in item.find)) return; setPicked((l) => (l.includes(cell) ? l.filter((x) => x !== cell) : [...l, cell])); setChecked(false); setReveal(false); }} />
      <div className="wb-actions">
        <button className="play-btn" disabled={!picked.length} onClick={() => { setChecked(true); if (!extra && !short) markSolved(); else setFails((f) => f + 1); }}>בדיקה</button>
        <LoopButton loop={loop} ghost />
        {fails >= 2 && !ok && <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button>}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {ok ? <Well why={item.why} /> : checked && <span className="wb-bad">{[extra ? (extra === 1 ? "סימון אחד לא שייך" : `${extra} סימונים לא שייכים`) : "", short ? (short === 1 ? "חסר סימון אחד" : `חסרים ${short} סימונים`) : ""].filter(Boolean).join(", ")}.</span>}
      </div>
    </div>
  );
}

/* =========================================================================
 * Find what went astray
 * ========================================================================= */

export function SlipTask({ item, options, solved, markSolved }: ItemProps & { item: SlipItem; options: (BeatRule | "none")[] }) {
  const answer = useMemo(() => slipAnswer(item), [item]);
  const beat = useMemo(() => beatOf(item), [item]);
  const fixed = useMemo(() => (item.fix ? { ...beat, play: item.fix } : null), [item, beat]);
  const [cell, setCell] = useState<number | null>(null);
  const [what, setWhat] = useState<BeatRule | "none" | null>(null);
  const [state, setState] = useState<"ok" | "where" | "what" | "bad" | null>(null);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const loop = useLoop({ beat });
  const good = useLoop({ beat: fixed ?? beat });
  const role = typeof item.play === "string" ? "play" : "right";
  const place = !answer || !answer.cells.length || (cell !== null && answer.cells.includes(cell));
  const name = what === (item.plant ?? "none");
  const ok = state === "ok";
  const check = () => {
    const s = place && name ? "ok" : place ? "what" : name ? "where" : "bad";
    setState(s);
    if (s === "ok") markSolved();
    else setFails((f) => f + 1);
  };
  const tones: Tones = (x) => (x.role !== role ? null : reveal && answer ? (answer.cells.includes(x.cell) ? "bad" : null) : x.cell === cell && what !== "none" ? (ok ? "ok" : "active") : null);
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <Grid beat={beat} at={loop.at} touch={[role]} tones={tones} onCell={({ cell: c }) => { setCell(c); setState(null); }} />
      <Chips label="מה קרה כאן" options={options.map((o) => ({ value: o, label: o === "none" ? "הכול במקום" : BEAT_RULE_HE[o] }))} value={what} onChange={(v) => { setWhat(v); setState(null); }} />
      <div className="wb-actions">
        <button className="play-btn" disabled={what === null || (what !== "none" && cell === null)} onClick={check}>בדיקה</button>
        <LoopButton loop={loop} ghost />
        {fails >= 2 && !ok && <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button>}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {ok ? <Well why={item.why} /> : state && <span className="wb-bad">{state === "where" ? "השם נכון, אבל המקום אחר." : state === "what" ? "המקום נכון. מה בדיוק השתבש שם?" : "עוד לא. השוו למה שהדפוס אמור לעשות."}</span>}
        {reveal && !ok && <p className="wb-hint">{answer ? `${BEAT_RULE_HE[answer.rule]}: ${answer.message}.` : "הכול במקום."}</p>}
      </div>
      {ok && fixed && <div className="wb-solution"><p className="wb-solution-label">וכך זה במקום</p><Grid beat={fixed} at={good.at} /><div className="wb-actions"><LoopButton loop={good} ghost /></div></div>}
    </div>
  );
}
