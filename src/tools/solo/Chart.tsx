/** The progression as a chart of bars, and the desk where one writes a progression of one's own. */

import { useRef, useState } from "react";
import { SORTS, SortId, readSymbol, rootPc, showSort, showSymbol } from "../../twentieth/engine/symbols";
import { TOUR } from "../piano/drills";
import { Bar, Home, MOST_BARS, homeKey, ideasAfter, readChart, rootText } from "./chart";
import { Mine, Spot, add, change, drop, rootsIn, split, twice } from "./mine";
import { ltr } from "./words";

/** Every bar in its box; a chord can be touched. */
export function ChartView({ bars, at, now, onPick }: { bars: Bar[]; at: Spot | null; now: Spot | null; onPick: (s: Spot) => void }) {
  const is = (s: Spot | null, bar: number, k: number) => s?.bar === bar && s.k === k;
  return (
    <div className="so-chart" dir="ltr" role="group" aria-label="המהלך, תיבה אחרי תיבה">
      {bars.map((b, bar) => (
        <div key={bar} className={`so-bar n${b.length}`}>
          {b.map((s, k) => (
            <button key={k} style={{ flexGrow: s.beats }} className={`so-sym${is(at, bar, k) ? " at" : ""}${is(now, bar, k) ? " now" : ""}`} aria-pressed={is(at, bar, k)}
              aria-label={`תיבה ${bar + 1}, ${showSymbol(s.sym)}, ${SORTS[readSymbol(s.sym).sort].he}`} onClick={() => onPick({ bar, k })}>
              {showSymbol(s.sym)}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

const USUAL: SortId[] = ["maj7", "m7", "7", "m7b5", "dim7", "6", "m6", "7b9", "7alt", "7sus"];
const MORE: SortId[] = ["", "m", "9", "13", "maj9", "m9", "m11", "69", "maj7#11", "mM7", "7#9", "7#11", "7b13", "13b9", "7#5", "maj7#5", "susb9"];
/** A degree instead of a letter: "ii7". Its meaning hangs on the key, so the key stays as it is. */
const DEGREE = /(^|[\s|])[b#♭♯]?[ivIV]+/;

type Props = { mine: Mine; bars: Bar[]; home: Home; at: Spot | null; onAt: (s: Spot | null) => void; onBars: (bars: Bar[], keep?: Home) => void; onMine: (p: Partial<Mine>) => void; onUndo: (() => void) | null; onDelete: () => void; onSay: (sym: string) => void };
export function Editor({ mine, bars, home, at, onAt, onBars, onMine, onUndo, onDelete, onSay }: Props) {
  // what is being typed stays as it was typed; every other change writes the text anew
  const [raw, setRaw] = useState<{ text: string; home: Home } | null>(null);
  const [more, setMore] = useState(false);
  const [sure, setSure] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const spot = at && bars[at.bar]?.[at.k] ? at : null;
  const slot = spot && bars[spot.bar][spot.k];
  const sym = slot ? readSymbol(slot.sym) : null;
  const told = raw && readChart(raw.text, raw.home);
  const set = (next: { bars: Bar[]; at: Spot | null } | null, say?: string) => {
    if (!next) return;
    setRaw(null);
    onBars(next.bars);
    onAt(next.at);
    if (say) onSay(say);
  };
  const type = (text: string) => {
    const from = raw?.home ?? home;
    setRaw({ text, home: from });
    onAt(null);
    onBars(readChart(text, from).bars, DEGREE.test(text) ? from : undefined);
  };
  const turn = (to: string) => spot && set({ bars: change(bars, spot, to), at: spot }, to);
  const bass = sym?.bass ? `/${rootText(sym.bass)}` : "";
  const last = bars.length ? { bar: bars.length - 1, k: bars[bars.length - 1].length - 1 } : null;
  const from = spot ?? last;
  const ideas = bars.length >= MOST_BARS ? [] : ideasAfter(from && bars[from.bar][from.k].sym, home);
  return (
    <div className="so-editor">
      <div className="hz-row">
        <input className="so-name" value={mine.name} maxLength={60} aria-label="שם המהלך" placeholder="שם למהלך" onChange={(e) => onMine({ name: e.target.value })} />
        <select className="hz-select" aria-label="הסולם של המהלך" value={mine.auto ? "auto" : `${home.sharps}${home.mode}`}
          onChange={(e) => {
            const k = TOUR.find((x) => `${x.sharps}${x.mode}` === e.target.value);
            onMine(k ? { home: { sharps: k.sharps, mode: k.mode }, auto: false } : { auto: true });
          }}>
          <option value="auto">{mine.auto && bars.length ? `לפי האקורדים: ${homeKey(home).nameHe}` : "הסולם לפי האקורדים"}</option>
          {TOUR.map((k) => (
            <option key={`${k.sharps}${k.mode}`} value={`${k.sharps}${k.mode}`}>{homeKey(k).nameHe}</option>
          ))}
        </select>
      </div>

      <label className="so-type">
        <span className="wb-chips-label">כתבו כאן, או הקישו על אקורד למעלה ושנו אותו</span>
        <textarea ref={area} dir="ltr" rows={Math.min(6, 2 + Math.floor(bars.length / 8))} spellCheck={false} autoCapitalize="off" autoCorrect="off" value={raw?.text ?? mine.text} placeholder="Dm7 G7 | Cmaj7 | ..."
          onChange={(e) => type(e.target.value)} onBlur={() => told && !told.slips.length && setRaw(null)} />
      </label>
      {told && told.slips.length > 0 ? (
        <p className="so-slips" role="status">
          {told.slips.slice(0, 3).map((s, i) => (
            <span key={i}>{`תיבה ${s.bar}${s.word ? `, ${ltr(s.word)}` : ""}: ${s.say} `}</span>
          ))}
        </p>
      ) : (
        <p className="hz-note so-how">
          קו <kbd>|</kbd> מפריד בין תיבות, <kbd>.</kbd> מאריך אקורד בפעמה, <kbd>%</kbd> חוזר על התיבה. אפשר לכתוב גם דרגות: <kbd dir="ltr">ii7 V7 | Imaj7</kbd>
        </p>
      )}

      {sym && spot && slot && (
        <div className="so-change">
          <div className="so-roots" dir="ltr" role="group" aria-label="השורש">
            {rootsIn(home).map((r) => {
              const on = rootPc(readSymbol(r)) === rootPc(sym);
              return (
                <button key={r} className={"wb-chip" + (on ? " sel" : "")} aria-pressed={on} onClick={() => turn(`${r}${sym.sort}${bass}`)}>
                  {showSymbol(r)}
                </button>
              );
            })}
          </div>
          <div className="so-kinds" dir="ltr" role="group" aria-label="סוג האקורד">
            {[...USUAL, ...(more ? MORE : MORE.includes(sym.sort) ? [sym.sort] : [])].map((q) => (
              <button key={q} title={SORTS[q].he} aria-label={SORTS[q].he} className={"wb-chip" + (q === sym.sort ? " sel" : "")} aria-pressed={q === sym.sort} onClick={() => turn(`${rootText(sym.root)}${q}${bass}`)}>
                {q === "" ? ltr("maj") : showSort(`C${q}`)}
              </button>
            ))}
            <button className="hz-link" dir="rtl" onClick={() => setMore(!more)}>{more ? "פחות" : "עוד צבעים"}</button>
          </div>
          <div className="wb-chips compact">
            <button className="wb-chip" disabled={slot.beats < 2} onClick={() => set(split(bars, spot, slot.sym), slot.sym)}>לחלק לשניים</button>
            <button className="wb-chip" disabled={bars.length >= MOST_BARS} onClick={() => { const b = twice(bars, spot.bar); if (b) set({ bars: b, at: { bar: spot.bar + 1, k: 0 } }); }}>לשכפל את התיבה</button>
            <button className="wb-chip" onClick={() => { const d = drop(bars, spot); set({ bars: d.bars, at: d.bars.length ? d.at : null }); }}>למחוק את האקורד</button>
          </div>
        </div>
      )}

      {ideas.length > 0 && (
        <div className="so-ideas">
          <span className="wb-chips-label">{from ? <>מה יכול לבוא אחרי <bdi>{showSymbol(bars[from.bar][from.k].sym)}</bdi></> : "איך מתחילים"}</span>
          <div className="so-idea-row">
            {ideas.map((x) => (
              <button key={x.syms.join()} className="so-idea" onClick={() => set(add(bars, from ? from.bar : -1, x.syms), x.syms[0])}>
                <b dir="ltr">{x.syms.map(showSymbol).join("  ")}</b>
                <small>{x.he}</small>
              </button>
            ))}
          </div>
        </div>
      )}
      {bars.length >= MOST_BARS && <p className="hz-note">{`${MOST_BARS} תיבות. זה האורך הגדול ביותר כאן.`}</p>}

      <div className="hz-row so-foot">
        <button className="wb-chip" disabled={!onUndo} onClick={() => { setRaw(null); onUndo?.(); }}>ביטול הפעולה האחרונה</button>
        {sure ? (
          <span className="so-sure">
            למחוק את המהלך?
            <button className="wb-chip" onClick={onDelete}>כן, למחוק</button>
            <button className="wb-chip" onClick={() => setSure(false)}>לא</button>
          </span>
        ) : (
          <button className="hz-link" onClick={() => setSure(true)}>מחיקת המהלך</button>
        )}
      </div>
    </div>
  );
}
