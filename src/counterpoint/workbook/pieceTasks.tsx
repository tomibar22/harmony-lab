import { useMemo, useState } from "react";
import { CellTone, gridOf } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { Violation } from "../../engine/voiceLeading";
import { EditorVoice, PassageEditor } from "../../workbook/PassageEditor";
import { SpelledPitch, diaOf, nameHeOf } from "../../workbook/pitch";
import { Rich } from "../../workbook/Rich";
import { HuntShell, ItemProps, Options, Remarks, Task, useChoice } from "../../workbook/writing";
import { TapKeys } from "../Choice";
import { PieceView, haltCols, isClose, paintPiece, pieceSeq, useNumbers } from "../PieceView";
import { Piece, readPiece, tieAfter, withNotes } from "../engine/piece";
import { Remark } from "../engine/species";
import {
  EarItem,
  FIRST_SHAPES,
  HuntItem,
  LabelItem,
  Over,
  QuizItem,
  TapItem,
  WriteItem,
  barAt,
  barsOf,
  bpmOf,
  clefsOf,
  checkWriting,
  colsOf,
  isPrinted,
  labelAnswer,
  labelPalette,
  layout,
  meterOf,
  pieceVoices,
  sameAnswer,
  shapesOf,
  setBarRhythm,
  soundingAt,
  startPiece,
  tapAnswer,
} from "./pieceLogic";

export const voiceName = (v: number, n: number) => [["יחיד"], ["עליון", "תחתון"], ["עליון", "אמצעי", "תחתון"], ["סופרן", "אלט", "טנור", "בס"]][n - 1][v];

/** The music an exercise is drawn from. */
function Above({ over, under = "השלד" }: { over?: Over; under?: string | null }) {
  const piece = useMemo(() => (over ? readPiece(over) : null), [over]);
  if (!piece) return null;
  return (
    <div className="cp-above">
      <PieceView piece={piece} caption={over!.caption ?? "הקטע"} label="הקטע המקורי" />
      {under && <div className="wb-solution-label" dir="rtl">{under}</div>}
    </div>
  );
}

const placeIn = (piece: Piece) => (v: Violation) => {
  const bars = [...new Set((v as Remark).at.map((s) => barAt(piece, s.voice, s.note)))].sort((a, b) => a - b);
  return !bars.length ? "" : bars.length > 1 ? `תיבות ${bars[0]}–${bars[bars.length - 1]}` : `תיבה ${bars[0]}`;
};

/** What sounds at each column, in words. */
const sayAt = (piece: Piece, only?: number) => {
  const at = soundingAt(piece);
  return (c: number) => {
    const v = at[c].findIndex((i) => i !== null);
    const names = at[c].flatMap((i, w) => { const p = i === null || (only !== undefined && w !== only) ? null : piece.parts[w].notes[i]; return p ? [nameHeOf(p)] : []; });
    return `תיבה ${v < 0 ? 1 : barAt(piece, v, at[c][v]!)}: ${names.join(", ") || "הפוגה"}`;
  };
};

/** Columns in which the notes of a remark sound. */
const spotsOf = (piece: Piece, r: Remark | null): number[] =>
  r ? soundingAt(piece).flatMap((at, c) => (r.at.some((s) => at[s.voice] === s.note) ? [c] : [])) : [];

/* =========================================================================
 * Writing: any legal solution passes
 * ========================================================================= */

/** The writing in progress, kept across a reload. */
function useWork(key: string, item: WriteItem): [Piece, (p: Piece) => void, () => void] {
  const fresh = useMemo(() => startPiece(item), [item]);
  const [piece, setPiece] = useState<Piece>(() => {
    try {
      const old = JSON.parse(localStorage.getItem(key) ?? "null") as { notes: (SpelledPitch | null)[]; durs: number[] }[] | null;
      const total = fresh.parts[0].durs.reduce((a, b) => a + b, 0);
      const fits =
        Array.isArray(old) &&
        old.length === fresh.parts.length &&
        old.every((o, v) => o.notes.length === o.durs.length && o.durs.reduce((a, b) => a + b, 0) === total && (item.rhythm || o.durs.join() === fresh.parts[v].durs.join()));
      if (fits)
        // printed notes always come from the exercise itself
        return { ...fresh, parts: fresh.parts.map((p, v) => (item.open.includes(v) ? { ...p, durs: old[v].durs, rests: item.rhythm ? old[v].durs.map((_, i) => p.rests[0] && i === 0) : p.rests, notes: old[v].notes.map((x, i) => (isPrinted(item, v, i) ? p.notes[i] : x)) } : p)) };
    } catch {
      /* unreadable storage: start clean */
    }
    return fresh;
  });
  const save = (p: Piece) => {
    setPiece(p);
    try {
      localStorage.setItem(key, JSON.stringify(p.parts.map(({ notes, durs }) => ({ notes, durs }))));
    } catch {
      /* storage full or blocked: the exercise still works */
    }
  };
  return [piece, save, () => save(fresh)];
}

/** A little picture of a bar's rhythm. */
function Shape({ durs, rest }: { durs: number[]; rest?: boolean }) {
  let x = 7;
  return (
    <svg width={durs.length * 13 + 5} height="26" viewBox={`0 0 ${durs.length * 13 + 5} 26`} aria-hidden>
      {durs.map((d, i) => {
        const at = x;
        x += 13;
        const beamed = d === 0.5 && durs[i + 1] === 0.5 && durs[i - 1] !== 0.5;
        if (rest && i === 0) return d === 2 ? <rect key={i} x={at - 4} y={12} width={8} height={4} fill="currentColor" /> : <path key={i} d={`M ${at - 2} 6 l 4 5 l -3 3 l 3 4 q -5 -1 -3 3`} fill="none" stroke="currentColor" strokeWidth="1.7" />;
        return (
          <g key={i}>
            <ellipse cx={at} cy={20} rx={3.9} ry={2.9} transform={`rotate(-18 ${at} 20)`} fill={d >= 2 ? "none" : "currentColor"} stroke="currentColor" strokeWidth="1.4" />
            <line x1={at + 3.7} x2={at + 3.7} y1={19} y2={4} stroke="currentColor" strokeWidth="1.3" />
            {d === 3 && <circle cx={at + 7} cy={18.5} r={1.5} fill="currentColor" />}
            {beamed && <rect x={at + 3.1} y={3.5} width={14.2} height={3} fill="currentColor" />}
          </g>
        );
      })}
    </svg>
  );
}
const SHAPE_WORD: Record<string, string> = { "3": "חצי מנוקד", "2": "חצי", "1": "רבע", "0.5": "שמינית" };

export function PieceWrite({ item, saveKey, solved, markSolved }: ItemProps & { item: WriteItem; saveKey: string }) {
  const model = useMemo(() => readPiece(item), [item]);
  const [piece, save, reset] = useWork(saveKey, item);
  const { parts } = piece;
  const look = useMemo(() => layout(model.parts), [model]);
  const clefs = useMemo(() => clefsOf(model.parts), [model]);
  const voices = useMemo(
    () =>
      parts.map((p, v): EditorVoice => {
        const range = model.parts[v].notes.flatMap((x) => (x ? [diaOf(x)] : []));
        return {
          name: item.open.length === 1 ? "הקו שלכם" : `קול ${voiceName(v, parts.length)}`,
          ...look[v],
          durs: p.durs,
          rests: p.rests,
          // only syncopated voices hold a note over the barline
          ties: tieSlots(piece, v),
          span: [Math.min(...range) - 6, Math.max(...range) + 6],
          home: model.parts[v].notes.find((x) => x)!,
        };
      }),
    [parts, look, model, item, piece]
  );
  const locked = parts.map((p, v) => p.notes.map((_, i) => isPrinted(item, v, i)));

  const [found, setFound] = useState<Remark[] | null>(null);
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const player = usePlayer();

  const holes = parts.flatMap((p, v) => p.notes.flatMap((x, i) => (x || p.rests[i] ? [] : [[v, i] as const])));
  const ok = found !== null && !touched.size && !found.some((v) => v.severity === "error");
  // a remark no longer holds once one of its notes has moved
  const live = (found ?? []).filter((r) => !touched.size || (r.at.length > 0 && !r.at.some((s) => touched.has(`${s.voice}:${s.note}`))));
  const started = parts.some((p, v) => p.notes.some((x, i) => x && !locked[v][i]));
  const cols = useMemo(() => colsOf(piece), [piece]);
  const under = useNumbers(piece, found && !touched.size ? "intervals" : false);

  const forget = () => {
    setFound(null);
    setTouched(new Set());
    setNote(null);
  };
  const check = () => {
    if (holes.length) {
      setNote(holes.length === 1 ? "חסר עוד צליל אחד." : `חסרים עוד ${holes.length} צלילים.`);
      setFound(null);
      setFocus({ voice: holes[0][0], col: cols[holes[0][0]][holes[0][1]], stamp: Date.now() });
      return;
    }
    const result = checkWriting(item, piece);
    setFound(result);
    setTouched(new Set());
    setNote(null);
    if (result.some((v) => v.severity === "error")) setFails((f) => f + 1);
    else markSolved();
  };

  const colours = paintPiece(piece, live);
  const tones = ok ? colours.map((l, v) => l.map((t, i) => t ?? (locked[v][i] || parts[v].rests[i] ? null : ("ok" as CellTone)))) : colours;
  const florid = item.rhythm ? item.open[0] : null;
  const barOfCol = (c: number) => {
    const t = gridOf(pieceVoices(piece), barsOf(piece)).onsets[c] ?? 0;
    return Math.floor(t / piece.bar + 1e-6);
  };
  return (
    <div>
      <Task keyName={piece.key.nameHe} prompt={item.prompt} solved={solved} />
      <Above over={item.over ?? item.show} under={item.over ? (item.over.under ?? "השלד") : null} />
      <PassageEditor
        key={parts.map((p) => p.durs.length).join()}
        voices={voices}
        notes={parts.map((p) => p.notes)}
        locked={locked}
        onChange={(next, f) => {
          save(withNotes(piece, next));
          setNote(null);
          if (found) setTouched((t) => new Set(t).add(`${f.voice}:${f.note}`));
        }}
        keySig={piece.key.vex}
        meter={meterOf(piece)}
        clefs={clefs}
        tight
        roomy={isClose(model)}
        bars={barsOf(piece)}
        fermatas={haltCols(piece)}
        tones={tones}
        numerals={"numerals" in under ? under.numerals : undefined}
        figures={"figures" in under ? under.figures : undefined}
        highlight={player.index}
        focusRequest={focus}
        flow
        label={`${piece.key.nameHe}: כתיבת קול`}
        playSlot={<PlayButton ghost label="השמעה" player={player} events={pieceSeq(piece)} bpm={bpmOf(piece)} />}
        extra={
          florid === null
            ? undefined
            : (c) => {
                const b = barOfCol(c);
                if (piece.ends && b === piece.bars - 1) return null;
                const first = piece.starts && b === 0 && parts[florid].rests[0];
                let t = 0;
                const now = parts[florid].durs.filter((d) => {
                  const inBar = Math.floor(t / piece.bar + 1e-6) === b;
                  t += d;
                  return inBar;
                });
                return (
                  <div className="cp-shapes" role="radiogroup" aria-label={`מקצב לתיבה ${b + 1}`}>
                    {(first ? FIRST_SHAPES : shapesOf(piece)).map((s) => (
                      <button
                        key={s.join()}
                        role="radio"
                        aria-checked={now.join() === s.join()}
                        aria-label={s.map((d, i) => (first && !i ? "הפוגה" : SHAPE_WORD[d])).join(", ")}
                        className={"cp-shape" + (now.join() === s.join() ? " on" : "")}
                        onClick={() => {
                          const next = setBarRhythm(piece, florid, b, s);
                          save(next);
                          forget();
                          const k = colsOf(next)[florid].find((_, i) => barAt(next, florid, i) === b + 1 && !next.parts[florid].rests[i]);
                          setFocus({ voice: florid, col: k ?? 0, stamp: Date.now() });
                        }}
                      >
                        <Shape durs={s} rest={first} />
                      </button>
                    ))}
                  </div>
                );
              }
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
        {(item.start || started) && (
          <button
            className="wb-quiet"
            onClick={() => {
              reset();
              forget();
            }}
          >
            {item.start ? "חזרה למקור" : "ניקוי"}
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
          place={placeIn(piece)}
          onPick={(v) => {
            const s = (v as Remark).at.find((x) => !locked[x.voice][x.note]) ?? (v as Remark).at[0];
            if (s) setFocus({ voice: s.voice, col: cols[s.voice][s.note], stamp: Date.now() });
          }}
        />
      )}
      {found && !ok && live.length === 0 && (
        <div className="wb-feedback" aria-live="polite">משהו השתנה מאז הבדיקה. בדקו שוב.</div>
      )}
      {showModel && (
        <div className="wb-solution">
          <PieceView piece={model} numbers="intervals" caption={<>פתרון אחד מני רבים{item.remark && <>. <Rich text={item.remark} /></>}</>} />
        </div>
      )}
    </div>
  );
}

/** Places where a tie may stand; the editor draws it once both notes agree. */
function tieSlots(piece: Piece, v: number): boolean[] | undefined {
  const part = piece.parts[v];
  if (part.sp !== "4" && part.sp !== "5") return undefined;
  const same = part.notes.map(() => part.notes.find((x) => x) ?? { letter: 0, alter: 0, octave: 4 });
  return tieAfter({ ...part, notes: same }, piece.bar);
}

/* =========================================================================
 * Labels under the notes
 * ========================================================================= */

export function PieceLabel({ item, saveKey, solved, markSolved }: ItemProps & { item: LabelItem; saveKey: string }) {
  const piece = useMemo(() => readPiece(item), [item]);
  const answers = useMemo(() => labelAnswer(item), [item]);
  const cols = useMemo(() => colsOf(piece)[item.voice], [piece, item]);
  const n = useMemo(() => Math.max(...colsOf(piece).flat()) + 1, [piece]);
  const byCol = useMemo(() => Array.from({ length: n }, (_, c) => { const i = cols.indexOf(c); return i < 0 ? null : answers[i]; }), [n, cols, answers]);
  const given = useMemo(() => byCol.map((a, c) => (a && item.fixed?.includes(cols.indexOf(c)) ? a : null)), [byCol, item, cols]);
  const [labels, setLabels] = useState<(string | null)[]>(() => {
    try {
      const old = JSON.parse(localStorage.getItem(saveKey) ?? "null") as (string | null)[] | null;
      if (Array.isArray(old) && old.length === n) return old.map((x, c) => given[c] ?? x);
    } catch {
      /* start clean */
    }
    return given;
  });
  const [marks, setMarks] = useState<(CellTone | null)[] | null>(null);
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [reveal, setReveal] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const player = usePlayer();
  const ok = marks !== null && marks.every((m, c) => !byCol[c] || m === "ok");
  const once = item.ask === "function" || item.ask === "harmony" || item.ask === "tie" || item.ask === "species" || item.ask === "against" || item.ask === "given"; // one label a bar
  const inWords = item.ask === "role" || item.ask === "motion" || once;
  const look = layout(piece.parts);
  const clefs = useMemo(() => clefsOf(piece.parts), [piece]);
  const notes = piece.parts.map((p) => p.notes);

  const check = () => {
    const hole = byCol.findIndex((a, c) => a && !labels[c]);
    if (hole >= 0) {
      setNote("עוד לא סימנתם הכול.");
      setFocus({ voice: null, col: hole, stamp: Date.now() });
      return;
    }
    const next = byCol.map((a, c): CellTone | null => (a ? (labels[c] === a ? "ok" : "bad") : null));
    setMarks(next);
    const wrong = next.filter((x) => x === "bad").length;
    setNote(wrong ? (wrong === 1 ? "כמעט: סימון אחד לא מדויק." : `${wrong} סימונים לא מדויקים.`) : null);
    if (wrong) setFails((f) => f + 1);
    else markSolved();
  };
  const open = reveal && !ok;
  const shown = labels.map((l, c) => (byCol[c] ? (open ? byCol[c] : (l ?? "?")) : null));
  const tone = labels.map((l, c) => (open ? (byCol[c] && !given[c] ? "ok" : null) : byCol[c] ? (l ? (marks?.[c] ?? null) : ("soft" as CellTone)) : null));
  return (
    <div>
      <Task keyName={piece.key.nameHe} prompt={item.prompt} solved={solved} />
      <PassageEditor
        voices={piece.parts.map((p, v) => ({ name: "", ...look[v], durs: p.durs, rests: p.rests, ties: tieAfter(p, piece.bar), span: [14, 42], home: p.notes.find((x) => x)! }))}
        notes={notes}
        locked={notes.map((l) => l.map(() => true))}
        lead={item.voice}
        onChange={() => undefined}
        keySig={piece.key.vex}
        meter={meterOf(piece)}
        clefs={clefs}
        tight={!inWords || once}
        roomy={isClose(piece)}
        bars={barsOf(piece)}
        fermatas={haltCols(piece)}
        {...(inWords ? { marks: shown, markTones: tone, chosen: open ? byCol : labels } : { numerals: shown, numeralTones: tone })}
        palette={labelPalette(item)}
        paletteText={inWords ? (x) => (/^\d/.test(x) ? `\u2066${x}\u2069` : x) : undefined}
        onNumeral={(col, l) => {
          const next = labels.map((x, i) => (i === col ? l : x));
          setLabels(next);
          setReveal(false);
          try {
            localStorage.setItem(saveKey, JSON.stringify(next));
          } catch {
            /* storage full or blocked */
          }
          setMarks((ms) => ms?.map((x, i) => (i === col ? null : x)) ?? null);
          setNote(null);
        }}
        numeralLocked={byCol.map((a, c) => !a || !!given[c])}
        highlight={player.index}
        focusRequest={focus}
        label={`${piece.key.nameHe}: סימון`}
        playSlot={<PlayButton ghost label="השמעה" player={player} events={pieceSeq(piece)} bpm={bpmOf(piece)} />}
      />
      <div className="wb-actions">
        <button className="play-btn" onClick={check}>
          בדיקה
        </button>
        {fails >= 2 && !ok && (
          <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>
            {reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}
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
    </div>
  );
}

/* =========================================================================
 * Tap the notes that answer
 * ========================================================================= */

export function PieceTap({ item, solved, markSolved }: ItemProps & { item: TapItem }) {
  const piece = useMemo(() => readPiece(item), [item]);
  const answer = useMemo(() => tapAnswer(item), [item]);
  const at = useMemo(() => soundingAt(piece), [piece]);
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const toggle = (c: number) => {
    const i = at[c][item.voice];
    if (i === null || !piece.parts[item.voice].notes[i]) return;
    setPicked((old) => {
      const next = new Set(old);
      if (!next.delete(i)) next.add(i);
      return next;
    });
    setChecked(false);
    setReveal(false);
  };
  const said = new Set([...picked].map((i) => sameAnswer(item, i)));
  const extra = [...said].filter((i) => !answer.includes(i)).length;
  const short = answer.filter((i) => !said.has(i)).length;
  const ok = checked && !extra && !short;
  const tones = piece.parts.map((p, v) =>
    p.notes.map((_, i): CellTone | null => {
      if (v !== item.voice) return "soft";
      if (reveal) return answer.includes(i) ? "ok" : null;
      if (!picked.has(i)) return null;
      return checked ? (answer.includes(sameAnswer(item, i)) ? "ok" : "bad") : "active";
    })
  );
  return (
    <div>
      <Task keyName={piece.key.nameHe} prompt={item.prompt} solved={solved} />
      <TapKeys count={at.length} onTap={toggle} say={sayAt(piece, item.voice)}>
        {(cursor) => <PieceView piece={piece} tones={tones} activeCol={cursor} numbers={ok ? "intervals" : false} onTap={toggle} />}
      </TapKeys>
      <div className="wb-actions">
        <button
          className="play-btn"
          disabled={!picked.size}
          onClick={() => {
            setChecked(true);
            if (!extra && !short) markSolved();
            else setFails((f) => f + 1);
          }}
        >
          בדיקה
        </button>
        {fails >= 2 && !ok && (
          <button className="play-btn ghost" onClick={() => setReveal((x) => !x)}>
            {reveal ? "הסתרת הפתרון" : "הצגת הפתרון"}
          </button>
        )}
      </div>
      <div className="wb-feedback" aria-live="polite">
        {ok ? (
          <>
            <span className="wb-ok">נכון, כל הכבוד!</span> <Rich text={item.why} />
          </>
        ) : checked ? (
          <span className="wb-bad">
            {[extra ? (extra === 1 ? "סימון אחד לא שייך" : `${extra} סימונים לא שייכים`) : "", short ? (short === 1 ? "חסר סימון אחד" : `חסרים ${short} סימונים`) : ""].filter(Boolean).join(", ")}.
          </span>
        ) : null}
      </div>
    </div>
  );
}

/* =========================================================================
 * Error hunt
 * ========================================================================= */

export function PieceHunt({ item, options, ...rest }: ItemProps & { item: HuntItem; options: string[] }) {
  const piece = useMemo(() => readPiece(item), [item]);
  const answer = useMemo(() => checkWriting(item).find((r) => r.rule === item.plant) ?? null, [item]);
  const fixed = useMemo(() => (item.fix ? readPiece({ ...item, voices: item.fix }) : null), [item]);
  return (
    <HuntShell
      prompt="האזינו, הקישו על המקום שבו השגיאה, ובחרו מה היא."
      keyName={piece.key.nameHe}
      options={options}
      answer={answer}
      spots={spotsOf(piece, answer)}
      why={item.why}
      hint={answer ? placeIn(piece)(answer) : ""}
      view={({ found, ...v }) => (
        <>
          <Above over={item.over} under={item.over?.under} />
          <TapKeys count={soundingAt(piece).length} onTap={v.onTap} say={sayAt(piece)}>
            {(cursor) => <PieceView piece={piece} {...v} activeCol={cursor ?? v.activeCol} numbers={found && "intervals"} tones={found && answer ? paintPiece(piece, [answer]) : undefined} />}
          </TapKeys>
        </>
      )}
      fixed={fixed && <PieceView piece={fixed} numbers="intervals" caption="תיקון אפשרי" />}
      {...rest}
    />
  );
}

/* =========================================================================
 * Ear and quiz
 * ========================================================================= */

export function PieceEar({ item, solved, markSolved }: ItemProps & { item: EarItem }) {
  const piece = useMemo(() => readPiece(item), [item]);
  const n = piece.parts.length;
  const all = usePlayer();
  const players = [usePlayer(), usePlayer(), usePlayer(), usePlayer()];
  const { picked, state, onPick } = useChoice(item.answer, markSolved);
  const flaw = useMemo(() => (item.plant ? checkWriting(item).filter((r) => r.rule === item.plant) : []), [item]);
  const slow = bpmOf(piece) * 0.85;
  return (
    <div>
      <p className="wb-task">
        <Rich text={item.prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      <div className="wb-actions">
        <PlayButton label="האזנה" player={all} events={pieceSeq(piece)} bpm={slow} />
        {n > 1 && piece.parts.map((_, v) => (
          <PlayButton key={v} ghost label={`קול ${voiceName(v, n)}`} player={players[v]} events={pieceSeq(piece, v)} bpm={slow} />
        ))}
      </div>
      {item.scores ? (
        <div className="cp-scores" role="radiogroup" aria-label="הקטעים לבחירה">
          {item.scores.map((voices, i) => (
            <div key={i} className={"cp-score" + (picked === i && state ? ` ${state}` : "")}>
              <button role="radio" aria-checked={picked === i} className="wb-option" onClick={() => onPick(i)}>
                {item.options[i]}
              </button>
              <PieceView piece={readPiece({ ...item, voices })} silent={state !== "ok"} onTap={state === "ok" ? undefined : () => onPick(i)} />
            </div>
          ))}
        </div>
      ) : (
        <Options options={item.options} picked={picked} state={state} onPick={onPick} />
      )}
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && (
          <>
            <span className="wb-ok">נכון!</span> <Rich text={item.why} />
          </>
        )}
        {state === "bad" && <span className="wb-bad">{n > 1 ? "לא זה. האזינו לכל קול לבדו, ואז לכולם יחד." : "לא זה. האזינו שוב, ונסו לשיר את הקו."}</span>}
      </div>
      {state === "ok" && !item.scores && (
        <div className="wb-solution">
          <PieceView piece={piece} numbers="intervals" tones={flaw.length ? paintPiece(piece, flaw) : undefined} caption={`כך זה כתוב, ב${piece.key.nameHe}`} />
        </div>
      )}
    </div>
  );
}

export function PieceQuiz({ item, solved, markSolved }: ItemProps & { item: QuizItem }) {
  const piece = useMemo(() => (item.piece ? readPiece(item.piece) : null), [item]);
  const { state, ...choice } = useChoice(item.answer, markSolved);
  const tones = piece?.parts.map((p, v) => p.notes.map((_, i): CellTone | null => (item.marks?.some(([a, b]) => a === v && b === i) ? "mark" : null)));
  return (
    <div>
      <p className="wb-task">
        {piece && <span className="wb-key">{piece.key.nameHe}</span>} <Rich text={item.prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      {piece && <PieceView piece={piece} numbers={item.numbers && "intervals"} tones={tones} spans={item.spans} tags={item.tags} />}
      {item.scores ? (
        <div className="cp-scores" role="radiogroup" aria-label="הקטעים לבחירה">
          {item.scores.map((text, i) => (
            <div key={i} className={"cp-score" + (choice.picked === i && state ? ` ${state}` : "")}>
              <button role="radio" aria-checked={choice.picked === i} className="wb-option" onClick={() => choice.onPick(i)}>
                {item.options[i]}
              </button>
              <PieceView piece={readPiece(text)} />
            </div>
          ))}
        </div>
      ) : (
        <Options options={item.options} state={state} {...choice} />
      )}
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && (
          <>
            <span className="wb-ok">נכון!</span> <Rich text={item.why} />
          </>
        )}
        {state === "bad" && <span className="wb-bad">לא מדויק. נסו שוב.</span>}
      </div>
    </div>
  );
}
