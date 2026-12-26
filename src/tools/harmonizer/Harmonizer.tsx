import { useEffect, useMemo, useRef, useState } from "react";
import { CellTone, Passage } from "../../components/Passage";
import { NoteIcon } from "../../components/NoteIcon";
import { PlayButton, usePlayer } from "../../components/ui";
import { SeqEvent, playNote } from "../../engine/audio";
import { VOICES, VOICE_HE, VoiceName } from "../../engine/voiceLeading";
import { NumeralText, Rich } from "../../workbook/Rich";
import { EditorVoice, PassageEditor } from "../../workbook/PassageEditor";
import { line as readNotes, noteText, note as readNote } from "../../workbook/notes";
import { passageSeq } from "../../workbook/passage";
import { Key, MAJOR_KEYS_WB, MINOR_KEYS_WB, Mode, SpelledPitch, degreePitch, diaOf, keyOf, midiOf, nameHeOf, sigLabel, spellScale } from "../../workbook/pitch";
import { UNITS } from "../../units/registry";
import { Alternative, Answer, Character, Family, Level, Lock, Proposal, Refusal, Request, Setting, alternatives, propose } from "./engine";
import { CADENCE_HE, captions, flavour, storyOf } from "./explain";
import { EXAMPLES, Example, rhythmOf } from "./examples";
import { Choice, Figure, Kind, KINDS, Motion, Taste, choicesAt, decorate, pinKey, tell } from "./ornament";
import { Page, layOut, writeLine } from "./page";
import { Remark, readLine } from "./reading";
import { Meter, Timed, barsOf, requestTime, timeLine } from "./time";
import { saveMusicXml } from "./musicxml";
import type { Ask, Bite, Offer } from "./worlds/engine";
import { offer, tour } from "./worlds/engine";
import { BITES, LANGUAGES, Language } from "./worlds/explain";
import { WorldBench, inJazz, inTonal } from "./worlds/WorldBench";
import { JazzBench } from "./jazz/JazzBench";
import { Chart, Lock as ChordLock, Tune, charts, tuneOf } from "./jazz/changes";
import { LOADS } from "./jazz/explain";

const MOST = 40;
/** over a note that has a remark: a digit there would read as a fingering or a figure */
const STAR = "✱";
const BPM = 76;
const STORE = "hl-harmonizer";

const LEVELS: { id: Level; label: string; hint: string }[] = [
  { id: 1, label: "בסיסי", hint: "‏I, IV ו־V, במצב יסודי ובהיפוך ראשון" },
  { id: 2, label: "דיאטוני", hint: "כל אקורדי הסולם, V7 וההיפוכים שלו, ii7 ואקורדי 6/4" },
  { id: 3, label: "דומיננטות משניות", hint: "גם V/V וחברותיו, ספטאקורדים נוספים, וקדנצות בסולמות קרובים" },
  { id: 4, label: "צבעים", hint: "גם מיקסטורה מהפרלל, נפוליטני וסקסטה מוגדלת" },
  { id: 5, label: "כרומטי", hint: "גם אקורדים במרחק טרצה ו־CT°7" },
];

const CHARACTERS: { id: Character; label: string }[] = [
  { id: "free", label: "חופשי" },
  { id: "simple", label: "פשוט" },
  { id: "chorale", label: "כורלי" },
  { id: "classical", label: "קלאסי" },
  { id: "romantic", label: "רומנטי" },
  { id: "chromatic", label: "כרומטי" },
];

const FAMILIES: { id: Family; label: string; from: Level }[] = [
  { id: "seventh", label: "ספטאקורדים", from: 2 },
  { id: "sixfour", label: "אקורדי 6/4", from: 2 },
  { id: "applied", label: "דומיננטות משניות וסולמות אחרים", from: 3 },
  { id: "mixture", label: "מיקסטורה", from: 4 },
  { id: "chromatic", label: "נפוליטני וסקסטה מוגדלת", from: 4 },
  { id: "mediant", label: "קפיצות טרצה", from: 5 },
];

const FINISHES: { id: NonNullable<Request["finish"]>; label: string }[] = [
  { id: "auto", label: "לפי הקו" },
  { id: "authentic", label: "אותנטית" },
  { id: "half", label: "חצי קדנצה" },
  { id: "plagal", label: "פלגלית" },
  { id: "deceptive", label: "נמנעת" },
];

const METERS: Meter[] = [[4, 4], [3, 4], [2, 4]];
const UPBEATS = ["בלי קדמה", "קדמה: רבע", "קדמה: חצי", "קדמה: חצי ונקודה"];
const DURS: { dur: number; label: string }[] = [
  { dur: 0.5, label: "שמינית" },
  { dur: 1, label: "רבע" },
  { dur: 1.5, label: "רבע ונקודה" },
  { dur: 2, label: "חצי" },
  { dur: 3, label: "חצי ונקודה" },
  { dur: 4, label: "שלם" },
];

const MOTIONS: { id: Motion; label: string }[] = [
  { id: "none", label: "שלד" },
  { id: "gentle", label: "עדין" },
  { id: "flowing", label: "זורם" },
];
const KIND_HE: Record<Kind, string> = {
  suspension: "השהיות", passing: "צלילים עוברים", neighbor: "צלילי שכן", skip: "דילוגים אקורדיים", anticipation: "אנטיציפציות",
};

const SPAN: Record<VoiceName, [number, number]> = { s: [28, 39], a: [25, 36], t: [21, 32], b: [16, 28] };
const GIVEN: VoiceName[] = ["s", "b", "a", "t"];

type Cells = (SpelledPitch | null)[];

type Entry = {
  given: VoiceName;
  sharps: number;
  mode: Mode;
  cells: Cells;
  ends: boolean[];
  /** length of every cell, in quarters */
  durs: number[];
  meter: Meter;
  /** quarters before the first barline */
  upbeat: number;
  /** a chord for every beat of a long note, not only for the note */
  perBeat: boolean;
  level: Level;
  character: Character;
  language: Language;
  /** how sharp the chords of the other languages may be */
  bite: Bite;
};

/** Always one empty place after the last note, so the line grows by itself. */
const open = (cells: Cells): Cells => (cells.length < MOST && (!cells.length || cells[cells.length - 1]) ? [...cells, null] : cells);

/** A new note goes on in the pace of a quick one, and starts afresh after a long one. */
const following = (dur?: number) => (dur && dur < 1 ? dur : 1);

const fromExample = (e: Example): Entry => {
  const cells = readNotes(e.notes);
  return {
    given: e.given, sharps: e.key[0], mode: e.key[1], cells: open(cells),
    ends: cells.map((_, i) => e.ends.includes(i)), level: e.level, character: "free",
    durs: rhythmOf(e), meter: e.meter ?? [4, 4], upbeat: e.upbeat ?? 0, perBeat: false,
    language: e.language ?? "tonal", bite: 2,
  };
};

function restore(): Entry {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (s) {
      const cells = (s.cells as (string | null)[]).map((t) => (t ? readNote(t) : null));
      const ends: boolean[] = s.ends ?? [];
      const meter = METERS.find((m) => m[0] === s.meter?.[0]) ?? METERS[0];
      const durs = cells.map((_, i) => (DURS.some((d) => d.dur === s.durs?.[i]) ? s.durs[i] : !s.durs && ends[i] ? 2 : 1));
      if (cells.some(Boolean) && GIVEN.includes(s.given) && LEVELS.some((l) => l.id === s.level) && Math.abs(s.sharps) <= 6)
        return { ...s, mode: s.mode === "minor" ? "minor" : "major", cells: open(cells), ends, durs, meter, upbeat: Math.min(Number(s.upbeat) || 0, meter[0] - 1), perBeat: !!s.perBeat, character: s.character ?? "free", language: LANGUAGES.some((l) => l.id === s.language) ? s.language : "tonal", bite: [1, 2, 3].includes(s.bite) ? s.bite : 2 };
    }
  } catch {
    /* a line saved by an older version, or no storage at all */
  }
  return fromExample(EXAMPLES[0]);
}

/** the same, in the other languages */
type Tour = { time: Timed; ask: Omit<Ask, "world">; language: Exclude<Language, "tonal" | "jazz">; offers: Offer[]; dry: boolean; stamp: number };
/** and in jazz, where a chord holds a bar and has a symbol over it */
type Jam = { tune: Tune; load: Bite; charts: Chart[]; locks?: ChordLock[]; dry: boolean; stamp: number };
type Round = { time: Timed; req: Request; net: NonNullable<Answer["net"]>; proposals: Proposal[]; dry: boolean };

export function Harmonizer() {
  const [entry, setEntry] = useState<Entry>(restore);
  /** changes when the line is replaced as a whole, to start the editor afresh */
  const [stamp, setStamp] = useState(0);
  /** the note a remark points at, asked for from the list under the line */
  const [jump, setJump] = useState<{ note: number; line: number; stamp: number } | null>(null);
  const [without, setWithout] = useState<Family[]>([]);
  const [finish, setFinish] = useState<NonNullable<Request["finish"]>>("auto");
  const [strictness, setStrictness] = useState<"book" | "bach">("book");
  const [busy, setBusy] = useState(false);
  const [round, setRound] = useState<Round | null>(null);
  const [abroad, setAbroad] = useState<Tour | null>(null);
  const [jam, setJam] = useState<Jam | null>(null);
  const [taste, setTaste] = useState<Taste>({ motion: "gentle" });
  const [trouble, setTrouble] = useState<{ text: string; level?: Level } | null>(null);
  const player = usePlayer();
  const outRef = useRef<HTMLElement>(null);

  const { given, sharps, mode, cells, ends, durs, meter, upbeat, perBeat, level, character, language, bite } = entry;
  const key = keyOf(sharps, mode);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ ...entry, cells: cells.map((p) => (p ? noteText(p) : null)) }));
    } catch {
      /* private mode: nothing is kept */
    }
  }, [entry, cells]);

  const change = (patch: Partial<Entry>, fresh = false) => {
    player.stop();
    setEntry((e) => ({ ...e, ...patch }));
    setRound(null);
    setAbroad(null);
    setJam(null);
    setTrouble(null);
    if (fresh) setStamp((s) => s + 1);
  };

  const filled = useMemo(() => {
    const last = cells.reduce((at, p, i) => (p ? i : at), -1);
    return cells.slice(0, last + 1);
  }, [cells]);
  const hole = filled.findIndex((p) => !p);
  const line = hole < 0 ? (filled as SpelledPitch[]) : [];
  const stops = useMemo(() => filled.flatMap((_, i) => (ends[i] && i < filled.length - 1 ? [i] : [])), [filled, ends]);
  const ready = line.length >= 3;
  const time = useMemo(
    () => (ready ? timeLine(line.map((p, i) => ({ p, dur: durs[i] ?? 1 })), stops, meter, upbeat, perBeat) : null),
    [ready, line, durs, stops, meter, upbeat, perBeat]
  );
  const remarks = useMemo(() => (ready ? readLine(key, given, line, stops) : []), [ready, key, given, line, stops]);

  const setKey = (nextSharps: number, nextMode: Mode) => {
    // the notes keep their lines and spaces and take the new signature
    const nk = keyOf(nextSharps, nextMode);
    const scale = spellScale({ ...nk.tonic, octave: 4 }, nk.mode, "natural");
    const alter = new Map(scale.slice(0, 7).map((p) => [p.letter, p.alter]));
    change({ sharps: nextSharps, mode: nextMode, cells: cells.map((p) => (p ? { ...p, alter: alter.get(p.letter) ?? 0 } : p)) }, true);
  };

  /** the line moved by octaves into another voice */
  const moved = (v: VoiceName): Cells => {
    if (v === given) return cells;
    const middle = (SPAN[v][0] + SPAN[v][1]) / 2;
    const notes = cells.filter((p): p is SpelledPitch => !!p);
    const mean = notes.length ? notes.reduce((s, p) => s + diaOf(p), 0) / notes.length : middle;
    const shift = Math.round((middle - mean) / 7);
    return cells.map((p) => (p ? { ...p, octave: p.octave + shift } : p));
  };
  const setGiven = (v: VoiceName) => {
    if (v !== given) change({ given: v, cells: moved(v) }, true);
  };
  /** in jazz the line is the melody, and the melody is on top */
  const setLanguage = (l: Language) => (l === "jazz" && given !== "s" ? change({ language: l, given: "s", cells: moved("s") }, true) : change({ language: l }));

  const run = (at: Level = level, locks?: (Lock | null)[]) => {
    if (!time) return;
    player.stop();
    setBusy(true);
    setTrouble(null);
    // let the button repaint before the search runs
    setTimeout(() => {
      const req: Request = { key, given, line: time.slots.map((s) => s.p), ends: time.ends, level: at, character, without, finish, strictness, locks, time: requestTime(time) };
      const answer = propose(req);
      if (answer.net && answer.proposals.length) {
        setRound({ time, req, net: answer.net, proposals: answer.proposals, dry: false });
        requestAnimationFrame(() => outRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      } else {
        setRound(null);
        const higher = LEVELS.map((l) => l.id).filter((l) => l > at).find((l) => propose({ ...req, level: l }, 1).proposals.length);
        setTrouble({ text: explain(answer, line, time), level: higher });
      }
      setBusy(false);
    }, 30);
  };

  const theTune = () => tuneOf(key, line.map((p, i) => ({ p, dur: durs[i] ?? 1 })), stops, meter, upbeat);
  const swingIt = (locks?: ChordLock[]) => {
    if (!ready) return;
    player.stop();
    setBusy(true);
    setTimeout(() => {
      const tune = theTune();
      const found = charts(tune, bite, [], locks);
      setJam({ tune, load: bite, charts: found, locks, dry: !found.length, stamp: Date.now() });
      requestAnimationFrame(() => outRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      setBusy(false);
    }, 30);
  };
  const swingOn = () => {
    if (!jam) return;
    const next = charts(jam.tune, jam.load, jam.charts, jam.locks);
    setJam({ ...jam, charts: [...jam.charts, ...next], dry: !next.length });
  };

  /** the other languages: their chords, and for the grand tour the tonal one beside them */
  const travel = (locks?: Ask["locks"]) => {
    if (!time || language === "tonal" || language === "jazz") return;
    player.stop();
    setBusy(true);
    setTrouble(null);
    setTimeout(() => {
      const ask = { key, given, time, bite, locks };
      let offers: Offer[];
      if (language === "all") {
        const req: Request = { key, given, line: time.slots.map((s) => s.p), ends: time.ends, level, character, without, finish, strictness, time: requestTime(time) };
        const home = propose(req, 1).proposals[0];
        offers = [...(home ? [inTonal(home.setting, given)] : []), ...tour(ask), ...(given === "s" ? inJazz(theTune(), bite) : [])];
      } else offers = offer({ ...ask, world: language }, 3);
      setAbroad(offers.length ? { time, ask, language, offers, dry: language === "all" || offers.length < 2, stamp: Date.now() } : null);
      if (offers.length) requestAnimationFrame(() => outRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      else setTrouble({ text: "הקו הזה לא נכנס לשפה הזאת עם ההגדרות האלה. נסו אקורדים אחרים, או שפה אחרת." });
      setBusy(false);
    }, 30);
  };

  const further = () => {
    if (!abroad || abroad.language === "all") return;
    const next = offer({ ...abroad.ask, world: abroad.language }, 3, abroad.offers);
    setAbroad({ ...abroad, offers: [...abroad.offers, ...next], dry: !next.length });
  };

  const more = () => {
    if (!round) return;
    setBusy(true);
    setTimeout(() => {
      const next = propose(round.req, 3, round.proposals);
      setRound({ ...round, proposals: [...round.proposals, ...next.proposals], dry: !next.proposals.length });
      setBusy(false);
    }, 30);
  };

  const keys = (mode === "major" ? MAJOR_KEYS_WB : MINOR_KEYS_WB).filter((k) => Math.abs(k.sharps) <= 6);
  const used = FAMILIES.filter((f) => f.from <= level);

  return (
    <div className="tool-wrap">
      <div className="workbook">
        <a className="wb-back" href="#/">
          → לדף הבית
        </a>
      </div>
      <div className="kicker">כלי · הרמוניזציה</div>
      <h1>סדנת ההרמוניזציה</h1>
      <p className="lede">כתבו קו, והסדנה תציע כמה דרכים שונות להרמן אותו: בארבעה קולות טונליים, בשפות של המאה העשרים או בג׳אז. בכל הצעה אפשר להחליף אקורד, לנעול אותו ולשאול למה הוא שם.</p>

      <section className="hz-panel">
        <div className="hz-row">
          <div className="wb-chips" role="group" aria-label="הקול הנתון">
            {GIVEN.map((v) => (
              <button key={v} className={"wb-chip" + (given === v ? " sel" : "")} aria-pressed={given === v} disabled={language === "jazz" && v !== "s"} onClick={() => setGiven(v)}>
                {VOICE_HE[v]}
              </button>
            ))}
          </div>
          <select className="hz-select" value={mode} onChange={(e) => setKey(sharps, e.target.value as Mode)} aria-label="מז׳ור או מינור">
            <option value="major">מז׳ור</option>
            <option value="minor">מינור</option>
          </select>
          <select className="hz-select" value={sharps} onChange={(e) => setKey(Number(e.target.value), mode)} aria-label="סולם">
            {keys.map((k) => (
              <option key={k.sharps} value={k.sharps}>
                {k.nameHe} ({sigLabel(k.sharps)})
              </option>
            ))}
          </select>
          <select
            className="hz-select"
            dir="ltr"
            value={meter[0]}
            onChange={(e) => {
              const m = METERS.find((x) => x[0] === Number(e.target.value))!;
              change({ meter: m, upbeat: Math.min(upbeat, m[0] - 1) }, true);
            }}
            aria-label="משקל"
          >
            {METERS.map((m) => (
              <option key={m[0]} value={m[0]}>
                {m.join("/")}
              </option>
            ))}
          </select>
          <select className="hz-select" value={upbeat} onChange={(e) => change({ upbeat: Number(e.target.value) }, true)} aria-label="קדמה">
            {UPBEATS.slice(0, meter[0]).map((label, i) => (
              <option key={i} value={i}>
                {label}
              </option>
            ))}
          </select>
          <select
            className="hz-select hz-examples"
            value=""
            onChange={(e) => {
              const ex = EXAMPLES.find((x) => x.id === e.target.value);
              if (ex) change(fromExample(ex), true);
            }}
            aria-label="דוגמאות"
          >
            <option value="">דוגמאות</option>
            {EXAMPLES.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </div>

        <LineEditor
          key={stamp}
          entry={entry}
          musicKey={key}
          remarks={remarks}
          jump={jump?.line === stamp ? jump : null}
          player={player}
          onChange={(p) => change(p)}
          onClear={() => change({ cells: [null], ends: [], durs: [1] }, true)}
        />
      </section>

      {remarks.length > 0 && (
        <details className="hz-reading" open>
          <summary>מה הקו מבקש</summary>
          <ul>
            {remarks.map((r, i) => (
              <li key={i}>
                <Rich text={r.text} />{" "}
                <button className="hz-link" onClick={() => setJump({ note: r.from, line: stamp, stamp: (jump?.stamp ?? 0) + 1 })}>
                  לצליל
                </button>{" "}
                {r.unit && (
                  <a className="hz-link" href={`#/unit/${r.unit}`}>
                    יחידה {Number(r.unit)}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}

      <section className="hz-settings">
        <div className="hz-row">
          <span className="wb-chips-label">שפה</span>
          <div className="wb-chips" role="group" aria-label="שפה הרמונית">
            {LANGUAGES.map((l) => (
              <button key={l.id} className={"wb-chip" + (language === l.id ? " sel" : "")} aria-pressed={language === l.id} onClick={() => setLanguage(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        {language === "jazz" && (
          <>
            <p className="hz-note hz-hint">{LANGUAGES.find((l) => l.id === language)!.hint}</p>
            <div className="hz-row">
              <span className="wb-chips-label">כמה להעמיס</span>
              <div className="wb-chips" role="group" aria-label="כמה אקורדים">
                {LOADS.map((l) => (
                  <button key={l.id} className={"wb-chip" + (bite === l.id ? " sel" : "")} aria-pressed={bite === l.id} onClick={() => change({ bite: l.id })}>
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="hz-note hz-hint"><Rich text={LOADS.find((l) => l.id === bite)!.hint} /></p>
          </>
        )}
        {language !== "tonal" && language !== "jazz" && (
          <>
            <p className="hz-note hz-hint">{LANGUAGES.find((l) => l.id === language)!.hint}</p>
            <div className="hz-row">
              <span className="wb-chips-label">אקורדים</span>
              <div className="wb-chips" role="group" aria-label="אילו אקורדים">
                {([1, 2, 3] as Bite[]).map((b) => (
                  <button key={b} className={"wb-chip" + (bite === b ? " sel" : "")} aria-pressed={bite === b} onClick={() => change({ bite: b })}>
                    {BITES[language][b]}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
        {language === "tonal" && (<>
        <div className="hz-row">
          <span className="wb-chips-label">מורכבות</span>
          <div className="wb-chips">
            {LEVELS.map((l) => (
              <button key={l.id} className={"wb-chip" + (level === l.id ? " sel" : "")} aria-pressed={level === l.id} onClick={() => change({ level: l.id })}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <p className="hz-note hz-hint">
          <Rich text={LEVELS.find((l) => l.id === level)!.hint} />
        </p>
        <div className="hz-row">
          <span className="wb-chips-label">אופי</span>
          <div className="wb-chips">
            {CHARACTERS.map((c) => (
              <button key={c.id} className={"wb-chip" + (character === c.id ? " sel" : "")} aria-pressed={character === c.id} onClick={() => change({ character: c.id })}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
        </>)}
        {language !== "jazz" && <details className="hz-more">
          <summary>עוד</summary>
          <div className="hz-row">
            <span className="wb-chips-label">קצב הרמוני</span>
            <div className="wb-chips compact">
              <button className={"wb-chip" + (!perBeat ? " sel" : "")} aria-pressed={!perBeat} onClick={() => change({ perBeat: false })}>
                אקורד לכל צליל
              </button>
              <button className={"wb-chip" + (perBeat ? " sel" : "")} aria-pressed={perBeat} onClick={() => change({ perBeat: true })}>
                אקורד לכל פעמה
              </button>
            </div>
          </div>
          {language === "tonal" && (<>
          <div className="hz-row">
            <span className="wb-chips-label">הסיום</span>
            <div className="wb-chips compact">
              {FINISHES.map((f) => (
                <button key={f.id} className={"wb-chip" + (finish === f.id ? " sel" : "")} aria-pressed={finish === f.id} onClick={() => { setFinish(f.id); setRound(null); }}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="hz-row">
            <span className="wb-chips-label">החוקים</span>
            <div className="wb-chips compact">
              <button className={"wb-chip" + (strictness === "book" ? " sel" : "")} aria-pressed={strictness === "book"} onClick={() => { setStrictness("book"); setRound(null); }}>
                לפי הספר
              </button>
              <button className={"wb-chip" + (strictness === "bach" ? " sel" : "")} aria-pressed={strictness === "bach"} onClick={() => { setStrictness("bach"); setRound(null); }}>
                גם חריגות שבאך מרשה לעצמו
              </button>
            </div>
          </div>
          {used.length > 0 && (
            <div className="hz-row">
              <span className="wb-chips-label">מותר להשתמש</span>
              <div className="wb-chips compact">
                {used.map((f) => {
                  const on = !without.includes(f.id);
                  return (
                    <button key={f.id} className={"wb-chip" + (on ? " sel" : "")} aria-pressed={on} onClick={() => { setWithout(on ? [...without, f.id] : without.filter((x) => x !== f.id)); setRound(null); }}>
                      <Rich text={f.label} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          </>)}
        </details>}
        <div className="wb-actions">
          <button className="hz-go" onClick={() => (language === "tonal" ? run() : language === "jazz" ? swingIt() : travel())} disabled={!ready || busy}>
            {busy ? "מחפש…" : "הציעו הרמוניות"}
          </button>
          {!ready && <span className="hz-note">{hole >= 0 ? `חסר צליל במקום ${hole + 1}` : "צריך לפחות שלושה צלילים"}</span>}
        </div>
      </section>

      {trouble && (
        <div className="wb-violations" role="alert">
          <span>{trouble.text}</span>
          {trouble.level && (
            <button
              className="wb-chip hz-jump"
              onClick={() => {
                const l = trouble.level!;
                setEntry((e) => ({ ...e, level: l }));
                run(l);
              }}
            >
              לנסות ברמה: {LEVELS[trouble.level - 1].label}
            </button>
          )}
        </div>
      )}

      <section ref={outRef} className="hz-results" aria-live="polite">
        {round && <Workbench key={`${round.proposals[0].setting.labels.join()}${round.req.level}`} round={round} taste={taste} onTaste={setTaste} busy={busy} player={player} onMore={more} onAround={(locks) => run(level, locks)} />}
        {abroad && <WorldBench key={abroad.stamp} time={abroad.time} ask={abroad.ask} offers={abroad.offers} all={abroad.language === "all"} dry={abroad.dry} busy={busy} player={player} onMore={further} onAround={(locks) => travel(locks)} />}
        {jam && jam.charts.length > 0 && <JazzBench key={jam.stamp} tune={jam.tune} charts={jam.charts} dry={jam.dry} busy={busy} player={player} onMore={swingOn} onAround={swingIt} />}
      </section>

      <details className="hz-details">
        <summary>איך זה עובד</summary>
        <ul>
          <li>אקורד נכנס עם כל צליל שנופל על פעמה. צלילים מהירים בין הפעמות נשארים בתוך האקורד.</li>
          <li>הסדנה מתכננת קודם את הקדנצות, אחר כך את הבס והסופרן יחד, אז את הקולות הפנימיים, ורק בסוף את הקישוטים.</li>
          <li>הקישוטים נבדקים שוב בכל רגע, גם בין הפעמות, ולכן הם לא יוצרים מקבילות או צלילים בלי פתרון. הקו שכתבתם נשאר כמו שהוא.</li>
          <li>כל הצעה עוברת את אותה בדיקה של חוברות התרגול: טווחים, הכפלות, מקבילות, צליל מוביל, ספטימות והצלבות כרומטיות.</li>
          <li>בשפות האחרות הסדנה בונה סביב כל צליל את כל האקורדים שהשפה מכירה, ומחפשת דרך אחת לכל הקו: תנועה חלקה, גיוון, וסיום שמרגישים בו שהגענו.</li>
          <li>בג׳אז אקורד נכנס פעם בתיבה או פעמיים. כל צליל ארוך במנגינה שייך לאקורד שלו או מוסיף לו צבע, והדומיננטות נבחרות לפי האקורד שבא אחריהן.</li>
          <li>האחוזים מבאך באים מניתוח אוטומטי של כ־370 כורלים, ולכן הם בקירוב.</li>
        </ul>
      </details>
    </div>
  );
}

function explain(a: Answer, line: SpelledPitch[], time: Timed): string {
  const noteOf = (slot: number) => time.slots[slot].note;
  if (a.stuck.length) {
    const names = [...new Set(a.stuck.map(noteOf))].slice(0, 4).map((i) => `צליל ${i + 1} (${nameHeOf(line[i])})`);
    return `אין אקורד מתאים מתחת ל${names.length > 1 ? "צלילים" : ""}${names.length > 1 ? ": " : ""}${names.join(", ")} עם ההגדרות האלה.`;
  }
  if (a.blocked != null) return `אין דרך נקייה להגיע אל צליל ${noteOf(a.blocked) + 1} (${nameHeOf(line[noteOf(a.blocked)])}) עם ההגדרות האלה.`;
  return "לא נמצאה הרמוניזציה נקייה עם ההגדרות האלה.";
}

/* ================= writing the line ================= */

function LineEditor({ entry, musicKey, remarks, jump, player, onChange, onClear }: {
  entry: Entry;
  musicKey: Key;
  remarks: Remark[];
  jump: { note: number; stamp: number } | null;
  player: ReturnType<typeof usePlayer>;
  onChange: (patch: Partial<Entry>) => void;
  onClear: () => void;
}) {
  const { given, cells, ends, meter, upbeat } = entry;
  const last = cells.reduce((at, p, i) => (p ? i : at), -1);
  const durs = useMemo(() => cells.map((_, i) => entry.durs[i] ?? following(entry.durs[i - 1])), [cells, entry.durs]);
  // long notes are cut at the barlines: what the editor sees is pieces
  const page = useMemo(() => writeLine(cells, durs, meter, upbeat, (total) => barsOf(total, meter, upbeat)), [cells, durs, meter, upbeat]);
  const voices = useMemo<EditorVoice[]>(
    () => [{
      name: VOICE_HE[given],
      staff: given === "s" || given === "a" ? 0 : 1,
      durs: page.durs,
      ties: page.ties,
      span: SPAN[given],
      home: degreePitch(musicKey, given === "b" ? 1 : 3, given === "b" ? 3 : given === "t" ? 3 : 4),
    }],
    [given, page, musicKey]
  );
  const starts = page.owner.map((i, k) => page.first[i] === k);
  const events: SeqEvent[] = [];
  let t = 0;
  page.notes.forEach((p, k) => {
    const i = page.owner[k];
    if (p) events.push(starts[k] ? { midi: midiOf(p), time: t, dur: durs[i], idx: k } : { midi: [], time: t, dur: 0.1, idx: k });
    t += page.durs[k];
  });
  const marks = page.owner.map((i, k) => (starts[k] && remarks.some((r) => r.from === i) ? STAR : null));
  const setDur = (i: number, dur: number) => onChange({ durs: cells.map((p, k) => (k === i ? dur : k === i + 1 && !p ? following(dur) : durs[k])) });

  return (
    <>
      <PassageEditor
        flow
        voices={voices}
        notes={[page.notes]}
        locked={[starts.map((x) => !x)]}
        keySig={musicKey.vex}
        meter={meter}
        bars={page.bars}
        marks={marks}
        markTones={marks.map((m) => m && "active")}
        focusRequest={jump && { voice: null, col: page.first[jump.note], stamp: jump.stamp }}
        fermatas={page.owner.map((i, k) => starts[k] && !!ends[i] && i < last)}
        extra={(col) => {
          const i = page.owner[col] ?? 0;
          const said = remarks.filter((r) => r.from === i);
          return (
            <>
              {said.map((r) => (
                <p key={`${r.kind}-${r.to}`} className="hz-said" aria-live="polite">
                  <b aria-hidden="true">{STAR}</b>
                  <span>
                    <Rich text={r.text} />
                  </span>
                </p>
              ))}
              <div className="hz-durs">
                <div className="pe-group" dir="ltr" role="group" aria-label="אורך הצליל">
                  {DURS.map((d) => (
                    <button key={d.dur} className={"pe-key" + (durs[i] === d.dur ? " on" : "")} aria-pressed={durs[i] === d.dur} aria-label={d.label} title={d.label} onClick={() => setDur(i, d.dur)}>
                      <NoteIcon dur={d.dur} />
                    </button>
                  ))}
                </div>
                <button className={"pe-rn word" + (cells[i] && ends[i] ? " on" : "")} aria-pressed={!!ends[i]} disabled={!cells[i] || i >= last} onClick={() => onChange({ ends: cells.map((_, k) => (k === i ? !ends[k] : !!ends[k])) })}>
                  𝄐 קדנצה כאן
                </button>
                <PlayButton label="נגנו" events={events} bpm={BPM + 14} player={player} />
              </div>
            </>
          );
        }}
        playSlot={(col) => {
          const i = page.owner[col] ?? 0;
          if (!cells[i]) return null;
          return (
            <span className="hz-note">
              {i === last ? "הצליל האחרון תמיד סוגר משפט." : ends[i] ? "המשפט נח כאן, והצליל הבא פותח משפט חדש." : "המשפט נח על הצליל הזה? סמנו קדנצה."}
            </span>
          );
        }}
        onChange={(next, touched) => {
          const i = page.owner[touched.note];
          const now = open(cells.map((p, k) => (k === i ? next[0][touched.note] : p)));
          onChange({ cells: now, ends: now.map((_, k) => !!ends[k]), durs: now.map((_, k) => durs[k] ?? following(durs[k - 1])) });
        }}
        highlight={player.index}
        label={`קו ה${VOICE_HE[given]}`}
      />
      <div className="hz-row hz-foot">
        <span className="hz-note">לחצו על החמשה כדי לכתוב, או הקלידו שמות צלילים (<bdi dir="ltr">C, D, E…</bdi>). אחרי כל צליל נפתח מקום לבא אחריו.</span>
        <button className="wb-chip" onClick={onClear}>
          קו חדש
        </button>
      </div>
    </>
  );
}

/* ================= working on the proposals ================= */

const NO_LOCKS: (Lock | null)[] = [];

const figureName = (f: Figure): string => {
  if (f.kind === "suspension") return `השהיה ${f.figure}`;
  if (f.kind === "neighbor") return f.id.startsWith("n+") ? "שכן עליון" : "שכן תחתון";
  if (f.kind === "skip") return f.id.includes("-") ? "דילוג אקורדי למטה" : "דילוג אקורדי למעלה";
  return f.kind === "passing" ? (f.id === "pp" ? "שני צלילים עוברים" : "צליל עובר") : "אנטיציפציה";
};

function Workbench({ round, taste, onTaste, busy, player, onMore, onAround }: {
  round: Round;
  taste: Taste;
  onTaste: (t: Taste) => void;
  busy: boolean;
  player: ReturnType<typeof usePlayer>;
  onMore: () => void;
  onAround: (locks: (Lock | null)[]) => void;
}) {
  const { proposals, net, req, time } = round;
  const [at, setAt] = useState(0);
  /** every version of every proposal: the last one is on the page */
  const [versions, setVersions] = useState<Record<number, Setting[]>>({});
  const [locks, setLocks] = useState<Record<number, (Lock | null)[]>>({});
  const [col, setCol] = useState<number | null>(null);
  const [heard, setHeard] = useState<VoiceName[]>([...VOICES]);
  /** ornaments chosen or refused by hand, proposal by proposal */
  const [pins, setPins] = useState<Record<number, Record<string, string>>>({});
  const [around, setAround] = useState<{ of: Setting; at: number; options: Alternative[]; refused: Refusal[] } | null>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const names = useMemo(() => captions(proposals), [proposals]);
  const base = proposals[at].setting;
  const history = versions[at] ?? [];
  const setting = history[history.length - 1] ?? base;
  const held = locks[at] ?? NO_LOCKS;
  const n = setting.chords.length;
  const ends = useMemo(() => new Set([...(req.ends ?? []), n - 1]), [req, n]);
  const mine = useMemo<Taste>(() => ({ ...taste, pins: pins[at] }), [taste, pins, at]);
  const dress = (s: Setting) => decorate(s, time, req.given, mine);
  const dressed = useMemo(() => decorate(setting, time, req.given, mine), [setting, time, req.given, mine]);
  const page = useMemo(() => layOut(dressed, time, req.given), [dressed, time, req.given]);
  const choices = useMemo(
    () => (col == null ? [] : choicesAt(setting, time, req.given, mine, dressed, col)),
    [setting, time, req.given, mine, dressed, col]
  );

  useEffect(() => {
    setAround(null);
    if (col == null) return;
    // the panel opens first, the search follows
    idle.current = setTimeout(() => setAround({ of: setting, at: col, ...alternatives(net, setting, col, held) }), 20);
    return () => clearTimeout(idle.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setting, col, held, net]);

  const events = (p: Page, from = 0, to = n - 1): SeqEvent[] => {
    const start = time.slots[from].start;
    const stop = time.slots[to].start + time.slots[to].dur;
    return passageSeq(p.voices.filter((_, i) => heard.includes(VOICES[i])), p.onsets)
      .filter((e) => e.time >= start - 1e-6 && e.time < stop - 1e-6)
      .map((e) => ({ ...e, time: e.time - start }));
  };
  /** the chord and its neighbours, as they sound now */
  const taste3 = (p: Page, i: number) => void player.play(events(p, Math.max(0, i - 1), Math.min(n - 1, i + 1)), BPM);

  const pick = (i: number) => {
    player.stop();
    setAt(i);
    setCol(null);
  };
  const swap = (a: Alternative) => {
    if (col == null) return;
    setVersions({ ...versions, [at]: [...history, a.setting] });
    taste3(layOut(dress(a.setting), time, req.given), col);
  };
  const toggleFigure = (c: Choice) => {
    const next = { ...pins[at], [pinKey(c.figure.slot, c.figure.voice)]: c.on ? "-" : c.figure.id };
    setPins({ ...pins, [at]: next });
    taste3(layOut(decorate(setting, time, req.given, { ...taste, pins: next }), time, req.given), c.figure.slot);
  };
  const toggleLock = (i: number) => {
    const o = setting.opts[i];
    setLocks({ ...locks, [at]: setting.opts.map((_, k) => (k === i ? (held[k] ? null : { id: o.id, key: o.key }) : (held[k] ?? null))) });
  };
  const anyLock = held.some(Boolean);

  /** something said once per chord, laid out over the columns */
  const perCol = <T,>(xs: (T | null)[]): (T | null)[] => page.slotOf.map((i, c) => (page.colOf[i] === c ? xs[i] : null));
  const tones = perCol(setting.opts.map((o, i): CellTone | null => (o.sound !== base.opts[i].sound ? "active" : null)));
  const off = KINDS.filter((k) => taste.kinds && !taste.kinds.includes(k));
  const save = () => saveMusicXml({ key: req.key, meter: time.meter, page, labels: setting.labels, ends, title: names[at].title }, `harmony-${at + 1}`);

  return (
    <>
      <h2>{proposals.length === 1 ? "הצעה אחת" : `${proposals.length} הצעות`}</h2>
      <div className="hz-ideas" role="radiogroup" aria-label="ההצעות">
        {proposals.map((p, i) => (
          <button key={i} role="radio" aria-checked={i === at} className={"hz-idea" + (i === at ? " on" : "")} onClick={() => pick(i)}>
            <b>{names[i].title}</b>
            <span className="hz-idea-text">
              <Rich text={names[i].text} />
            </span>
            <span className="hz-plan">
              {p.setting.cadences.map((c, k) => (
                <span key={k} className="hz-badge cadence">
                  {CADENCE_HE[c.kind]}
                  {c.key !== 0 && ` · ${net.keys[c.key].key.nameHe}`}
                </span>
              ))}
            </span>
          </button>
        ))}
        {!round.dry && (
          <button className="hz-idea hz-idea-more" onClick={onMore} disabled={busy}>
            {busy ? "מחפש…" : "עוד רעיונות"}
          </button>
        )}
      </div>

      <div className="hz-stage">
        <Passage
          voices={page.voices}
          keySig={req.key.vex}
          meter={time.meter}
          bars={page.bars}
          roomy
          tones={page.tones}
          figures={page.figures}
          numerals={perCol(setting.labels)}
          numeralKeys={setting.keys.length > 1 ? setting.keys.map((k) => k.key.nameHe.replace(/ מז׳ור$/, "")) : undefined}
          numeralTones={tones}
          fermatas={page.slotOf.map((i, c) => page.colOf[i] === c && ends.has(i) && i < n - 1)}
          marks={anyLock ? perCol(setting.chords.map((_, i) => (held[i] ? "נעול" : null))) : undefined}
          highlight={player.index}
          activeCol={col == null ? null : page.colOf[col]}
          onTap={({ col: c }) => {
            const i = page.slotOf[c];
            setCol(i);
            if (!player.playing) void playNote(VOICES.map((v) => midiOf(setting.chords[i][v])));
          }}
          label={`${names[at].title}: ארבעה קולות`}
        />
        <div className="hz-row hz-dress">
          <span className="wb-chips-label">קישוט</span>
          <div className="wb-chips" role="group" aria-label="כמה קישוט">
            {MOTIONS.map((m) => (
              <button key={m.id} className={"wb-chip" + (taste.motion === m.id ? " sel" : "")} aria-pressed={taste.motion === m.id} onClick={() => { player.stop(); onTaste({ ...taste, motion: m.id }); }}>
                {m.label}
              </button>
            ))}
          </div>
          {taste.motion !== "none" && (
            <>
              <button className="wb-chip" onClick={() => { player.stop(); onTaste({ ...taste, variant: (taste.variant ?? 0) + 1 }); }}>
                גרסה אחרת
              </button>
              <details className="hz-kinds">
                <summary>סוגים{off.length > 0 && ` (${KINDS.length - off.length} מתוך ${KINDS.length})`}</summary>
                <div className="wb-chips compact">
                  {(Object.keys(KIND_HE) as Kind[]).map((k) => {
                    const on = !off.includes(k);
                    return (
                      <button key={k} className={"wb-chip" + (on ? " sel" : "")} aria-pressed={on} onClick={() => { player.stop(); onTaste({ ...taste, kinds: KINDS.filter((x) => (x === k ? !on : !off.includes(x))) }); }}>
                        {KIND_HE[k]}
                      </button>
                    );
                  })}
                </div>
              </details>
            </>
          )}
        </div>
        <div className="wb-actions">
          <PlayButton label="נגנו" events={events(page)} bpm={BPM} player={player} />
          <div className="wb-chips compact" role="group" aria-label="הקולות שנשמעים">
            {VOICES.map((v) => (
              <button key={v} className={"wb-chip" + (heard.includes(v) ? " sel" : "")} aria-pressed={heard.includes(v)}
                onClick={() => setHeard(heard.includes(v) ? (heard.length > 1 ? heard.filter((x) => x !== v) : heard) : VOICES.filter((x) => x === v || heard.includes(x)))}>
                {VOICE_HE[v]}
              </button>
            ))}
          </div>
          {history.length > 0 && (
            <button className="wb-chip" onClick={() => setVersions({ ...versions, [at]: history.slice(0, -1) })}>
              ביטול ההחלפה
            </button>
          )}
          {anyLock && (
            <button className="wb-chip" disabled={busy} onClick={() => onAround(held)}>
              הצעות חדשות סביב הנעולים
            </button>
          )}
          <button className="wb-chip" onClick={save}>
            הורדה כ־MusicXML
          </button>
        </div>

        {col == null ? (
          <p className="hz-note hz-tip">לחצו על אקורד כדי לראות מה תפקידו, במה אפשר להחליף אותו ואילו קישוטים אפשריים בו.{dressed.figures.length > 0 && " הצלילים הצבועים הם קישוטים."}</p>
        ) : (
          <ChordPanel
            net={net}
            setting={setting}
            at={col}
            locked={!!held[col]}
            choices={choices}
            told={dressed.figures.filter((f) => f.slot === col).map((f) => tell(f, dressed))}
            onFigure={toggleFigure}
            around={around && around.of === setting && around.at === col ? around : null}
            onLock={() => toggleLock(col)}
            onSwap={swap}
            onClose={() => setCol(null)}
          />
        )}

        {setting.remarks.length > 0 && (
          <details className="hz-remarks">
            <summary>{setting.remarks.length === 1 ? "הערה קטנה אחת" : `${setting.remarks.length} הערות קטנות`}</summary>
            <ul>
              {setting.remarks.map((r, i) => (
                <li key={i}>
                  <button className="hz-link" onClick={() => setCol(r.chordIndex)}>
                    אקורד {r.chordIndex + 1}
                  </button>
                  : <Rich text={r.message} />
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </>
  );
}

function ChordPanel({ net, setting, at, locked, choices, told, around, onLock, onFigure, onSwap, onClose }: {
  net: Round["net"];
  setting: Setting;
  at: number;
  locked: boolean;
  choices: Choice[];
  told: { text: string; unit: string }[];
  onFigure: (c: Choice) => void;
  around: { options: Alternative[]; refused: Refusal[] } | null;
  onLock: () => void;
  onSwap: (a: Alternative) => void;
  onClose: () => void;
}) {
  const story = storyOf(setting, at);
  const unit = UNITS.find((u) => u.id === story.unit);
  return (
    <div className="hz-chord">
      <div className="hz-chord-head">
        <span className="hz-chord-name">
          <NumeralText n={setting.labels[at]} />
        </span>
        <b>
          <Rich text={story.role} />
        </b>
        <button className={"wb-chip" + (locked ? " sel" : "")} aria-pressed={locked} onClick={onLock}>
          {locked ? "נעול" : "נעילה"}
        </button>
        <button className="wb-chip" onClick={onClose} aria-label="סגירה">
          ✕
        </button>
      </div>
      <p>
        <Rich text={story.lines.join(" ")} />{" "}
        {unit?.ready && (
          <a className="hz-link" href={`#/unit/${unit.id}`}>
            יחידה {Number(unit.id)}
          </a>
        )}
      </p>
      {choices.length > 0 && (
        <div className="hz-row">
          <span className="wb-chips-label">קישוטים</span>
          <div className="wb-chips compact" role="group" aria-label="קישוטים באקורד הזה">
            {choices.map((c) => (
              <button key={c.figure.voice + c.figure.id} className={"wb-chip" + (c.on ? " sel" : "")} aria-pressed={c.on} onClick={() => onFigure(c)}>
                {VOICE_HE[c.figure.voice]}: {figureName(c.figure)}
              </button>
            ))}
          </div>
        </div>
      )}
      {told.length > 0 && (
        <p>
          {told.map((x) => x.text).join(" ")}{" "}
          <a className="hz-link" href={`#/unit/${told[0].unit}`}>
            יחידה {Number(told[0].unit)}
          </a>
        </p>
      )}
      {!around ? (
        <p className="hz-note">בודק מה עוד אפשר כאן…</p>
      ) : (
        <>
          {around.options.length > 0 ? (
            <div className="hz-swaps" role="group" aria-label="במקום האקורד הזה">
              {around.options.map((a, i) => {
                const others = a.changes.filter((c) => c !== at).length;
                return (
                  <button key={i} className="hz-swap" onClick={() => onSwap(a)}>
                    <span>
                      <NumeralText n={a.opt.id} />
                      {a.opt.key !== 0 && <small> · {net.keys[a.opt.key].key.nameHe}</small>}
                    </span>
                    <small>
                      <Rich text={flavour(setting.opts[at], a.opt)} />
                      {others > 0 && ` · משנה עוד ${others === 1 ? "אחד" : others}`}
                    </small>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="hz-note">אין כאן תחליף נקי. שחררו נעילה, או עלו ברמת המורכבות.</p>
          )}
          {around.refused.length > 0 && (
            <details className="hz-remarks">
              <summary>למה לא אקורד אחר?</summary>
              <ul>
                {around.refused.slice(0, 12).map((r, i) => (
                  <li key={i}>
                    <NumeralText n={r.opt.id} />: <Rich text={r.why} />
                  </li>
                ))}
              </ul>
            </details>
          )}
        </>
      )}
    </div>
  );
}
