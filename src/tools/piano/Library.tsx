/** Everything there is to play, to look through and to listen to before choosing. */

import { PlayIcon, StopIcon } from "../../components/icons";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePlayer } from "../../components/ui";
import { Levels, Tabs } from "../../counterpoint/Choice";
import { NumeralText, Rich } from "../../workbook/Rich";
import { Mode, keyOf } from "../../workbook/pitch";
import { textOf } from "./drills";
import { read, realize } from "./engine";
import { At, Entry, Group, inMode, placeOf, search, shelves, wayOf } from "./shelves";
import { PACE, loudOf, perform } from "./play";

const MODES: Mode[] = ["major", "minor"];

/** The degrees of a progression in one line. The chord that turns stands out, and so does the one that sounds.
 *  A late note and what it falls to are one item: "V 4–3". */
function Degrees({ text, on }: { text: string; on: number | null }) {
  const tokens = text.split(" ");
  const items = tokens.flatMap((t, i) => {
    if (i && /\{[479]\}/.test(tokens[i - 1]) && tokens[i - 1].replace(/\{\d\}/, "") === t) return [];
    const late = /\{([479])\}/.exec(t)?.[1];
    const plain = t.replace(/\{\d\}/, "");
    const falls = late && tokens[i + 1] === plain;
    return [{ i, last: falls ? i + 1 : i, name: late === "7" ? plain.replace(/6$/, "") : plain, sup: late && (falls ? `${late}–${Number(late) - 1}` : late) }];
  });
  return (
    <span className="pn-degrees" dir="ltr">
      {items.map((x) => (
        <span key={x.i} className={`${x.name.includes("=") ? "turn" : ""}${on !== null && on >= x.i && on <= x.last ? " on" : ""}`}>
          <NumeralText n={x.name} />
          {x.sup && <sup className="rn-sup">{x.sup}</sup>}
        </span>
      ))}
    </span>
  );
}

/** How many of the keys it was already played in, as a ring that fills. */
function Ring({ n, of }: { n: number; of: number }) {
  if (!n) return <span className="pn-ring" />;
  return <span className={`pn-ring some${n >= of ? " full" : ""}`} role="img" title={`נוגן ב־${n} סולמות מתוך ${of}`} aria-label={`נוגן ב־${n} סולמות מתוך ${of}`} style={{ ["--part" as string]: `${(Math.min(n, of) / of) * 100}%` }} />;
}

export function Library({ at, what, done, onPick, onClose }: { at: At; what: string; done: Record<string, string[]>; onPick: (e: Entry) => void; onClose?: () => void }) {
  const [mode, setMode] = useState<Mode>(at.mode);
  const [shelf, setShelf] = useState(() => placeOf(what, at.mode)?.shelf.id ?? "base");
  const [goal, setGoal] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [heard, setHeard] = useState<string | null>(null);
  const player = usePlayer();
  const box = useRef<HTMLElement>(null);
  const home = inMode(at, mode);
  const all = shelves(mode);
  const now = all.find((s) => s.id === shelf)!;
  const found = useMemo(() => search(query, home), [query, home.sharps, home.mode]);
  const searching = query.trim().length > 0;
  const groups = searching ? found : shelf === "mod" && goal ? now.groups.filter((g) => g.goal === goal) : now.groups;

  // what is played now is in sight when the library opens
  useEffect(() => {
    const row = box.current?.querySelector(".pn-row.here");
    if (row && row.getBoundingClientRect().bottom > window.innerHeight) row.scrollIntoView({ block: "center" });
  }, []);

  const hear = (e: Entry) => {
    if (player.playing && heard === e.id) return player.stop();
    const d = e.drill!;
    const k = d.home ?? inMode(at, e.mode);
    const steps = read(textOf(d, e.mode)!, wayOf(d, k));
    const model = realize(steps, d.pos ?? 0, { sequence: d.sequence, closes: !d.open });
    if (!model) return;
    setHeard(e.id);
    void player.play(perform(model.hands, "block", loudOf(steps)), PACE.block * 1.15);
  };
  const flip = (m: Mode) => {
    player.stop();
    setMode(m);
    setGoal(null);
  };

  const row = (e: Entry) => {
    const playing = player.playing && heard === e.id;
    const times = e.drill ? MODES.filter((m) => e.drill![m]).length * 12 : 12;
    return (
      <li key={e.id} className={`pn-row${e.id === what ? " here" : ""}${playing ? " playing" : ""}`}>
        <button className="pn-open" onClick={() => { player.stop(); onPick(e); }} aria-current={e.id === what || undefined}>
          <span className="pn-name">
            {e.name}
            {e.way && <small>{e.way}</small>}
            {e.drill && e.mode !== mode && !searching && <small>{e.mode === "major" ? "במז׳ור" : "במינור"}</small>}
          </span>
          {e.drill ? <Degrees text={textOf(e.drill, e.mode)!} on={playing ? player.index : null} /> : <span className="pn-credit">{e.tune!.credit}</span>}
        </button>
        <Ring n={(done[e.id] ?? []).length} of={times} />
        {e.drill ? (
          <button className="pn-hear" onClick={() => hear(e)} aria-label={playing ? "לעצור" : `לשמוע: ${e.name}`}>
            {playing ? <StopIcon /> : <PlayIcon />}
          </button>
        ) : <span />}
      </li>
    );
  };
  const keyOfGroup = (g: Group) => {
    const e = g.goal ? g.entries[0] : undefined;
    return e?.drill ? wayOf(e.drill, inMode(at, e.mode))[1].nameHe : null;
  };
  const near = now.groups.filter((g) => !g.far);
  const far = now.groups.filter((g) => g.far);
  const chip = (g: Group) => (
    <button key={g.id} role="radio" aria-checked={goal === g.goal} className={`pn-goal${goal === g.goal ? " sel" : ""}`} onClick={() => setGoal(goal === g.goal ? null : g.goal!)}>
      <b><NumeralText n={g.goal!} /></b>
      <small>{keyOfGroup(g)}</small>
    </button>
  );

  return (
    <section className="hz-panel pn-library" ref={box} aria-label="ספריית המהלכים">
      <div className="pn-libhead">
        <input type="search" className="pn-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="שם, סולם או דרגות: V43, ii65 V" aria-label="חיפוש מהלך" />
        <Levels name="מז׳ור או מינור" labels={["מז׳ור", "מינור"]} at={MODES.indexOf(mode)} onPick={(i) => flip(MODES[i])} />
        {onClose && <button className="play-btn ghost pn-close" onClick={() => { player.stop(); onClose(); }}>חזרה לנגינה</button>}
      </div>
      {!searching && <Tabs labels={all.map((s) => s.name)} at={all.findIndex((s) => s.id === shelf)} onPick={(i) => { setShelf(all[i].id); setGoal(null); }} />}
      {!searching && shelf === "mod" && (
        <>
          <p className="hz-note pn-from">{`יוצאים מ${keyOf(home.sharps, home.mode).nameHe}. לאן?`}</p>
          <div className="pn-goals" role="radiogroup" aria-label="לאן" dir="rtl">
            <span>קרוב</span>
            <div>{near.map(chip)}</div>
            <span>רחוק</span>
            <div>{far.map(chip)}</div>
          </div>
        </>
      )}
      <div aria-live="polite" className="pn-found">{searching && (found.length ? `נמצאו ${found.reduce((n, g) => n + g.entries.length, 0)}` : "לא נמצא. נסו מילה אחרת, או דרגות כמו V43.")}</div>
      {groups.map((g) => (
        <div key={g.id} className="pn-group">
          <h2>
            {g.goal && <NumeralText n={g.goal} />}
            <Rich text={g.name} />
            {g.goal && <small>{keyOfGroup(g)}</small>}
          </h2>
          <ul>{g.entries.map(row)}</ul>
        </div>
      ))}
      {!searching && shelf === "mod" && <p className="hz-note">רוצים לראות את כל הסולמות סביב הבית, ואת הדרכים ביניהם? <a href="#/tool/regions">מפת האזורים</a></p>}
    </section>
  );
}
