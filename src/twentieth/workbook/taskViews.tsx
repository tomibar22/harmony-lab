import { useMemo, useState } from "react";
import type { CellTone } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { playNote } from "../../engine/audio";
import type { VoiceName, Violation } from "../../engine/voiceLeading";
import { Chips } from "../../workbook/exercise";
import { Notes, PassageEditor } from "../../workbook/PassageEditor";
import { nearestTo } from "../../engine/tonal";
import { midiOf, nameHeOf, SpelledPitch } from "../../workbook/pitch";
import { Rich } from "../../workbook/Rich";
import { ItemProps, Options, Remarks, Task, useChoice, useSaved } from "../../workbook/writing";
import { shownSymbols } from "../engine/changes";
import { Music, chordMusic, readMusic, seqOf, vexSig } from "../engine/music";
import { RULE_HE, Remark, RuleId } from "../engine/rules";
import { Piano, KeyTone } from "../Piano";
import { MusicView, bpmOf } from "../View";
import { EarItem, HuntItem, KeysItem, LabelItem, OpenItem, QuizItem, TapItem, WriteItem, checkKeys, checkWritten, fixOf, huntAnswer, keysNotes, labelAnswer, scoresOf, spellLike, startOf, tapAnswer, written } from "./tasks";

const VOICE_HE: Record<VoiceName, string> = { s: "עליון", a: "שני", t: "שלישי", b: "בס" };
const Well = ({ why }: { why?: string }) => (
  <>
    <span className="wb-ok">נכון, כל הכבוד!</span> {why && <Rich text={why} />}
  </>
);
const Prompt = ({ text, solved, name }: { text: string; solved: boolean; name?: string }) =>
  name ? <Task keyName={name} prompt={text} solved={solved} /> : (
    <p className="wb-task">
      <Rich text={text} />
      {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
    </p>
  );

/** Remarks speak the language of the shared list; only their place is worded here. */
const asViolations = (rs: Remark[]): Violation[] => rs.map((r) => ({ rule: r.rule as never, severity: "error", chordIndex: r.cols[0] ?? -1, voices: [], message: r.message }));
export function placeOf(m: Music, col: number): string {
  const r = readMusic(m);
  if (r.bars) {
    let [at, bar] = [0, 0];
    while (bar + 1 < r.bars.length && at + r.bars[bar] <= r.onsets[col] + 1e-6) at += r.bars[bar++];
    return `תיבה ${bar + 1}`;
  }
  return `מקום ${col + 1}`;
}
const paintCols = (m: Music, cols: number[], tone: CellTone) => {
  const r = readMusic(m);
  return r.voices.map((v, vi) => v.notes.map((_, i): CellTone | null => (cols.includes(r.cols[vi][i]) ? tone : null)));
};

/* =========================================================================
 * Build one chord on the piano
 * ========================================================================= */

export function KeysTask({ item, solved, markSolved }: ItemProps & { item: KeysItem }) {
  const { given, model } = useMemo(() => keysNotes(item), [item]);
  const [from, to] = useMemo(() => item.range.map((t) => midiOf(keysNotes({ ...item, model: t }).model[0])), [item]);
  const fixed = given.map(midiOf);
  const [on, setOn] = useState<number[]>([]);
  const [remarks, setRemarks] = useState<Remark[] | null>(null);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const all = [...fixed, ...on].sort((a, b) => a - b);
  const notes = all.map((m) => spellLike(m, item));
  const ok = remarks?.length === 0;
  const music = useMemo(() => (notes.length ? chordMusic(notes) : null), [all.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  const tones: Record<number, KeyTone> = {};
  on.forEach((m) => (tones[m] = ok ? "ok" : "on"));
  fixed.forEach((m) => (tones[m] = "given"));
  const press = (m: number) => {
    void playNote(m);
    if (fixed.includes(m)) return;
    setOn((l) => (l.includes(m) ? l.filter((x) => x !== m) : [...l, m]));
    setRemarks(null);
  };
  const check = () => {
    const r = checkKeys(item, all);
    setRemarks(r);
    void playNote(all, 1.6);
    if (r.length) setFails((f) => f + 1);
    else markSolved();
  };
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      <div className="tc-built">{music ? <MusicView music={music} silent label="האקורד שבניתם" /> : <p className="tc-about">הקישו על הקלידים. הקשה נוספת מבטלת.</p>}</div>
      <Piano from={from} to={to} tones={tones} names={Object.fromEntries(notes.map((p) => [midiOf(p), nameHeOf(p)]))} onKey={press} say={(m) => nameHeOf(spellLike(m, item))} label="מקלדת לבניית האקורד" />
      <div className="wb-actions">
        <button className="play-btn" onClick={check} disabled={!on.length}>בדיקה</button>
        <button className="play-btn ghost" onClick={() => void playNote(all, 1.6)} disabled={!all.length}>השמעה</button>
        {on.length > 0 && <button className="wb-quiet" onClick={() => { setOn([]); setRemarks(null); }}>ניקוי</button>}
        {fails >= 2 && !ok && <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button>}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {ok ? <Well why={item.why} /> : remarks && <span className="wb-bad">{remarks[0].message}.</span>}
      </div>
      {reveal && !ok && <div className="wb-solution"><MusicView music={chordMusic(model)} caption="פתרון אפשרי" /></div>}
    </div>
  );
}

/* =========================================================================
 * Write the missing lines
 * ========================================================================= */

const SPAN = { treble: [24, 44], bass: [11, 33] } as const;
/** What can be written on a staff follows its clef, not its place. */
const clefOf = (item: WriteItem, staff: 0 | 1) => item.clefs?.[staff] ?? (staff ? "bass" : "treble");

export function WriteTask({ item, saveKey, solved, markSolved }: ItemProps & { item: WriteItem; saveKey: string }) {
  const r = readMusic(item);
  const [saved, save] = useSaved(saveKey, () => ({ notes: startOf(item), labels: [] }));
  const [remarks, setRemarks] = useState<Remark[] | null>(null);
  const [hole, setHole] = useState(false);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const player = usePlayer();
  const { notes } = saved;
  const start = useMemo(() => startOf(item), [item]);
  const locked = useMemo(() => start.map((l, v) => l.map((p, i) => !!p || !!r.voices[v].notes[i].rest)), [start, r]);
  const now = useMemo(() => written(item, notes), [item, notes]);
  const ok = remarks?.length === 0;
  const bad = remarks?.flatMap((x) => x.cols) ?? [];
  const tones = notes.map((l, v) => l.map((p, i): CellTone | null => (!locked[v][i] && p ? (ok ? "ok" : bad.includes(r.cols[v][i]) ? "bad" : null) : null)));
  const change = (next: Notes) => {
    // two tied cells are one long note
    const tied = next.map((l, v) => l.map((p, i) => (i && r.voices[v].notes[i - 1].tie && !locked[v][i] && notes[v][i - 1] !== l[i - 1] ? l[i - 1] : p)));
    save({ ...saved, notes: tied });
    setRemarks(null);
    setHole(false);
  };
  const check = () => {
    const v = notes.findIndex((l, vi) => l.some((p, i) => !p && !locked[vi][i]));
    if (v >= 0) {
      setHole(true);
      setFocus({ voice: v, col: r.cols[v][notes[v].findIndex((p, i) => !p && !locked[v][i])], stamp: Date.now() });
      return;
    }
    const found = checkWritten(item, notes);
    setRemarks(found);
    if (found.length) setFails((f) => f + 1);
    else markSolved();
  };
  const near = (v: number): SpelledPitch => {
    const p = r.voices[v].notes.find((n) => n.p)!.p!;
    const low = clefOf(item, r.voices[v].staff) === "bass";
    return nearestTo(p.letter, p.alter, { letter: low ? 1 : 6, alter: 0, octave: low ? 3 : 4 });
  };
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      <PassageEditor
        spaced
        voices={r.voices.map((v, vi) => ({ name: VOICE_HE[r.names[vi]], staff: v.staff, stem: v.stem, durs: v.notes.map((n) => n.dur), rests: v.notes.map((n) => !!n.rest), ties: v.notes.map((n) => !!n.tie), more: v.notes.map((n) => n.more), span: [...SPAN[clefOf(item, v.staff)]], home: near(vi) }))}
        notes={notes}
        locked={locked}
        onChange={change}
        keySig={vexSig(item)}
        meter={item.meter}
        bars={r.bars}
        numerals={item.rn?.split(/\s+/).filter((t) => t !== "|").map((t) => (t === "." ? null : t))}
        marks={item.words}
        symbols={shownSymbols(item)}
        brackets={item.brackets}
        tones={tones}
        highlight={player.index}
        focusRequest={focus}
        clefs={item.clefs}
        roomy
        tight={!!item.meter}
        doubles={false}
        label={item.prompt.replace(/[*{}[\]]/g, "")}
        playSlot={<PlayButton ghost label="השמעה" player={player} events={seqOf(now)} bpm={bpmOf(item)} />}
      />
      <div className="wb-actions">
        <button className="play-btn" onClick={check}>בדיקה</button>
        {fails >= 2 && !ok && <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button>}
      </div>
      {remarks && remarks.length > 0 && <Remarks violations={asViolations(remarks)} place={(v) => placeOf(item, v.chordIndex)} onPick={(v) => setFocus({ voice: null, col: v.chordIndex, stamp: Date.now() })} />}
      <div className="wb-feedback" aria-live="polite">{ok ? <Well why={item.why} /> : hole && <span className="wb-bad">עוד חסרים צלילים.</span>}</div>
      {reveal && !ok && <div className="wb-solution"><MusicView music={item} caption="פתרון אפשרי" /></div>}
    </div>
  );
}

/* =========================================================================
 * Name what is there
 * ========================================================================= */

export function LabelTask({ item, saveKey, solved, markSolved }: ItemProps & { item: LabelItem; saveKey: string }) {
  const r = readMusic(item);
  const answers = useMemo(() => labelAnswer(item), [item]);
  const given = answers.map((a, c) => (a && item.fixed?.includes(c) ? a : null));
  const [labels, setLabels] = useState<(string | null)[]>(() => {
    try {
      const old = JSON.parse(localStorage.getItem(saveKey) ?? "null") as (string | null)[] | null;
      if (Array.isArray(old) && old.length === answers.length) return old.map((x, c) => given[c] ?? x);
    } catch {
      /* start clean */
    }
    return given;
  });
  const [state, setState] = useState<(CellTone | null)[] | null>(null);
  const [text, setText] = useState<string | null>(null);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const player = usePlayer();
  const ok = state !== null && state.every((x, c) => !answers[c] || x === "ok");
  const roman = typeof item.ask === "object" && "degree" in item.ask;
  const open = reveal && !ok;
  const shown = answers.map((a, c) => (a ? (open ? a : (labels[c] ?? "?")) : null));
  const tone = answers.map((a, c): CellTone | null => (!a ? null : open ? "ok" : labels[c] ? (state?.[c] ?? null) : "soft"));
  const check = () => {
    const hole = answers.findIndex((a, c) => a && !labels[c]);
    if (hole >= 0) {
      setText("עוד לא סימנתם הכול.");
      setFocus({ voice: null, col: hole, stamp: Date.now() });
      return;
    }
    const next = answers.map((a, c): CellTone | null => (a ? (labels[c] === a ? "ok" : "bad") : null));
    const wrong = next.filter((x) => x === "bad").length;
    setState(next);
    setText(wrong ? (wrong === 1 ? "כמעט: סימון אחד לא מדויק." : `${wrong} סימונים לא מדויקים.`) : null);
    if (wrong) setFails((f) => f + 1);
    else markSolved();
  };
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      <PassageEditor
        spaced
        voices={r.voices.map((v) => ({ name: "", staff: v.staff, stem: v.stem, durs: v.notes.map((n) => n.dur), rests: v.notes.map((n) => !!n.rest), ties: v.notes.map((n) => !!n.tie), more: v.notes.map((n) => n.more), span: [10, 44], home: r.chords.flat()[0] }))}
        notes={r.voices.map((v) => v.notes.map((n) => n.p))}
        locked={r.voices.map((v) => v.notes.map(() => true))}
        lead={r.cols.reduce((k, l, v) => (l.length > r.cols[k].length ? v : k), 0)}
        onChange={() => undefined}
        keySig={vexSig(item)}
        meter={item.meter}
        clefs={item.clefs}
        bars={r.bars}
        roomy
        tight={!!item.meter && roman}
        {...(roman ? { numerals: shown, numeralTones: tone } : { marks: shown, markTones: tone, chosen: open ? answers : labels })}
        symbols={item.ask === "symbol" || item.ask === "sort" ? undefined : shownSymbols(item)}
        palette={item.palette}
        paletteText={roman ? undefined : (x) => x}
        onNumeral={(col, l) => {
          const next = labels.map((x, i) => (i === col ? l : x));
          setLabels(next);
          setReveal(false);
          setText(null);
          setState((s) => s?.map((x, i) => (i === col ? null : x)) ?? null);
          try {
            localStorage.setItem(saveKey, JSON.stringify(next));
          } catch {
            /* storage full or blocked */
          }
        }}
        numeralLocked={answers.map((a, c) => !a || !!given[c])}
        highlight={player.index}
        focusRequest={focus}
        label="סימון האקורדים"
        playSlot={<PlayButton ghost label="השמעה" player={player} events={seqOf(item)} bpm={bpmOf(item)} />}
      />
      <div className="wb-actions">
        <button className="play-btn" onClick={check}>בדיקה</button>
        {fails >= 2 && !ok && <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button>}
      </div>
      <div className="wb-feedback" aria-live="polite">{ok ? <Well why={item.why} /> : text && <span className="wb-bad">{text}</span>}</div>
    </div>
  );
}

/* =========================================================================
 * Touch what answers
 * ========================================================================= */

export function TapTask({ item, solved, markSolved }: ItemProps & { item: TapItem }) {
  const answer = useMemo(() => tapAnswer(item), [item]);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const r = readMusic(item);
  const extra = picked.filter((c) => !answer.includes(c)).length;
  const short = answer.filter((c) => !picked.includes(c)).length;
  const ok = checked && !extra && !short;
  const tones = r.voices.map((v, vi) =>
    v.notes.map((_, i): CellTone | null => {
      const c = r.cols[vi][i];
      if (reveal) return answer.includes(c) ? "ok" : null;
      if (!picked.includes(c)) return null;
      return checked ? (answer.includes(c) ? "ok" : "bad") : "active";
    })
  );
  const toggle = (c: number) => {
    if (r.chords[c].length) void playNote(r.chords[c].map(midiOf));
    setPicked((l) => (l.includes(c) ? l.filter((x) => x !== c) : [...l, c]));
    setChecked(false);
    setReveal(false);
  };
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      <MusicView music={item} tones={tones} onTap={toggle} />
      <div className="wb-actions">
        <button className="play-btn" disabled={!picked.length} onClick={() => { setChecked(true); if (!extra && !short) markSolved(); else setFails((f) => f + 1); }}>בדיקה</button>
        {fails >= 2 && !ok && <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>{reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}</button>}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {ok ? <Well why={item.why} /> : checked && (
          <span className="wb-bad">{[extra ? (extra === 1 ? "סימון אחד לא שייך" : `${extra} סימונים לא שייכים`) : "", short ? (short === 1 ? "חסר סימון אחד" : `חסרים ${short} סימונים`) : ""].filter(Boolean).join(", ")}.</span>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
 * Find the slip
 * ========================================================================= */

export function HuntTask({ item, options, solved, markSolved }: ItemProps & { item: HuntItem; options: (RuleId | "none")[] }) {
  const answer = useMemo(() => huntAnswer(item), [item]);
  const [col, setCol] = useState<number | null>(null);
  const [what, setWhat] = useState<string | null>(null);
  const [state, setState] = useState<"ok" | "where" | "what" | "bad" | null>(null);
  const [fails, setFails] = useState(0);
  const check = () => {
    const place = !answer || !answer.cols.length || (col !== null && answer.cols.includes(col));
    const kind = what === (answer?.rule ?? "none");
    const next = place && kind ? "ok" : kind ? "where" : place && answer ? "what" : "bad";
    setState(next);
    if (next === "ok") markSolved();
    else setFails((f) => f + 1);
  };
  const ready = what === "none" || (what !== null && (col !== null || (answer && !answer.cols.length)));
  const found = state === "ok" && answer;
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      <MusicView
        music={item}
        tones={found ? paintCols(item, answer.cols, "bad") : undefined}
        activeCol={what === "none" ? null : col}
        onTap={(c) => {
          void playNote(readMusic(item).chords[c].map(midiOf));
          setCol(c);
          if (what === "none") setWhat(null);
          setState(null);
        }}
      />
      <Chips compact label="מה קרה?" options={options.map((o) => ({ value: o, label: o === "none" ? "הכול כמתוכנן" : RULE_HE[o] }))} value={what} onChange={(v) => { setWhat(v); setState(null); }} />
      <div className="wb-actions">
        <button className="play-btn" onClick={check} disabled={!ready}>בדיקה</button>
        {!ready && what !== null && <span className="si-hint always">הקישו על המקום בתווים</span>}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && <Well why={item.why} />}
        {state && state !== "ok" && (
          <span className="wb-bad">
            {state === "where" ? "זה הסוג הנכון, במקום אחר." : state === "what" ? (answer?.cols.length ? "המקום נכון, אבל קרה שם משהו אחר." : "לא זה מה שקרה כאן.") : "עוד לא. האזינו שוב, אקורד אחרי אקורד."}
            {fails >= 2 && (answer ? answer.cols.length > 0 && ` כדאי לחפש ב${placeOf(item, answer.cols[0])}.` : " אולי אין כאן בכלל שגיאה.")}
          </span>
        )}
      </div>
      {found && item.fix && <div className="wb-solution"><MusicView music={fixOf(item)} caption="תיקון אפשרי" /></div>}
    </div>
  );
}

/* =========================================================================
 * Ear, quiz, open
 * ========================================================================= */

function Scores({ scores, options, picked, state, onPick, silent }: { scores: Music[]; options: string[]; picked: number | null; state: "ok" | "bad" | null; onPick: (i: number) => void; silent: boolean }) {
  return (
    <div className="cp-scores" role="radiogroup" aria-label="הקטעים לבחירה">
      {scores.map((m, i) => (
        <div key={i} className={"cp-score" + (picked === i && state ? ` ${state}` : "")}>
          <button role="radio" aria-checked={picked === i} className="wb-option" onClick={() => onPick(i)}><Rich text={options[i]} /></button>
          <MusicView music={m} silent={silent} />
        </div>
      ))}
    </div>
  );
}

export function EarTask({ item, solved, markSolved }: ItemProps & { item: EarItem }) {
  const player = usePlayer();
  const { picked, state, onPick } = useChoice(item.answer, markSolved);
  const scores = useMemo(() => scoresOf(item), [item]);
  return (
    <div>
      <Prompt text={item.prompt} solved={solved} />
      <div className="wb-actions"><PlayButton label="האזנה" player={player} events={seqOf(item)} bpm={bpmOf(item)} /></div>
      {scores ? <Scores scores={scores} options={item.options} picked={picked} state={state} onPick={onPick} silent={state !== "ok"} /> : <Options options={item.options} picked={picked} state={state} onPick={onPick} />}
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" ? <Well why={item.why} /> : state === "bad" && <span className="wb-bad">לא זה. האזינו שוב, לאט.</span>}
      </div>
      {state === "ok" && !item.scores && <div className="wb-solution"><MusicView music={item} caption="כך זה כתוב" about={!item.beat} /></div>}
    </div>
  );
}

export function QuizTask({ item, solved, markSolved }: ItemProps & { item: QuizItem }) {
  const { picked, state, onPick } = useChoice(item.answer, markSolved);
  const tones = useMemo(() => (item.music && item.mark ? paintCols(item.music, item.mark, "mark") : undefined), [item]);
  return (
    <div>
      <Prompt text={item.prompt} name={item.key} solved={solved} />
      {item.music && <MusicView music={item.music} tones={tones} />}
      {item.scores ? <Scores scores={item.scores} options={item.options} picked={picked} state={state} onPick={onPick} silent={false} /> : <Options options={item.options} picked={picked} state={state} onPick={onPick} />}
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" ? <Well why={item.why} /> : state === "bad" && <span className="wb-bad">לא מדויק. נסו שוב.</span>}
      </div>
    </div>
  );
}

export function OpenTask({ item, solved, markSolved }: ItemProps & { item: OpenItem }) {
  return (
    <div>
      <p className="wb-task"><Rich text={item.prompt} /></p>
      <ol className="wb-steps">{item.steps.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
      {item.music && <MusicView music={item.music} caption="נקודת מוצא" />}
      <div className="wb-actions">
        <button className={"play-btn" + (solved ? " ghost" : "")} onClick={markSolved} disabled={solved}>{solved ? "נרשם ✓" : "עשיתי"}</button>
      </div>
    </div>
  );
}
