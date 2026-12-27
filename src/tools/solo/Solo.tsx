import { PlayIcon, StopIcon } from "../../components/icons";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Passage } from "../../components/Passage";
import { usePlayer } from "../../components/ui";
import { Levels, Tabs, walk } from "../../counterpoint/Choice";
import { playNote } from "../../engine/audio";
import { shownSymbols } from "../../twentieth/engine/changes";
import { readMusic, vexSig } from "../../twentieth/engine/music";
import { showSymbol } from "../../twentieth/engine/symbols";
import { midiOf } from "../../workbook/pitch";
import { saveMusicXml } from "../harmonizer/musicxml";
import { TOUR } from "../piano/drills";
import { Keys, Tone } from "../piano/Keys";
import { Wheel, keyId } from "../piano/Wheel";
import { ChartView, Editor } from "./Chart";
import { Bar, Home, carryChart, chartText, coloursOf, homeKey, readChart, round, sameHome } from "./chart";
import { Start, StyleId } from "./hands";
import { Mine, Spot, change, fromLink, linkOf, moved, newId, readMine, withBars } from "./mine";
import { Page, RIGHT_HE, Right, STYLES, heardAt, pageOf, soundOf, styleOf, unpack } from "./page";
import { Practice, nameIn } from "./Practice";
import { GROUPS, ROADS, roadOf } from "./roads";
import { storyOf, tellCell } from "./words";

const STORE = "hl-solo-tool";
type Settings = { what: string; sharps: number; mode: Home["mode"]; style: StyleId; variants: Partial<Record<StyleId, number>>; tempo: Partial<Record<StyleId, number>>; right: Right; start: Start; seed: number; level: number };
type Kept = { set: Settings; mine: Mine[]; done: Record<string, string[]> };

const FIRST: Settings = { what: "251", sharps: 0, mode: "major", style: "ballad", variants: {}, tempo: {}, right: "line", start: "near", seed: 1, level: 0 };
const STARTS: Start[] = ["near", "third", "seventh"];

function restore(): Kept {
  let kept: Kept = { set: FIRST, mine: [], done: {} };
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (s?.set) {
      const mine = readMine(s.mine);
      const x: Settings = { ...FIRST, ...s.set };
      const home = roadOf(x.what)?.home ?? mine.find((m) => m.id === x.what)?.home;
      const fine = home && TOUR.some((k) => k.sharps === x.sharps && k.mode === x.mode) && home.mode === x.mode && styleOf(x.style) && x.right in RIGHT_HE && STARTS.includes(x.start);
      const plain = (o: unknown) => (o && typeof o === "object" ? o : {}) as Record<string, never>;
      kept = { set: fine ? { ...x, variants: plain(x.variants), tempo: plain(x.tempo), seed: Number(x.seed) || 1, level: x.level ? 1 : 0 } : FIRST, mine, done: plain(s.done) };
    }
  } catch {
    /* saved by an older version, or no storage at all */
  }
  return take(kept, window.location.hash);
}
/** A progression that came in a link joins the others, once. */
function take(kept: Kept, hash: string): Kept {
  const sent = fromLink(hash);
  if (!sent) return kept;
  const road = ROADS.find((r) => sameHome(r.home, sent.home) && chartText(readChart(r.text, r.home).bars) === sent.text);
  const known = kept.mine.find((m) => m.text === sent.text && sameHome(m.home, sent.home));
  const what = road?.id ?? known?.id ?? newId(kept.mine);
  return { ...kept, mine: road || known ? kept.mine : [...kept.mine, { ...sent, id: what }], set: { ...kept.set, what, ...sent.home, right: road?.tune ? "tune" : "line" } };
}

export function Solo() {
  const [start] = useState(restore);
  const [set, setSet] = useState(start.set);
  const [mine, setMine] = useState(start.mine);
  const [done, setDone] = useState(start.done);
  const [past, setPast] = useState<{ id: string; was: Mine[] }>({ id: "", was: [] });
  const [at, setAt] = useState<Spot | null>(null);
  const [now, setNow] = useState<Spot | null>(null);
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const stage = useRef<HTMLElement>(null);
  const [run, setRun] = useState(0);
  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ set, mine, done }));
    } catch {
      /* private mode: nothing is kept */
    }
  }, [set, mine, done]);
  // the address goes back to being short once the progression is here
  useEffect(() => {
    const clean = () => window.location.hash.includes("?") && history.replaceState(null, "", "#/tool/solo");
    const on = () => {
      if (!fromLink(window.location.hash)) return;
      const k = take({ set, mine, done }, window.location.hash);
      setSet(k.set);
      setMine(k.mine);
      setAt(null);
      clean();
    };
    clean();
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, [set, mine, done]);

  const own = mine.find((m) => m.id === set.what);
  const road = roadOf(set.what);
  const base = own ?? road ?? ROADS[0];
  const home: Home = useMemo(() => ({ sharps: set.sharps, mode: set.mode }), [set.sharps, set.mode]);
  const written = useMemo(() => readChart(base.text, base.home).bars, [base.text, base.home.sharps, base.home.mode]);
  const bars = useMemo(() => carryChart(written, base.home, home), [written, base.home.sharps, base.home.mode, home]);
  const tune = road?.tune ? { text: road.tune, home: road.home } : undefined;
  const change1 = (p: Partial<Settings>) => setSet((s) => ({ ...s, ...p }));

  const choose = (id: string) => {
    const x = roadOf(id) ?? mine.find((m) => m.id === id);
    if (!x) return;
    change1({ what: id, ...x.home, right: roadOf(id)?.tune ? "tune" : set.right === "tune" ? "line" : set.right });
    setAt(null);
    setSent(null);
    if (!mine.some((m) => m.id === id)) setOpen(false);
    setRun((r) => r + 1);
  };
  const put = (m: Mine, remember = true) => {
    if (own && remember) setPast((p) => ({ id: m.id, was: [...(p.id === m.id ? p.was : []), own].slice(-60) }));
    setMine((all) => (all.some((x) => x.id === m.id) ? all.map((x) => (x.id === m.id ? m : x)) : [...all, m]));
    change1({ what: m.id, ...m.home, ...(set.right === "tune" && { right: "line" as const }) });
    setSent(null);
    setRun((r) => r + 1);
  };
  const create = (from: Bar[] | null) => {
    const id = newId(mine);
    const n = mine.length + 1;
    put({ id, name: from ? `${base.name}, הגרסה שלי` : `מהלך ${n}`, text: from ? chartText(from) : "", home: from ? home : { sharps: 0, mode: "major" }, auto: !from });
    setAt(null);
    setOpen(true);
  };
  const edit = (next: Bar[], keep?: Home) => {
    if (!own) return;
    const here = moved(own, home);
    put(keep ? { ...here, text: chartText(next), home: keep } : withBars(here, next));
  };
  const undo = own && past.id === own.id && past.was.length ? () => {
    const was = past.was[past.was.length - 1];
    setPast({ id: own.id, was: past.was.slice(0, -1) });
    setAt(null);
    put(was, false);
  } : null;
  const recolour = (sym: string) => {
    if (!at) return;
    const next = change(bars, at, sym);
    if (own) edit(next);
    else {
      create(next);
      setAt(at);
    }
    say(sym);
  };
  const say = (sym: string) => {
    const p = pageOf({ bars: [[{ sym, beats: 4 }]], home, style: "ballad", variant: 0, start: "near", right: "none", seed: 0 });
    void playNote(midiOf(p.hands.low[0]), 1.6, 0.66);
    void playNote(p.hands.voiced[0].ps.map(midiOf), 1.6, 0.8);
  };
  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}${linkOf({ name: base.name, text: chartText(bars), home })}`;
    try {
      await navigator.clipboard.writeText(url);
      setSent("");
    } catch {
      setSent(url);
    }
  };
  const follow = useMemo(() => round(home)[1], [home]);
  const at2 = at && bars[at.bar]?.[at.k] ? at : null;

  return (
    <div className="tool-wrap">
      <div className="workbook">
        <a className="wb-back" href="#/">
          → לדף הבית
        </a>
      </div>
      <div className="kicker">כלי · פסנתר ג׳אז בלי להקה</div>
      <h1>לבד ליד הפסנתר</h1>
      <p className="lede">כשאין בס ואין גיטרה, יד שמאל היא גם זה וגם זה. בוחרים מהלך, או כותבים אחד, והכלי כותב לו יד שמאל בשבעה סגנונות ובכל הסולמות.</p>

      <section className="hz-panel so-panel">
        <div className="so-top">
          <Wheel at={home} done={done[set.what] ?? []} can={(m) => m === base.home.mode} onPick={(k) => { change1(k); setRun((r) => r + 1); }} />
          <div className="pn-choice">
            <select className="hz-select so-what" value={set.what} onChange={(e) => choose(e.target.value)} aria-label="המהלך">
              {mine.length > 0 && (
                <optgroup label="המהלכים שלי">
                  {mine.map((m) => <option key={m.id} value={m.id}>{m.name || "בלי שם"}</option>)}
                </optgroup>
              )}
              {GROUPS.map((g) => (
                <optgroup key={g.name} label={g.name}>
                  {g.roads.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </optgroup>
              ))}
            </select>
            <p className="pn-say">{road ? `${road.say}${road.credit ? ` ${road.credit}.` : ""}` : bars.length ? `${homeKey(home).nameHe}, ${bars.length === 1 ? "תיבה אחת" : `${bars.length} תיבות`}. המהלך נשמר בדפדפן הזה.` : "עוד אין כאן אקורדים. כתבו כמה, או התחילו מאחת ההצעות."}</p>
            <div className="wb-chips">
              <button className="wb-chip so-new" onClick={() => create(null)}>+ מהלך משלי</button>
              {own ? <button className={"wb-chip" + (open ? " sel" : "")} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "סיימתי לערוך" : "עריכה"}</button> : <button className="wb-chip" onClick={() => create(bars)}>לשנות את זה</button>}
              {bars.length > 0 && <button className="wb-chip" onClick={() => void share()}>העתקת קישור</button>}
              {bars.length > 0 && <a className="wb-chip" href={linkOf({ name: base.name, text: chartText(bars), home }).replace("/solo?", "/band?")}>לנגן עם בס ותופים</a>}
            </div>
            {sent !== null && <p className="hz-note so-sent" role="status">{sent ? <input readOnly dir="ltr" aria-label="הקישור" value={sent} onFocus={(e) => e.target.select()} /> : "הקישור הועתק. מי שיפתח אותו יקבל את המהלך הזה."}</p>}
          </div>
        </div>
        {bars.length > 0 && <ChartView bars={bars} at={at2} now={now} onPick={(s) => { setAt(at2 && at2.bar === s.bar && at2.k === s.k ? null : s); say(bars[s.bar][s.k].sym); }} />}
        {own && open && (
          <Editor key={own.id} mine={sameHome(own.home, home) ? own : moved(own, home)} bars={bars} home={home} at={at2} onAt={setAt} onBars={edit}
            onMine={(p) => put("name" in p ? { ...moved(own, home), ...p } : p.auto ? withBars({ ...moved(own, home), auto: true }, bars) : { ...moved(own, home), ...p }, !("name" in p))}
            onUndo={undo} onSay={say}
            onDelete={() => { setMine((all) => all.filter((m) => m.id !== own.id)); choose("251"); }} />
        )}
      </section>

      {bars.length > 0 && (
        <section className="hz-stage so-stage" ref={stage}>
          <Tabs labels={["יד שמאל כתובה", "לנגן בעצמי"]} at={tab} onPick={(t) => { setTab(t); setNow(null); if (t) requestAnimationFrame(() => stage.current?.scrollIntoView({ behavior: "smooth", block: "start" })); }} />
          {tab === 0 ? (
            <Listen bars={bars} home={home} name={base.name} set={set} tune={tune} at={at2} onAt={setAt} onNow={setNow} onSet={change1} onColour={recolour} />
          ) : (
            <Practice key={`${run}-${set.level}-${set.start}`} bars={bars} home={home} name={base.name} start={set.start} level={set.level} onLevel={(level) => change1({ level })}
              onDone={(clean) => clean && setDone((d) => ({ ...d, [set.what]: [...new Set([...(d[set.what] ?? []), keyId(home)])] }))}
              nextName={homeKey(follow).nameHe} onNext={() => { change1(follow); setRun((r) => r + 1); }} onAgain={() => setRun((r) => r + 1)}
              onPlace={(i) => setNow(i === null ? null : spotOf(bars, i))} />
          )}
        </section>
      )}
    </div>
  );
}

const spotOf = (bars: Bar[], place: number): Spot | null => {
  let i = place;
  for (let bar = 0; bar < bars.length; bar++) {
    if (i < bars[bar].length) return { bar, k: i };
    i -= bars[bar].length;
  }
  return null;
};
const placeOf = (bars: Bar[], s: Spot) => bars.slice(0, s.bar).reduce((a, b) => a + b.length, 0) + s.k;

/* ================= the written hand, and its sound ================= */

/** Bars that are sent to the piano at once; what is longer goes on after a new count. */
const BREATH = 72;
const LAPS = ["פעם אחת", "שוב ושוב", "בכל הסולמות"];

function Listen({ bars, home, name, set, tune, at, onAt, onNow, onSet, onColour }: {
  bars: Bar[]; home: Home; name: string; set: Settings; tune?: { text: string; home: Home }; at: Spot | null; onAt: (s: Spot | null) => void; onNow: (s: Spot | null) => void; onSet: (p: Partial<Settings>) => void; onColour: (sym: string) => void;
}) {
  const player = usePlayer();
  const style = styleOf(set.style)!;
  const variant = Math.min(set.variants[set.style] ?? 0, (style.variants?.length ?? 1) - 1);
  const bpm = set.tempo[set.style] ?? style.bpm;
  const [laps, setLaps] = useState(0);
  const [left, setLeft] = useState(true);
  const [right, setRight] = useState(true);
  const [touched, setTouched] = useState<number | null>(null);
  /** keys that are being played now, one to a page */
  const [road, setRoad] = useState<Home[]>([]);
  const going = useRef<{ from: number } | null>(null);
  const want: Right = set.right === "tune" && !tune ? "line" : set.right;
  const make = useCallback((h: Home): Page => pageOf({ bars: sameHome(h, home) ? bars : carryChart(bars, home, h), home: h, style: set.style, variant, start: set.start, right: want, seed: set.seed, tune }), [bars, home, set.style, variant, set.start, want, set.seed, tune]);

  const mark = player.index === null ? null : unpack(player.index);
  const shown = (mark && road[mark.page]) || home;
  const page = useMemo(() => make(shown), [make, shown.sharps, shown.mode]);
  const r = readMusic(page.music);
  const symbols = useMemo(() => shownSymbols(page.music), [page]);
  // from a low bass up to a chord under middle C: the beams stand over the hand, where there is room
  const beamed = set.style === "twelve" || set.style === "bounce";
  const voices = useMemo(() => (beamed ? r.voices.map((v) => (v.staff === 1 ? { ...v, stem: 1 as const } : v)) : r.voices), [page]);
  const col = mark?.col ?? null;

  const halt = () => {
    going.current = null;
    player.stop();
  };
  const begin = (from: number) => {
    const most = Math.max(1, Math.min(12, Math.floor(BREATH / bars.length)));
    const tour = round(home);
    const keys = laps === 0 ? [home] : laps === 1 ? Array.from({ length: most }, () => home) : tour.slice(from, from + most);
    going.current = laps === 0 ? null : { from: laps === 1 ? 0 : (from + keys.length) % 12 };
    setRoad(keys);
    // the same page is written once
    const made = new Map<string, Page>();
    const pages = keys.map((k) => { const id = keyId(k); if (!made.has(id)) made.set(id, make(k)); return made.get(id)!; });
    void player.play(soundOf(pages, style, { left, right: right && want !== "none" }), bpm);
  };
  // a long road goes on by itself; twelve keys end where they began
  const was = useRef(false);
  useEffect(() => {
    const ended = was.current && !player.playing;
    was.current = player.playing;
    const next = going.current;
    if (!ended || !next) return;
    if (laps === 2 && next.from === 0) going.current = null;
    else begin(next.from);
  }, [player.playing]);
  useEffect(() => halt, [make, left, right, bpm, laps]);

  const place = col === null ? null : page.placeAt[col];
  useEffect(() => onNow(place === null ? null : spotOf(bars, place)), [place, bars]);
  // a new line of the score comes into view when the music reaches it
  const line = useRef<number | null>(null);
  useEffect(() => {
    if (col === null) return void (line.current = null);
    const box = document.querySelector(`.so-score rect[data-col="${col}"]`)?.getBoundingClientRect();
    if (!box) return;
    const top = Math.round(box.top + window.scrollY);
    if (line.current !== null && Math.abs(line.current - top) > 20 && (box.top < 60 || box.bottom > window.innerHeight - 20)) window.scrollBy({ top: box.top - 90, behavior: "smooth" });
    line.current = top;
  }, [col]);

  const picked = at ? placeOf(bars, at) : null;
  const story = picked !== null && picked < page.hands.places.length ? storyOf(page.hands, picked, shown) : null;
  const cell = touched !== null && picked !== null && page.placeAt[touched] === picked ? tellCell(page.hands, page.cellAt[touched]) : null;
  useEffect(() => setTouched(null), [page]);
  const activeCol = picked === null ? null : touched !== null && page.placeAt[touched] === picked ? touched : page.placeAt.indexOf(picked);

  const tones: Record<number, Tone> = {};
  if (col !== null) page.hands.cells[page.cellAt[col]]?.ps.forEach((p) => (tones[midiOf(p)] = page.hands.cells[page.cellAt[col]].what === "chord" ? "down" : "lock"));
  else if (picked !== null && page.hands.voiced[picked]) {
    page.hands.voiced[picked].ps.forEach((p) => (tones[midiOf(p)] = "down"));
    tones[midiOf(page.hands.low[picked])] = "lock";
  }
  const tap = (c: number) => {
    setTouched(c);
    onAt(spotOf(bars, page.placeAt[c]));
    const x = page.hands.cells[page.cellAt[c]];
    if (x.ps.length) void playNote(x.ps.map(midiOf), 1.4, 0.75);
  };
  const rights = (["line", "guides", "none"] as Right[]).concat(tune ? ["tune"] : []).sort((a, b) => (a === "tune" ? -1 : b === "tune" ? 1 : 0));
  return (
    <>
      <div className="so-styles" role="radiogroup" aria-label="הסגנון של יד שמאל" onKeyDown={walk}>
        {STYLES.map((s) => (
          <button key={s.id} role="radio" aria-checked={s.id === set.style} tabIndex={s.id === set.style ? 0 : -1} className={"wb-chip" + (s.id === set.style ? " sel" : "")} onClick={() => onSet({ style: s.id })}>
            <bdi>{s.name}</bdi>
          </button>
        ))}
      </div>
      <p className="so-say">{style.say} <span>{style.why}</span></p>
      <div className="so-options">
        {style.variants && <Choice label="דפוס"><Levels name="דפוס" labels={style.variants} at={variant} onPick={(v) => onSet({ variants: { ...set.variants, [set.style]: v } })} /></Choice>}
        <Choice label="יד ימין">
          <Levels name="יד ימין" labels={rights.map((x) => RIGHT_HE[x])} at={rights.indexOf(want)} onPick={(k) => onSet({ right: rights[k] })} />
          {want === "line" && <button className="hz-link" onClick={() => onSet({ seed: set.seed + 1 })}>שורה אחרת</button>}
        </Choice>
        {!["walking", "harp"].includes(set.style) && <Choice label="האקורד הראשון"><Levels name="האקורד הראשון" labels={["הכי נוח", "3 למטה", "7 למטה"]} at={STARTS.indexOf(set.start)} onPick={(k) => onSet({ start: STARTS[k] })} /></Choice>}
      </div>
      <div className="pn-head so-head">
        <h2>{name}</h2>
        <span className="hz-sub" aria-live="polite">{homeKey(shown).nameHe}</span>
      </div>
      <div className="so-score">
        <Passage voices={voices} roomy={beamed} levelBeams keySig={vexSig(page.music)} meter={[4, 4]} bars={r.bars} symbols={symbols} tones={r.tones} highlight={col} activeCol={activeCol} onTap={({ col }) => tap(col)} label={`${name}, ${homeKey(shown).nameHe}, ${style.name}`} />
      </div>
      <div className="so-play">
        <button className={`play-btn${player.playing ? " playing" : ""}`} onClick={() => (player.playing ? halt() : begin(0))}>
          {player.playing ? <StopIcon /> : <PlayIcon />}
          {player.playing ? "עצרו" : "לנגן"}
        </button>
        <Levels name="כמה פעמים" labels={LAPS} at={laps} onPick={setLaps} />
        <label className="ct-tempo">
          מהירות <input type="range" dir="ltr" min={40} max={220} step={2} value={bpm} onChange={(e) => onSet({ tempo: { ...set.tempo, [set.style]: Number(e.target.value) } })} /> <span>{bpm}</span>
        </label>
        <div className="wb-chips" role="group" aria-label="מה נשמע">
          <button className={"wb-chip" + (left ? " sel" : "")} aria-pressed={left} onClick={() => setLeft(!left)}>יד שמאל</button>
          {want !== "none" && <button className={"wb-chip" + (right ? " sel" : "")} aria-pressed={right} onClick={() => setRight(!right)}>יד ימין</button>}
        </div>
      </div>
      <div className="so-keys"><p className="hz-note">הקלידים של יד שמאל</p><Keys from={28} to={71} tones={tones} label="יד שמאל על הקלידים" names={nameIn(shown, page.hands.voiced[place ?? picked ?? 0]?.ps)} /></div>
      {story && picked !== null ? (
        <div className="hz-chord so-story">
          <div className="hz-chord-head">
            <span className="hz-chord-name" dir="ltr">{story.title}</span>
            <b>{story.kind}</b>
          </div>
          {cell && <p className="so-cell">{cell}</p>}
          <p>{story.hold} {story.move}</p>
          <p>{`לאלתר מעליו: ${story.scale}. `}<bdi>{story.notes}</bdi></p>
          <div className="so-colours">
            <span className="wb-chips-label">אותו תפקיד, צבע אחר</span>
            <div className="wb-chips compact" dir="ltr">
              {coloursOf(bars[at!.bar][at!.k].sym).map((c) => <button key={c} className="wb-chip" onClick={() => onColour(c)}>{showSymbol(c)}</button>)}
            </div>
          </div>
        </div>
      ) : (
        <p className="hz-note hz-tip">הקישו על אקורד או על צליל בבס, ותראו מה הוא עושה שם ולמה.</p>
      )}
      <div className="hz-row so-files">
        {set.style !== "twelve" && (
          <button className="wb-chip" onClick={() => saveMusicXml({ key: homeKey(home), meter: [4, 4], page: { voices: r.voices, bars: r.bars ?? bars.map(() => 4), onsets: r.onsets, colOf: heardAt(page) }, labels: [], symbols: page.hands.places.map((p) => p.sym), ends: new Set(), title: name, part: "Piano" }, `solo-${set.style}`)} disabled={player.playing}>
            הורדה כ־MusicXML
          </button>
        )}
      </div>
    </>
  );
}

const Choice = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="so-choice">
    <span className="wb-chips-label">{label}</span>
    {children}
  </div>
);
