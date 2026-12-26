import { useEffect, useMemo, useRef, useState } from "react";
import { PlayButton, usePlayer } from "../../components/ui";
import { SeqEvent } from "../../engine/audio";
import { Rich } from "../../workbook/Rich";
import { EditorVoice, PassageEditor } from "../../workbook/PassageEditor";
import { line as readNotes, note as readNote, noteText } from "../../workbook/notes";
import { Key, MAJOR_KEYS_WB, MINOR_KEYS_WB, Mode, SpelledPitch, degreePitch, diaOf, keyOf, midiOf, sigLabel, spellScale } from "../../workbook/pitch";
import type { Wish } from "./compose";
import { frameOf } from "./compose";
import type { Rescue } from "./edit";
import { EXAMPLES, Example, rhythmsOf } from "./examples";
import { KIND_HE, VOICES_HE, stuckText } from "./explain";
import { ask } from "./jobs";
import { WAYS, WAY_HE, Way } from "./modern";
import { barsOf, write } from "./page";
import { openFile, readMusicXml } from "./readxml";
import { Density, Kind, Meter, Q, Style, barOf, degreeOf, lineOf } from "./score";
import { Round, Workbench } from "./Workbench";

const MOST = 64;
const STORE = "hl-counterpoint-tool";

const METERS: Meter[] = [[4, 4], [3, 4], [2, 4], [6, 8]];
const UPBEATS: [number, string][] = [[0, "בלי קדמה"], [0.5, "קדמה: שמינית"], [1, "קדמה: רבע"], [1.5, "קדמה: רבע ונקודה"], [2, "קדמה: חצי"], [3, "קדמה: חצי ונקודה"]];
const DURS: { dur: number; label: string }[] = [
  { dur: 0.25, label: "חלק שש־עשרה" },
  { dur: 0.5, label: "שמינית" },
  { dur: 1, label: "רבע" },
  { dur: 1.5, label: "רבע ונקודה" },
  { dur: 2, label: "חצי" },
  { dur: 3, label: "חצי ונקודה" },
  { dur: 4, label: "שלם" },
];
const STYLES: { id: Style; label: string; hint: string }[] = [
  { id: "book", label: "לפי הספר", hint: "החוקים של ספר הקונטרפונקט: קפיצות מעטות, וכל דיסוננס נכנס ויוצא בצעד." },
  { id: "renaissance", label: "רנסנס", hint: "קווים רכים בצעדים, הרבה השהיות, בלי קפיצות חדות." },
  { id: "baroque", label: "בארוק", hint: "קווים נמרצים, מהלך הרמוני ברור וספטימות שנפתרות." },
  { id: "classical", label: "קלאסי", hint: "הרמוניה פשוטה, טרצות וסקסטות מקבילות, מעט אפוג'טורות." },
  { id: "romantic", label: "רומנטי", hint: "מעברים כרומטיים, אפוג'טורות והשהיות." },
  { id: "modern", label: "המאה ה־20", hint: "" },
];
const WAY_HINT: Record<Way, string> = {
  free: "הדיסוננס לא חייב להיפתר. המתח עולה לאט עד השיא ונרגע לקראת הסוף.",
  keys: "כל קול שומע בית משלו: המנגינה בסולם אחד, והקולות האחרים בסולמות אחרים.",
  mirror: "קול אחד הוא המראה של המנגינה: כל עלייה הופכת לירידה באותו גודל, יחד איתה או קצת אחריה.",
  row: "מהמנגינה נולדת סדרה של שנים־עשר צלילים, והקולות האחרים כתובים רק ממנה.",
};
const KIND_HINT: Record<Kind, string> = { 1: "צליל מול צליל", 2: "שניים מול אחד", 3: "ארבעה מול אחד", 4: "השהיות", 5: "הכול יחד" };
const DENSITIES: { id: Density; label: string }[] = [{ id: 1, label: "רגועה" }, { id: 2, label: "זורמת" }, { id: 3, label: "ערה" }];
const UNITS_OF: [number, string][] = [[0, "אוטומטי"], [4, "רבע"], [8, "חצי"], [16, "שלם"]];

/** where a melody feels at home, by the number of voices and its place among them */
const HOME: Record<number, number[]> = { 2: [33, 26], 3: [34, 29, 22], 4: [35, 31, 26, 21] };

type Cell = { p: SpelledPitch | null; dur: number; rest?: boolean };
type Entry = { sharps: number; mode: Mode; meter: Meter; upbeat: number; cantus: boolean; cells: Cell[] };
type Taste = { n: number; place: number; /** the species of the added voices, from the top */ kinds: Kind[]; style: Style; density: Density; unit: number; echo: boolean; turn: boolean; way: Way };

const full = (c?: Cell) => !!c && (!!c.p || !!c.rest);
const following = (dur = 1) => (dur < 1 ? dur : 1);
/** Always one empty place after the last note, so the line grows by itself. */
const open = (cells: Cell[]): Cell[] => (cells.length < MOST && (!cells.length || full(cells[cells.length - 1])) ? [...cells, { p: null, dur: following(cells[cells.length - 1]?.dur) }] : cells);
const trim = (cells: Cell[]): Cell[] => cells.slice(0, cells.reduce((at, c, i) => (c.p ? i : at), -1) + 1);

const fromExample = (e: Example): Entry => {
  const durs = rhythmsOf(e);
  return { sharps: e.key[0], mode: e.key[1], meter: e.meter, upbeat: e.upbeat, cantus: e.cantus, cells: open(readNotes(e.notes).map((p, i) => ({ p, dur: durs[i] }))) };
};
const FIRST: Taste = { n: 2, place: 1, kinds: [1], style: "book", density: 2, unit: 0, echo: false, turn: false, way: "free" };

const atHome = (cells: Cell[], n: number, place: number): Cell[] => {
  const d = cells.flatMap((c) => (c.p ? [diaOf(c.p)] : []));
  if (!d.length) return cells;
  const up = Math.round((HOME[n][place] - d.reduce((a, b) => a + b, 0) / d.length) / 7);
  return up ? cells.map((c) => ({ ...c, p: c.p && { ...c.p, octave: c.p.octave + up } })) : cells;
};
const start = (): { entry: Entry; taste: Taste } => {
  const entry = fromExample(EXAMPLES[0]);
  return { entry: { ...entry, cells: atHome(entry.cells, FIRST.n, FIRST.place) }, taste: FIRST };
};

function restore(): { entry: Entry; taste: Taste } {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (s) {
      const e = s.entry;
      const t = s.taste as Taste;
      const cells = (e.cells as [string | null, number, boolean?][]).map(([p, dur, rest]): Cell => ({ p: p ? readNote(p) : null, dur: dur > 0 && dur <= 16 && Number.isInteger(dur * Q) ? dur : 1, rest: !p && !!rest }));
      const meter = METERS.find((m) => m.join() === String(e.meter)) ?? METERS[0];
      const good = Math.abs(e.sharps) <= 6 && cells.some((c) => c.p) && [2, 3, 4].includes(t.n) && t.place < t.n && t.kinds.length === t.n - 1 && t.kinds.every((k) => k in KIND_HE) && STYLES.some((x) => x.id === t.style);
      if (good) return { entry: { sharps: e.sharps, mode: e.mode === "minor" ? "minor" : "major", meter, upbeat: e.upbeat * Q < barOf(meter) ? e.upbeat : 0, cantus: !!e.cantus, cells: open(cells) }, taste: { ...FIRST, ...t, way: WAYS.includes(t.way) ? t.way : "free" } };
    }
  } catch {
    /* saved by an older version, or no storage at all */
  }
  return start();
}

const names = (n: number) => VOICES_HE[n];
const kindsOf = (t: Taste): (Kind | null)[] => {
  const out: (Kind | null)[] = [...t.kinds];
  out.splice(t.place, 0, null);
  return out;
};

export function Composer() {
  const [first] = useState(restore);
  const [entry, setEntry] = useState<Entry>(first.entry);
  const [taste, setTaste] = useState<Taste>(first.taste);
  /** changes when the line is replaced as a whole, to start the editor afresh */
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [round, setRound] = useState<Round | null>(null);
  const [trouble, setTrouble] = useState<{ text: string; ways: Rescue[] } | null>(null);
  const [fileNote, setFileNote] = useState<string | null>(null);
  const player = usePlayer();
  const outRef = useRef<HTMLElement>(null);
  /** an answer to a question that has changed meanwhile is thrown away */
  const turn = useRef(0);
  const { sharps, mode, meter, upbeat, cantus, cells } = entry;
  const key = useMemo(() => keyOf(sharps, mode), [sharps, mode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ entry: { ...entry, cells: cells.map((c) => [c.p ? noteText(c.p) : null, c.dur, !!c.rest]) }, taste }));
    } catch {
      /* private mode: nothing is kept */
    }
  }, [entry, cells, taste]);

  const forget = () => {
    turn.current += 1;
    player.stop();
    setBusy(false);
    setRound(null);
    setTrouble(null);
    setFileNote(null);
  };
  const change = (patch: Partial<Entry>, fresh = false) => {
    forget();
    setEntry((e) => ({ ...e, ...patch }));
    if (fresh) setStamp((s) => s + 1);
  };
  const prefer = (patch: Partial<Taste>) => {
    forget();
    const next = { ...taste, ...patch };
    setTaste(next);
    if (next.n !== taste.n || next.place !== taste.place) {
      const moved = atHome(cells, next.n, next.place);
      if (moved !== cells) setEntry((e) => ({ ...e, cells: moved }));
      setStamp((s) => s + 1);
    }
  };
  const load = (e: Entry) => change({ ...e, cells: atHome(e.cells, taste.n, taste.place) }, true);

  const line = useMemo(() => trim(cells), [cells]);
  const hole = line.findIndex((c) => !full(c));
  const count = line.filter((c) => c.p).length;
  const ready = hole < 0 && count >= 3;

  const setKey = (nextSharps: number, nextMode: Mode) => {
    // the notes keep their lines and spaces and take the new signature
    const nk = keyOf(nextSharps, nextMode);
    const alter = new Map(spellScale({ ...nk.tonic, octave: 4 }, nk.mode, "natural").slice(0, 7).map((p) => [p.letter, p.alter]));
    change({ sharps: nextSharps, mode: nextMode, cells: cells.map((c) => ({ ...c, p: c.p && { ...c.p, alter: alter.get(c.p.letter) ?? 0 } })) }, true);
  };

  const wishOf = (t: Taste, notes = line): Wish => ({
    key, meter, upbeat: cantus ? 0 : upbeat * Q, style: t.style, cantus,
    melody: notes.map((c) => ({ p: c.p, dur: c.dur * Q })),
    place: t.place, kinds: kindsOf(t), density: t.density, unit: cantus ? 0 : t.unit, ...(t.style === "modern" ? { way: t.way } : { echo: t.echo, turn: t.turn && t.n === 2 }),
  });

  const run = async (t: Taste = taste, notes = line) => {
    forget();
    setBusy(true);
    const mine = turn.current;
    const wish = wishOf(t, notes);
    const out = await ask({ kind: "compose", wish, many: 3, seen: [], from: 1 });
    if (mine !== turn.current) return;
    setBusy(false);
    if (out.ideas?.length) {
      setRound({ wish, ideas: out.ideas, dry: false, id: mine });
      requestAnimationFrame(() => outRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else setTrouble({ text: stuckText(frameOf(wish).line, frameOf(wish), out.stuck ?? null), ways: out.rescues ?? [] });
  };
  const follow = ({ patch }: Rescue) => {
    const { kinds, place, ...rest } = patch;
    const next: Taste = { ...taste, ...rest, ...(place !== undefined ? { place } : {}), ...(kinds ? { kinds: kinds.filter((k): k is Kind => k !== null) } : {}) };
    // the melody moves with its place, as it does when chosen by hand
    const moved = next.place !== taste.place ? atHome(line, next.n, next.place) : line;
    if (next.place !== taste.place) {
      setEntry((e) => ({ ...e, cells: atHome(e.cells, next.n, next.place) }));
      setStamp((s) => s + 1);
    }
    setTaste(next);
    void run(next, moved);
  };
  const more = async () => {
    if (!round) return;
    setBusy(true);
    const mine = turn.current;
    const out = await ask({ kind: "compose", wish: round.wish, many: 3, seen: round.ideas, from: 1 + round.ideas.length * 100 });
    if (mine !== turn.current) return;
    setBusy(false);
    setRound({ ...round, ideas: [...round.ideas, ...(out.ideas ?? [])], dry: !out.ideas?.length });
  };

  const bring = async (file: File) => {
    let text = "";
    try {
      text = await openFile(file);
    } catch {
      /* not an archive we can read */
    }
    const r = readMusicXml(text);
    if (!r) {
      setFileNote("לא הצלחתי לקרוא מנגינה מהקובץ. צריך MusicXML במשקל 4/4, 3/4, 2/4 או 6/8, בלי טריולות.");
      return;
    }
    const guess = (m: Mode) => degreeOf(keyOf(r.sharps, m), r.notes[r.notes.length - 1].p!) === 1;
    const long = trim(r.notes.slice(0, MOST - 1).map((n) => ({ p: n.p, dur: n.dur, rest: !n.p })));
    load({ sharps: r.sharps, mode: r.mode ?? (guess("minor") ? "minor" : "major"), meter: r.meter, upbeat: UPBEATS.some(([u]) => u === r.upbeat) ? r.upbeat : 0, cantus: false, cells: open(long) });
    if (r.notes.length > MOST - 1) setFileNote(`נקראו ${MOST - 1} הצלילים הראשונים.`);
  };

  const keys = (mode === "major" ? MAJOR_KEYS_WB : MINOR_KEYS_WB).filter((k) => Math.abs(k.sharps) <= 6);
  const modern = taste.style === "modern";
  /** the mirror of a melody brings its own rhythm */
  const mirror = modern && taste.way === "mirror" && taste.n === 2;
  const measured = !mirror && !cantus && taste.kinds.some((k) => k < 5) && meter[1] !== 8;
  const loose = taste.kinds.includes(5) && !cantus && !mirror;
  const kindName = (k: Kind) => (k === 5 && !cantus ? "חופשי" : KIND_HE[k]);
  const kindHint = (k: Kind) => (k === 3 && !cantus && meter[1] === 8 ? "שלושה מול אחד" : k === 4 && modern ? "הקולות נעים לסירוגין" : KIND_HINT[k]);

  return (
    <div className="tool-wrap">
      <div className="workbook">
        <a className="wb-back" href="#/">
          ← חזרה למפת הלמידה
        </a>
      </div>
      <div className="kicker">כלי · קונטרפונקט בשניים עד ארבעה קולות</div>
      <h1>סדנת הקונטרפונקט</h1>
      <p className="lede">כתבו מנגינה, והסדנה תלחין לה קולות נוספים.</p>

      <section className="hz-panel">
        <div className="hz-row">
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
          {!cantus && (
            <>
              <select
                className="hz-select"
                dir="ltr"
                value={meter.join("/")}
                onChange={(e) => {
                  const m = METERS.find((x) => x.join("/") === e.target.value)!;
                  change({ meter: m, upbeat: upbeat * Q < barOf(m) ? upbeat : 0 }, true);
                }}
                aria-label="משקל"
              >
                {METERS.map((m) => (
                  <option key={m.join("/")}>{m.join("/")}</option>
                ))}
              </select>
              <select className="hz-select" value={upbeat} onChange={(e) => change({ upbeat: Number(e.target.value) }, true)} aria-label="קדמה">
                {UPBEATS.filter(([u]) => u * Q < barOf(meter)).map(([u, label]) => (
                  <option key={u} value={u}>
                    {label}
                  </option>
                ))}
              </select>
            </>
          )}
          <select
            className="hz-select hz-examples"
            value=""
            onChange={(e) => {
              const ex = EXAMPLES.find((x) => x.id === e.target.value);
              if (ex) load(fromExample(ex));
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
        <div className="cp-levels ct-mode" role="group" aria-label="הקצב של המנגינה">
          <button className={"wb-chip" + (cantus ? " sel" : "")} aria-pressed={cantus} onClick={() => change({ cantus: true }, true)}>
            קאנטוס, צליל לתיבה
          </button>
          <button className={"wb-chip" + (!cantus ? " sel" : "")} aria-pressed={!cantus} onClick={() => change({ cantus: false }, true)}>
            מנגינה עם קצב
          </button>
        </div>

        <LineEditor key={stamp} entry={entry} low={taste.place === taste.n - 1} musicKey={key} player={player} onChange={(c) => change({ cells: c })} />
        <div className="hz-row hz-foot">
          <span className="hz-note">לחצו על החמשה כדי לכתוב, או הקלידו C, D, E…</span>
          <span className="hz-row">
            <label className="wb-chip ct-file">
              פתיחת MusicXML
              <input
                type="file"
                accept=".musicxml,.xml,.mxl"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (file) void bring(file);
                }}
              />
            </label>
            <button className="wb-chip" onClick={() => change({ cells: [{ p: null, dur: 1 }] }, true)}>
              מנגינה חדשה
            </button>
          </span>
        </div>
        {fileNote && (
          <p className="hz-note" role="status">
            {fileNote}
          </p>
        )}
      </section>

      <section className="hz-settings">
        <div className="hz-row">
          <span className="wb-chips-label">קולות</span>
          <div className="wb-chips" role="group" aria-label="כמה קולות">
            {[2, 3, 4].map((n) => (
              <button
                key={n}
                className={"wb-chip" + (taste.n === n ? " sel" : "")}
                aria-pressed={taste.n === n}
                onClick={() => {
                  if (n === taste.n) return;
                  const place = taste.place === 0 ? 0 : taste.place === taste.n - 1 ? n - 1 : 1;
                  // new voices come in simply, below what is already there
                  prefer({ n, place, kinds: Array.from({ length: n - 1 }, (_, i) => taste.kinds[i] ?? 1), turn: taste.turn && n === 2 });
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="hz-row">
          <span className="wb-chips-label">המנגינה</span>
          <div className="wb-chips" role="group" aria-label="מקום המנגינה">
            {names(taste.n).map((name, v) => (
              <button key={v} className={"wb-chip" + (taste.place === v ? " sel" : "")} aria-pressed={taste.place === v} onClick={() => prefer({ place: v })}>
                {name}
              </button>
            ))}
          </div>
        </div>
        {kindsOf(taste).map((k, v) => {
          if (k === null || mirror) return null;
          const at = v > taste.place ? v - 1 : v;
          return (
            <div className="hz-row" key={v}>
              <span className="wb-chips-label">{taste.n === 2 ? "הקול השני" : names(taste.n)[v]}</span>
              {taste.n === 2 ? (
                <div className="wb-chips" role="group" aria-label="סוג הקונטרפונקט">
                  {([1, 2, 3, 4, 5] as Kind[]).map((x) => (
                    <button key={x} className={"wb-chip" + (k === x ? " sel" : "")} aria-pressed={k === x} onClick={() => prefer({ kinds: [x] })}>
                      {kindName(x)}
                    </button>
                  ))}
                </div>
              ) : (
                <select className="hz-select" value={k} onChange={(e) => prefer({ kinds: taste.kinds.map((x, i) => (i === at ? (Number(e.target.value) as Kind) : x)) })} aria-label={`הסוג של קול ${names(taste.n)[v]}`}>
                  {([1, 2, 3, 4, 5] as Kind[]).map((x) => (
                    <option key={x} value={x}>
                      {kindName(x)}
                    </option>
                  ))}
                </select>
              )}
              <span className="hz-note">{kindHint(k)}</span>
            </div>
          );
        })}
        {loose && (
          <div className="hz-row">
            <span className="wb-chips-label">תנועה</span>
            <div className="wb-chips" role="group" aria-label="כמה תנועה בקול החופשי">
              {DENSITIES.map((d) => (
                <button key={d.id} className={"wb-chip" + (taste.density === d.id ? " sel" : "")} aria-pressed={taste.density === d.id} onClick={() => prefer({ density: d.id })}>
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="hz-row">
          <span className="wb-chips-label">סגנון</span>
          <div className="wb-chips" role="group" aria-label="סגנון">
            {STYLES.map((s) => (
              <button key={s.id} className={"wb-chip" + (taste.style === s.id ? " sel" : "")} aria-pressed={taste.style === s.id} onClick={() => prefer({ style: s.id })}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
        {modern && (
          <div className="hz-row">
            <span className="wb-chips-label">מה מחבר</span>
            <div className="wb-chips" role="group" aria-label="מה מחבר בין הקולות">
              {WAYS.map((x) => (
                <button key={x} className={"wb-chip" + (taste.way === x ? " sel" : "")} aria-pressed={taste.way === x} onClick={() => prefer({ way: x })}>
                  {WAY_HE[x]}
                </button>
              ))}
            </div>
          </div>
        )}
        <p className="hz-note hz-hint">{modern ? WAY_HINT[taste.way] : STYLES.find((s) => s.id === taste.style)!.hint}</p>
        {(!modern || measured) && (
        <details className="hz-more" open={first.taste.echo || first.taste.turn}>
          <summary>עוד</summary>
          {!modern && <div className="hz-row">
            <button className={"wb-chip" + (taste.echo ? " sel" : "")} aria-pressed={taste.echo} onClick={() => prefer({ echo: !taste.echo })}>
              חיקוי וקאנון
            </button>
            <span className="hz-note">קול שנכנס אחרי המנגינה וחוזר עליה, כמה שאפשר.</span>
          </div>}
          {!modern && taste.n === 2 && (
            <div className="hz-row">
              <button className={"wb-chip" + (taste.turn ? " sel" : "")} aria-pressed={taste.turn} onClick={() => prefer({ turn: !taste.turn })}>
                קולות מתחלפים
              </button>
              <span className="hz-note">הקול התחתון יכול לעבור למעלה, והכול עדיין נקי.</span>
            </div>
          )}
          {measured && (
            <div className="hz-row">
              <span className="wb-chips-label">הסוג נמדד מול</span>
              <div className="wb-chips compact" role="group" aria-label="הערך שמולו נמדד הסוג">
                {UNITS_OF.filter(([u]) => !u || barOf(meter) % u === 0).map(([u, label]) => (
                  <button key={u} className={"wb-chip" + (taste.unit === u ? " sel" : "")} aria-pressed={taste.unit === u} onClick={() => prefer({ unit: u })}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </details>
        )}
        <div className="wb-actions">
          <button className="hz-go" onClick={() => void run()} disabled={!ready || busy}>
            {busy ? "מלחין…" : "להלחין"}
          </button>
          {!ready && <span className="hz-note">{hole >= 0 && count ? `חסר צליל במקום ${hole + 1}` : "צריך לפחות שלושה צלילים"}</span>}
        </div>
      </section>

      {trouble && (
        <div className="wb-violations" role="alert">
          <span>
            <Rich text={trouble.text} />
          </span>
          {trouble.ways.length > 0 && (
            <div className="hz-row">
              <span>זה כן עובד:</span>
              {trouble.ways.map((x) => (
                <button key={x.text} className="wb-chip" onClick={() => follow(x)}>
                  {x.text}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <section ref={outRef} className="hz-results" aria-live="polite">
        {round && <Workbench key={round.id} round={round} busy={busy} player={player} onMore={() => void more()} />}
      </section>

      <details className="hz-details">
        <summary>איך זה עובד</summary>
        <ul>
          <li>הסדנה קובעת קודם את הקצב של כל קול, ואז מחפשת צלילים לכל הקולות יחד, משמאל לימין.</li>
          <li>כל דיסוננס חייב סיבה: צליל עובר, שכן, השהיה, או מה שהסגנון מרשה. הקול חייב לקיים את הפתרון.</li>
          <li>במאה ה־20 אין חובה כזאת. מה שמחבר בין הקולות הוא קו מתח אחד, סולם לכל קול, מראה או סדרה.</li>
          <li>כל הצעה נבדקת שוב מההתחלה. קאנטוס בסגנון "לפי הספר" עובר גם את הבודק של חוברות התרגול.</li>
          <li>המנגינה שכתבתם לא משתנה.</li>
        </ul>
      </details>
    </div>
  );
}

/* ================= writing the melody ================= */

function LineEditor({ entry, low, musicKey, player, onChange }: { entry: Entry; low: boolean; musicKey: Key; player: ReturnType<typeof usePlayer>; onChange: (cells: Cell[]) => void }) {
  const { cells, cantus } = entry;
  const meter: Meter = cantus ? [4, 4] : entry.meter;
  const upbeat = cantus ? 0 : entry.upbeat * Q;
  const page = useMemo(() => {
    const l = lineOf(cells.map((c) => ({ p: c.p, dur: cantus ? 16 : c.dur * Q })));
    const total = l.reduce((a, x) => a + x.dur, 0);
    return { ...write(l, { meter, upbeat }), bars: barsOf(total, meter, upbeat).map((x) => x / Q) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cells, cantus, meter[0], meter[1], upbeat]);
  const starts = page.owner.map((i, k) => page.first[i] === k);
  const voices = useMemo<EditorVoice[]>(
    () => [{ name: "המנגינה", staff: low ? 1 : 0, durs: page.notes.map((n) => n.dur), ties: page.notes.map((n) => !!n.tie), rests: page.owner.map((i) => !!cells[i].rest), span: low ? [14, 33] : [23, 42], home: degreePitch(musicKey, 1, low ? 3 : 4) }],
    [page, cells, low, musicKey]
  );
  const events: SeqEvent[] = [];
  let t = 0;
  page.notes.forEach((n, k) => {
    const i = page.owner[k];
    events.push(n.p && starts[k] ? { midi: midiOf(n.p), time: t, dur: cantus ? 4 : cells[i].dur, idx: k } : { midi: [], time: t, dur: 0.1, idx: k });
    t += n.dur;
  });
  const set = (i: number, patch: Partial<Cell>) => onChange(open(cells.map((c, k) => (k === i ? { ...c, ...patch } : k === i + 1 && patch.dur && !full(c) ? { ...c, dur: following(patch.dur) } : c))));
  return (
    <PassageEditor
      flow
      roomy
      tight
      voices={voices}
      notes={[page.notes.map((n) => n.p)]}
      locked={[starts.map((x) => !x)]}
      keySig={musicKey.vex}
      meter={meter}
      bars={page.bars}
      extra={(col) => {
        const i = page.owner[Math.min(col, page.owner.length - 1)] ?? 0;
        const cell = cells[i];
        return (
          <div className="hz-durs">
            {!cantus && (
              <>
                <div className="pe-group" dir="ltr" role="group" aria-label="אורך הצליל">
                  {DURS.map((d) => (
                    <button key={d.dur} className={"pe-key" + (cell.dur === d.dur ? " on" : "")} aria-pressed={cell.dur === d.dur} aria-label={d.label} title={d.label} onClick={() => set(i, { dur: d.dur })}>
                      <NoteIcon dur={d.dur} />
                    </button>
                  ))}
                </div>
                <button className={"pe-rn word" + (cell.rest ? " on" : "")} aria-pressed={!!cell.rest} onClick={() => set(i, cell.rest ? { rest: false } : { rest: true, p: null })}>
                  הפסקה
                </button>
              </>
            )}
            {i < cells.length - 1 && (
              <button className="pe-rn word" onClick={() => onChange(open(cells.filter((_, k) => k !== i)))}>
                מחיקה
              </button>
            )}
            <PlayButton label="נגנו" events={events} bpm={cantus ? 160 : 96} player={player} />
          </div>
        );
      }}
      onChange={(next, touched) => {
        const i = page.owner[touched.note];
        onChange(open(cells.map((c, k) => (k === i ? { ...c, p: next[0][touched.note], rest: false } : c))));
      }}
      highlight={player.index}
      label="המנגינה"
    />
  );
}

/** A note value, drawn: the musical characters of fonts cannot be relied on. */
function NoteIcon({ dur }: { dur: number }) {
  const dotted = dur === 1.5 || dur === 3;
  const hollow = dur >= 2;
  return (
    <svg className="hz-noteicon" viewBox="0 0 22 26" width="20" height="24" aria-hidden>
      <ellipse cx="8.5" cy="20" rx="4.6" ry="3.3" transform="rotate(-20 8.5 20)" fill={hollow ? "none" : "currentColor"} stroke="currentColor" strokeWidth={hollow ? 1.8 : 0.6} />
      {dur < 4 && <path d="M12.7 18.8V3.5" stroke="currentColor" strokeWidth="1.5" />}
      {dur < 1 && <path d="M12.7 3.5c.6 4 6 4.6 4.2 10.3 0-3.4-2.4-4.6-4.2-5.2z" fill="currentColor" />}
      {dur < 0.5 && <path d="M12.7 8c.6 4 6 4.6 4.2 10.3 0-3.4-2.4-4.6-4.2-5.2z" fill="currentColor" />}
      {dotted && <circle cx="17.5" cy="19.2" r="1.7" fill="currentColor" />}
    </svg>
  );
}
