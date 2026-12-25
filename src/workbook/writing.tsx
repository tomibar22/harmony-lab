import { ReactNode, useMemo, useState } from "react";
import { CellTone, Passage, gridOf } from "../components/Passage";
import { PlayButton, usePlayer } from "../components/ui";
import { VOICES, VOICE_HE, Violation, VoiceName } from "../engine/voiceLeading";
import { Chips } from "./exercise";
import { note as N, words } from "./notes";
import { EditorVoice, Notes, PassageEditor } from "./PassageEditor";
import { VOICE_STAFF, chordsFromGrid, gridFromChords, passageSeq, satbVoices } from "./passage";
import { SpelledPitch } from "./pitch";
import { Rich } from "./Rich";
import {
  EarItem,
  HuntItem,
  LabelItem,
  Music,
  OpenItem,
  PAIRWISE,
  Passage4,
  QuizItem,
  RULE_HE,
  WriteItem,
  checkWrite,
  fixedMusic,
  huntAnswer,
  lockedCells,
  printedFigures,
  readMusic,
  keyAt,
  keyNames,
  sameLabel,
} from "./tasks";

export type ItemProps = { solved: boolean; markSolved: () => void };

export const BPM = 76;

/** How far each voice's notes may wander while being written: a little past
 *  the legal range, so the range rule still has something to say. */
const SPAN: Record<VoiceName, [number, number]> = { s: [26, 41], a: [23, 38], t: [19, 34], b: [14, 31] };
const HOME: Record<VoiceName, SpelledPitch> = { s: N("G4"), a: N("D4"), t: N("G3"), b: N("C3") };

export const editorVoices = (durs: number[]): EditorVoice[] =>
  VOICES.map((v) => ({ name: VOICE_HE[v], ...VOICE_STAFF[v], durs, span: SPAN[v], home: HOME[v] }));

/* ---------------- small shared pieces ---------------- */

export const Task = ({ keyName, prompt, solved }: { keyName: string; prompt: string; solved: boolean }) => (
  <p className="wb-task">
    <span className="wb-key">{keyName}</span> <Rich text={prompt} />
    {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
  </p>
);

/** One question, a few answers, and what was last tried. */
export function useChoice(answer: number, markSolved: () => void) {
  const [picked, setPicked] = useState<number | null>(null);
  const state = picked === null ? null : picked === answer ? ("ok" as const) : ("bad" as const);
  const onPick = (i: number) => {
    setPicked(i);
    if (i === answer) markSolved();
  };
  return { picked, state, onPick };
}

/* ---------------- work in progress survives a reload ---------------- */

export type Saved = { notes: Notes; labels: (string | null)[] };

export function useSaved(key: string, init: () => Saved): [Saved, (s: Saved) => void] {
  const [value, setValue] = useState<Saved>(() => {
    const fresh = init();
    try {
      const old = JSON.parse(localStorage.getItem(key) ?? "null") as Saved | null;
      if (old && old.notes.length === fresh.notes.length && old.notes[0].length === fresh.notes[0].length)
        // printed notes always come from the exercise itself
        return {
          notes: fresh.notes.map((l, v) => l.map((p, i) => p ?? old.notes[v][i])),
          labels: fresh.labels.map((l, i) => l ?? old.labels[i]),
        };
    } catch {
      /* unreadable storage: start clean */
    }
    return fresh;
  });
  const save = (s: Saved) => {
    setValue(s);
    try {
      localStorage.setItem(key, JSON.stringify(s));
    } catch {
      /* storage full or blocked: the exercise still works */
    }
  };
  return [value, save];
}

/* ---------------- read-only passage with a play button ---------------- */

export function PassageView({
  music,
  showRn,
  tones,
  numeralTones,
  brackets,
  figures,
  caption,
  extra,
  bpm = BPM,
  onTap,
  activeCol,
}: {
  music: Music;
  showRn?: boolean;
  tones?: (CellTone | null)[][];
  numeralTones?: (CellTone | null)[];
  brackets?: { from: number; to: number; text: string }[];
  figures?: string[][];
  caption?: ReactNode;
  extra?: ReactNode;
  bpm?: number;
  onTap?: (col: number) => void;
  activeCol?: number | null;
}) {
  const player = usePlayer();
  const m = useMemo(() => readMusic(music), [music]);
  const voices = useMemo(() => satbVoices(gridFromChords(m.chords), m.rhythm.durs), [m]);
  const seq = useMemo(() => passageSeq(voices, gridOf(voices).onsets), [voices]);
  return (
    <div className="pv">
      {caption && <div className="wb-solution-label">{caption}</div>}
      <Passage
        voices={voices}
        keySig={m.key.vex}
        meter={m.meter}
        bars={m.rhythm.bars}
        numerals={showRn ? m.labels : undefined}
        numeralKeys={keyNames(m)}
        numeralTones={numeralTones}
        figures={figures}
        brackets={brackets}
        tones={tones}
        highlight={player.index}
        activeCol={activeCol}
        onTap={onTap ? ({ col }) => onTap(col) : undefined}
        label={`${m.key.nameHe}, ${m.chords.length} אקורדים`}
      />
      <div className="wb-actions">
        <PlayButton ghost label="השמעה" player={player} events={seq} bpm={bpm} />
        {extra}
      </div>
    </div>
  );
}

/* ---------------- remarks after a check ---------------- */

function paint(violations: Violation[], n: number): (CellTone | null)[][] {
  const out: (CellTone | null)[][] = VOICES.map(() => Array.from({ length: n }, () => null));
  // errors last, so they win over warnings on a shared note
  for (const v of [...violations].reverse()) {
    if (v.chordIndex < 0) continue;
    const tone: CellTone = v.severity === "error" ? "bad" : "warn";
    for (const voice of v.voices) {
      const row = out[VOICES.indexOf(voice)];
      row[v.chordIndex] = tone;
      if (PAIRWISE.includes(v.rule) && v.chordIndex > 0) row[v.chordIndex - 1] ??= tone;
    }
  }
  return out;
}

const chordPlace = (v: Violation) =>
  PAIRWISE.includes(v.rule) && v.chordIndex > 0
    ? `אקורדים ${v.chordIndex}–${v.chordIndex + 1}`
    : `אקורד ${v.chordIndex + 1}`;

export function Remarks({
  violations,
  onPick,
  place = chordPlace,
}: {
  violations: Violation[];
  onPick: (v: Violation) => void;
  place?: (v: Violation) => string;
}) {
  const [all, setAll] = useState(false);
  const shown = all ? violations : violations.slice(0, 6);
  return (
    <ul className="wb-violations" aria-live="polite">
      {shown.map((v, i) => {
        const where = v.chordIndex < 0 ? null : place(v);
        return (
          <li key={i} className={v.severity === "error" ? "err" : "warn"}>
            <button className="wb-remark" onClick={() => onPick(v)} disabled={v.chordIndex < 0}>
              {where && <span className="wb-where">{where}</span>}
              <span>
                <Rich text={v.message} />
              </span>
            </button>
          </li>
        );
      })}
      {violations.length > shown.length && (
        <li>
          <button className="wb-remark more" onClick={() => setAll(true)}>
            ועוד {violations.length - shown.length} הערות
          </button>
        </li>
      )}
    </ul>
  );
}

/* =========================================================================
 * Writing: fill in the missing voices (and, sometimes, the harmony)
 * ========================================================================= */

export function WriteTask({
  item,
  unit,
  saveKey,
  solved,
  markSolved,
}: ItemProps & { item: WriteItem; unit: number; saveKey: string }) {
  const m: Passage4 = useMemo(() => readMusic(item), [item]);
  const n = m.chords.length;
  const locked = useMemo(() => lockedCells(item, n), [item, n]);
  const voices = useMemo(() => editorVoices(m.rhythm.durs), [m]);
  const model = useMemo(() => gridFromChords(m.chords), [m]);
  const chosen = item.harmony === "choose";
  const palette = useMemo(() => (chosen ? words(item.palette ?? "") : undefined), [chosen, item.palette]);
  const blank = (): Saved => ({
    notes: model.map((l, v) => l.map((p, i) => (locked[v][i] ? p : null))),
    labels: m.labels.map((l, i) => (!chosen || item.fixed?.includes(i) ? l : null)),
  });
  const [work, save] = useSaved(saveKey, blank);
  const { notes, labels } = work;

  const [found, setFound] = useState<Violation[] | null>(null);
  const [touched, setTouched] = useState<Set<number>>(new Set());
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const player = usePlayer();

  const pv = satbVoices(notes, m.rhythm.durs);
  const missing = notes.flat().filter((p) => !p).length;
  const ok = found !== null && touched.size === 0 && !found.some((v) => v.severity === "error");
  // a remark about a chord that has since been changed no longer holds
  const live = (found ?? []).filter(
    (v) => !touched.has(v.chordIndex) && !(PAIRWISE.includes(v.rule) && touched.has(v.chordIndex - 1))
  );

  const edit = (next: Saved, col: number) => {
    save(next);
    setNote(null);
    if (found) setTouched((t) => new Set(t).add(col));
  };

  const check = () => {
    const chords = chordsFromGrid(notes);
    if (!chords) {
      const v = [3, 2, 1, 0].find((k) => notes[k].some((p) => !p))!;
      setNote(missing === 1 ? "חסר עוד צליל אחד." : `חסרים עוד ${missing} צלילים.`);
      setFound(null);
      setFocus({ voice: v, col: notes[v].findIndex((p) => !p), stamp: Date.now() });
      return;
    }
    const result = checkWrite(item, unit, chords, labels);
    setFound(result);
    setTouched(new Set());
    setNote(null);
    if (result.some((v) => v.severity === "error")) setFails((f) => f + 1);
    else markSolved();
  };

  const needsDoubles = useMemo(
    () => m.specs.some((s) => s.tones.some((t) => Math.abs(t.alter) > 1)),
    [m]
  );
  const showNumerals = item.harmony !== "figures" || ok || solved;

  return (
    <div>
      <p className="wb-task">
        <span className="wb-key">{m.key.nameHe}</span> <Rich text={item.prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      <PassageEditor
        voices={voices}
        notes={notes}
        locked={locked}
        onChange={(next, f) => edit({ notes: next, labels }, f.note)}
        keySig={m.key.vex}
        meter={m.meter}
        bars={m.rhythm.bars}
        tones={ok ? notes.map((l, v) => l.map((_, i) => (locked[v][i] ? null : "ok"))) : paint(live, n)}
        numerals={showNumerals ? labels.map((l) => l ?? "?") : undefined}
        numeralKeys={keyNames(m)}
        numeralTones={labels.map((l, i) => {
          if (!l) return "soft";
          return chosen && live.some((v) => v.rule === "syntax" && v.chordIndex === i)
            ? live.some((v) => v.rule === "syntax" && v.chordIndex === i && v.severity === "error")
              ? "bad"
              : "warn"
            : null;
        })}
        figures={item.harmony === "figures" ? printedFigures(item, m) : undefined}
        doubles={needsDoubles}
        palette={palette}
        onNumeral={(col, l) => edit({ notes, labels: labels.map((x, i) => (i === col ? l : x)) }, col)}
        numeralLocked={labels.map((_, i) => item.fixed?.includes(i) ?? false)}
        highlight={player.index}
        focusRequest={focus}
        label={`${m.key.nameHe}: כתיבה בארבעה קולות`}
        playSlot={
          <PlayButton ghost label="השמעה" player={player} events={passageSeq(pv, gridOf(pv).onsets)} bpm={BPM} />
        }
      />
      <div className="wb-actions">
        <button className="play-btn" onClick={check}>
          בדיקה
        </button>
        {(ok || solved || fails >= 2) && (
          <button className="play-btn ghost" onClick={() => setShowModel((x) => !x)} aria-expanded={showModel}>
            {showModel ? "הסתרת הפתרון" : "פתרון לדוגמה"}
          </button>
        )}
        {missing < notes.flat().length - locked.flat().filter(Boolean).length && (
          <button
            className="wb-quiet"
            onClick={() => {
              save(blank());
              setFound(null);
              setTouched(new Set());
              setNote(null);
            }}
          >
            ניקוי
          </button>
        )}
      </div>
      {note && <div className="wb-feedback" aria-live="polite">{note}</div>}
      {ok && (
        <div className="wb-feedback" aria-live="polite">
          <span className="wb-ok">{live.length ? "נכון. ויש מה ללטש:" : "נכון, כל הכבוד!"}</span>
        </div>
      )}
      {live.length > 0 && (
        <Remarks
          violations={live}
          onPick={(v) =>
            setFocus({
              voice: v.voices.length ? VOICES.indexOf([...v.voices].find((x) => !locked[VOICES.indexOf(x)][v.chordIndex]) ?? v.voices[0]) : null,
              col: v.chordIndex,
              stamp: Date.now(),
            })
          }
        />
      )}
      {found && !ok && live.length === 0 && (
        <div className="wb-feedback" aria-live="polite">תיקנתם את כל מה שסומן – בדקו שוב.</div>
      )}
      {showModel && (
        <div className="wb-solution">
          <PassageView
            music={item}
            showRn
            figures={item.harmony === "figures" ? printedFigures(item, m) : undefined}
            caption={<>פתרון אחד מני רבים{item.remark && <>. <Rich text={item.remark} /></>}</>}
          />
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * Labelling: numerals under a finished passage
 * ========================================================================= */

export function LabelTask({ item, saveKey, solved, markSolved }: ItemProps & { item: LabelItem; saveKey: string }) {
  const m = useMemo(() => readMusic(item), [item]);
  const model = useMemo(() => gridFromChords(m.chords), [m]);
  const voices = useMemo(() => editorVoices(m.rhythm.durs), [m]);
  const locked = useMemo(() => model.map((l) => l.map(() => true)), [model]);
  const [work, save] = useSaved(saveKey, () => ({
    notes: model,
    labels: m.labels.map((l, i) => (item.fixed?.includes(i) ? l : null)),
  }));
  const { labels } = work;
  const [marks, setMarks] = useState<(CellTone | null)[] | null>(null);
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<ReactNode>(null);
  const [reveal, setReveal] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const player = usePlayer();
  const pv = satbVoices(model, m.rhythm.durs);

  const right = (i: number) =>
    !!labels[i] &&
    (sameLabel(keyAt(m, i), labels[i]!, m.labels[i]) || (item.also?.[i] ?? []).some((x) => sameLabel(keyAt(m, i), labels[i]!, x)));
  const ok = marks !== null && marks.every((x) => x === "ok");

  const check = () => {
    const hole = labels.findIndex((l) => !l);
    if (hole >= 0) {
      setNote("עוד לא סימנתם את כל האקורדים.");
      setFocus({ voice: null, col: hole, stamp: Date.now() });
      return;
    }
    const next = labels.map((_, i): CellTone => (right(i) ? "ok" : "bad"));
    setMarks(next);
    const wrong = next.filter((x) => x === "bad").length;
    if (!wrong) {
      markSolved();
      setNote(null);
    } else {
      setFails((f) => f + 1);
      setNote(wrong === 1 ? "כמעט: דרגה אחת לא מדויקת." : `${wrong} דרגות לא מדויקות.`);
    }
  };

  return (
    <div>
      <p className="wb-task">
        <span className="wb-key">{m.key.nameHe}</span> <Rich text={item.prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      <PassageEditor
        voices={voices}
        notes={model}
        locked={locked}
        onChange={() => undefined}
        keySig={m.key.vex}
        meter={m.meter}
        bars={m.rhythm.bars}
        numerals={labels.map((l) => l ?? "?")}
        numeralKeys={keyNames(m)}
        numeralTones={labels.map((l, i) => (l ? (marks?.[i] ?? null) : "soft"))}
        palette={words(item.palette)}
        onNumeral={(col, l) => {
          save({ notes: model, labels: labels.map((x, i) => (i === col ? l : x)) });
          setMarks((ms) => ms?.map((x, i) => (i === col ? null : x)) ?? null);
          setNote(null);
        }}
        numeralLocked={labels.map((_, i) => item.fixed?.includes(i) ?? false)}
        highlight={player.index}
        focusRequest={focus}
        label={`${m.key.nameHe}: ניתוח`}
        playSlot={<PlayButton ghost label="השמעה" player={player} events={passageSeq(pv, gridOf(pv).onsets)} bpm={BPM} />}
      />
      <div className="wb-actions">
        <button className="play-btn" onClick={check}>
          בדיקה
        </button>
        {fails >= 2 && !ok && (
          <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>
            הצגת הפתרון
          </button>
        )}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {ok ? (
          <>
            <span className="wb-ok">נכון, כל הכבוד!</span> {item.why && <Rich text={item.why} />}
          </>
        ) : (
          note && <span className="wb-bad">{note}</span>
        )}
      </div>
      {reveal && !ok && (
        <div className="wb-solution">
          <PassageView music={item} showRn caption={item.why ? <Rich text={item.why} /> : "הפתרון"} />
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * Error hunt: where is it, and what is it?
 * ========================================================================= */

/** The game itself, whatever the score behind it looks like. */
export function HuntShell({
  prompt,
  keyName,
  options,
  answer,
  spots,
  why,
  hint,
  miss = "עוד לא. האזינו שוב ועקבו אחרי כל קול לבדו.",
  view,
  fixed,
  solved,
  markSolved,
}: ItemProps & {
  prompt: string;
  keyName: string;
  options: string[];
  answer: Violation | null;
  /** the columns that count as "here" */
  spots: number[];
  why: string;
  /** where to look, after two misses */
  hint: string;
  /** what to say when both the place and the kind are wrong */
  miss?: string;
  view: (p: { activeCol: number | null; onTap: (col: number) => void; found: boolean }) => ReactNode;
  fixed: ReactNode;
}) {
  const [col, setCol] = useState<number | null>(null);
  const [what, setWhat] = useState<string | null>(null);
  const [state, setState] = useState<"ok" | "where" | "what" | "bad" | null>(null);
  const [fails, setFails] = useState(0);
  const clean = answer === null;

  const check = () => {
    const place = clean || (col !== null && spots.includes(col));
    const kind = clean ? what === "none" : what === answer.rule;
    const next = place && kind ? "ok" : kind ? "where" : place && col !== null && !clean ? "what" : "bad";
    setState(next);
    if (next === "ok") markSolved();
    else setFails((f) => f + 1);
  };
  const ready = what === "none" || (what !== null && col !== null);

  return (
    <div>
      <p className="wb-task">
        <span className="wb-key">{keyName}</span> <Rich text={prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      {view({
        activeCol: what === "none" ? null : col,
        onTap: (c) => {
          setCol(c);
          if (what === "none") setWhat(null);
          setState(null);
        },
        found: state === "ok" && !clean,
      })}
      <Chips
        compact
        label="מה השגיאה?"
        options={options.map((o) => ({ value: o, label: o === "none" ? "הכול תקין" : RULE_HE[o as keyof typeof RULE_HE] }))}
        value={what}
        onChange={(v) => {
          setWhat(v);
          setState(null);
        }}
      />
      <div className="wb-actions">
        <button className="play-btn" onClick={check} disabled={!ready}>
          בדיקה
        </button>
        {!ready && what !== null && <span className="si-hint always">הקישו על המקום בתווים</span>}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && (
          <>
            <span className="wb-ok">נכון!</span> <Rich text={why} />
          </>
        )}
        {state === "where" && <span className="wb-bad">השגיאה נכונה, המקום לא. חפשו במקום אחר.</span>}
        {state === "what" && <span className="wb-bad">המקום נכון. מה בדיוק קורה בו?</span>}
        {state === "bad" && <span className="wb-bad">{miss}</span>}
        {state !== "ok" && fails >= 2 && (
          <div className="wb-hint">{clean ? "רמז: אולי אין כאן שגיאה בכלל?" : `רמז: ${RULE_HE[answer.rule]}, ${hint}.`}</div>
        )}
      </div>
      {state === "ok" && fixed && <div className="wb-solution">{fixed}</div>}
    </div>
  );
}

export function HuntTask({ item, unit, options, ...rest }: ItemProps & { item: HuntItem; unit: number; options: string[] }) {
  const m = useMemo(() => readMusic(item), [item]);
  const answer = useMemo(() => huntAnswer(item, unit), [item, unit]);
  const at = answer?.chordIndex ?? 0;
  return (
    <HuntShell
      prompt={item.prompt ?? "האזינו, הקישו על האקורד שבו השגיאה, ובחרו מה היא."}
      keyName={m.key.nameHe}
      options={options}
      answer={answer}
      spots={answer && PAIRWISE.includes(answer.rule) ? [at, at - 1] : [at]}
      why={item.why}
      hint={`סביב אקורד ${at + 1}`}
      view={({ found, ...v }) => (
        <PassageView music={item} showRn {...v} tones={found && answer ? paint([answer], m.chords.length) : undefined} />
      )}
      fixed={item.fix && <PassageView music={fixedMusic(item)} showRn caption="תיקון אפשרי" />}
      {...rest}
    />
  );
}

/* =========================================================================
 * Ear: which progression was played?
 * ========================================================================= */

export function EarTask({ item, solved, markSolved }: ItemProps & { item: EarItem }) {
  const m = useMemo(() => readMusic(item), [item]);
  const pv = useMemo(() => satbVoices(gridFromChords(m.chords), m.rhythm.durs), [m]);
  const seq = useMemo(() => passageSeq(pv, gridOf(pv).onsets), [pv]);
  const bass = useMemo(() => passageSeq([pv[3]], gridOf(pv).onsets), [pv]);
  const player = usePlayer();
  const bassPlayer = usePlayer();
  const [picked, setPicked] = useState<number | null>(null);
  const [state, setState] = useState<"ok" | "bad" | null>(null);

  const pick = (i: number) => {
    setPicked(i);
    const ok = i === item.answer;
    setState(ok ? "ok" : "bad");
    if (ok) markSolved();
  };
  return (
    <div>
      <p className="wb-task">
        <Rich text={item.prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      <div className="wb-actions">
        <PlayButton label="האזנה" player={player} events={seq} bpm={item.bpm ?? BPM} />
        <PlayButton ghost label="רק הבס" player={bassPlayer} events={bass} bpm={item.bpm ?? BPM} />
      </div>
      <Options options={item.options} picked={picked} state={state} onPick={pick} />
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && (
          <>
            <span className="wb-ok">נכון!</span> <Rich text={item.why} />
          </>
        )}
        {state === "bad" && <span className="wb-bad">לא זה. האזינו שוב, והפעם עקבו אחרי הבס.</span>}
      </div>
      {state === "ok" && (
        <div className="wb-solution">
          <PassageView music={item} showRn caption={`כך זה כתוב, ב${m.key.nameHe}`} />
        </div>
      )}
    </div>
  );
}

export function Options({
  options,
  picked,
  state,
  onPick,
}: {
  options: string[];
  picked: number | null;
  state: "ok" | "bad" | null;
  onPick: (i: number) => void;
}) {
  return (
    <div className="wb-options" role="radiogroup">
      {options.map((o, i) => (
        <button
          key={i}
          role="radio"
          aria-checked={picked === i}
          className={"wb-option" + (picked === i && state ? ` ${state}` : "")}
          onClick={() => onPick(i)}
        >
          <Rich text={o} />
        </button>
      ))}
    </div>
  );
}

/* =========================================================================
 * Quiz: one question, sometimes about a score
 * ========================================================================= */

export function QuizTask({ item, solved, markSolved }: ItemProps & { item: QuizItem }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [state, setState] = useState<"ok" | "bad" | null>(null);
  const tones = useMemo(() => {
    if (!item.music?.marks) return undefined;
    const n = readMusic(item.music).chords.length;
    const out: (CellTone | null)[][] = VOICES.map(() => Array.from({ length: n }, () => null));
    item.music.marks.forEach(([v, i]) => (out[VOICES.indexOf(v)][i] = "mark"));
    return out;
  }, [item]);
  return (
    <div>
      <p className="wb-task">
        {item.music && <span className="wb-key">{readMusic(item.music).key.nameHe}</span>} <Rich text={item.prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      {item.music && (
        <PassageView music={item.music} showRn={item.music.showRn} brackets={item.music.brackets} tones={tones} />
      )}
      <Options
        options={item.options}
        picked={picked}
        state={state}
        onPick={(i) => {
          setPicked(i);
          const ok = i === item.answer;
          setState(ok ? "ok" : "bad");
          if (ok) markSolved();
        }}
      />
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && (
          <>
            <span className="wb-ok">נכון!</span> <Rich text={item.why} />
          </>
        )}
        {state === "bad" && <span className="wb-bad">לא מדויק – נסו שוב.</span>}
      </div>
    </div>
  );
}

/* =========================================================================
 * For the notebook: open and unchecked
 * ========================================================================= */

export function OpenTask({ item, solved, markSolved }: ItemProps & { item: OpenItem }) {
  return (
    <div>
      <p className="wb-task">
        <Rich text={item.prompt} />
      </p>
      <ol className="wb-steps">
        {item.steps.map((s, i) => (
          <li key={i}>
            <Rich text={s} />
          </li>
        ))}
      </ol>
      {item.music && <PassageView music={item.music} showRn={item.music.showRn} caption="נקודת מוצא להאזנה" />}
      <div className="wb-actions">
        <button className={"play-btn" + (solved ? " ghost" : "")} onClick={markSolved} disabled={solved}>
          {solved ? "נרשם ✓" : "עשיתי"}
        </button>
      </div>
    </div>
  );
}
