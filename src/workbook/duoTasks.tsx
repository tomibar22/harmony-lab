import { ReactNode, useMemo, useState } from "react";
import { CellTone, Passage, gridOf } from "../components/Passage";
import { PlayButton, usePlayer } from "../components/ui";
import { Violation } from "../engine/voiceLeading";
import { Duo2, checkDuo, duoAnswer, duoIntervals, duoVoices, fixedDuo, readDuo, touches } from "./duoLogic";
import { note as N, words } from "./notes";
import { EditorVoice, Notes, PassageEditor } from "./PassageEditor";
import { passageSeq } from "./passage";
import { Rich } from "./Rich";
import { Duo, DuoEarItem, DuoHuntItem, DuoLabelItem, DuoQuizItem, DuoWriteItem, PAIRWISE } from "./tasks";
import { HuntShell, ItemProps, Options, Remarks, Saved, useSaved } from "./writing";

/** Whole notes move twice as fast as in the chorale passages. */
const BPM = 112;
const METER: [number, number] = [4, 4];

/* ---------------- shared pieces ---------------- */

/** Colours for both rows; the cantus is only ever painted where it sounds. */
function paintDuo(d: Duo, m: Duo2, list: Violation[]): (CellTone | null)[][] {
  const rows: (CellTone | null)[][] = [[], []];
  rows[m.mine] = m.line.map(() => null);
  rows[1 - m.mine] = m.cantus.map(() => null);
  for (const v of [...list].reverse()) {
    const tone: CellTone = v.severity === "error" ? "bad" : "warn";
    for (const k of touches(v, d.species, PAIRWISE.includes(v.rule))) {
      if (k < 0) continue;
      rows[m.mine][k] = tone;
      if (v.voices.length > 1) rows[1 - m.mine][d.species === 1 ? k : Math.floor(k / 2)] = tone;
    }
  }
  return rows;
}

const barOf = (d: Duo, k: number) => (d.species === 1 ? k : Math.floor(k / 2)) + 1;
const placeIn = (d: Duo) => (v: Violation) => {
  const bars = [...new Set(touches(v, d.species, PAIRWISE.includes(v.rule)).map((k) => barOf(d, Math.max(0, k))))].sort((a, b) => a - b);
  return bars.length > 1 ? `תיבות ${bars[0]}–${bars[bars.length - 1]}` : `תיבה ${bars[0]}`;
};

function DuoView({
  duo,
  intervals,
  tones,
  caption,
  onTap,
  activeCol,
}: {
  duo: Duo;
  intervals?: boolean;
  tones?: (CellTone | null)[][];
  caption?: ReactNode;
  onTap?: (col: number) => void;
  activeCol?: number | null;
}) {
  const player = usePlayer();
  const m = useMemo(() => readDuo(duo), [duo]);
  const voices = useMemo(() => duoVoices(m), [m]);
  const seq = useMemo(() => passageSeq(voices, gridOf(voices).onsets), [voices]);
  return (
    <div className="pv">
      {caption && <div className="wb-solution-label">{caption}</div>}
      <Passage
        voices={voices}
        keySig={m.key.vex}
        meter={METER}
        bars={m.bars}
        numerals={intervals ? duoIntervals(duo) : undefined}
        tones={tones}
        highlight={player.index}
        activeCol={activeCol}
        onTap={onTap ? ({ col }) => onTap(col) : undefined}
        label={`${m.key.nameHe}, שני קולות, ${m.cantus.length} תיבות`}
      />
      <div className="wb-actions">
        <PlayButton ghost label="השמעה" player={player} events={seq} bpm={BPM} />
      </div>
    </div>
  );
}

const editorVoices = (m: Duo2): EditorVoice[] => {
  const own: EditorVoice = {
    name: "הקו שלכם",
    staff: m.mine,
    durs: m.durs,
    rests: m.rests,
    span: m.mine === 0 ? [26, 42] : [14, 31],
    home: m.mine === 0 ? N("G4") : N("C3"),
  };
  const cantus: EditorVoice = {
    name: "קאנטוס",
    staff: m.mine === 0 ? 1 : 0,
    durs: m.cantus.map(() => 4),
    span: [14, 42],
    home: m.cantus[0],
  };
  return m.mine === 0 ? [own, cantus] : [cantus, own];
};

const Task = ({ keyName, prompt, solved }: { keyName: string; prompt: string; solved: boolean }) => (
  <p className="wb-task">
    <span className="wb-key">{keyName}</span> <Rich text={prompt} />
    {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
  </p>
);

/* =========================================================================
 * Writing a line against the cantus
 * ========================================================================= */

export function DuoWrite({ item, saveKey, solved, markSolved }: ItemProps & { item: DuoWriteItem; saveKey: string }) {
  const m = useMemo(() => readDuo(item), [item]);
  const printed = (k: number) => item.hints?.includes(k) ?? false;
  const pack = (line: Notes[number]): Notes => (m.mine === 0 ? [line, m.cantus] : [m.cantus, line]);
  const blank = (): Saved => ({ notes: pack(m.line.map((p, k) => (printed(k) ? p : null))), labels: [] });
  const [work, save] = useSaved(saveKey, blank);
  const line = work.notes[m.mine];
  const locked = pack([]).map((_, v) =>
    v === m.mine ? line.map((_, k) => printed(k) || m.rests[k]) : m.cantus.map(() => true)
  );

  const [found, setFound] = useState<Violation[] | null>(null);
  const [touched, setTouched] = useState<Set<number>>(new Set());
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const player = usePlayer();

  const holes = line.flatMap((p, k) => (p || m.rests[k] ? [] : [k]));
  const ok = found !== null && touched.size === 0 && !found.some((v) => v.severity === "error");
  const live = (found ?? []).filter(
    (v) => !touches(v, item.species, PAIRWISE.includes(v.rule)).some((k) => touched.has(k))
  );
  const started = line.some((p, k) => p && !printed(k));

  const check = () => {
    if (holes.length) {
      setNote(holes.length === 1 ? "חסר עוד צליל אחד." : `חסרים עוד ${holes.length} צלילים.`);
      setFound(null);
      setFocus({ voice: m.mine, col: holes[0], stamp: Date.now() });
      return;
    }
    const result = checkDuo(item, line);
    setFound(result);
    setTouched(new Set());
    setNote(null);
    if (result.some((v) => v.severity === "error")) setFails((f) => f + 1);
    else markSolved();
  };

  const pv = duoVoices(m, line);
  return (
    <div>
      <Task keyName={m.key.nameHe} prompt={item.prompt} solved={solved} />
      <PassageEditor
        voices={editorVoices(m)}
        notes={work.notes}
        locked={locked}
        onChange={(next, f) => {
          save({ notes: next, labels: [] });
          setNote(null);
          if (found) setTouched((t) => new Set(t).add(f.note));
        }}
        keySig={m.key.vex}
        meter={METER}
        bars={m.bars}
        tones={ok ? locked.map((r) => r.map((l) => (l ? null : "ok"))) : paintDuo(item, m, live)}
        // the counting is the student's job; the numbers come with the check
        numerals={found && touched.size === 0 ? duoIntervals(item, line) : undefined}
        highlight={player.index}
        focusRequest={focus}
        label={`${m.key.nameHe}: קו מול קאנטוס`}
        playSlot={<PlayButton ghost label="השמעה" player={player} events={passageSeq(pv, gridOf(pv).onsets)} bpm={BPM} />}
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
          place={placeIn(item)}
          onPick={(v) => setFocus({ voice: m.mine, col: v.chordIndex, stamp: Date.now() })}
        />
      )}
      {found && !ok && live.length === 0 && (
        <div className="wb-feedback" aria-live="polite">תיקנתם את כל מה שסומן - בדקו שוב.</div>
      )}
      {showModel && (
        <div className="wb-solution">
          <DuoView
            duo={item}
            intervals
            caption={<>פתרון אחד מני רבים{item.remark && <>. <Rich text={item.remark} /></>}</>}
          />
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * Counting intervals
 * ========================================================================= */

export function DuoLabel({ item, saveKey, solved, markSolved }: ItemProps & { item: DuoLabelItem; saveKey: string }) {
  const m = useMemo(() => readDuo(item), [item]);
  const answers = useMemo(() => duoIntervals(item), [item]);
  const pv = useMemo(() => duoVoices(m), [m]);
  const notes: Notes = pv.map((v) => v.notes.map((x) => x.p));
  const [work, save] = useSaved(saveKey, () => ({
    notes,
    labels: answers.map((a, k) => (item.fixed?.includes(k) ? a : null)),
  }));
  const [marks, setMarks] = useState<(CellTone | null)[] | null>(null);
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const [reveal, setReveal] = useState(false);
  const player = usePlayer();
  const { labels } = work;
  const ok = marks !== null && marks.every((x) => x === "ok");

  const check = () => {
    const hole = labels.findIndex((l, k) => !l && answers[k]);
    if (hole >= 0) {
      setNote("עוד לא סימנתם את כל המרווחים.");
      setFocus({ voice: null, col: hole, stamp: Date.now() });
      return;
    }
    const next = labels.map((l, k): CellTone => (l === answers[k] ? "ok" : "bad"));
    setMarks(next);
    const wrong = next.filter((x) => x === "bad").length;
    setNote(wrong ? (wrong === 1 ? "כמעט: מרווח אחד לא מדויק." : `${wrong} מרווחים לא מדויקים.`) : null);
    if (wrong) setFails((f) => f + 1);
    else markSolved();
  };

  return (
    <div>
      <Task keyName={m.key.nameHe} prompt={item.prompt} solved={solved} />
      <PassageEditor
        voices={editorVoices(m)}
        notes={notes}
        locked={notes.map((r) => r.map(() => true))}
        onChange={() => undefined}
        keySig={m.key.vex}
        meter={METER}
        bars={m.bars}
        numerals={labels.map((l) => l ?? "?")}
        numeralTones={labels.map((l, i) => (l ? (marks?.[i] ?? null) : "soft"))}
        palette={words(item.palette)}
        onNumeral={(col, l) => {
          save({ notes, labels: labels.map((x, i) => (i === col ? l : x)) });
          setMarks((ms) => ms?.map((x, i) => (i === col ? null : x)) ?? null);
          setNote(null);
        }}
        numeralLocked={labels.map((_, i) => item.fixed?.includes(i) ?? false)}
        highlight={player.index}
        focusRequest={focus}
        label={`${m.key.nameHe}: מרווחים בין שני קולות`}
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
          <DuoView duo={item} intervals caption="הפתרון" />
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * Error hunt
 * ========================================================================= */

export function DuoHunt({ item, options, ...rest }: ItemProps & { item: DuoHuntItem; options: string[] }) {
  const m = useMemo(() => readDuo(item), [item]);
  const answer = useMemo(() => duoAnswer(item), [item]);
  return (
    <HuntShell
      prompt={item.prompt ?? "האזינו, הקישו על המקום שבו השגיאה, ובחרו מה היא."}
      keyName={m.key.nameHe}
      options={options}
      answer={answer}
      spots={answer ? touches(answer, item.species, PAIRWISE.includes(answer.rule)) : []}
      why={item.why}
      hint={answer ? `סביב ${placeIn(item)(answer)}` : ""}
      view={({ found, ...v }) => <DuoView duo={item} {...v} intervals={found} tones={found && answer ? paintDuo(item, m, [answer]) : undefined} />}
      fixed={item.fix && <DuoView duo={fixedDuo(item)} intervals caption="תיקון אפשרי" />}
      {...rest}
    />
  );
}

/* =========================================================================
 * Ear and quiz
 * ========================================================================= */

function useChoice(answer: number, markSolved: () => void) {
  const [picked, setPicked] = useState<number | null>(null);
  const state = picked === null ? null : picked === answer ? ("ok" as const) : ("bad" as const);
  const onPick = (i: number) => {
    setPicked(i);
    if (i === answer) markSolved();
  };
  return { picked, state, onPick };
}

export function DuoEar({ item, solved, markSolved }: ItemProps & { item: DuoEarItem }) {
  const m = useMemo(() => readDuo(item), [item]);
  const pv = useMemo(() => duoVoices(m), [m]);
  const onsets = useMemo(() => gridOf(pv).onsets, [pv]);
  const [all, upper, lower] = [usePlayer(), usePlayer(), usePlayer()];
  const bpm = item.bpm ?? 96;
  const { state, ...choice } = useChoice(item.answer, markSolved);
  return (
    <div>
      <p className="wb-task">
        <Rich text={item.prompt} />
        {solved && <span className="wb-solvedmark"> ✓ נפתר</span>}
      </p>
      <div className="wb-actions">
        <PlayButton label="האזנה" player={all} events={passageSeq(pv, onsets)} bpm={bpm} />
        <PlayButton ghost label="קול עליון" player={upper} events={passageSeq([pv[0]], onsets)} bpm={bpm} />
        <PlayButton ghost label="קול תחתון" player={lower} events={passageSeq([pv[1]], onsets)} bpm={bpm} />
      </div>
      <Options options={item.options} state={state} {...choice} />
      <div className="wb-feedback" aria-live="polite">
        {state === "ok" && (
          <>
            <span className="wb-ok">נכון!</span> <Rich text={item.why} />
          </>
        )}
        {state === "bad" && <span className="wb-bad">לא זה. האזינו לכל קול לבדו, ואז לשניהם יחד.</span>}
      </div>
      {state === "ok" && (
        <div className="wb-solution">
          <DuoView duo={item} intervals caption={`כך זה כתוב, ב${m.key.nameHe}`} />
        </div>
      )}
    </div>
  );
}

export function DuoQuiz({ item, solved, markSolved }: ItemProps & { item: DuoQuizItem }) {
  const m = useMemo(() => readDuo(item), [item]);
  const { state, ...choice } = useChoice(item.answer, markSolved);
  const tones = useMemo(() => {
    if (!item.marks) return undefined;
    const own = m.line.map((_, k): CellTone | null => (item.marks!.includes(k) ? "mark" : null));
    return m.mine === 0 ? [own, []] : [[], own];
  }, [item, m]);
  return (
    <div>
      <Task keyName={m.key.nameHe} prompt={item.prompt} solved={solved} />
      <DuoView duo={item} intervals={item.intervals} tones={tones} />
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
