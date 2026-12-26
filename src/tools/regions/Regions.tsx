import { useEffect, useMemo, useRef, useState } from "react";
import { PVoice, Passage } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { playNote } from "../../engine/audio";
import { NumeralText, Rich } from "../../workbook/Rich";
import { Key, Mode, keyOf, nameHeOf } from "../../workbook/pitch";
import { TOUR } from "../piano/drills";
import { read, spell } from "../piano/engine";
import { FEELS, Feel, PACE, perform } from "../piano/play";
import { MapView, Mark } from "./MapView";
import { Region, regionsOf } from "./map";
import { Journey, Stop, travel, waysBetween } from "./ways";
import { KIND_HE, RINGS, RING_SAY, plainer, tellPair, tellWay, workAt } from "./words";

const STORE = "hl-regions-tool";
const MOST = 4;

type Leg = { id: string; way: number };
type Kept = { sharps: number; mode: Mode; route: Leg[]; back: number };

/** A first look: a way that Schubert liked, down a third and home again. */
const FIRST: Kept = { sharps: 0, mode: "major", route: [{ id: "8M", way: 0 }], back: 0 };

function restore(): Kept {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null") as Kept | null;
    if (s && TOUR.some((k) => k.sharps === s.sharps && k.mode === s.mode) && Array.isArray(s.route)) {
      const ids = regionsOf(keyOf(s.sharps, s.mode)).filter((r) => r.ring).map((r) => r.id);
      return { ...s, route: s.route.filter((l) => ids.includes(l.id)).slice(0, MOST).map((l) => ({ id: l.id, way: Number(l.way) || 0 })), back: Number(s.back) || 0 };
    }
  } catch {
    /* saved by an older version, or no storage at all */
  }
  return FIRST;
}

export function Regions() {
  const [set, setSet] = useState(restore);
  const [mode, setMode] = useState(0);
  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify(set));
    } catch {
      /* private mode: nothing is kept */
    }
  }, [set]);
  const home = useMemo(() => keyOf(set.sharps, set.mode), [set.sharps, set.mode]);
  const regions = useMemo(() => regionsOf(home), [home]);
  return (
    <div className="tool-wrap">
      <div className="workbook">
        <a className="wb-back" href="#/">
          ← חזרה למפת הלמידה
        </a>
      </div>
      <div className="kicker">כלי · כל הסולמות מסביב לבית אחד</div>
      <h1>מפת האזורים</h1>
      <p className="lede">רעיון של ארנולד שנברג: ביצירה יש בית אחד, וכל סולם אחר הוא אזור שלו. בוחרים לאן לצאת, והמפה מלחינה את הדרך.</p>
      <section className="hz-panel rg-panel">
        <div className="hz-row">
          <Levels name="מה עושים" labels={["יוצאים לדרך", "איפה אנחנו?"]} at={mode} onPick={setMode} />
          <select className="hz-select rg-home" value={`${set.sharps}${set.mode}`} aria-label="הבית"
            onChange={(e) => {
              const k = TOUR.find((x) => `${x.sharps}${x.mode}` === e.target.value)!;
              // the same way from another home; a home of the other mode has another map
              setSet((s) => ({ ...s, ...k, route: k.mode === s.mode ? s.route : [], back: 0 }));
            }}>
            {TOUR.map((k) => (
              <option key={`${k.sharps}${k.mode}`} value={`${k.sharps}${k.mode}`}>{`הבית: ${keyOf(k.sharps, k.mode).nameHe}`}</option>
            ))}
          </select>
        </div>
        {mode === 0 ? <Travel home={home} regions={regions} set={set} onSet={(p) => setSet((s) => ({ ...s, ...p }))} /> : <Guess key={`${set.sharps}${set.mode}`} home={home} regions={regions} />}
      </section>
    </div>
  );
}

/* ================= composing a way ================= */

function Travel({ home, regions, set, onSet }: { home: Key; regions: Region[]; set: Kept; onSet: (p: Partial<Kept>) => void }) {
  const player = usePlayer();
  const [feel, setFeel] = useState<Feel>("block");
  const [leg, setLeg] = useState(0);
  const find = (id: string) => regions.find((r) => r.id === id)!;
  const start = regions.find((r) => r.ring === 0)!;
  const route = useMemo(() => [start, ...set.route.map((l) => find(l.id)), ...(set.route.length ? [start] : [])], [start, set.route, regions]);
  const stops: Stop[] = useMemo(() => route.map((r, i) => ({ key: r.key, way: i === 0 ? 0 : i > set.route.length ? set.back : set.route[i - 1].way })), [route, set]);
  const journey = useMemo(() => travel(stops), [stops]);
  const at = Math.min(leg, Math.max(0, route.length - 2));
  const [a, b] = [route[at], route[at + 1]];
  const ways = b ? waysBetween(a.key, b.key) : [];
  const chosen = b ? Math.min(stops[at + 1].way ?? 0, ways.length - 1) : 0;
  const far = b ? (b.ring ? b : a) : null;

  const pick = (r: Region) => {
    player.stop();
    if (!r.ring) {
      void playNote(tonicOf(r.key), 1.2);
      return;
    }
    const last = set.route[set.route.length - 1];
    if (last?.id === r.id) {
      onSet({ route: set.route.slice(0, -1), back: 0 });
      setLeg(Math.max(0, set.route.length - 2));
    } else if (set.route.length < MOST) {
      onSet({ route: [...set.route, { id: r.id, way: 0 }], back: 0 });
      setLeg(set.route.length);
      void playNote(tonicOf(r.key), 1.2);
    }
  };
  const choose = (k: number) => {
    player.stop();
    onSet(at < set.route.length ? { route: set.route.map((l, i) => (i === at ? { ...l, way: k } : l)) } : { back: k });
  };

  const index = player.index;
  const marks: Record<string, Mark> = {};
  if (journey && index !== null) {
    const here = route[journey.at[index]];
    marks[here.id] = "lit";
    if (journey.steps[index].label.includes("=")) marks[route[journey.at[index] - 1].id] = "lit";
  }
  return (
    <>
      <MapView regions={regions} route={route} marks={marks} onPick={pick} label={`האזורים סביב ${home.nameHe}`} />
      <div className="rg-legend" aria-hidden>
        <span><i className="major" />מז'ור</span>
        <span><i className="minor" />מינור</span>
        {[1, 2, 3].map((k) => (
          <span key={k}><i className={`major ring${k}`} />{RINGS[k]}</span>
        ))}
      </div>
      {!b || !journey ? (
        <p className="rg-empty">הקישו על אזור במפה, והדרך אליו ובחזרה תיכתב כאן.</p>
      ) : (
        <>
          <div className="rg-legs" role="group" aria-label="המעברים בדרך">
            {route.slice(1).map((r, i) => (
              <button key={i} className={"wb-chip" + (i === at ? " sel" : "")} aria-pressed={i === at} onClick={() => setLeg(i)}>
                {`${nameHeOf(route[i].key.tonic)}${route[i].mode === "minor" ? " מינור" : ""} ← ${nameHeOf(r.key.tonic)}${r.mode === "minor" ? " מינור" : ""}`}
              </button>
            ))}
            <button className="hz-link" onClick={() => { player.stop(); onSet({ route: [], back: 0 }); }}>לנקות</button>
          </div>
          <div className="rg-leg">
            <p>
              <b>{`${a.key.nameHe} אל ${b.key.nameHe}.`}</b> {tellPair(a.key, b.key)} {far && a.ring === 0 ? RING_SAY[far.ring] : ""}
              {a.ring === 0 && workAt(home, b) && <span className="rg-work">{workAt(home, b)}</span>}
            </p>
            <div className="rg-ways" role="radiogroup" aria-label="הדלת">
              {ways.map((w, k) => (
                <button key={w.text} role="radio" aria-checked={k === chosen} className={"rg-way" + (k === chosen ? " on" : "")} onClick={() => choose(k)}>
                  <NumeralText n={`${w.out}=${w.into}`} />
                  <small>{KIND_HE[w.kind]}</small>
                </button>
              ))}
            </div>
            <p className="rg-say"><Rich text={tellWay(ways[chosen], a.key, b.key)} /></p>
          </div>
          <Written journey={journey} index={index} onTap={(c) => !player.playing && void playNote([journey.hands[c].b, ...new Set(journey.hands[c].r)], 1.4, 0.9)} leg={at} />
          <div className="pn-listen">
            <PlayButton label="כל הדרך" events={perform(journey.hands, feel, loudOf(journey))} bpm={PACE[feel]} player={player} />
            <Levels name="איך לנגן" labels={FEELS.map((f) => f.name)} at={FEELS.findIndex((f) => f.id === feel)} onPick={(i) => { player.stop(); setFeel(FEELS[i].id); }} />
          </div>
        </>
      )}
    </>
  );
}

const tonicOf = (k: Key): number[] => {
  const pc = (((k.mode === "major" ? 0 : 9) + k.sharps * 7) % 12 + 12) % 12;
  const b = 48 + (pc > 7 ? pc - 12 : pc);
  return [b, b + 12, b + (k.mode === "major" ? 16 : 15), b + 19];
};
const loudOf = (j: Journey) => j.steps.map((s) => (s.label.includes("=") ? 1 : s.spec.resolvePc !== null || s.spec.kind === "cad64" ? 0.8 : s.spec.degree === 1 ? 0 : 0.5));

/** The way in notes, with the name of every region over its chords. */
function Written({ journey, index, onTap, leg }: { journey: Journey; index: number | null; onTap: (col: number) => void; leg?: number }) {
  const { steps, hands, at, keys } = journey;
  const last = steps.length - 1;
  // a door with two spellings is written the way that is easier to read
  const specs = steps.map((s, i) => (s.label.includes("=") ? plainer(s.spec, read(s.label.split("=")[1], [keys[at[i]]])[0].spec) : s.spec));
  const voices: PVoice[] = [
    { staff: 0, notes: hands.map((h, i) => { const ps = [...new Set(h.r)].map((m) => spell(m, specs[i])); return { p: ps[ps.length - 1], more: ps.slice(0, -1), dur: i === last ? 4 : 1 }; }) },
    { staff: 1, notes: hands.map((h, i) => ({ p: spell(h.b, specs[i]), dur: i === last ? 4 : 1 })) },
  ];
  const brackets = keys.flatMap((k, n) => {
    const from = at.indexOf(n);
    return from < 0 ? [] : [{ from, to: at.lastIndexOf(n), text: k.nameHe }];
  });
  const tones = [0, 1].map(() => steps.map((s, i) => (s.label.includes("=") ? (at[i] - 1 === leg ? "active" : "warn") : null) as "active" | "warn" | null));
  return (
    <div className="rg-score">
      <Passage voices={voices} keySig={keys[0].vex} spaced roomy tight numerals={steps.map((s) => s.label)} numeralKeys={keys.map((k) => k.nameHe)} brackets={brackets} tones={tones}
        highlight={index} onTap={({ col }) => onTap(col)} label={`הדרך: ${keys.map((k) => k.nameHe).join(", ")}`} />
    </div>
  );
}

/* ================= finding a place by ear ================= */

const REACH = ["שכנים", "גם דרך הצל", "כל המפה"];

function Guess({ home, regions }: { home: Key; regions: Region[] }) {
  const player = usePlayer();
  const [reach, setReach] = useState(0);
  const [target, setTarget] = useState<Region | null>(null);
  const [way, setWay] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [found, setFound] = useState(false);
  const [count, setCount] = useState({ first: 0, all: 0 });
  const before = useRef<string | null>(null);
  const journey = useMemo(() => (target ? travel([{ key: home }, { key: target.key, way }]) : null), [target, way, home]);
  const inPlay = (r: Region) => r.ring > 0 && r.ring <= reach + 1;

  const ask = (to = reach) => {
    const open = regions.filter((r) => r.ring > 0 && r.ring <= to + 1 && r.id !== before.current);
    const next = open[Math.floor(Math.random() * open.length)];
    const k = Math.floor(Math.random() * Math.min(3, waysBetween(home, next.key).length));
    before.current = next.id;
    setTarget(next);
    setWay(k);
    setTried([]);
    setFound(false);
    const j = travel([{ key: home }, { key: next.key, way: k }]);
    // the index is not passed on: the map must not give the answer away
    if (j) void player.play(perform(j.hands, "block", loudOf(j)), PACE.block);
  };
  const pick = (r: Region) => {
    if (!target || found || !inPlay(r)) {
      void playNote(tonicOf(r.key), 1.2);
      return;
    }
    player.stop();
    void playNote(tonicOf(r.key), 1.2);
    if (r.id === target.id) {
      setFound(true);
      setCount((c) => ({ first: c.first + (tried.length ? 0 : 1), all: c.all + 1 }));
    } else setTried((t) => [...new Set([...t, r.id])]);
  };
  const marks: Record<string, Mark> = Object.fromEntries(tried.map((id) => [id, "bad" as Mark]));
  if (found && target) marks[target.id] = "ok";
  const lastWrong = tried.length ? regions.find((r) => r.id === tried[tried.length - 1])! : null;
  const say = !target
    ? "תשמעו קטע שיוצא מהבית ונגמר במקום אחר. מצאו אותו על המפה."
    : found
      ? `${target.key.nameHe}. ${tried.length ? "" : "מהפעם הראשונה. "}${workAt(home, target) ? `כך גם: ${workAt(home, target)}` : ""}`
      : lastWrong
        ? `זה היה ${lastWrong.key.nameHe}. ${lastWrong.mode !== target.mode ? `המקום שהגענו אליו הוא ${target.mode === "major" ? "מז'ור" : "מינור"}.` : "הצבע נכון. שירו את הטוניקה האחרונה, והשוו אותה לבית."}`
        : "לאן הגענו? הקישו על המפה. הקשה גם משמיעה את הטוניקה של האזור.";
  return (
    <>
      <div className="hz-row rg-ask">
        <Levels name="כמה רחוק" labels={REACH} at={reach} onPick={(k) => { player.stop(); setReach(k); setTarget(null); setTried([]); setFound(false); }} />
        {count.all > 0 && <span className="hz-note">{`${count.first} מתוך ${count.all} בפעם הראשונה`}</span>}
      </div>
      <MapView regions={regions} route={found && target ? [regions.find((r) => r.ring === 0)!, target] : []} marks={marks} dim={(r) => r.ring > reach + 1} onPick={pick} label={`האזורים סביב ${home.nameHe}`} />
      <p className={`rg-say rg-answer${found ? " ok" : ""}`} aria-live="polite">{say}</p>
      <div className="wb-actions">
        {!target || found ? <button className="play-btn" onClick={() => ask()}>{target ? "הבא" : "השמיעו לי"}</button> : null}
        {target && journey && (
          <>
            <PlayButton label="עוד פעם" ghost={found} events={perform(journey.hands, "block", loudOf(journey))} bpm={PACE.block} player={player} />
            {!found && <button className="play-btn ghost" onClick={() => void player.play([{ midi: tonicOf(home), time: 0, dur: 2 }, { midi: tonicOf(target.key), time: 2.4, dur: 3 }], 72)}>רק הבית והסוף</button>}
          </>
        )}
      </div>
      {found && journey && <Written journey={journey} index={player.index} onTap={(c) => !player.playing && void playNote([journey.hands[c].b, ...new Set(journey.hands[c].r)], 1.4, 0.9)} />}
    </>
  );
}
