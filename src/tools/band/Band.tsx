import { useEffect, useMemo, useRef, useState } from "react";
import { PlayIcon, StopIcon } from "../../components/icons";
import { Levels, walk } from "../../counterpoint/Choice";
import { save, touch } from "../../progress";
import { showSymbol } from "../../twentieth/engine/symbols";
import { midiOf } from "../../workbook/pitch";
import { TOUR } from "../piano/drills";
import { Keys, Tone } from "../piano/Keys";
import { Bar, Home, carryChart, chartText, homeKey, readChart, round, sameHome } from "../solo/chart";
import { play as handsOf } from "../solo/hands";
import { Mine, Spot, fromLink, linkOf, readMine } from "../solo/mine";
import { nameIn } from "../solo/Practice";
import { GROUPS, ROADS, roadOf } from "../solo/roads";
import { ltr, storyOf } from "../solo/words";
import { FEELS, FeelId, HUSH_HE, Hush, feelOf } from "./groove";
import { Player, useBand } from "./useBand";

const STORE = "hl-band-tool";
const LINK = "link";
type Settings = { what: string; sharps: number; mode: Home["mode"]; feel: FeelId; tempo: Partial<Record<FeelId, number>>; hush: Hush; tour: boolean; on: Record<Player, boolean> };
const FIRST: Settings = { what: "blues", sharps: -2, mode: "major", feel: "swing", tempo: {}, hush: "none", tour: false, on: { bass: true, drums: true, piano: false } };
const PLAYERS: [Player, string][] = [["bass", "בס"], ["drums", "תופים"], ["piano", "פסנתר"]];
const HUSHES = Object.keys(HUSH_HE) as Hush[];

/** the progressions that were written in the other tool */
function written(): Mine[] {
  try {
    return readMine(JSON.parse(localStorage.getItem("hl-solo-tool") ?? "null")?.mine).filter((m) => m.text);
  } catch {
    return [];
  }
}
function restore(mine: Mine[], sent: Omit<Mine, "id"> | null): Settings {
  let s = FIRST;
  try {
    const x = { ...FIRST, ...(JSON.parse(localStorage.getItem(STORE) ?? "null") as Partial<Settings> | null) };
    const from = roadOf(x.what)?.home ?? mine.find((m) => m.id === x.what)?.home;
    if (from && from.mode === x.mode && TOUR.some((k) => k.sharps === x.sharps && k.mode === x.mode) && feelOf(x.feel) && x.hush in HUSH_HE && x.on && typeof x.tempo === "object") s = x;
  } catch {
    /* nothing was kept */
  }
  const feel = new URLSearchParams(window.location.hash.split("?")[1]).get("f");
  if (feel && feelOf(feel)) s = { ...s, feel: feel as FeelId };
  if (!sent) return s;
  // a progression that is already on the list is taken from it, with its name
  const known = [...ROADS, ...mine].find((r) => r.home.mode === sent.home.mode && chartText(carryChart(readChart(r.text, r.home).bars, r.home, sent.home)) === sent.text);
  return { ...s, what: known?.id ?? LINK, ...sent.home };
}

/** A bass player and a drummer who have all the time in the world. */
export function Band() {
  const [sent] = useState(() => fromLink(window.location.hash));
  const [mine] = useState(written);
  const [set, setSet] = useState(() => restore(mine, sent));
  const [at, setAt] = useState<Spot | null>(null);
  const [part, setPart] = useState<number | null>(null);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e6));
  useEffect(() => { if (set.what !== LINK) save(STORE, set); }, [set]);

  const base = set.what === LINK && sent ? sent : mine.find((m) => m.id === set.what) ?? roadOf(set.what) ?? ROADS[0];
  const home: Home = useMemo(() => ({ sharps: set.sharps, mode: set.mode }), [set.sharps, set.mode]);
  const source = useMemo(() => readChart(base.text, base.home).bars, [base.text, base.home.sharps, base.home.mode]);
  const tour = useMemo(() => round(home), [home]);
  const pages = useMemo(() => tour.map((k) => carryChart(source, base.home, k)), [tour, source, base.home.sharps, base.home.mode]);
  const lines = Math.ceil(source.length / 4);
  const cut = (bars: Bar[]) => (part === null ? bars : bars.slice(part * 4, part * 4 + 4));
  const keyAt = (n: number) => (set.tour ? n % 12 : 0);
  const feel = feelOf(set.feel)!;
  const bpm = set.tempo[set.feel] ?? feel.bpm;
  const band = useBand({ page: (n) => ({ bars: cut(pages[keyAt(n)]), home: tour[keyAt(n)] }), feel: set.feel, bpm, on: set.on, hush: set.hush, seed });
  const going = band.state === "on" || band.state === "loading";
  const now = band.now;

  const change = (p: Partial<Settings>) => setSet((s) => ({ ...s, ...p }));
  /** what cannot be changed while the band is playing */
  const anew = (p: Partial<Settings>) => { band.stop(); change(p); };
  const choose = (id: string) => {
    const r = id === LINK ? sent : roadOf(id) ?? mine.find((m) => m.id === id);
    if (!r) return;
    anew({ what: id, ...r.home });
    setAt(null);
    setPart(null);
  };
  const style = (id: FeelId) => {
    if (going && feelOf(id)!.meter !== feel.meter) band.stop();
    change({ feel: id });
  };
  const first = useRef(true);
  useEffect(() => { if (!first.current) band.rewrite(); first.current = false; }, [set.feel]);
  const start = () => { setAt(null); setSeed(Math.floor(Math.random() * 1e6)); band.start(); touch(); };
  useEffect(() => {
    // the space bar belongs to whoever has both hands on the piano
    const key = (e: KeyboardEvent) => {
      if (e.code !== "Space" || (e.target as HTMLElement).closest?.("input, select, textarea, button, a")) return;
      e.preventDefault();
      if (going) band.stop(); else start();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [going]);

  const lap = now ? keyAt(now.chorus) : 0;
  const bars = pages[lap];
  const keyNow = tour[lap];
  const hands = useMemo(() => handsOf(bars, keyNow, "ballad"), [bars, keyNow]);
  const bar = now && now.count === null ? now.bar + (part ?? 0) * 4 : null;
  const slotAt = (b: number, beat: number) => {
    const slots = bars[b];
    if (!slots) return 0;
    const three = feel.meter === 3;
    let t = 0;
    for (let k = 0; k < slots.length; k++) {
      t += three && slots.length === 2 ? [2, 1][k] : three ? 3 / slots.length : slots[k].beats;
      if (beat < t - 1e-6) return k;
    }
    return slots.length - 1;
  };
  const here: Spot | null = now?.silent ? null : bar !== null ? { bar, k: slotAt(bar, now!.beat) } : going ? null : at;
  const place = here && bars[here.bar]?.[here.k] ? bars.slice(0, here.bar).reduce((a, b) => a + b.length, 0) + here.k : null;
  const story = place === null ? null : storyOf(hands, place, keyNow);
  const tones: Record<number, Tone> = {};
  if (place !== null) hands.voiced[place].ps.forEach((p, i) => (tones[midiOf(p)] = ["3", "7"].includes(hands.voiced[place].names[i]) ? "lock" : "down"));

  // a long chart follows the music
  const chart = useRef<HTMLDivElement>(null);
  const line = bar === null ? null : Math.floor(bar / 4);
  useEffect(() => {
    if (line === null || now?.silent) return;
    const box = chart.current?.querySelector(`[data-line="${line}"]`)?.getBoundingClientRect();
    if (box && (box.top < 70 || box.bottom > window.innerHeight - 10)) window.scrollBy({ top: box.top - 120, behavior: "smooth" });
  }, [line]);

  const nextKey = set.tour ? tour[(lap + 1) % 12] : null;
  return (
    <div className="tool-wrap">
      <div className="workbook"><a className="wb-back" href="#/">→ לדף הבית</a></div>
      <div className="kicker">כלי · ליווי</div>
      <h1>בס ותופים</h1>
      <p className="lede">קצביה שמלווה אתכם כמה שתרצו. בוחרים מהלך, סגנון ומהירות. אפשר גם לבקש מהם להשתתק מדי פעם, ולראות אם חזרתם יחד.</p>

      <section className="hz-panel bd">
        <div className="hz-row">
          <select className="hz-select" value={set.what} onChange={(e) => choose(e.target.value)} aria-label="המהלך">
            {set.what === LINK && sent && <option value={LINK}>{sent.name}</option>}
            {mine.length > 0 && <optgroup label="המהלכים שלי">{mine.map((m) => <option key={m.id} value={m.id}>{m.name || "בלי שם"}</option>)}</optgroup>}
            {GROUPS.map((g) => <optgroup key={g.name} label={g.name}>{g.roads.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</optgroup>)}
          </select>
          <select className="hz-select" aria-label="הסולם" value={`${home.sharps}`} onChange={(e) => anew({ sharps: Number(e.target.value) })}>
            {TOUR.filter((k) => k.mode === home.mode).map((k) => <option key={k.sharps} value={`${k.sharps}`}>{homeKey(k).nameHe}</option>)}
          </select>
          <a className="hz-link" href={linkOf({ name: base.name, text: chartText(pages[0]), home })}>לפתוח בעורך המהלכים</a>
        </div>

        <div className="so-styles" role="radiogroup" aria-label="הסגנון" onKeyDown={walk}>
          {FEELS.map((f) => <button key={f.id} role="radio" aria-checked={f.id === set.feel} tabIndex={f.id === set.feel ? 0 : -1} className={"wb-chip" + (f.id === set.feel ? " sel" : "")} onClick={() => style(f.id)}>{f.name}</button>)}
        </div>
        <p className="so-say">{feel.say}</p>

        <div className={"bd-chart" + (now?.silent ? " hush" : "")} ref={chart}>
          <div className="so-chart" dir="ltr" role="group" aria-label="המהלך, תיבה אחרי תיבה">
            {bars.map((b, i) => (
              <div key={i} data-line={i % 4 ? undefined : i / 4} className={`so-bar n${b.length}${part !== null && Math.floor(i / 4) !== part ? " out" : ""}`}>
                {b.map((s, k) => (
                  <button key={k} style={{ flexGrow: s.beats }} className={"so-sym" + (here?.bar === i && here.k === k ? (going ? " now" : " at") : "")} aria-label={`תיבה ${i + 1}, ${showSymbol(s.sym)}`} disabled={going}
                    onClick={() => setAt(at?.bar === i && at.k === k ? null : { bar: i, k })}>
                    {showSymbol(s.sym)}
                  </button>
                ))}
              </div>
            ))}
          </div>
          {now?.silent && <p className="bd-hush" aria-live="polite">לבד</p>}
        </div>

        <div className="so-play bd-play">
          <button className={`play-btn${going ? " playing" : ""}`} onClick={() => (going ? band.stop() : start())}>{going ? <StopIcon /> : <PlayIcon />}{going ? "עצרו" : "לנגן"}</button>
          <span className="bd-beats" dir="ltr" aria-hidden>
            {Array.from({ length: feel.meter }, (_, i) => <i key={i} className={now && !now.silent && !now.ending && (now.count === null ? now.beat === i : now.count - 1 === i) ? (now.count === null ? "on" : "count") : ""} />)}
          </span>
          <label className="ct-tempo">מהירות <input type="range" dir="ltr" min={feel.range[0]} max={feel.range[1]} step={2} value={bpm} onChange={(e) => change({ tempo: { ...set.tempo, [set.feel]: Number(e.target.value) } })} /> <span>{bpm}</span></label>
          <div className="wb-chips" role="group" aria-label="מי מנגן">
            {PLAYERS.map(([id, he]) => <button key={id} className={"wb-chip" + (set.on[id] ? " sel" : "")} aria-pressed={set.on[id]} onClick={() => change({ on: { ...set.on, [id]: !set.on[id] } })}>{he}</button>)}
          </div>
          {going && <button className="play-btn ghost" disabled={band.last || !now || now.count !== null} onClick={band.finish}>{band.last ? "עד סוף הסיבוב" : "לסיים יחד"}</button>}
        </div>
        {band.state === "failed" && <p className="hz-note" role="status">הדגימות לא הגיעו. בדקו את החיבור, ונסו שוב.</p>}

        <div className="so-options">
          <div className="so-choice"><span className="wb-chips-label">תיבות של דממה</span><Levels name="תיבות של דממה" labels={HUSHES.map((h) => HUSH_HE[h])} at={HUSHES.indexOf(set.hush)} onPick={(i) => change({ hush: HUSHES[i] })} /></div>
          <div className="so-choice"><span className="wb-chips-label">כל סיבוב</span><Levels name="כל סיבוב" labels={["באותו סולם", "קוורטה למעלה"]} at={set.tour ? 1 : 0} onPick={(i) => anew({ tour: !!i })} /></div>
          {lines > 1 && (
            <div className="so-choice"><span className="wb-chips-label">מה מנגנים</span>
              <Levels name="מה מנגנים" labels={["הכול", ...Array.from({ length: lines }, (_, i) => ltr(`${i * 4 + 1}–${Math.min(source.length, i * 4 + 4)}`))]} at={part === null ? 0 : part + 1} onPick={(i) => { band.stop(); setAt(null); setPart(i ? i - 1 : null); }} />
            </div>
          )}
        </div>
        {set.hush !== "none" && <p className="hz-note">בתיבות האלה גם הסימון נעלם. המשיכו לנגן, והיו על האחת כשהם חוזרים.</p>}

        <div className="bd-now">
          <div className="bd-key">
            <b>{homeKey(keyNow).nameHe}</b>
            {nextKey && !sameHome(nextKey, keyNow) && <span>אחר כך {homeKey(nextKey).nameHe}</span>}
          </div>
          {story ? (
            <>
              <p><b dir="ltr">{story.title}</b> {`לאלתר מעליו: ${story.scale}. `}<bdi>{story.notes}</bdi></p>
              <Keys from={46} to={74} tones={tones} label="האקורד על הקלידים, בלי השורש" names={nameIn(keyNow, hands.voiced[place!].ps)} />
            </>
          ) : (
            <p className="hz-note">{going ? "" : "הקישו על אקורד כדי לראות פריסה בלי שורש, ומה לאלתר מעליו. הרווח במקלדת מתחיל ועוצר."}</p>
          )}
        </div>
      </section>
    </div>
  );
}
