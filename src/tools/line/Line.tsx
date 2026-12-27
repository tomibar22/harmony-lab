import { sentence } from "../../lang";
import { PlayIcon, StopIcon } from "../../components/icons";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { NoteIcon } from "../../components/NoteIcon";
import { Passage } from "../../components/Passage";
import { usePlayer } from "../../components/ui";
import { Levels, Tabs } from "../../counterpoint/Choice";
import { playNote } from "../../engine/audio";
import { EditorVoice, PassageEditor } from "../../workbook/PassageEditor";
import { SpelledPitch, midiOf } from "../../workbook/pitch";
import { TOUR } from "../piano/drills";
import { Home, carryChart, chartText, guessHome, homeKey, readChart, round, sameHome } from "../solo/chart";
import { placesOf } from "../solo/hands";
import { Cell, Kept, blank, fromNotes, isThird, keep, moveLine, setDur, startsOf, toNotes, totalOf, turnThree, unkeep } from "./cells";
import { Taste, waysInto } from "./compose";
import { toMidi, toMusicXml } from "./files";
import { order } from "./jobs";
import { bandOf, clip, dress, lay, once, perform } from "./page";
import { ROADS, roadOf } from "./roads";
import { Note, readLine, sumOf } from "./roles";
import { Legend, Share } from "./Share";
import { WAY_HE, ltr, storyOf } from "./words";

const STORE = "hl-line-tool";
const OWN = "own";
const MOST = 16;
const DURS: [number, string][] = [[0.5, "שמינית"], [1, "רבע"], [1.5, "רבע ונקודה"], [2, "חצי"], [3, "חצי ונקודה"]];

type Settings = { what: string; sharps: number; mode: Home["mode"]; spice: 0 | 1 | 2; loose: boolean; bpm: number; own: string; seed: number };
/** A line, the key it stands in, and whether a hand has touched it. */
type Work = { cells: Cell[]; home: Home; mine: boolean };
type Works = Record<string, Work>;

const FIRST: Settings = { what: "251", sharps: 0, mode: "major", spice: 1, loose: true, bpm: 132, own: "Em7b5 A7b9 | Dm7 | G7 | Cmaj7", seed: 1 };
const barsOf = (what: string, own: string) => {
  const road = roadOf(what);
  if (road) return { home: road.home, bars: readChart(road.text, road.home).bars, slips: [] };
  const told = readChart(own, { sharps: 0, mode: "major" });
  const bars = told.bars.slice(0, MOST);
  return { home: guessHome(bars), bars, slips: told.bars.length > MOST ? [...told.slips, { bar: MOST + 1, word: "", say: `כאן אפשר עד ${MOST} תיבות.` }] : told.slips };
};
/** Letters write at once: the page itself is what listens to them. */
const toPaper = () => setTimeout(() => document.querySelector<HTMLElement>(".ln-score .pe-staff")?.focus({ preventScroll: true }), 60);
const isKey = (h: Home) => TOUR.some((k) => sameHome(k, h));

function restore(): { set: Settings; works: Works } {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (s?.set) {
      const x: Settings = { ...FIRST, ...s.set, own: String(s.set.own ?? FIRST.own).slice(0, 2000) };
      const base = barsOf(x.what, x.own);
      const fine = (x.what === OWN || roadOf(x.what)) && isKey(x) && x.mode === base.home.mode && [0, 1, 2].includes(x.spice) && x.bpm >= 60 && x.bpm <= 240;
      const works: Works = {};
      for (const [id, w] of Object.entries((s.works ?? {}) as Record<string, { cells: Kept; home: Home; mine: boolean }>)) {
        const cells = unkeep(w.cells);
        if (cells && isKey(w.home) && totalOf(cells) === 4 * barsOf(id, x.own).bars.length) works[id] = { cells, home: { sharps: w.home.sharps, mode: w.home.mode }, mine: !!w.mine };
      }
      if (fine) return { set: { ...x, loose: !!x.loose, seed: Number(x.seed) || 1 }, works };
    }
  } catch {
    /* saved by an older version, or no storage at all */
  }
  return { set: FIRST, works: {} };
}

export function LineLab() {
  const [start] = useState(restore);
  const [set, setSet] = useState(start.set);
  const [works, setWorks] = useState(start.works);
  const [past, setPast] = useState<{ id: string; was: Work[] }>({ id: "", was: [] });
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [heard, setHeard] = useState({ line: true, band: true });
  const [laps, setLaps] = useState(0);
  const player = usePlayer();
  const turn = useRef(0);

  const base = useMemo(() => barsOf(set.what, set.own), [set.what, set.own]);
  const home = useMemo((): Home => ({ sharps: set.sharps, mode: set.mode }), [set.sharps, set.mode]);
  const bars = useMemo(() => carryChart(base.bars, base.home, home), [base, home]);
  const places = useMemo(() => placesOf(bars), [bars]);
  const total = 4 * bars.length;
  const kept = works[set.what];
  const work = kept && totalOf(kept.cells) === total ? kept : null;
  const cells = useMemo(() => (work ? moveLine(work.cells, work.home, home) : blank(total)), [work, home, total]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ set, works: Object.fromEntries(Object.entries(works).map(([id, w]) => [id, { ...w, cells: keep(w.cells) }])) }));
    } catch {
      /* private mode: nothing is kept */
    }
  }, [set, works]);

  /** A new state of the line; the one before it can be taken back. */
  const put = useCallback((next: Work, remember = true) => {
    player.stop();
    if (remember && work) setPast((p) => ({ id: set.what, was: [...(p.id === set.what ? p.was : []), { ...work, cells, home }].slice(-60) }));
    setWorks((w) => ({ ...w, [set.what]: next }));
  }, [player, work, cells, home, set.what]);

  const suggest = async (seed: number, taste: Taste, remember = true) => {
    if (!bars.length) return;
    const mine = ++turn.current;
    player.stop();
    setBusy(true);
    const notes = await order({ bars, home, seed, taste });
    if (mine !== turn.current) return;
    setBusy(false);
    setPick(null);
    put({ cells: fromNotes(notes, total), home, mine: false }, remember);
  };
  // a progression without a line gets one
  const text = chartText(bars);
  useEffect(() => {
    turn.current += 1;
    setBusy(false);
    setPick(null);
    if (work || !bars.length) return;
    const t = setTimeout(() => void suggest(set.seed, set, false), set.what === OWN ? 500 : 0);
    return () => clearTimeout(t);
  }, [text, set.what]);

  const change = (p: Partial<Settings>) => { player.stop(); setSet((s) => ({ ...s, ...p })); };
  const taste = (p: Partial<Taste>) => {
    change(p);
    // a line that was written by hand waits for the button
    if (work && !work.mine) void suggest(set.seed, { ...set, ...p });
  };
  const another = () => { change({ seed: set.seed + 1 }); void suggest(set.seed + 1, set); };
  const choose = (what: string) => { const b = barsOf(what, set.own); change({ what, ...b.home }); };
  const undo = past.id === set.what && past.was.length ? () => {
    const was = past.was[past.was.length - 1];
    setPast({ id: set.what, was: past.was.slice(0, -1) });
    setPick(null);
    put(was, false);
  } : null;
  const edit = (next: Cell[]) => put({ cells: next, home, mine: true });

  /* ---- what is on the page ---- */
  const line = useMemo(() => toNotes(cells), [cells]);
  const told = useMemo(() => (places.length ? readLine(line, places, home) : []), [line, places, home]);
  const sheet = useMemo(() => lay(cells, places, bars.length, tab === 0), [cells, places, bars.length, tab]);
  const look = useMemo(() => dress(sheet, cells, told), [sheet, cells, told]);
  const band = useMemo(() => (bars.length ? bandOf(bars, home) : null), [bars, home]);
  const sum = useMemo(() => sumOf(line, told), [line, told]);
  const seq = useMemo(() => (band ? once(sheet, cells, band, heard) : []), [sheet, cells, band, heard]);
  const chosen = pick !== null && pick < line.length ? pick : null;

  const go = () => (player.playing ? player.stop() : void player.play(perform(seq, total, laps ? Math.max(2, Math.floor(72 / bars.length)) : 1, heard.band), set.bpm));
  const tap = (col: number) => {
    const i = look.noteOf[col];
    setPick(i);
    if (i !== null) void playNote(midiOf(line[i].p));
  };
  /* another way into the chosen note */
  const roads = useMemo(() => (chosen !== null && tab === 0 ? waysInto(line, chosen, places, home) : null), [chosen, tab, line, places, home]);
  const take = (notes: Note[], from: number, i: number) => {
    const goal = line[i];
    const next = [...line.filter((n) => n.at < from - 1e-6), ...notes, ...line.slice(i)];
    const made = fromNotes(next, total);
    edit(made);
    setPick(next.findIndex((n) => n.at === goal.at));
    if (band) void player.play(clip(once(lay(made, places, bars.length, true), made, band, { line: true, band: heard.band }), from, Math.min(total, goal.at + Math.max(1, goal.dur))), set.bpm);
  };
  const story = chosen !== null ? storyOf(line, told, chosen, places) : null;

  const save = (data: BlobPart, type: string, ext: string) => {
    const url = URL.createObjectURL(new Blob([data], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `line-${set.what}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  const key = homeKey(home);
  const road = roadOf(set.what);

  return (
    <div className="tool-wrap">
      <div className="workbook">
        <a className="wb-back" href="#/">
          → לדף הבית
        </a>
      </div>
      <div className="kicker">כלי · קו סולו מעל אקורדים</div>
      <h1>סדנת הקו</h1>
      <p className="lede">כל צליל בקו עושה משהו: עומד על האקורד, צובע אותו, או מוביל לצליל הבא. כתבו קו או קבלו אחד, וראו מה כל צליל עושה.</p>

      <section className="hz-panel">
        <div className="hz-row">
          <select className="hz-select" value={set.what} onChange={(e) => choose(e.target.value)} aria-label="המהלך">
            {ROADS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
            <option value={OWN}>מהלך משלי</option>
          </select>
          <select className="hz-select" value={set.sharps} onChange={(e) => change({ sharps: Number(e.target.value) })} aria-label="הסולם">
            {round(base.home).map((k) => (
              <option key={k.sharps} value={k.sharps}>
                {homeKey(k).nameHe}
              </option>
            ))}
          </select>
        </div>
        {road ? <p className="hz-note ln-road">{road.say}</p> : (
          <label className="so-type">
            <span className="wb-chips-label">אקורדים, עם | בין התיבות. עד {MOST} תיבות</span>
            <textarea dir="ltr" rows={2} spellCheck={false} autoCapitalize="off" autoCorrect="off" value={set.own} placeholder="Dm7 G7 | Cmaj7"
              onChange={(e) => { const b = barsOf(OWN, e.target.value); change({ own: e.target.value, ...(b.bars.length && b.home) }); }} />
          </label>
        )}
        {base.slips.length > 0 && <p className="so-slips" role="status">{base.slips.slice(0, 2).map((s) => `תיבה ${s.bar}${s.word ? `, ${ltr(s.word)}` : ""}: ${s.say} `)}</p>}
        <div className="so-options ln-options">
          <div className="so-choice">
            <span className="wb-chips-label">הצלילים</span>
            <Levels name="הצלילים" labels={["פשוט", "כרומטי", "אלטרד"]} at={set.spice} onPick={(k) => taste({ spice: k as Taste["spice"] })} />
          </div>
          <div className="so-choice">
            <span className="wb-chips-label">הנחיתות</span>
            <Levels name="הנחיתות" labels={["על הפעמה", "גם לפניה ואחריה"]} at={set.loose ? 1 : 0} onPick={(k) => taste({ loose: k === 1 })} />
          </div>
        </div>
        <div className="wb-actions">
          <button className="hz-go" onClick={another} disabled={busy || !bars.length}>
            {busy ? "כותב…" : "קו אחר"}
          </button>
          <button className="wb-chip" disabled={!bars.length} onClick={() => { turn.current += 1; setBusy(false); setPick(null); edit(blank(total)); setTab(1); toPaper(); }}>
            דף ריק, אני כותב קו
          </button>
          {undo && <button className="hz-link" onClick={undo}>לחזור לקו הקודם</button>}
        </div>
      </section>

      {bars.length > 0 && (
        <section className="hz-stage ln-stage">
          <Tabs labels={["לקרוא", "לכתוב"]} at={tab} onPick={(t) => { player.stop(); setPick(null); setTab(t); }} />
          <div className="so-play">
            <button className={`play-btn${player.playing ? " playing" : ""}`} onClick={go}>
              {player.playing ? <StopIcon /> : <PlayIcon />}
              {player.playing ? "עצרו" : "נגנו"}
            </button>
            <Levels name="כמה פעמים" labels={["פעם אחת", "שוב ושוב"]} at={laps} onPick={(k) => { player.stop(); setLaps(k); }} />
            <label className="ct-tempo">
              מהירות <input type="range" dir="ltr" min={60} max={240} step={2} value={set.bpm} onChange={(e) => change({ bpm: Number(e.target.value) })} /> <span>{set.bpm}</span>
            </label>
            <div className="wb-chips" role="group" aria-label="מה נשמע">
              {(["line", "band"] as const).map((k) => (
                <button key={k} className={"wb-chip" + (heard[k] ? " sel" : "")} aria-pressed={heard[k]} onClick={() => { player.stop(); setHeard({ ...heard, [k]: !heard[k] }); }}>
                  {k === "line" ? "הקו" : "ליווי"}
                </button>
              ))}
            </div>
          </div>
          <Legend />
          <div className="ln-score" aria-busy={busy}>
            {tab === 0 ? (
              <Passage voices={[{ staff: 0, notes: sheet.notes }]} keySig={key.vex} meter={[4, 4]} bars={sheet.bars} symbols={sheet.symbols} figures={look.figures} tones={[look.tones]} spaced levelBeams roomy
                highlight={player.index} activeCol={chosen === null ? null : look.noteOf.indexOf(chosen)} onTap={({ col }) => tap(col)} label={`קו מעל ${road?.name ?? "מהלך משלי"}, ${key.nameHe}`} />
            ) : (
              <Writer key={`${set.what}-${set.sharps}-${text}`} cells={cells} home={home} sheet={sheet} look={look} highlight={player.index} onCells={edit} />
            )}
          </div>
          {tab === 0 && (story ? (
            <div className="hz-chord ln-story">
              <div className="hz-chord-head">
                <span className="hz-chord-name" dir="ltr">{story.title}</span>
                <b>{story.kind}</b>
              </div>
              <p>{sentence(story.text)}</p>
              {roads && roads.ways.length > 0 && (
                <div className="so-colours">
                  <span className="wb-chips-label">דרכים אחרות להגיע אליו</span>
                  <div className="wb-chips compact">
                    {roads.ways.map((w) => (
                      <button key={w.way} className="wb-chip" onClick={() => take(w.notes, roads.from, chosen!)}>
                        {WAY_HE[w.way]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="hz-note hz-tip">{line.length ? "הקישו על צליל, ותראו מה הוא עושה ואילו עוד דרכים מובילות אליו." : "הדף ריק. עברו ל״לכתוב״, או בקשו קו."}</p>
          ))}
          <Share sum={sum} />
          <div className="hz-row so-files">
            <button className="wb-chip" disabled={!line.length} onClick={() => save(toMusicXml(lay(cells, places, bars.length, true), places, home, set.bpm), "application/vnd.recordare.musicxml+xml", "musicxml")}>
              הורדה כ־MusicXML
            </button>
            <button className="wb-chip" disabled={!line.length || !band} onClick={() => save(toMidi(cells, band!, home, set.bpm) as BlobPart, "audio/midi", "mid")}>
              הורדה כ־MIDI
            </button>
          </div>
        </section>
      )}

      <details className="hz-details">
        <summary>איך זה עובד</summary>
        <ul>
          <li>הסדנה בוחרת קודם צלילי אקורד לנחות עליהם, ורק אחר כך ממלאת את הדרך ביניהם: סולם, ארפג׳, חצי טון, הקפה, או האקורד הבא לפני הזמן.</li>
          <li>הקריאה לא יודעת איך הקו נכתב. היא בודקת כל צליל מול האקורד שלו, האקורד הבא והצליל שאחריו, וקוראת באותה דרך גם את הקו שלכם.</li>
          <li>המספרים של הסולנים מעוגלים, ומבוססים על מחקר שסימן כ־314 אלף צלילים בסולואים של 13 נגנים (Bunks ואחרים, Harmonic Tags).</li>
          <li>
            ב<a href="#/jazz/12">יחידה 12 בספר הג׳אז</a> מוסיפים חצי טון כדי שצלילי האקורד ייפלו על הפעמה. זה תרגול מצוין, אבל המחקר מראה שסולנים מפזרים אותם כמעט שווה בשווה. מה שמחזיק את הקו הוא היעד, ולא מקום קבוע בפעמה.
          </li>
          <li>
            להמשך: <a href="#/jazz/01">הטרצה והספטימה</a>, <a href="#/jazz/06">מודוס לכל אקורד</a> ו<a href="#/jazz/18">בלוז וריתם</a>.
          </li>
        </ul>
      </details>
    </div>
  );
}

/* ================= writing ================= */

const HOME_NOTE: SpelledPitch = { letter: 6, alter: 0, octave: 4 };
type WriterProps = { cells: Cell[]; home: Home; sheet: ReturnType<typeof lay>; look: ReturnType<typeof dress>; highlight: number | null; onCells: (c: Cell[]) => void };
function Writer({ cells, home, sheet, look, highlight, onCells }: WriterProps) {
  const [ask, setAsk] = useState<{ voice: number | null; col: number; stamp: number } | null>(null);
  const voices = useMemo<EditorVoice[]>(
    () => [{ name: "הקו", staff: 0, durs: sheet.notes.map((n) => n.dur), ties: sheet.notes.map((n) => !!n.tie), span: [26, 43], home: HOME_NOTE }],
    [sheet]
  );
  const starts = startsOf(cells);
  const set = (made: { cells: Cell[]; at: number } | null) => {
    if (!made) return;
    onCells(made.cells);
    // the columns were counted anew: stay on the same place in time
    const at = startsOf(made.cells)[made.at];
    const before = made.cells.slice(0, made.at).length;
    const moved = sheet.onsets.findIndex((t) => Math.abs(t - at) < 1e-4);
    if (moved < 0 || before !== made.at) setAsk({ voice: 0, col: before, stamp: Date.now() });
  };
  return (
    <PassageEditor
      flow
      roomy
      spaced
      voices={voices}
      notes={[sheet.notes.map((n) => n.p)]}
      locked={[sheet.begins.map((b) => !b)]}
      keySig={homeKey(home).vex}
      meter={[4, 4]}
      bars={sheet.bars}
      symbols={sheet.symbols}
      figures={look.figures}
      tones={[look.tones]}
      highlight={highlight}
      focusRequest={ask}
      onChange={(next, touched) => { const i = sheet.owner[touched.note]; onCells(cells.map((c, k) => (k === i ? { ...c, p: next[0][touched.note] } : c))); }}
      extra={(col) => {
        const i = sheet.owner[Math.min(col, sheet.owner.length - 1)] ?? 0;
        const three = isThird(cells[i].dur);
        const room = totalOf(cells) - starts[i];
        const canThree = three || !!turnThree(cells, i);
        return (
          <div className="hz-durs ln-durs" onMouseDown={(e) => e.preventDefault()}>
            <div className="pe-group" dir="ltr" role="group" aria-label="אורך הצליל">
              {DURS.map(([d, label]) => {
                const on = !three && Math.abs(cells[i].dur - d) < 1e-4;
                return (
                  <button key={d} className={"pe-key" + (on ? " on" : "")} aria-pressed={on} aria-label={label} title={label} disabled={d > room + 1e-6} onClick={() => set(setDur(cells, i, d))}>
                    <NoteIcon dur={d} />
                  </button>
                );
              })}
            </div>
            <button className={"pe-rn word" + (three ? " on" : "")} aria-pressed={three} disabled={!canThree} onClick={() => set(turnThree(cells, i))}>
              טריולה
            </button>
          </div>
        );
      }}
      label="הקו, לכתיבה"
    />
  );
}
