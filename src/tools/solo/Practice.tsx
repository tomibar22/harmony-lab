/** Playing the chords oneself: a root, a voicing without it, and on to the next. */

import { sentence } from "../../lang";
import { useEffect, useMemo, useRef, useState } from "react";
import { CellTone, PNote, PVoice, Passage } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import { Levels } from "../../counterpoint/Choice";
import { SeqEvent, playNote } from "../../engine/audio";
import { showSymbol } from "../../twentieth/engine/symbols";
import { PianoKeysButton, usePianoKeys } from "../../workbook/PianoKeys";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";
import { Keys, Tone } from "../piano/Keys";
import { fingerFor } from "../piano/words";
import { Bar, Home, homeKey, mod12 } from "./chart";
import { Start, nearest, placesOf, roots, voice } from "./hands";
import { judge, ltr, tellMove } from "./words";

export const nameIn = (home: Home, near: SpelledPitch[] = []) => (m: number): string => {
  const known = near.find((p) => mod12(midiOf(p)) === mod12(m));
  if (known) return nameHeOf(known);
  const sharp = home.sharps > 0;
  const letter = (sharp ? [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6] : [0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6])[mod12(m)];
  const alter = [1, 3, 6, 8, 10].includes(mod12(m)) ? (sharp ? 1 : -1) : 0;
  return nameHeOf({ letter, alter });
};

type Got = { root: SpelledPitch; ps: SpelledPitch[] };
type Props = { bars: Bar[]; home: Home; start: Start; name: string; level: number; onLevel: (n: number) => void; onDone: (clean: boolean) => void; onNext: () => void; nextName: string; onAgain: () => void; onPlace: (i: number | null) => void };
export function Practice({ bars, home, start, name, level, onLevel, onDone, onNext, nextName, onAgain, onPlace }: Props) {
  const places = useMemo(() => placesOf(bars), [bars]);
  const model = useMemo(() => voice(places, home, start), [places, home, start]);
  const low = useMemo(() => roots(places), [places]);
  const n = places.length;
  const [got, setGot] = useState<Got[]>([]);
  const [r, setR] = useState<number[]>([]);
  const [b, setB] = useState<number | null>(null);
  const [word, setWord] = useState<{ text: string; tone: "bad" | "ok" } | null>(null);
  const [hint, setHint] = useState(0);
  const [helped, setHelped] = useState(false);
  const [slips, setSlips] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const player = usePlayer();
  const i = got.length;
  const over = i === n;
  const place = over ? null : places[i];
  const before = i ? got[i - 1].ps.map(midiOf) : null;
  const wanted = useMemo(() => (over ? null : i === 0 ? model[0] : nearest(places, i, home, got[i - 1].ps.map(midiOf))), [over, i, model, places, home, got]);
  useEffect(() => onPlace(over ? null : i), [i, over]);

  const rootOf = place && (place.s.bass ?? place.s.root);
  const isRoot = (m: number) => !!rootOf && mod12(m) === mod12(midiOf(rootOf));
  /** Looks at what is down; `asked` also says what is missing. */
  const look = (rr: number[], bb: number | null, asked: boolean): boolean => {
    if (!place || !wanted) return false;
    if (bb === null || !isRoot(bb)) {
      if (asked) setWord({ text: bb === null ? `חסר הבס: ${nameHeOf(rootOf!)}.` : "הבס הוא צליל אחר.", tone: "bad" });
      return false;
    }
    if (rr.length < wanted.ps.length && !asked) return false;
    const v = judge(place, wanted, rr, before);
    if (!v.ok) {
      if (asked || rr.length >= wanted.ps.length) {
        setWord({ text: v.say, tone: "bad" });
        if (asked) setSlips((s) => s + 1);
      }
      return false;
    }
    void playNote(bb, 1.8, 0.7);
    void playNote(rr, 1.6, 0.85);
    const near = low[i];
    const root = { ...near, octave: near.octave + Math.round((bb - midiOf(near)) / 12) };
    const spelled = v.ps ?? rr.map((m) => { const p = wanted.ps.find((x) => mod12(midiOf(x)) === mod12(m)); return p ? { ...p, octave: p.octave + Math.round((m - midiOf(p)) / 12) } : spellHere(m); });
    const now = [...got, { root, ps: [...spelled].sort((x, y) => midiOf(x) - midiOf(y)) }];
    setGot(now);
    setB(null);
    setHint(0);
    setWord({ text: v.say, tone: "ok" });
    if (now.length === n) onDone(!helped);
    return true;
  };
  /** another colour of the chord, spelled from its root */
  const spellHere = (m: number): SpelledPitch => {
    const root = place!.s.root;
    const steps = [0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6][mod12(m - midiOf(root))];
    const l = root.letter + steps;
    const p = { letter: l % 7, alter: 0, octave: 4 };
    const alter = ((mod12(m - midiOf(p)) + 6) % 12) - 6;
    return { ...p, alter, octave: 4 + Math.round((m - midiOf(p) - alter) / 12) };
  };
  const onRight = (m: number) => {
    void playNote(m, 1);
    if (!wanted) return;
    const pcs = wanted.ps.map((p) => mod12(midiOf(p)));
    const gone = hint === 2 ? r.filter((x) => !wanted.ps.some((p) => midiOf(p) === x)) : [];
    const rr = r.includes(m) ? r.filter((x) => x !== m) : r.length < wanted.ps.length ? [...r, m] : [...r.filter((x) => x !== fingerFor(gone.length ? gone : r, m, pcs, null)), m];
    setR(rr);
    setWord(null);
    const full = new Set(rr.map(mod12));
    if (pcs.every((x) => full.has(x))) look(rr, b, false);
  };
  const onLeft = (m: number) => {
    void playNote(m, 1.4);
    if (!place) return;
    const bb = b === m ? null : m;
    setB(bb);
    setWord(bb !== null && !isRoot(bb) ? { text: "הבס הוא צליל אחר.", tone: "bad" } : null);
    if (bb !== null && isRoot(bb)) look(r, bb, false);
  };
  const held = useRef<{ keys: number[]; at: number }>({ keys: [], at: 0 });
  const take = (midis: number[]) => {
    if (!wanted) return;
    // a chord that is rolled is still one chord
    const now = performance.now();
    const all = now - held.current.at < 350 ? [...new Set([...held.current.keys, ...midis])].sort((x, y) => x - y) : [...midis].sort((x, y) => x - y);
    held.current = { keys: all, at: now };
    let bb = b;
    let rr = all;
    if (all[0] < 52 && isRoot(all[0]) && (all.length === 1 || all.length > wanted.ps.length || all[1] - all[0] > 7)) [bb, rr] = [all[0], all.slice(1)];
    else if (all.length === 1 && all[0] < 48) return setB(all[0]), setWord({ text: "הבס הוא צליל אחר.", tone: "bad" });
    setB(bb);
    if (rr.length) setR(rr);
    if (look(rr.length ? rr : r, bb, rr.length >= wanted.ps.length)) held.current = { keys: [], at: 0 };
  };
  const me = usePianoKeys(host, !over, take);

  const help = () => {
    if (!wanted || !place) return;
    if (hint === 0) setWord({ text: i ? tellMove({ ps: got[i - 1].ps, names: [], form: 0 }, wanted) : `התחילו מ־${nameHeOf(wanted.ps[0])} למטה. סדר הצלילים: ${ltr(wanted.names.join(" "))}.`, tone: "ok" });
    else {
      setHelped(true);
      setWord({ text: "הקלידים מסומנים בזהב.", tone: "ok" });
    }
    setHint((h) => Math.min(2, h + 1));
  };
  const back = () => {
    const prev = got.slice(0, -1);
    setGot(prev);
    setR(prev.length ? prev[prev.length - 1].ps.map(midiOf) : []);
    setB(null);
    setWord(null);
    setHint(0);
  };

  /* the page: what was played, and what is still to come if notes are shown */
  const { voices, tones, symbols, firstCol } = useMemo(() => {
    const notes: PNote[] = [];
    const tone: (CellTone | null)[] = [];
    const symbols: (string | null)[] = [];
    const firstCol: number[] = [];
    places.forEach((p, k) => {
      const g: Got | null = k < got.length ? got[k] : level === 0 ? { root: low[k], ps: k === got.length && wanted ? wanted.ps : model[k].ps } : null;
      firstCol.push(notes.length);
      const [x, y] = p.beats === 4 ? [2, 2] : p.beats === 3 ? [2, 1] : p.beats === 2 ? [1, 1] : [0.5, 0.5];
      const t: CellTone | null = k < got.length ? "ok" : k === got.length ? null : "soft";
      notes.push({ p: g?.root ?? null, dur: x }, { p: g?.ps[0] ?? null, more: g?.ps.slice(1), dur: y });
      tone.push(t, t);
      symbols.push(showSymbol(p.sym), null);
    });
    return { voices: [{ staff: 1, notes }] as PVoice[], tones: [tone], symbols, firstCol };
  }, [places, got, level, low, model, wanted]);
  useEffect(() => {
    if (!i) return;
    const id = requestAnimationFrame(() => {
      const now = document.querySelector('.so-stage rect[data-on="1"]')?.getBoundingClientRect();
      const dock = document.querySelector(".so-stage .pn-dock");
      if (!now || !dock || getComputedStyle(dock).position !== "sticky") return;
      if (now.top < 70 || now.bottom > dock.getBoundingClientRect().top) window.scrollBy({ top: now.top - 100, behavior: "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [i]);

  const keyTones: Record<number, Tone> = {};
  const pcs = wanted?.ps.map((p) => mod12(midiOf(p))) ?? [];
  r.forEach((m) => (keyTones[m] = over ? "ok" : word?.tone === "bad" && !pcs.includes(mod12(m)) ? "bad" : "down"));
  const bassTones: Record<number, Tone> = {};
  if (b !== null) bassTones[b] = isRoot(b) ? "down" : "bad";
  if (hint === 2 && wanted) {
    wanted.ps.map(midiOf).forEach((m) => !r.includes(m) && (keyTones[m] = "show"));
    r.forEach((m) => !wanted.ps.some((p) => midiOf(p) === m) && (keyTones[m] = "bad"));
    if (b === null || !isRoot(b)) bassTones[midiOf(low[i])] = "show";
  }
  const events = useMemo((): SeqEvent[] => got.flatMap((g, k) => {
    const p = places[k];
    const x = p.beats === 4 || p.beats === 3 ? 2 : p.beats / 2;
    return [{ midi: midiOf(g.root), time: p.at, dur: p.beats, vel: 0.66, idx: firstCol[k] }, { midi: g.ps.map(midiOf), time: p.at + x, dur: p.beats - x, vel: 0.62, idx: firstCol[k] + 1 }];
  }), [got, places, firstCol]);
  const names = nameIn(home, wanted ? [...wanted.ps, low[i]] : []);
  const bar4 = useMemo(() => bars.map(() => 4), [bars]);
  return (
    <>
      <Levels name="מה רואים" labels={["עם התווים", "רק סימנים"]} at={level} onPick={onLevel} />
      <div className="so-score">
        <Passage voices={voices} keySig={homeKey(home).vex} meter={[4, 4]} bars={bar4} symbols={symbols} tones={tones} highlight={player.index} activeCol={over ? null : firstCol[i]} label={`${name}, ${homeKey(home).nameHe}`} />
      </div>
      <div className="pn-dock">
        {place ? (
          <div className="pn-task" aria-live="polite">
            <b dir="ltr">
              {showSymbol(place.sym)}
              <small dir="rtl">{`${i + 1} מתוך ${n}`}</small>
            </b>
            <p className={word?.tone ?? ""}>{(word && sentence(word.text)) ?? (i ? "השורש בבס, והיד שמעליו זזה כמה שפחות." : "שורש למטה, ואז האקורד בלי השורש. בפסנתר משתמשים בדוושה.")}</p>
          </div>
        ) : (
          <p className="pn-end" aria-live="polite">{helped ? "הגעתם לסוף, עם קצת עזרה." : slips ? "הגעתם לסוף. עכשיו שוב, בלי תיקונים." : "עבר נקי. הסולם הזה סומן בגלגל."}</p>
        )}
        <div className="pn-hands so-hands" ref={host}>
          <Keys from={33} to={50} tones={bassTones} onKey={onLeft} label="הבס" names={names} />
          <Keys from={46} to={71} tones={keyTones} onKey={onRight} label="האקורד" names={names} />
        </div>
        <div className="wb-actions pn-acts">
          {!over ? (
            <>
              <button className="play-btn" onClick={() => look(r, b, true)}>בדיקה</button>
              <button className="play-btn ghost" onClick={help} disabled={hint === 2}>{hint ? "הראו לי" : "רמז"}</button>
              {i > 0 && <button className="play-btn ghost" onClick={back}>אקורד אחורה</button>}
            </>
          ) : (
            <>
              <button className="play-btn" onClick={onNext}>{`הלאה: ${nextName}`}</button>
              <PlayButton ghost label="מה שניגנתם" events={events} bpm={76} player={player} />
              <button className="play-btn ghost" onClick={onAgain}>שוב</button>
            </>
          )}
          <PianoKeysButton me={me} />
        </div>
      </div>
    </>
  );
}
