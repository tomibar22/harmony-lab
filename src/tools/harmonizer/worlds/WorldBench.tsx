import { useMemo, useState } from "react";
import { Passage } from "../../../components/Passage";
import { PlayButton, usePlayer } from "../../../components/ui";
import { SeqEvent, playNote } from "../../../engine/audio";
import type { VoiceName } from "../../../engine/voiceLeading";
import { BB_UNITS } from "../../../bartok/registry";
import { TC_UNITS } from "../../../twentieth/registry";
import { NumeralText, Rich } from "../../../workbook/Rich";
import { passageSeq } from "../../../workbook/passage";
import { midiOf } from "../../../workbook/pitch";
import type { Setting } from "../engine";
import { saveMusicXml } from "../musicxml";
import type { Timed } from "../time";
import { Ask, Chord, Offer, others } from "./engine";
import { LANGUAGES, sayOffer, storyOf } from "./explain";
import { Sheet, layWorld } from "./page";
import { showSymbol } from "../../../twentieth/engine/symbols";
import { Load, Tune, charts } from "../jazz/changes";
import { layJazz } from "../jazz/ways";

const BPM = 72;
/** A tonal setting among the others: the same shape of data, its numerals as names. */
export type Home = Omit<Offer, "world"> & { world: "tonal" };
/** The jazz setting: its chords have bars of their own, and so it brings its page along. */
export type Jazz = Omit<Offer, "world"> & { world: "jazz"; sheet: Sheet; time: Timed; symbols: string[] };
type Shown = Offer | Home;

export function inTonal(s: Setting, given: VoiceName): Offer {
  const chords = s.chords.map((c, i): Chord => ({
    notes: [c.b, c.t, c.a, c.s], low: 2, at: { b: 0, t: 1, a: 2, s: 3 }[given],
    id: `tonal:${s.labels[i]}`, label: s.labels[i], root: 0, bass: 0, kind: "tonal", tension: 0,
  }));
  return { world: "tonal", idea: "tonal", title: "", chords, round: 0 } satisfies Home as unknown as Offer;
}
export function inJazz(tune: Tune, load: Load): Offer[] {
  const chart = charts(tune, load)[0];
  if (!chart) return [];
  const sheet = layJazz(tune, chart.changes, "rootless");
  const slots = chart.changes.map((c) => ({ start: c.start, dur: c.dur, note: 0, p: tune.notes[0].p, held: false, weight: 3, inside: [] }));
  const chords = chart.changes.map((c, i): Chord => ({
    notes: sheet.sounds.filter((s) => s.at <= c.start + 1e-6 && s.at + s.dur > c.start + 1e-6).flatMap((s) => s.ps), low: 0, at: 0,
    id: `jazz:${i}`, label: showSymbol(sheet.symbols[i]), root: 0, bass: 0, kind: "jazz", tension: 0,
  }));
  return [{ world: "jazz", idea: "jazz", title: "", chords, round: 0, sheet, symbols: sheet.symbols, time: { meter: tune.meter, upbeat: tune.upbeat, bars: sheet.bars, slots, ends: [] } } satisfies Jazz as unknown as Offer];
}
const jazzOf = (o: Shown): Jazz | null => ((o.world as string) === "jazz" ? (o as unknown as Jazz) : null);
/** settings of another workshop, shown here only beside the others */
const isTonal = (o: Shown) => o.world === "tonal" || !!jazzOf(o);

const languageName = (id: string) => {
  const l = LANGUAGES.find((x) => x.id === id)!;
  return l.name ?? l.label;
};

type Part = "line" | "chords";

export function WorldBench({ time: written, ask, offers, all, dry, busy, player, onMore, onAround }: {
  time: Timed;
  ask: Omit<Ask, "world">;
  offers: Offer[];
  /** one setting from every language */
  all: boolean;
  dry: boolean;
  busy: boolean;
  player: ReturnType<typeof usePlayer>;
  onMore: () => void;
  onAround: (locks: (string | null)[]) => void;
}) {
  const [at, setAt] = useState(0);
  const [versions, setVersions] = useState<Record<number, Chord[][]>>({});
  const [locks, setLocks] = useState<Record<number, boolean[]>>({});
  const [col, setCol] = useState<number | null>(null);
  const [heard, setHeard] = useState<Part[]>(["line", "chords"]);

  const history = versions[at] ?? [];
  const base: Shown = offers[at];
  const now = useMemo<Offer>(() => ({ ...offers[at], chords: (versions[at] ?? []).slice(-1)[0] ?? offers[at].chords }), [offers, versions, at]);
  const jazz = jazzOf(offers[at]);
  const time = jazz?.time ?? written;
  const held = locks[at] ?? [];
  const page = useMemo(() => jazzOf(now)?.sheet ?? layWorld(now.chords, time, ask.given), [now, time, ask.given]);
  const swaps = useMemo(() => (col == null || isTonal(now) ? [] : others({ ...ask, world: now.world }, now, col)), [now, col, ask]);
  const n = now.chords.length;

  const events = (p: Sheet, chords: Chord[], from = 0, to = n - 1): SeqEvent[] => {
    const start = time.slots[from].start;
    const stop = time.slots[to].start + time.slots[to].dur;
    // thick chords are not louder than thin ones
    const thick = Math.max(...chords.map((c) => c.notes.length));
    const scale = Math.sqrt(p.voices.length) / Math.sqrt(Math.max(4, thick));
    return passageSeq(p.voices.map((v, i) => (heard.includes(i === p.line ? "line" : "chords") ? v : { ...v, notes: v.notes.map((x) => ({ ...x, p: null })) })), p.onsets)
      .filter((e) => e.time >= start - 1e-6 && e.time < stop - 1e-6)
      .map((e) => ({ ...e, time: e.time - start, ...(!Array.isArray(e.midi) && { vel: Math.min(1, (e.vel ?? 0.6) * scale) }) }));
  };

  const pick = (i: number) => {
    player.stop();
    setAt(i);
    setCol(null);
  };
  const swap = (c: Chord) => {
    if (col == null) return;
    const chords = now.chords.map((x, i) => (i === col ? c : x));
    setVersions({ ...versions, [at]: [...history, chords] });
    void player.play(events(layWorld(chords, time, ask.given), chords, Math.max(0, col - 1), Math.min(n - 1, col + 1)), BPM);
  };
  const perCol = <T,>(xs: (T | null)[]): (T | null)[] => page.slotOf.map((i, c) => (page.colOf[i] === c ? xs[i] : null));
  const ends = new Set([...time.ends, n - 1]);
  const titleOf = (o: Shown) => (all ? languageName(o.world) : o.title);
  const textOf = (o: Shown) => (jazzOf(o) ? "סימני אקורדים מעל המנגינה, ויד שמאל בלי שורש." : isTonal(o) ? "ארבעה קולות, עם דומיננטה שמובילה הביתה." : `${all ? `${o.title}. ` : ""}${sayOffer(o as Offer)}`);

  return (
    <>
      <h2>{all ? "אותו קו, שפות שונות" : offers.length === 1 ? "הצעה אחת" : `${offers.length} הצעות`}</h2>
      <div className="hz-ideas" role="radiogroup" aria-label="ההצעות">
        {offers.map((o, i) => (
          <button key={i} role="radio" aria-checked={i === at} className={"hz-idea" + (i === at ? " on" : "")} onClick={() => pick(i)}>
            <b>{titleOf(o)}</b>
            <span className="hz-idea-text">
              <Rich text={textOf(o)} />
            </span>
          </button>
        ))}
        {!dry && (
          <button className="hz-idea hz-idea-more" onClick={onMore} disabled={busy}>
            עוד רעיונות
          </button>
        )}
      </div>

      <div className="hz-stage">
        <Passage
          voices={page.voices}
          keySig={ask.key.vex}
          meter={time.meter}
          bars={page.bars}
          roomy
          spaced
          {...(jazz ? { symbols: perCol(now.chords.map((c) => c.label)) } : { numerals: perCol(now.chords.map((c) => c.label)) })}
          numeralTones={perCol(now.chords.map((c, i) => (c.id !== base.chords[i].id ? ("active" as const) : null)))}
          fermatas={jazz ? undefined : page.slotOf.map((i, c) => page.colOf[i] === c && ends.has(i) && i < n - 1)}
          marks={held.some(Boolean) ? perCol(now.chords.map((_, i) => (held[i] ? "נעול" : null))) : undefined}
          highlight={player.index}
          activeCol={col == null ? null : page.colOf[col]}
          onTap={({ col: c }) => {
            const i = page.slotOf[c];
            setCol(i);
            if (!player.playing) void playNote(now.chords[i].notes.map(midiOf));
          }}
          label={`${titleOf(base)}: הקו והאקורדים`}
        />
        <div className="wb-actions">
          <PlayButton label="נגנו" events={events(page, now.chords)} bpm={BPM} player={player} />
          <div className="wb-chips compact" role="group" aria-label="מה נשמע">
            {(["line", "chords"] as Part[]).map((p) => (
              <button key={p} className={"wb-chip" + (heard.includes(p) ? " sel" : "")} aria-pressed={heard.includes(p)}
                onClick={() => { player.stop(); setHeard(heard.includes(p) ? (heard.length > 1 ? heard.filter((x) => x !== p) : heard) : ["line", "chords"]); }}>
                {p === "line" ? "הקו" : "האקורדים"}
              </button>
            ))}
          </div>
          {history.length > 0 && (
            <button className="wb-chip" onClick={() => { player.stop(); setVersions({ ...versions, [at]: history.slice(0, -1) }); }}>
              ביטול ההחלפה
            </button>
          )}
          {!all && held.some(Boolean) && (
            <button className="wb-chip" disabled={busy} onClick={() => onAround(now.chords.map((c, i) => (held[i] ? c.id : null)))}>
              הצעות חדשות סביב הנעולים
            </button>
          )}
          <button
            className="wb-chip"
            onClick={() => saveMusicXml({ key: ask.key, meter: time.meter, page, labels: now.chords.map((c) => c.label), symbols: jazz?.symbols, ends: jazz ? new Set() : ends, title: titleOf(base), part: "Piano" }, `harmony-${base.world}-${at + 1}`)}
          >
            הורדה כ־MusicXML
          </button>
        </div>

        {col == null ? (
          <p className="hz-note hz-tip">לחצו על אקורד כדי לשמוע אותו, לראות ממה הוא בנוי ובמה אפשר להחליף אותו.</p>
        ) : (
          <Panel ask={ask} offer={now} at={col} swaps={swaps} locked={all || isTonal(now) ? null : !!held[col]}
            onLock={() => setLocks({ ...locks, [at]: now.chords.map((_, i) => (i === col ? !held[i] : !!held[i])) })} onSwap={swap} onClose={() => setCol(null)} />
        )}
      </div>
    </>
  );
}

const compared = (a: Chord, b: Chord) => (Math.abs(a.tension - b.tension) < 0.4 ? "באותה חריפות" : b.tension < a.tension ? "רך יותר" : "חריף יותר");

function Panel({ ask, offer, at, swaps, locked, onLock, onSwap, onClose }: {
  ask: Omit<Ask, "world">;
  offer: Shown;
  at: number;
  swaps: Chord[];
  locked: boolean | null;
  onLock: () => void;
  onSwap: (c: Chord) => void;
  onClose: () => void;
}) {
  const c = offer.chords[at];
  const story = isTonal(offer) ? null : storyOf(offer as Offer, at, ask.key, ask.given);
  const unit = story && (story.unit.book === "bartok" ? BB_UNITS : TC_UNITS).find((u) => u.id === story.unit.id);
  return (
    <div className="hz-chord">
      <div className="hz-chord-head">
        <span className="hz-chord-name">
          {jazzOf(offer) ? <span dir="ltr">{c.label}</span> : <NumeralText n={c.label} />}
        </span>
        <b>{story ? <Rich text={story.role} /> : jazzOf(offer) ? "אקורד ג'אז" : "האקורד הטונלי"}</b>
        {locked !== null && (
          <button className={"wb-chip" + (locked ? " sel" : "")} aria-pressed={locked} onClick={onLock}>
            {locked ? "נעול" : "נעילה"}
          </button>
        )}
        <button className="wb-chip" onClick={onClose} aria-label="סגירה">
          ✕
        </button>
      </div>
      <p>
        {story ? <Rich text={story.lines.join(" ")} /> : `כדי לראות מה תפקידו ולהחליף אותו, בחרו למעלה ${jazzOf(offer) ? "בג'אז" : "בשפה הטונלית"}.`}{" "}
        {unit?.ready && (
          <a className="hz-link" href={`#/${story!.unit.book}/${unit.id}`}>
            {unit.title}
          </a>
        )}
      </p>
      {swaps.length > 0 && (
        <div className="hz-swaps" role="group" aria-label="במקום האקורד הזה">
          {swaps.map((x) => (
            <button key={x.id} className="hz-swap" onClick={() => onSwap(x)}>
              <NumeralText n={x.label} />
              <small>{compared(c, x)}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
