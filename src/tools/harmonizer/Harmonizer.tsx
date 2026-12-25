import { useEffect, useMemo, useRef, useState } from "react";
import { CellTone, Passage } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { SeqEvent, playNote } from "../../engine/audio";
import { VOICES, VOICE_HE, VoiceName } from "../../engine/voiceLeading";
import { NumeralText, Rich } from "../../workbook/Rich";
import { EditorVoice, PassageEditor } from "../../workbook/PassageEditor";
import { line as readNotes, noteText, note as readNote } from "../../workbook/notes";
import { gridFromChords, passageSeq, satbVoices } from "../../workbook/passage";
import { Key, MAJOR_KEYS_WB, MINOR_KEYS_WB, Mode, SpelledPitch, degreePitch, diaOf, keyOf, midiOf, nameHeOf, sigLabel, spellScale } from "../../workbook/pitch";
import { UNITS } from "../../units/registry";
import { Alternative, Answer, Character, Family, Level, Lock, Proposal, Refusal, Request, Setting, alternatives, propose } from "./engine";
import { CADENCE_HE, captions, flavour, storyOf } from "./explain";
import { EXAMPLES, Example } from "./examples";
import { toMusicXml } from "./musicxml";
import { readLine } from "./reading";

const MOST = 40;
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

const SPAN: Record<VoiceName, [number, number]> = { s: [28, 39], a: [25, 36], t: [21, 32], b: [16, 28] };
const GIVEN: VoiceName[] = ["s", "b", "a", "t"];

type Cells = (SpelledPitch | null)[];

type Entry = {
  given: VoiceName;
  sharps: number;
  mode: Mode;
  cells: Cells;
  ends: boolean[];
  level: Level;
  character: Character;
};

/** Always one empty place after the last note, so the line grows by itself. */
const open = (cells: Cells): Cells => (cells.length < MOST && (!cells.length || cells[cells.length - 1]) ? [...cells, null] : cells);

const fromExample = (e: Example): Entry => {
  const cells = readNotes(e.notes);
  return {
    given: e.given, sharps: e.key[0], mode: e.key[1], cells: open(cells),
    ends: cells.map((_, i) => e.ends.includes(i)), level: e.level, character: "free",
  };
};

function restore(): Entry {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (s) {
      const cells = (s.cells as (string | null)[]).map((t) => (t ? readNote(t) : null));
      if (cells.some(Boolean) && GIVEN.includes(s.given) && LEVELS.some((l) => l.id === s.level) && Math.abs(s.sharps) <= 6)
        return { ...s, mode: s.mode === "minor" ? "minor" : "major", cells: open(cells), ends: s.ends ?? [], character: s.character ?? "free" };
    }
  } catch {
    /* a line saved by an older version, or no storage at all */
  }
  return fromExample(EXAMPLES[0]);
}

type Round = { req: Request; net: NonNullable<Answer["net"]>; proposals: Proposal[]; dry: boolean };

export function Harmonizer() {
  const [entry, setEntry] = useState<Entry>(restore);
  /** changes when the line is replaced as a whole, to start the editor afresh */
  const [stamp, setStamp] = useState(0);
  const [without, setWithout] = useState<Family[]>([]);
  const [finish, setFinish] = useState<NonNullable<Request["finish"]>>("auto");
  const [strictness, setStrictness] = useState<"book" | "bach">("book");
  const [busy, setBusy] = useState(false);
  const [round, setRound] = useState<Round | null>(null);
  const [trouble, setTrouble] = useState<{ text: string; level?: Level } | null>(null);
  const player = usePlayer();
  const outRef = useRef<HTMLElement>(null);

  const { given, sharps, mode, cells, ends, level, character } = entry;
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
  const remarks = useMemo(() => (ready ? readLine(key, given, line, stops) : []), [ready, key, given, line, stops]);

  const setKey = (nextSharps: number, nextMode: Mode) => {
    // the notes keep their lines and spaces and take the new signature
    const nk = keyOf(nextSharps, nextMode);
    const scale = spellScale({ ...nk.tonic, octave: 4 }, nk.mode, "natural");
    const alter = new Map(scale.slice(0, 7).map((p) => [p.letter, p.alter]));
    change({ sharps: nextSharps, mode: nextMode, cells: cells.map((p) => (p ? { ...p, alter: alter.get(p.letter) ?? 0 } : p)) }, true);
  };

  const setGiven = (v: VoiceName) => {
    if (v === given) return;
    // the line moves by octaves into the new voice
    const middle = (SPAN[v][0] + SPAN[v][1]) / 2;
    const notes = cells.filter((p): p is SpelledPitch => !!p);
    const mean = notes.length ? notes.reduce((s, p) => s + diaOf(p), 0) / notes.length : middle;
    const shift = Math.round((middle - mean) / 7);
    change({ given: v, cells: cells.map((p) => (p ? { ...p, octave: p.octave + shift } : p)) }, true);
  };

  const run = (at: Level = level, locks?: (Lock | null)[]) => {
    if (!ready) return;
    player.stop();
    setBusy(true);
    setTrouble(null);
    // let the button repaint before the search runs
    setTimeout(() => {
      const req: Request = { key, given, line, ends: stops, level: at, character, without, finish, strictness, locks };
      const answer = propose(req);
      if (answer.net && answer.proposals.length) {
        setRound({ req, net: answer.net, proposals: answer.proposals, dry: false });
        requestAnimationFrame(() => outRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      } else {
        setRound(null);
        const higher = LEVELS.map((l) => l.id).filter((l) => l > at).find((l) => propose({ ...req, level: l }, 1).proposals.length);
        setTrouble({ text: explain(answer, line), level: higher });
      }
      setBusy(false);
    }, 30);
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
          ← חזרה למפת הלמידה
        </a>
      </div>
      <div className="kicker">כלי · הרמוניזציה בארבעה קולות</div>
      <h1>סדנת ההרמוניזציה</h1>
      <p className="lede">כתבו קו, והסדנה תציע כמה דרכים שונות להרמן אותו. בכל הצעה אפשר להחליף אקורד, לנעול אותו ולשאול למה הוא שם.</p>

      <section className="hz-panel">
        <div className="hz-row">
          <div className="wb-chips" role="group" aria-label="הקול הנתון">
            {GIVEN.map((v) => (
              <button key={v} className={"wb-chip" + (given === v ? " sel" : "")} aria-pressed={given === v} onClick={() => setGiven(v)}>
                {VOICE_HE[v]}
              </button>
            ))}
          </div>
          <select className="hz-select" value={mode} onChange={(e) => setKey(sharps, e.target.value as Mode)} aria-label="מז'ור או מינור">
            <option value="major">מז'ור</option>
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
          remarks={remarks.map((r) => [r.from, r.to])}
          player={player}
          onChange={(p) => change(p)}
          onClear={() => change({ cells: [null], ends: [] }, true)}
        />
      </section>

      {remarks.length > 0 && (
        <details className="hz-reading" open>
          <summary>מה הקו מבקש</summary>
          <ol>
            {remarks.map((r, i) => (
              <li key={i}>
                <Rich text={r.text} />{" "}
                {r.unit && (
                  <a className="hz-link" href={`#/unit/${r.unit}`}>
                    יחידה {Number(r.unit)}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </details>
      )}

      <section className="hz-settings">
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
        <details className="hz-more">
          <summary>עוד</summary>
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
        </details>
        <div className="wb-actions">
          <button className="hz-go" onClick={() => run()} disabled={!ready || busy}>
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
        {round && <Workbench key={`${round.proposals[0].setting.labels.join()}${round.req.level}`} round={round} busy={busy} player={player} onMore={more} onAround={(locks) => run(level, locks)} />}
      </section>

      <details className="hz-details">
        <summary>איך זה עובד</summary>
        <ul>
          <li>לכל צליל אקורד אחד, בלי צלילים עוברים. ההצעות הן שלד שאפשר לקשט.</li>
          <li>הסדנה מתכננת קודם את הקדנצות, אחר כך את הבס והסופרן יחד, ורק בסוף את הקולות הפנימיים.</li>
          <li>כל הצעה עוברת את אותה בדיקה של חוברות התרגול: טווחים, הכפלות, מקבילות, צליל מוביל, ספטימות והצלבות כרומטיות.</li>
          <li>האחוזים מבאך באים מניתוח אוטומטי של כ־370 כורלים, ולכן הם בקירוב.</li>
        </ul>
      </details>
    </div>
  );
}

function explain(a: Answer, line: SpelledPitch[]): string {
  if (a.stuck.length) {
    const names = a.stuck.slice(0, 4).map((i) => `צליל ${i + 1} (${nameHeOf(line[i])})`);
    return `אין אקורד מתאים מתחת ל${names.length > 1 ? "צלילים" : ""}${names.length > 1 ? ": " : ""}${names.join(", ")} עם ההגדרות האלה.`;
  }
  if (a.blocked != null) return `אין דרך נקייה להגיע אל צליל ${a.blocked + 1} (${nameHeOf(line[a.blocked])}) עם ההגדרות האלה.`;
  return "לא נמצאה הרמוניזציה נקייה עם ההגדרות האלה.";
}

/* ================= writing the line ================= */

function LineEditor({ entry, musicKey, remarks, player, onChange, onClear }: {
  entry: Entry;
  musicKey: Key;
  remarks: [number, number][];
  player: ReturnType<typeof usePlayer>;
  onChange: (patch: Partial<Entry>) => void;
  onClear: () => void;
}) {
  const { given, cells, ends } = entry;
  const last = cells.reduce((at, p, i) => (p ? i : at), -1);
  const durs = useMemo(() => cells.map((_, i) => (ends[i] && i < last ? 2 : 1)), [cells, ends, last]);
  const voices = useMemo<EditorVoice[]>(
    () => [{
      name: VOICE_HE[given],
      staff: given === "s" || given === "a" ? 0 : 1,
      durs,
      span: SPAN[given],
      home: degreePitch(musicKey, given === "b" ? 1 : 3, given === "b" ? 3 : given === "t" ? 3 : 4),
    }],
    [given, durs, musicKey]
  );
  const events: SeqEvent[] = [];
  let t = 0;
  cells.forEach((p, i) => {
    if (p) events.push({ midi: midiOf(p), time: t, dur: durs[i], idx: i });
    t += durs[i];
  });
  const marks = cells.map((_, i) => remarks.flatMap(([from], n) => (from === i ? [String(n + 1)] : [])).join(",") || null);

  return (
    <>
      <PassageEditor
        flow
        voices={voices}
        notes={[cells]}
        locked={[cells.map(() => false)]}
        keySig={musicKey.vex}
        marks={marks}
        fermatas={cells.map((_, i) => !!ends[i] && i < last)}
        palette={["end"]}
        paletteText={() => "𝄐 סוף משפט"}
        chosen={cells.map((p, i) => (p && ends[i] ? "end" : null))}
        numeralLocked={cells.map((p, i) => !p || i >= last)}
        onNumeral={(col, label) => onChange({ ends: cells.map((_, i) => (i === col ? !!label : !!ends[i])) })}
        onChange={(next) => onChange({ cells: open(next[0]), ends: next[0].map((_, i) => !!ends[i]) })}
        highlight={player.index}
        label={`קו ה${VOICE_HE[given]}`}
        playSlot={<PlayButton label="נגנו" events={events} bpm={BPM + 14} player={player} />}
      />
      <div className="hz-row hz-foot">
        <span className="hz-note">לחצו על החמשה כדי לכתוב, או הקלידו שמות צלילים (C, D, E…). אחרי כל צליל נפתח מקום לבא אחריו.</span>
        <button className="wb-chip" onClick={onClear}>
          קו חדש
        </button>
      </div>
    </>
  );
}

/* ================= working on the proposals ================= */

const NO_LOCKS: (Lock | null)[] = [];

function Workbench({ round, busy, player, onMore, onAround }: {
  round: Round;
  busy: boolean;
  player: ReturnType<typeof usePlayer>;
  onMore: () => void;
  onAround: (locks: (Lock | null)[]) => void;
}) {
  const { proposals, net, req } = round;
  const [at, setAt] = useState(0);
  /** every version of every proposal: the last one is on the page */
  const [versions, setVersions] = useState<Record<number, Setting[]>>({});
  const [locks, setLocks] = useState<Record<number, (Lock | null)[]>>({});
  const [col, setCol] = useState<number | null>(null);
  const [heard, setHeard] = useState<VoiceName[]>([...VOICES]);
  const [around, setAround] = useState<{ of: Setting; at: number; options: Alternative[]; refused: Refusal[] } | null>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const names = useMemo(() => captions(proposals), [proposals]);
  const base = proposals[at].setting;
  const history = versions[at] ?? [];
  const setting = history[history.length - 1] ?? base;
  const held = locks[at] ?? NO_LOCKS;
  const n = setting.chords.length;
  const ends = useMemo(() => new Set([...(req.ends ?? []), n - 1]), [req, n]);
  const durs = useMemo(() => setting.chords.map((_, i) => (ends.has(i) ? 2 : 1)), [setting, ends]);
  const voices = useMemo(() => satbVoices(gridFromChords(setting.chords), durs), [setting, durs]);
  const onsets = useMemo(() => durs.map((_, i) => durs.slice(0, i).reduce((s, d) => s + d, 0)), [durs]);

  useEffect(() => {
    setAround(null);
    if (col == null) return;
    // the panel opens first, the search follows
    idle.current = setTimeout(() => setAround({ of: setting, at: col, ...alternatives(net, setting, col, held) }), 20);
    return () => clearTimeout(idle.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setting, col, held, net]);

  const events = (s: Setting, from = 0, to = n - 1): SeqEvent[] => {
    const vs = satbVoices(gridFromChords(s.chords), durs).filter((_, i) => heard.includes(VOICES[i]));
    return passageSeq(vs, onsets)
      .filter((e) => e.time >= onsets[from] - 1e-6 && e.time <= onsets[to] + 1e-6)
      .map((e) => ({ ...e, time: e.time - onsets[from] }));
  };

  const pick = (i: number) => {
    player.stop();
    setAt(i);
    setCol(null);
  };
  const swap = (a: Alternative) => {
    if (col == null) return;
    setVersions({ ...versions, [at]: [...history, a.setting] });
    void player.play(events(a.setting, Math.max(0, col - 1), Math.min(n - 1, col + 1)), BPM);
  };
  const toggleLock = (i: number) => {
    const o = setting.opts[i];
    setLocks({ ...locks, [at]: setting.opts.map((_, k) => (k === i ? (held[k] ? null : { id: o.id, key: o.key }) : (held[k] ?? null))) });
  };
  const anyLock = held.some(Boolean);

  const tones = setting.opts.map((o, i): CellTone | null => (o.sound !== base.opts[i].sound ? "active" : null));
  const save = () => {
    const file = toMusicXml({ key: req.key, chords: setting.chords, labels: setting.labels, ends, title: names[at].title });
    const url = URL.createObjectURL(new Blob([file], { type: "application/vnd.recordare.musicxml+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `harmony-${at + 1}.musicxml`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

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
          voices={voices}
          keySig={req.key.vex}
          numerals={setting.labels}
          numeralKeys={setting.keys.length > 1 ? setting.keys.map((k) => k.key.nameHe.replace(/ מז'ור$/, "")) : undefined}
          numeralTones={tones}
          fermatas={setting.chords.map((_, i) => ends.has(i) && i < n - 1)}
          marks={anyLock ? held.map((l) => (l ? "נעול" : null)) : undefined}
          highlight={player.index}
          activeCol={col}
          onTap={({ col: c }) => {
            setCol(c);
            if (!player.playing) void playNote(VOICES.map((v) => midiOf(setting.chords[c][v])));
          }}
          label={`${names[at].title}: ארבעה קולות`}
        />
        <div className="wb-actions">
          <PlayButton label="נגנו" events={events(setting)} bpm={BPM} player={player} />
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
          <p className="hz-note hz-tip">לחצו על אקורד כדי לראות מה תפקידו ובמה אפשר להחליף אותו.</p>
        ) : (
          <ChordPanel
            net={net}
            setting={setting}
            at={col}
            locked={!!held[col]}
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

function ChordPanel({ net, setting, at, locked, around, onLock, onSwap, onClose }: {
  net: Round["net"];
  setting: Setting;
  at: number;
  locked: boolean;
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

