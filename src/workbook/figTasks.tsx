import { ReactNode, useMemo, useState } from "react";
import { CellTone, Passage, gridOf } from "../components/Passage";
import { PlayButton, usePlayer } from "../components/ui";
import { FigureKind } from "../engine/figuration";
import { VOICES, VOICE_HE, Violation } from "../engine/voiceLeading";
import {
  FigPassage,
  KIND_HE,
  KIND_SHORT,
  checkFigWrite,
  figAnswer,
  figAnswers,
  figKinds,
  figOnsets,
  figPalette,
  figSpots,
  figVoices,
  fixedFig,
  perColumn,
  printedNotes,
  readFig,
} from "./figLogic";
import { words } from "./notes";
import { Notes, PassageEditor } from "./PassageEditor";
import { gridFromChords, passageSeq } from "./passage";
import { SpelledPitch } from "./pitch";
import { Rich } from "./Rich";
import { Fig, FigEarItem, FigHuntItem, FigLabelItem, FigQuizItem, FigWriteItem, PAIRWISE, sameLabel } from "./tasks";
import { HuntShell, ItemProps, Options, Remarks, Saved, Task, editorVoices, useChoice, useSaved } from "./writing";

const BPM = 72;

/* ---------------- shared pieces ---------------- */

const short = (k: FigureKind | null) => (k && KIND_SHORT[k]) || null;

/** The decorated voice in its own rhythm, the others chord by chord. */
const editors = (m: FigPassage) =>
  editorVoices(m.rhythm.durs).map((v, i) => (i === m.row ? { ...v, durs: m.durs, ties: m.ties } : v));

const pack = (m: FigPassage, line: (SpelledPitch | null)[]): Notes =>
  gridFromChords(m.chords).map((v, i) => (i === m.row ? line : v));

function paintFig(m: FigPassage, list: Violation[]): (CellTone | null)[][] {
  const rows: (CellTone | null)[][] = pack(m, m.line).map((v) => v.map(() => null));
  for (const v of [...list].reverse()) {
    if (v.chordIndex < 0) continue;
    const tone: CellTone = v.severity === "error" ? "bad" : "warn";
    for (const k of figSpots(v, PAIRWISE.includes(v.rule)))
      for (const voice of v.voices) {
        const row = VOICES.indexOf(voice);
        rows[row][row === m.row ? k : m.span[k]] = tone;
      }
  }
  return rows;
}

const placeIn = (m: FigPassage) => (v: Violation) => {
  let t = m.durs.slice(0, Math.max(0, v.chordIndex)).reduce((s, d) => s + d, 0);
  const bar = m.rhythm.bars.findIndex((len) => (t -= len) < -1e-6);
  return `תיבה ${bar + 1}`;
};

const figuresAt = (figs: string | undefined) => figs && words(figs).map((f) => (f === "-" ? null : f.split("/")));

function FigView({
  fig,
  marks,
  markTones,
  showRn,
  figs,
  tones,
  caption,
  onTap,
  activeCol,
}: {
  fig: Fig;
  marks?: (string | null)[];
  markTones?: (CellTone | null)[];
  showRn?: boolean;
  figs?: string;
  tones?: (CellTone | null)[][];
  caption?: ReactNode;
  onTap?: (col: number) => void;
  activeCol?: number | null;
}) {
  const [player, bare] = [usePlayer(), usePlayer()];
  const m = useMemo(() => readFig(fig), [fig]);
  const voices = useMemo(() => figVoices(m, m.line), [m]);
  const onsets = useMemo(() => figOnsets(m), [m]);
  return (
    <div className="pv">
      {caption && <div className="wb-solution-label">{caption}</div>}
      <Passage
        voices={voices}
        keySig={m.key.vex}
        meter={m.meter}
        bars={m.rhythm.bars}
        numerals={showRn ? perColumn(m, m.labels) : undefined}
        figures={figuresAt(figs) || undefined}
        marks={marks}
        markTones={markTones}
        tones={tones}
        highlight={player.index ?? bare.index}
        activeCol={activeCol}
        onTap={onTap ? ({ col }) => onTap(col) : undefined}
        label={`${m.key.nameHe}, ${m.chords.length} אקורדים, קישוט ב${VOICE_HE[fig.voice]}`}
      />
      <div className="wb-actions">
        <PlayButton ghost label="השמעה" player={player} events={passageSeq(voices, onsets)} bpm={BPM} />
        <PlayButton ghost label="רק השלד" player={bare} events={passageSeq(figVoices(m), onsets)} bpm={BPM} />
      </div>
    </div>
  );
}

/* =========================================================================
 * Decorating a skeleton in a given rhythm
 * ========================================================================= */

export function FigWrite({ item, unit, saveKey, solved, markSolved }: ItemProps & { item: FigWriteItem; unit: number; saveKey: string }) {
  const m = useMemo(() => readFig(item), [item]);
  const printed = useMemo(() => new Set(printedNotes(item, m)), [item, m]);
  const blank = (): Saved => ({ notes: pack(m, m.line.map((p, k) => (printed.has(k) ? p : null))), labels: [] });
  const [work, save] = useSaved(saveKey, blank);
  const line = work.notes[m.row];
  const locked = work.notes.map((v, i) => v.map((_, k) => i !== m.row || printed.has(k)));

  const [found, setFound] = useState<Violation[] | null>(null);
  const [touched, setTouched] = useState<Set<number>>(new Set());
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const [player, bare] = [usePlayer(), usePlayer()];

  const holes = line.flatMap((p, k) => (p ? [] : [k]));
  const ok = found !== null && touched.size === 0 && !found.some((v) => v.severity === "error");
  const live = (found ?? []).filter((v) => !figSpots(v, PAIRWISE.includes(v.rule)).some((k) => touched.has(k)));
  const started = line.some((p, k) => p && !printed.has(k));
  const marks = useMemo(
    () => (ok ? figKinds(item, line as SpelledPitch[]).map(short) : undefined),
    [ok, item, line]
  );

  const check = () => {
    if (holes.length) {
      setNote(holes.length === 1 ? "חסר עוד צליל אחד." : `חסרים עוד ${holes.length} צלילים.`);
      setFound(null);
      setFocus({ voice: m.row, col: holes[0], stamp: Date.now() });
      return;
    }
    const result = checkFigWrite(item, unit, line as SpelledPitch[]);
    setFound(result);
    setTouched(new Set());
    setNote(null);
    if (result.some((v) => v.severity === "error")) setFails((f) => f + 1);
    else markSolved();
  };

  const pv = figVoices(m, line);
  const onsets = gridOf(pv).onsets;
  return (
    <div>
      <Task keyName={m.key.nameHe} prompt={item.prompt} solved={solved} />
      <PassageEditor
        voices={editors(m)}
        notes={work.notes}
        locked={locked}
        onChange={(next, f) => {
          save({ notes: next, labels: [] });
          setNote(null);
          if (found) setTouched((t) => new Set(t).add(f.note));
        }}
        keySig={m.key.vex}
        meter={m.meter}
        bars={m.rhythm.bars}
        numerals={item.figs && !ok && !solved ? undefined : perColumn(m, m.labels)}
        figures={figuresAt(item.figs) || undefined}
        marks={marks}
        tones={ok ? locked.map((r) => r.map((l) => (l ? null : "ok"))) : paintFig(m, live)}
        highlight={player.index ?? bare.index}
        focusRequest={focus}
        label={`${m.key.nameHe}: קישוט ב${VOICE_HE[item.voice]}`}
        playSlot={
          <>
            <PlayButton ghost label="שלד" player={bare} events={passageSeq(figVoices(m), onsets)} bpm={BPM} />
            <PlayButton ghost label="השמעה" player={player} events={passageSeq(pv, onsets)} bpm={BPM} />
          </>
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
        {started && (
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
          place={placeIn(m)}
          onPick={(v) => setFocus({ voice: m.row, col: v.chordIndex, stamp: Date.now() })}
        />
      )}
      {found && !ok && live.length === 0 && (
        <div className="wb-feedback" aria-live="polite">תיקנתם את כל מה שסומן - בדקו שוב.</div>
      )}
      {showModel && (
        <div className="wb-solution">
          <FigView
            fig={item}
            showRn
            figs={item.figs}
            marks={figKinds(item).map(short)}
            caption={<>פתרון אחד מני רבים{item.remark && <>. <Rich text={item.remark} /></>}</>}
          />
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * Naming: what does this note do, or which harmony is under the line
 * ========================================================================= */

export function FigLabel({ item, saveKey, solved, markSolved }: ItemProps & { item: FigLabelItem; saveKey: string }) {
  const m = useMemo(() => readFig(item), [item]);
  const kinds = useMemo(() => figKinds(item), [item]);
  const byChord = !!item.chords;
  const answers = useMemo(() => figAnswers(item), [item]);
  const palette = byChord ? words(item.chords!) : figPalette(answers);
  const given = (k: number) => byChord && (item.fixed?.includes(m.span[k]) ?? false);

  const pv = useMemo(() => figVoices(m, m.line), [m]);
  const [work, save] = useSaved(saveKey, () => ({
    notes: pack(m, m.line),
    labels: answers.map((a, k) => (given(k) ? a : null)),
  }));
  const { labels } = work;
  const [marks, setMarks] = useState<(CellTone | null)[] | null>(null);
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const [reveal, setReveal] = useState(false);
  const [player, bare] = [usePlayer(), usePlayer()];
  const ok = marks !== null && answers.every((a, k) => !a || marks[k] === "ok");
  const right = (k: number) => (byChord ? sameLabel(m.key, labels[k]!, answers[k]!) : labels[k] === answers[k]);

  const check = () => {
    const hole = answers.findIndex((a, k) => a && !labels[k]);
    if (hole >= 0) {
      setNote(byChord ? "עוד לא בחרתם את כל האקורדים." : "עוד לא סימנתם את כל הצלילים.");
      setFocus({ voice: null, col: hole, stamp: Date.now() });
      return;
    }
    const next = answers.map((a, k): CellTone | null => (a ? (right(k) ? "ok" : "bad") : null));
    setMarks(next);
    const wrong = next.filter((x) => x === "bad").length;
    setNote(wrong ? (wrong === 1 ? "כמעט: סימון אחד לא מדויק." : `${wrong} סימונים לא מדויקים.`) : null);
    if (wrong) setFails((f) => f + 1);
    else markSolved();
  };

  const shown = labels.map((l, k) => (!answers[k] ? null : !l ? "?" : byChord ? l : KIND_SHORT[l as FigureKind] || "אקורד"));
  const shownTones = labels.map((l, k): CellTone | null => (l ? (marks?.[k] ?? null) : "soft"));
  const seq = passageSeq(pv, gridOf(pv).onsets);
  return (
    <div>
      <Task keyName={m.key.nameHe} prompt={item.prompt} solved={solved} />
      <PassageEditor
        voices={editors(m)}
        notes={pack(m, m.line)}
        locked={pack(m, m.line).map((r) => r.map(() => true))}
        lead={byChord ? (m.row === 3 ? 0 : 3) : m.row}
        onChange={() => undefined}
        keySig={m.key.vex}
        meter={m.meter}
        bars={m.rhythm.bars}
        numerals={byChord ? shown : perColumn(m, m.labels)}
        numeralTones={byChord ? shownTones : undefined}
        marks={byChord ? undefined : shown}
        markTones={byChord ? undefined : shownTones}
        palette={palette}
        paletteText={byChord ? undefined : (k) => KIND_HE[k as FigureKind]}
        chosen={labels}
        onNumeral={(col, l) => {
          save({ notes: work.notes, labels: labels.map((x, i) => (i === col ? l : x)) });
          setMarks((ms) => ms?.map((x, i) => (i === col ? null : x)) ?? null);
          setNote(null);
        }}
        numeralLocked={answers.map((a, k) => !a || given(k))}
        highlight={player.index ?? bare.index}
        focusRequest={focus}
        label={`${m.key.nameHe}: ${byChord ? "ההרמוניה שמתחת לקו" : "שמות לצלילי הקישוט"}`}
        playSlot={
          <>
            <PlayButton ghost label="שלד" player={bare} events={passageSeq(figVoices(m), gridOf(pv).onsets)} bpm={BPM} />
            <PlayButton ghost label="השמעה" player={player} events={seq} bpm={BPM} />
          </>
        }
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
          <FigView fig={item} showRn marks={kinds.map(short)} caption="הפתרון" />
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * Error hunt, ear, quiz
 * ========================================================================= */

export function FigHunt({ item, unit, options, ...rest }: ItemProps & { item: FigHuntItem; unit: number; options: string[] }) {
  const m = useMemo(() => readFig(item), [item]);
  const answer = useMemo(() => figAnswer(item, unit), [item, unit]);
  return (
    <HuntShell
      prompt={item.prompt ?? "האזינו, הקישו על המקום שבו השגיאה, ובחרו מה היא."}
      keyName={m.key.nameHe}
      options={options}
      answer={answer}
      spots={answer ? figSpots(answer, true) : []}
      why={item.why}
      hint={answer ? placeIn(m)(answer) : ""}
      view={({ found, ...v }) => <FigView fig={item} showRn {...v} tones={found && answer ? paintFig(m, [answer]) : undefined} />}
      fixed={item.fix && <FigView fig={fixedFig(item)} showRn marks={figKinds(fixedFig(item)).map(short)} caption="תיקון אפשרי" />}
      {...rest}
    />
  );
}

export function FigEar({ item, solved, markSolved }: ItemProps & { item: FigEarItem }) {
  const m = useMemo(() => readFig(item), [item]);
  const pv = useMemo(() => figVoices(m, m.line), [m]);
  const onsets = useMemo(() => figOnsets(m), [m]);
  const [all, bare, solo] = [usePlayer(), usePlayer(), usePlayer()];
  const bpm = item.bpm ?? BPM;
  const { state, ...choice } = useChoice(item.answer, markSolved);
  return (
    <div>
      <p className="wb-task">
        <Rich text={item.prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      <div className="wb-actions">
        <PlayButton label="האזנה" player={all} events={passageSeq(pv, onsets)} bpm={bpm} />
        <PlayButton ghost label="רק השלד" player={bare} events={passageSeq(figVoices(m), onsets)} bpm={bpm} />
        <PlayButton ghost label={`רק ה${VOICE_HE[item.voice]}`} player={solo} events={passageSeq([pv[m.row]], onsets)} bpm={bpm} />
      </div>
      <Options options={item.options} state={state} {...choice} />
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && (
          <>
            <span className="wb-ok">נכון!</span> <Rich text={item.why} />
          </>
        )}
        {state === "bad" && <span className="wb-bad">לא זה. שמעו את השלד, ואז שוב את הגרסה המקושטת.</span>}
      </div>
      {state === "ok" && (
        <div className="wb-solution">
          <FigView fig={item} showRn marks={figKinds(item).map(short)} caption={`כך זה כתוב, ב${m.key.nameHe}`} />
        </div>
      )}
    </div>
  );
}

export function FigQuiz({ item, solved, markSolved }: ItemProps & { item: FigQuizItem }) {
  const m = useMemo(() => readFig(item), [item]);
  const { state, ...choice } = useChoice(item.answer, markSolved);
  const tones = useMemo(
    () => (item.marks ? pack(m, m.line).map((r, i) => r.map((_, k): CellTone | null => (i === m.row && item.marks!.includes(k) ? "mark" : null))) : undefined),
    [item, m]
  );
  return (
    <div>
      <Task keyName={m.key.nameHe} prompt={item.prompt} solved={solved} />
      <FigView fig={item} showRn={item.showRn !== false} tones={tones} marks={state === "ok" ? figKinds(item).map(short) : undefined} />
      <Options options={item.options} state={state} {...choice} />
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && (
          <>
            <span className="wb-ok">נכון!</span> <Rich text={item.why} />
          </>
        )}
        {state === "bad" && <span className="wb-bad">לא מדויק - נסו שוב.</span>}
      </div>
    </div>
  );
}
