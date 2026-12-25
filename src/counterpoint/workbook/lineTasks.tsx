import { useMemo, useState } from "react";
import { CellTone } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { Violation } from "../../engine/voiceLeading";
import { EditorVoice, PassageEditor } from "../../workbook/PassageEditor";
import { SpelledPitch, degreePitch, nameHeOf } from "../../workbook/pitch";
import { Rich } from "../../workbook/Rich";
import { HuntShell, ItemProps, Options, Remarks, Task, useChoice } from "../../workbook/writing";
import { TapKeys } from "../Choice";
import { LINE_BPM, LineView, lineSeq } from "../LineView";
import { LineRemark } from "../engine/melody";
import { Line, LineEarItem, LineHuntItem, LineMarkItem, LineWriteItem, checkLine, markAnswer, readLine, startLine } from "./lineLogic";

const place = (v: Violation): string => {
  const at = (v as LineRemark).notes.map((i) => i + 1);
  if (at.length === 1) return `צליל ${at[0]}`;
  const together = at.every((x, i) => !i || x === at[i - 1] + 1);
  return together ? `צלילים ${at[0]}–${at[at.length - 1]}` : `צלילים ${at.slice(0, -1).join(", ")} ו־${at[at.length - 1]}`;
};

/** Colours of the notes the remarks are about; an error wins over advice. */
const paint = (n: number, remarks: LineRemark[]): (CellTone | null)[] => {
  const out: (CellTone | null)[] = Array.from({ length: n }, () => null);
  for (const r of [...remarks].reverse()) for (const i of r.notes) out[i] = r.severity === "error" ? "bad" : out[i] === "bad" ? "bad" : "warn";
  return out;
};

/* ---------------- writing: any legal line, of any fair length ---------------- */

type Cells = (SpelledPitch | null)[];

function useSavedLine(key: string, item: LineWriteItem, fits: (n: number) => boolean): [Cells, (c: Cells) => void, () => void] {
  const fresh = useMemo(() => startLine(item), [item]);
  const [cells, setCells] = useState<Cells>(() => {
    try {
      const old = JSON.parse(localStorage.getItem(key) ?? "null") as Cells | null;
      // printed notes always come from the exercise itself
      if (Array.isArray(old) && fits(old.length)) return old.map((p, i) => (item.hints?.includes(i) ? fresh[i] : p));
    } catch {
      /* unreadable storage: start clean */
    }
    return fresh;
  });
  const save = (c: Cells) => {
    setCells(c);
    try {
      localStorage.setItem(key, JSON.stringify(c));
    } catch {
      /* storage full or blocked: the exercise still works */
    }
  };
  return [cells, save, () => save(fresh)];
}

export function LineWrite({ item, saveKey, solved, markSolved }: ItemProps & { item: LineWriteItem; saveKey: string }) {
  const { key, notes: model } = useMemo(() => readLine(item), [item]);
  const free = !item.hints;
  const [min, max] = free ? (item.len ?? [8, 16]) : [model.length, model.length];
  const [cells, save, reset] = useSavedLine(saveKey, item, (n) => n >= min && n <= max);
  const n = cells.length;
  const voices = useMemo((): EditorVoice[] => {
    const span: [number, number] = item.low ? [13, 30] : [24, 42];
    return [{ name: "הקו", staff: item.low ? 1 : 0, durs: Array.from({ length: n }, () => 4), span, home: degreePitch(key, 1, item.low ? 3 : 4) }];
  }, [n, item, key]);
  const locked = useMemo(() => [Array.from({ length: n }, (_, i) => item.hints?.includes(i) ?? false)], [n, item]);

  const [found, setFound] = useState<LineRemark[] | null>(null);
  const [touched, setTouched] = useState<Set<number>>(new Set());
  const [fails, setFails] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [focus, setFocus] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const player = usePlayer();

  const missing = cells.filter((p) => !p).length;
  const ok = found !== null && touched.size === 0 && !found.some((v) => v.severity === "error");
  // a remark no longer holds once one of its notes has moved
  const live = (found ?? []).filter((v) => !touched.size || (v.notes.length > 0 && !v.notes.some((i) => touched.has(i))));

  const forget = () => {
    setFound(null);
    setTouched(new Set());
    setNote(null);
  };
  const resize = (by: 1 | -1) => {
    if (by === 1) save([...cells, null]);
    else {
      const hole = cells.lastIndexOf(null);
      save(cells.filter((_, i) => i !== (hole >= 0 ? hole : n - 1)));
    }
    forget();
  };
  const check = () => {
    if (missing) {
      setNote(missing === 1 ? "חסר עוד צליל אחד." : `חסרים עוד ${missing} צלילים.${free && n > min ? " אפשר גם לקצר את הקו." : ""}`);
      setFound(null);
      setFocus({ voice: 0, col: cells.indexOf(null), stamp: Date.now() });
      return;
    }
    const result = checkLine(item, cells as SpelledPitch[]);
    setFound(result);
    setTouched(new Set());
    setNote(null);
    if (result.some((v) => v.severity === "error")) setFails((f) => f + 1);
    else markSolved();
  };

  const colours = paint(n, live);
  return (
    <div>
      <Task keyName={key.nameHe} prompt={item.prompt} solved={solved} />
      <PassageEditor
        key={n}
        voices={voices}
        notes={[cells]}
        locked={locked}
        onChange={(next, f) => {
          save(next[0]);
          setNote(null);
          if (found) setTouched((t) => new Set(t).add(f.note));
        }}
        keySig={key.vex}
        tones={[ok ? colours.map((t, i) => t ?? (locked[0][i] ? null : "ok")) : colours]}
        highlight={player.index}
        focusRequest={focus}
        flow
        tight
        label={`${key.nameHe}: כתיבת קו`}
        playSlot={<PlayButton ghost label="השמעה" player={player} events={lineSeq(cells, item.low)} bpm={LINE_BPM} />}
      />
      <div className="wb-actions">
        <button className="play-btn" onClick={check}>
          בדיקה
        </button>
        {free && (
          <span className="cp-length" role="group" aria-label="אורך הקו">
            <button className="pe-key" onClick={() => resize(-1)} disabled={n <= min} aria-label="צליל אחד פחות">
              −
            </button>
            <span aria-live="polite">{n} צלילים</span>
            <button className="pe-key" onClick={() => resize(1)} disabled={n >= max} aria-label="צליל אחד יותר">
              +
            </button>
          </span>
        )}
        {(ok || solved || fails >= 2) && (
          <button className="play-btn ghost" onClick={() => setShowModel((x) => !x)} aria-expanded={showModel}>
            {showModel ? "הסתרת הפתרון" : "פתרון לדוגמה"}
          </button>
        )}
        {(item.start || cells.some((p, i) => p && !locked[0][i])) && (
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
          place={place}
          onPick={(v) => {
            const open = (v as LineRemark).notes.filter((i) => !locked[0][i]);
            setFocus({ voice: 0, col: open.includes(v.chordIndex) ? v.chordIndex : (open[open.length - 1] ?? v.chordIndex), stamp: Date.now() });
          }}
        />
      )}
      {found && !ok && live.length === 0 && (
        <div className="wb-feedback" aria-live="polite">משהו השתנה מאז הבדיקה. בדקו שוב.</div>
      )}
      {showModel && (
        <div className="wb-solution">
          <LineView line={item} caption={<>פתרון אחד מני רבים{item.remark && <>. <Rich text={item.remark} /></>}</>} />
        </div>
      )}
    </div>
  );
}

/* ---------------- error hunt ---------------- */

export function LineHunt({ item, options, ...rest }: ItemProps & { item: LineHuntItem; options: string[] }) {
  const { key, notes } = useMemo(() => readLine(item), [item]);
  const answer = useMemo(() => checkLine(item)[0] ?? null, [item]);
  return (
    <HuntShell
      prompt="האזינו, הקישו על המקום שבו השגיאה, ובחרו מה היא."
      keyName={key.nameHe}
      options={options}
      answer={answer}
      spots={answer?.notes ?? []}
      why={item.why}
      miss="עוד לא. האזינו שוב, ושירו את הקו צליל אחר צליל."
      hint={answer ? `סביב ${place(answer)}` : ""}
      view={({ found, ...v }) => (
        <TapKeys count={notes.length} onTap={v.onTap} say={(c) => nameHeOf(notes[c])}>
          {(cursor) => <LineView line={item} {...v} activeCol={cursor ?? v.activeCol} tones={found && answer ? paint(notes.length, [answer]) : undefined} />}
        </TapKeys>
      )}
      fixed={item.fix && <LineView line={{ ...item, line: item.fix }} caption="תיקון אפשרי" />}
      {...rest}
    />
  );
}

/* ---------------- reading: tap the notes that answer ---------------- */

export function LineMark({ item, solved, markSolved }: ItemProps & { item: LineMarkItem }) {
  const { key, notes } = useMemo(() => readLine(item), [item]);
  const answer = useMemo(() => markAnswer(item), [item]);
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const [fails, setFails] = useState(0);
  const [reveal, setReveal] = useState(false);
  const extra = [...picked].filter((i) => !answer.includes(i)).length;
  const short = answer.filter((i) => !picked.has(i)).length;
  const ok = checked && !extra && !short;

  const toggle = (i: number) => {
    setPicked((old) => {
      const next = new Set(item.ask === "peak" ? [] : old);
      if (old.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
    setChecked(false);
    setReveal(false);
  };
  const tones = notes.map((_, i): CellTone | null => {
    if (reveal) return answer.includes(i) ? "ok" : null;
    if (!picked.has(i)) return null;
    return checked ? (answer.includes(i) ? "ok" : "bad") : "active";
  });
  return (
    <div>
      <Task keyName={key.nameHe} prompt={item.prompt} solved={solved} />
      <TapKeys count={notes.length} onTap={toggle} say={(c) => nameHeOf(notes[c])}>
        {(cursor) => <LineView line={item} tones={tones} activeCol={cursor} onTap={toggle} />}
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

/* ---------------- ear ---------------- */

export function LineEar({ item, solved, markSolved }: ItemProps & { item: LineEarItem }) {
  const { key, notes } = useMemo(() => readLine(item), [item]);
  const { picked, state, onPick } = useChoice(item.answer, markSolved);
  const player = usePlayer();
  const flaw = useMemo(() => (item.plant ? checkLine(item) : []), [item]);
  return (
    <div>
      <Task keyName={key.nameHe} prompt={item.prompt} solved={solved} />
      <div className="wb-actions">
        <PlayButton label="האזנה" player={player} events={lineSeq(notes, item.low)} bpm={LINE_BPM} />
      </div>
      {item.scores ? (
        <div className="cp-scores" role="radiogroup" aria-label="הקווים לבחירה">
          {item.options.map((o, i) => (
            <ScoreOption key={i} line={{ ...item, line: o }} n={i + 1} state={picked === i ? state : null} open={state === "ok"} onPick={() => onPick(i)} />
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
        {state === "bad" && <span className="wb-bad">לא זה. האזינו שוב, ונסו לשיר את הקו.</span>}
      </div>
      {state === "ok" && !item.scores && (
        <div className="wb-solution">
          <LineView line={item} tones={flaw.length ? paint(notes.length, flaw) : undefined} caption="כך הוא כתוב" />
        </div>
      )}
    </div>
  );
}

/** A line to choose. It can be played only once the question is answered. */
function ScoreOption({ line, n, state, open, onPick }: { line: Line; n: number; state: "ok" | "bad" | null; open: boolean; onPick: () => void }) {
  return (
    <div className={"cp-score" + (state ? ` ${state}` : "")}>
      <button role="radio" aria-checked={state !== null} className="wb-option" onClick={onPick}>
        קו {n}
      </button>
      <LineView line={line} silent={!open} onTap={open ? undefined : onPick} label={`קו ${n}`} />
    </div>
  );
}
