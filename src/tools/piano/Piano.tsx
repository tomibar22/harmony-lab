import { useEffect, useMemo, useRef, useState } from "react";
import { CellTone, PNote, PVoice, Passage } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { playNote } from "../../engine/audio";
import { chroma, mod12 } from "../../engine/chords";
import { PianoKeysButton, usePianoKeys } from "../../workbook/PianoKeys";
import { NumeralText, Rich } from "../../workbook/Rich";
import { Key, Mode, SpelledPitch, keyOf, midiOf, nameHeOf } from "../../workbook/pitch";
import { DRILLS, Drill, keysOf, nextKey, textOf } from "./drills";
import { Hands, Position, RIGHT, Step, bassLine, judge, read, readings, realize, saysChord, spell, wrongStart } from "./engine";
import { Keys, Tone } from "./Keys";
import { Library } from "./Library";
import { Entry, inMode, placeOf } from "./shelves";
import { FEELS, Feel, PACE, loudOf, perform } from "./play";
import { Option, TUNES, Tune, notesOf, optionsAt, recognize, wordsOf } from "./tunes";
import { Wheel, keyId } from "./Wheel";
import { POSITIONS, atPiano, fingerFor, wayTo } from "./words";

const STORE = "hl-piano-tool";
const LEVELS = ["תווים", "בס וסימנים", "דרגות", "מהזיכרון"];
const LEVEL_SAY = [
  "כל התווים לפניכם. שימו לב מי נשאר במקום ומי זז.",
  "הבס נתון, והמספרים אומרים מה מעליו. נגנו את יד ימין.",
  "רק הדרגות. נגנו את הבס ואת יד ימין.",
  "בלי שום רמז על הדף. הדרגות מתגלות אחרי שניגנתם.",
];

type Settings = { what: string; sharps: number; mode: Mode; pos: Position; level: number };
type Done = Record<string, string[]>;

const drillOf = (id: string): Drill | undefined => DRILLS.find((d) => d.id === id);
const tuneOf = (id: string): Tune | undefined => TUNES.find((t) => `tune-${t.id}` === id);

function restore(): { set: Settings; done: Done; fresh?: boolean } {
  const first: Settings = { what: "three", sharps: 0, mode: "major", pos: 0, level: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (s) {
      const x = s.set as Settings;
      const [d, t] = [drillOf(x.what), tuneOf(x.what)];
      const fine = (d?.[x.mode] || t?.mode === x.mode) && Math.abs(x.sharps) <= 7 && [0, 1, 2].includes(x.pos) && [0, 1, 2, 3].includes(x.level);
      return { set: fine ? x : first, done: s.done && typeof s.done === "object" ? s.done : {} };
    }
  } catch {
    /* saved by an older version, or no storage at all */
  }
  return { set: first, done: {}, fresh: true };
}

export function Piano() {
  const [start] = useState(restore);
  const [set, setSet] = useState(start.set);
  const [done, setDone] = useState(start.done);
  const [run, setRun] = useState(0);
  /** whoever comes for the first time begins by looking around */
  const [browsing, setBrowsing] = useState(!!start.fresh);
  const stage = useRef<HTMLElement>(null);
  const panel = useRef<HTMLElement>(null);
  const untouched = !!start.fresh && run === 0;
  useEffect(() => {
    if (untouched) return;
    try {
      localStorage.setItem(STORE, JSON.stringify({ set, done }));
    } catch {
      /* private mode: nothing is kept */
    }
  }, [set, done, untouched]);

  const drill = drillOf(set.what);
  const tune = tuneOf(set.what);
  const key = keyOf(set.sharps, set.mode);
  const change = (patch: Partial<Settings>) => {
    setSet((s) => ({ ...s, ...patch }));
    setRun((r) => r + 1);
  };
  const choose = (e: Entry) => {
    change({ what: e.id, ...(e.tune ? { sharps: e.tune.home, mode: e.tune.mode } : e.drill!.home ?? inMode(set, e.mode)), ...(e.drill?.pos !== undefined ? { pos: e.drill.pos } : {}) });
    if (browsing) {
      setBrowsing(false);
      requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "start" }));
    }
  };
  const place = placeOf(set.what, set.mode);
  const finished = (clean: boolean) => {
    if (clean) setDone((d) => ({ ...d, [set.what]: [...new Set([...(d[set.what] ?? []), keyId(set)])] }));
  };
  const onward = (patch: Partial<Settings>) => {
    change(patch);
    requestAnimationFrame(() => stage.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <div className="tool-wrap">
      <div className="workbook">
        <a className="wb-back" href="#/">
          ← חזרה למפת הלמידה
        </a>
      </div>
      <div className="kicker">כלי · תאוריה באצבעות</div>
      <h1>הרמוניה ליד הפסנתר</h1>
      <p className="lede">בס ביד שמאל, שלושה צלילים בימין. בוחרים מהלך, מנגנים אותו, ומעבירים אותו מסולם לסולם. אפשר על המסך, ואפשר בקלידים מחוברים.</p>

      {browsing ? (
        <Library at={set} what={untouched ? "" : set.what} done={done} onPick={choose} onClose={untouched ? undefined : () => setBrowsing(false)} />
      ) : (
      <>
      <section className="hz-panel pn-panel" ref={panel}>
        <Wheel at={set} done={done[set.what] ?? []} can={(m) => (drill ? !!drill[m] : tune?.mode === m)} onPick={(k) => change(k)} />
        <div className="pn-choice">
          <nav className="pn-shelf" aria-label="בין המהלכים">
            <button className="play-btn ghost pn-browse" onClick={() => setBrowsing(true)}><span aria-hidden>☰</span>כל המהלכים</button>
            {place && (
              <span className="pn-steps">
                <button dir="ltr" disabled={!place.prev} onClick={() => choose(place.prev!)} aria-label={place.prev ? `הקודם: ${place.prev.name}` : "אין קודם"} title={place.prev?.name}>›</button>
                <button dir="ltr" disabled={!place.next} onClick={() => choose(place.next!)} aria-label={place.next ? `הבא: ${place.next.name}` : "אין הבא"} title={place.next?.name}>‹</button>
              </span>
            )}
          </nav>
          <div className="pn-title">
            {place && <p className="pn-where">{place.shelf.id === "mod" ? "מודולציות · " : ""}{place.group.goal && <><NumeralText n={place.group.goal} /> </>}<Rich text={place.group.name} />{` · ${place.at + 1} מתוך ${place.group.entries.length}`}</p>}
            <h2>{drill?.name ?? tune!.name}</h2>
          </div>
          <p className="pn-say">{drill ? <Rich text={drill.say} /> : `${tune!.credit}. המנגינה למעלה, ואתם מוצאים לה בס ואקורדים. כל אקורד שעובד מתקבל.`}</p>
          {drill && (
            <>
              <Levels name="כמה רואים" labels={LEVELS} at={set.level} onPick={(level) => change({ level })} />
              <p className="hz-note pn-level">{LEVEL_SAY[set.level]}</p>
              <div className="pn-pos">
                <span className="wb-chips-label">בפתיחה למעלה</span>
                <div className="wb-chips compact" role="radiogroup" aria-label="עמדת הפתיחה">
                  {POSITIONS.map((p) => (
                    <button key={p.at} role="radio" aria-checked={set.pos === p.at} title={p.say} className={"wb-chip" + (set.pos === p.at ? " sel" : "")} onClick={() => change({ pos: p.at })}>
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="hz-stage pn-stage" ref={stage}>
        {drill ? (
          <DrillBoard key={`${run}`} drill={drill} at={key} pos={set.pos} level={set.level} onDone={finished}
            next={{ key: nextKey(drill, set), go: (harder) => onward(harder ? { level: set.level + 1 } : { ...nextKey(drill, set), pos: ((set.pos + 1) % 3) as Position }) }}
            after={place?.next && { name: place.next.name, go: () => { choose(place.next!); onward({}); } }} again={() => change({})} />
        ) : (
          <TuneBoard key={`${run}`} tune={tune!} at={key} onDone={finished} again={() => change({})} />
        )}
      </section>
      </>
      )}
    </div>
  );
}

/* ================= what both boards share ================= */

type Got = { step: Step; hands: Hands };
type Word = { text: string; tone: "plain" | "ok" | "bad" };

/** The keys that are down now, and what a tap does to them. */
const right = (hands: Hands) => [...new Set(hands.r)];

const chordOf = (p: SpelledPitch[]): Pick<PNote, "p" | "more"> => ({ p: p[p.length - 1] ?? null, more: p.length > 1 ? p.slice(0, -1) : undefined });
const spelled = (ms: number[], step: Step) => [...ms].sort((a, b) => a - b).map((m) => spell(m, step.spec));

/** On a phone the hands cover the bottom of the screen: the line that is played now is kept above them. */
function useFollow(i: number) {
  useEffect(() => {
    if (!i) return;
    const id = requestAnimationFrame(() => {
      const now = document.querySelector('.pn-stage rect[data-on="1"]')?.getBoundingClientRect();
      const dock = document.querySelector(".pn-dock");
      if (!now || !dock || getComputedStyle(dock).position !== "sticky") return;
      if (now.top < 70 || now.bottom > dock.getBoundingClientRect().top) window.scrollBy({ top: now.top - 100, behavior: "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [i]);
}

/** Pieces of a chord that is rolled, or played hand after hand, are one chord, until one is taken. */
function useRoll(take: (midis: number[]) => boolean) {
  const held = useRef<{ keys: number[]; at: number }>({ keys: [], at: 0 });
  return (midis: number[]) => {
    const now = performance.now();
    const keys = now - held.current.at < 350 ? [...new Set([...held.current.keys, ...midis])].sort((a, b) => a - b) : midis;
    held.current = { keys, at: now };
    if (keys.length >= 3 && take(keys)) held.current = { keys: [], at: 0 };
  };
}
/** An octave in the left hand is one bass. */
const plainBass = (m: number[]) => (m.length === 5 && m[1] - m[0] === 12 ? m.slice(1) : m);

function After({ got, bpmOf = PACE, children }: { got: Got[]; bpmOf?: Record<Feel, number>; children: (index: number | null, bar: React.ReactNode) => React.ReactNode }) {
  const player = usePlayer();
  const [feel, setFeel] = useState<Feel>("block");
  const loud = loudOf(got.map((g) => g.step));
  return (
    <>
      {children(
        player.index,
        <div className="pn-listen">
          <PlayButton label="מה שניגנתם" events={perform(got.map((g) => g.hands), feel, loud)} bpm={bpmOf[feel]} player={player} />
          <Levels name="איך לנגן" labels={FEELS.map((f) => f.name)} at={FEELS.findIndex((f) => f.id === feel)} onPick={(i) => { player.stop(); setFeel(FEELS[i].id); }} />
        </div>
      )}
    </>
  );
}

const nameKey = (step: Step | null) => (m: number) => nameHeOf(step ? spell(m, step.spec) : spell(m, { tones: [] as SpelledPitch[] } as Step["spec"]));

/* ================= a progression ================= */

function DrillBoard({ drill, at: asked, pos, level, onDone, next, after, again }: {
  drill: Drill; at: Key; pos: Position; level: number; onDone: (clean: boolean) => void;
  next: { key: { sharps: number; mode: Mode }; go: (harder: boolean) => void }; /** what stands next in the library */ after?: { name: string; go: () => void }; again: () => void;
}) {
  const keys = useMemo(() => keysOf(drill, asked), [drill, asked]);
  // a home far out may be written by its other name, for the sake of the key it leads to
  const at = keys[0];
  const steps = useMemo(() => read(textOf(drill, at.mode)!, keys), [drill, at, keys]);
  const bass = useMemo(() => bassLine(steps), [steps]);
  const model = useMemo(() => realize(steps, pos, { sequence: drill.sequence, closes: !drill.open, bass })!, [steps, pos, drill, bass]);
  const n = steps.length;
  const [got, setGot] = useState<Got[]>([]);
  const [r, setR] = useState<number[]>([]);
  const [b, setB] = useState<number | null>(null);
  const [word, setWord] = useState<Word | null>(null);
  /** how far the hints went at this chord: 0 none, 1 in words, 2 on the keys */
  const [hint, setHint] = useState(0);
  const [slips, setSlips] = useState(0);
  const [shown, setShown] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  /** the model, to be heard before it is played */
  const sample = usePlayer();
  const given = level < 2;
  const i = got.length;
  useFollow(i);
  const over = i === n;
  const from = i ? got[i - 1] : null;
  const step = over ? null : steps[i];
  const theBass = given && !over ? bass[i] : b;

  /** a good hand for this chord, from where the hand really is */
  const target = useMemo((): Hands | null => {
    if (over) return null;
    if (!from) return model.hands[0];
    return realize(steps.slice(i - 1), null, { sequence: drill.sequence, closes: !drill.open, first: from.hands, bass: bass.slice(i - 1) })?.hands[1] ?? null;
  }, [over, from, model, steps, i, drill, bass]);

  const land = (hands: Hands, remark?: string) => {
    const now = [...got, { step: steps[i], hands }];
    setGot(now);
    setR(right(hands));
    setB(null);
    setHint(0);
    setWord(remark ? { text: remark, tone: "plain" } : null);
    if (now.length === n) onDone(!shown);
  };
  /** Looks at what is down. `asked`: also says what is still missing. */
  const look = (rr: number[], bb: number | null, asked: boolean): boolean => {
    if (!step) return false;
    if (bb === null) {
      if (asked) setWord({ text: "חסר הבס. נגנו אותו ביד שמאל.", tone: "bad" });
      return false;
    }
    const v = judge(step, { b: bb, r: rr }, from, { sequence: drill.sequence, ending: !drill.open && i === n - 1 });
    if (!v) {
      if (asked) setWord({ text: "ביד ימין צריך שלושה צלילים.", tone: "bad" });
      return false;
    }
    // two voices on one key are taken only when that is the good way, or when the player says so
    if (rr.length === 2 && !asked && target && right(target).length !== 2) return false;
    if (!v.errors.length) {
      if (!i && wrongStart(step, v.hands, pos)) {
        if (asked || rr.length === 3) setWord({ text: `האקורד נכון, אבל כאן מתחילים כש${POSITIONS[pos].say}: ${nameHeOf(step.spec.tones[pos])}.`, tone: "bad" });
        return false;
      }
      const known = target ? judge(step, { b: bb, r: right(target) }, from, { sequence: drill.sequence })?.remarks.map((x) => x.rule) ?? [] : [];
      const fresh = v.remarks.find((x) => !known.includes(x.rule));
      void playNote([bb, ...rr], 1.4, 0.9);
      land(v.hands, fresh && `התקבל. ${atPiano(fresh.message)}`);
      return true;
    } else if (asked || saysChord(v)) {
      setWord({ text: (saysChord(v) ? "אלה הצלילים, אבל הדרך אליהם: " : "") + v.errors.slice(0, 2).map((e) => atPiano(e.message)).join(". ") + ".", tone: "bad" });
      setSlips((s) => s + 1);
    }
    return false;
  };
  const pcs = step ? step.spec.tones.map(chroma) : [];
  const onRight = (m: number) => {
    sample.stop();
    void playNote(m);
    if (!step) return;
    // whoever plays the keys that are shown moves the fingers that have to leave
    const leaving = hint === 2 && target?.r.includes(m) ? r.filter((x) => !target.r.includes(x)) : [];
    const rr = r.includes(m) ? r.filter((x) => x !== m) : r.length < 3 ? [...r, m] : [...r.filter((x) => x !== fingerFor(leaving.length ? leaving : r, m, pcs, theBass)), m];
    setR(rr);
    setWord(null);
    if (rr.length >= 2) look(rr, theBass, false);
  };
  const onLeft = (m: number) => {
    sample.stop();
    void playNote(m);
    if (!step || given) return;
    const bb = b === m ? null : m;
    setB(bb);
    setWord(null);
    if (bb !== null && mod12(bb) !== chroma(step.spec.tones[step.spec.bassIdx])) setWord({ text: `בבס צריך להיות צליל אחר.`, tone: "bad" });
    else if (bb !== null) look(r, bb, false);
  };
  const take = useRoll((midis) => {
    if (!step) return false;
    sample.stop();
    const m = plainBass(midis);
    // with a given bass the right hand may come alone
    const alone = given && m.length === 3 && readings(bass[i], m).length && !(mod12(m[0]) === mod12(bass[i]) && m[0] < 55);
    const [bb, rr] = alone ? [bass[i], m] : [m[0], m.slice(1)];
    setR(rr.slice(-3));
    if (!given) setB(bb);
    return look(rr.slice(-3), bb, true);
  });
  const me = usePianoKeys(host, !over, take);

  const back = () => {
    const prev = got.slice(0, -1);
    setGot(prev);
    setR(prev.length ? right(prev[prev.length - 1].hands) : []);
    setB(null);
    setWord(null);
    setHint(0);
  };
  const help = () => {
    if (!step) return;
    if (!target) {
      setWord({ text: "מכאן אין המשך נקי. חזרו אקורד אחד ונסו עמדה אחרת.", tone: "bad" });
      return;
    }
    if (hint === 0) setWord({ text: from ? wayTo(from, { step, hands: target }) : `${nameHeOf(step.spec.tones[pos])} למעלה, ומתחתיו שאר צלילי האקורד, הכי קרוב.`, tone: "plain" });
    else {
      setShown(true);
      const leave = r.filter((m) => !target.r.includes(m));
      setWord({ text: right(target).every((m) => r.includes(m)) && !leave.length ? "היד כבר במקום. לחצו על בדיקה." : `הקלידים מסומנים בזהב.${right(target).length === 2 ? " שני קולות נפגשים כאן על קליד אחד." : ""}${leave.length ? " האצבעות על הקלידים האדומים זזות." : ""}`, tone: "plain" });
    }
    setHint((h) => Math.min(2, h + 1));
  };

  const cols = steps.map((s, c) => {
    if (c < i) return { hands: right(got[c].hands), b: got[c].hands.b, tone: "ok" as CellTone };
    if (c === i) return { hands: r, b: theBass, tone: "active" as CellTone };
    return { hands: level === 0 ? right(model.hands[c]) : [], b: given ? bass[c] : null, tone: "soft" as CellTone, s };
  });
  // before anything is played the first chord is printed too
  if (level === 0 && i < n && !r.length) cols[i] = { ...cols[i], hands: right(model.hands[i]), tone: "soft" };
  const voices: PVoice[] = [
    { staff: 0, notes: cols.map((c, k) => ({ ...chordOf(spelled(c.hands, steps[k])), dur: 4 })) },
    { staff: 1, notes: cols.map((c, k) => ({ p: c.b === null ? null : spell(c.b, steps[k].spec), dur: 4 })) },
  ];
  const printed = level === 0 && i < n && r.length ? right(target ?? model.hands[i]) : null;
  const tones = [cols.map((c) => c.tone), cols.map((c, k) => (k === i && given ? "soft" : c.tone))];
  const numerals = steps.map((s, k) => (level < 3 || k < i ? s.label : k === i ? "?" : null));

  const keyTones: Record<number, Tone> = {};
  r.forEach((m) => (keyTones[m] = over ? "ok" : "down"));
  if (step && word?.tone === "bad") r.forEach((m) => !pcs.includes(mod12(m)) && (keyTones[m] = "bad"));
  if (hint === 2 && target) {
    right(target).forEach((m) => !r.includes(m) && (keyTones[m] = "show"));
    r.forEach((m) => !target.r.includes(m) && (keyTones[m] = "bad"));
  }
  const strayBass = step && theBass !== null && mod12(theBass) !== chroma(step.spec.tones[step.spec.bassIdx]);
  const bassTones: Record<number, Tone> = {};
  if (!over && theBass !== null) bassTones[theBass] = given ? "lock" : strayBass ? "bad" : "down";
  if (hint === 2 && target && (theBass === null || strayBass)) bassTones[target.b] = "show";

  const nextName = keyOf(next.key.sharps, next.key.mode).nameHe;
  const board = (index: number | null, bar?: React.ReactNode) => (
    <>
      <div className="pn-head">
        <h2>{drill.name}</h2>
        <span className="hz-sub">{keys.map((k) => k.nameHe).join(" ← ")}</span>
        {!over && <PlayButton label="לשמוע" ghost events={perform(model.hands, "block", loudOf(steps))} bpm={PACE.block} player={sample} />}
      </div>
      <Passage voices={voices} keySig={at.vex} spaced numerals={numerals} numeralKeys={keys.length > 1 ? keys.map((k) => k.nameHe) : undefined}
        figures={level < 3 ? steps.map((s) => (s.figs.length ? s.figs : null)) : undefined} tones={tones} highlight={index} activeCol={over ? null : i} label={`${drill.name}, ${at.nameHe}`} />
      {bar}
      <div className="pn-dock">
      {!over && step && (
        <div className="pn-task" aria-live="polite">
          <b>
            {level < 3 ? <NumeralText n={step.label.split("=")[0]} /> : `אקורד ${i + 1}`}
            <small>{`${i + 1} מתוך ${n}`}</small>
          </b>
          <p className={word ? word.tone : ""}>
            {word ? word.text : i === 1 ? "היד עוד על האקורד הקודם. הקישו על קליד חדש, והאצבע הקרובה תעבור אליו." : i ? "מה זז עכשיו, ומה נשאר?" : `התחילו כש${POSITIONS[pos].say}.`}
            {printed && !word && hint === 0 && i > 1 && " האקורד כתוב למעלה."}
          </p>
        </div>
      )}
      {over && (
        <p className="pn-end" aria-live="polite">
          {shown ? "הגעתם לסוף, עם קצת עזרה." : slips ? `הגעתם לסוף. ${slips === 1 ? "מעבר אחד תוקן" : `${slips} מעברים תוקנו`} בדרך.` : "עבר נקי, בלי תיקון אחד."}
        </p>
      )}
      <div className="pn-hands" ref={host}>
        <Keys from={36} to={59} tones={bassTones} onKey={onLeft} label="יד שמאל" names={nameKey(step)} />
        <Keys from={RIGHT[0]} to={RIGHT[1]} tones={keyTones} onKey={onRight} label="יד ימין" names={nameKey(step)} />
      </div>
      <div className="wb-actions pn-acts">
        {!over ? (
          <>
            <button className="play-btn" onClick={() => look(r, theBass, true)}>בדיקה</button>
            <button className="play-btn ghost" onClick={help} disabled={hint === 2}>{hint === 0 ? "רמז" : "הראו לי"}</button>
            {i > 0 && <button className="play-btn ghost" onClick={back}>אקורד אחורה</button>}
          </>
        ) : (
          <>
            <button className="play-btn" onClick={() => next.go(false)}>{`הלאה: ${nextName}`}</button>
            {level < 3 && <button className="play-btn ghost" onClick={() => next.go(true)}>{`אותו דבר, ${["רק עם הבס", "רק עם הדרגות", "מהזיכרון"][level]}`}</button>}
            {after && <button className="play-btn ghost" onClick={after.go}>{`המהלך הבא: ${after.name}`}</button>}
            <button className="play-btn ghost" onClick={again}>שוב</button>
          </>
        )}
        <PianoKeysButton me={me} />
      </div>
      </div>
    </>
  );
  return over ? <After got={got}>{(index, bar) => board(index, bar)}</After> : board(sample.index);
}

/* ================= a melody ================= */

function TuneBoard({ tune, at, onDone, again }: { tune: Tune; at: Key; onDone: (clean: boolean) => void; again: () => void }) {
  const notes = useMemo(() => notesOf(tune, at), [tune, at]);
  const melody = useMemo(() => notes.map((x) => midiOf(x.p)), [notes]);
  const words = useMemo(() => wordsOf(at), [at]);
  const n = notes.length;
  const [got, setGot] = useState<Got[]>([]);
  /** the two keys of the right hand under the melody */
  const [r, setR] = useState<number[]>([]);
  const [b, setB] = useState<number | null>(null);
  const [word, setWord] = useState<Word | null>(null);
  const [asked, setAsked] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const i = got.length;
  useFollow(i);
  const over = i === n;
  const from = i ? got[i - 1] : null;
  const options = useMemo(() => (over || !asked ? [] : optionsAt(words, melody, i, from as Option | null)), [over, asked, words, melody, i, from]);
  const low = Math.min(...melody) - 12;
  const high = Math.max(...melody) + 2;

  const move = (at: Got[], rr: number[]) => {
    setGot(at);
    // the inner fingers stay where they were, if the melody left them room
    const top = melody[at.length];
    setR(top === undefined ? rr : rr.filter((m) => m < top && top - m <= 12).slice(-2));
    setB(null);
    setAsked(false);
  };
  const look = (rr: number[], bb: number | null): boolean => {
    const no = (text: string) => {
      setWord({ text, tone: "bad" });
      return false;
    };
    if (over) return false;
    if (bb === null) return no("חסר הבס. נגנו אותו ביד שמאל.");
    if (!rr.length) return no("חסרים צלילים ביד ימין, מתחת למנגינה.");
    const x = recognize(words, { b: bb, r: [...rr, melody[i]] }, i, n, from);
    if (!x) return no("האקורד הזה לא מוכר לי כאן: אולי חסר צליל, או שאחד מהם זר.");
    const name = `**${x.step.label}**`;
    if (x.grammar) return no(`${name}. ${x.grammar}.`);
    if (x.verdict.errors.length) return no(`${name}, אבל ${atPiano(x.verdict.errors[0].message)}.`);
    void playNote([bb, ...rr, melody[i]], 1.4, 0.9);
    const now = [...got, { step: x.step, hands: x.verdict.hands }];
    const remark = x.verdict.remarks[0];
    setWord({ text: `${name}. ${remark ? atPiano(remark.message) + "." : "עובד."}`, tone: "ok" });
    move(now, rr);
    if (now.length === n) onDone(true);
    return true;
  };
  const onRight = (m: number) => {
    void playNote(m);
    if (over || m === melody[i]) return;
    setWord(null);
    setR(r.includes(m) ? r.filter((x) => x !== m) : m > melody[i] ? r : r.length < 2 ? [...r, m] : [...r.filter((x) => x !== fingerFor(r, m, [], null)), m]);
    if (m > melody[i]) setWord({ text: "המנגינה נשארת הצליל העליון. נגנו מתחתיה.", tone: "bad" });
  };
  const onLeft = (m: number) => {
    void playNote(m);
    if (over) return;
    setWord(null);
    setB(b === m ? null : m);
  };
  const take = useRoll((midis) => {
    if (over) return false;
    const m = plainBass(midis);
    const rr = m.slice(1).filter((x) => x !== melody[i]);
    setB(m[0]);
    setR(rr.slice(-2));
    if (m[m.length - 1] !== melody[i]) {
      setWord({ text: `למעלה צריך להישמע הצליל של המנגינה: ${nameHeOf(notes[i].p)}.`, tone: "bad" });
      return false;
    }
    return look(rr.slice(-2), m[0]);
  });
  const me = usePianoKeys(host, !over, take);
  const pick = (o: Option) => {
    setR(right(o.hands).filter((m) => m !== melody[i]));
    setB(o.hands.b);
    setWord(null);
    void playNote([o.hands.b, ...right(o.hands)], 1.2, 0.9);
  };

  const plain = (m: number): SpelledPitch => {
    const known = words.flatMap((w) => w.spec.tones).find((t) => chroma(t) === mod12(m));
    return known ? { ...known, octave: known.octave + (m - midiOf(known)) / 12 } : spell(m, words[0].spec);
  };
  const here = [...r].sort((x, y) => x - y).map(plain);
  const voices: PVoice[] = [
    { staff: 0, notes: notes.map((x, k) => ({ ...(k < i ? chordOf(spelled(right(got[k].hands), got[k].step)) : k === i ? chordOf([...here, x.p]) : { p: x.p }), dur: x.dur })) },
    { staff: 1, notes: notes.map((x, k) => ({ p: k < i ? spell(got[k].hands.b, got[k].step.spec) : k === i && b !== null ? plain(b) : null, dur: x.dur })) },
  ];
  const tones = [notes.map((_, k) => (k < i ? "ok" : k === i ? "active" : null) as CellTone | null), notes.map((_, k) => (k < i ? "ok" : k === i ? "active" : null) as CellTone | null)];
  const keyTones: Record<number, Tone> = {};
  r.forEach((m) => (keyTones[m] = over ? "ok" : "down"));
  if (!over) keyTones[melody[i]] = "lock";
  const board = (index: number | null, bar?: React.ReactNode) => (
    <>
      <div className="pn-head">
        <h2>{tune.name}</h2>
        <span className="hz-sub">{at.nameHe}</span>
      </div>
      <Passage voices={voices} keySig={at.vex} spaced numerals={notes.map((_, k) => got[k]?.step.label ?? (k === i ? "?" : null))} tones={tones} highlight={index} activeCol={over ? null : i} label={`${tune.name}, ${at.nameHe}`} />
      {bar}
      <div className="pn-dock">
      {!over ? (
        <div className="pn-task" aria-live="polite">
          <b>
            {nameHeOf(notes[i].p)}
            <small>{`${i + 1} מתוך ${n}`}</small>
          </b>
          <p className={word?.tone ?? ""}><Rich text={word ? word.text : "הצליל של המנגינה כבר למטה. הוסיפו בס ושני צלילים, ואז בדיקה."} /></p>
        </div>
      ) : (
        <p className="pn-end" aria-live="polite">{`הרמון שלכם: ${new Set(got.map((g) => g.step.label)).size} אקורדים שונים. נסו שוב, ומצאו לפחות מקום אחד אחר.`}</p>
      )}
      {asked && !over && (
        <div className="pn-options">
          {options.length ? (
            options.slice(0, 12).map((o) => (
              <button key={o.step.label} className="wb-chip" onClick={() => pick(o)} aria-label={`לשמוע ${o.step.label}`}>
                <NumeralText n={o.step.label} />
              </button>
            ))
          ) : (
            <p className="hz-note">מכאן אין המשך נקי. חזרו אקורד אחד ונסו אקורד אחר.</p>
          )}
        </div>
      )}
      <div className="pn-hands" ref={host}>
        <Keys from={36} to={59} tones={b !== null && !over ? { [b]: "down" } : {}} onKey={onLeft} label="יד שמאל" names={(m) => nameHeOf(plain(m))} />
        <Keys from={low} to={high} tones={keyTones} onKey={onRight} label="יד ימין" names={(m) => nameHeOf(plain(m))} />
      </div>
      <div className="wb-actions pn-acts">
        {!over ? (
          <>
            <button className="play-btn" onClick={() => look(r, b)}>בדיקה</button>
            <button className="play-btn ghost" onClick={() => setAsked(!asked)} aria-expanded={asked}>מה מתאים כאן?</button>
            {i > 0 && <button className="play-btn ghost" onClick={() => { move(got.slice(0, -1), i > 1 ? right(got[i - 2].hands) : []); setWord(null); }}>אקורד אחורה</button>}
          </>
        ) : (
          <button className="play-btn" onClick={again}>שוב, אחרת</button>
        )}
        <PianoKeysButton me={me} />
      </div>
      </div>
    </>
  );
  return over ? <After got={got}>{(index, bar) => board(index, bar)}</After> : board(null);
}
