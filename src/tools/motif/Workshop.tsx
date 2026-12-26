import { useEffect, useMemo, useRef, useState } from "react";
import { NoteIcon } from "../../components/NoteIcon";
import { Passage } from "../../components/Passage";
import { PlayButton, usePlayer } from "../../components/ui";
import type { SeqEvent } from "../../engine/audio";
import { EditorVoice, PassageEditor } from "../../workbook/PassageEditor";
import { line as readNotes, note as readNote, noteText } from "../../workbook/notes";
import { MAJOR_KEYS_WB, SpelledPitch, midiOf, nameHeOf, sigLabel } from "../../workbook/pitch";
import { barsOf, write } from "../counterpoint/page";
import { Meter, Q, barOf, lineOf } from "../counterpoint/score";
import { spellLine } from "../../twentieth/engine/motif";
import { Bench } from "./Bench";
import { Ask, Climb, Piece } from "./compose";
import { EXAMPLES, Example, rhythmsOf } from "./examples";
import { CLIMBS, missingText, saysOf } from "./explain";
import { order } from "./jobs";
import { Family, Home, KINDS, KIND_HE, Kind, Motif, SCALES, ScaleId, Shape, familyOf, homeOf, isShape, languageOf, pitchOfTone } from "./motif";
import { BLUES, CLIMAX, LENGTHS, Length } from "./plan";

const MOST = 6;
const LEAST = 3;
const STORE = "hl-motif-tool";
const METERS: Meter[] = [[4, 4], [3, 4], [2, 4], [6, 8]];
const UPBEATS: [number, string][] = [[0, "בלי קדמה"], [0.5, "קדמה: שמינית"], [1, "קדמה: רבע"], [1.5, "קדמה: רבע ונקודה"], [2, "קדמה: חצי"]];
const DURS: [number, string][] = [[0.25, "חלק שש־עשרה"], [0.5, "שמינית"], [1, "רבע"], [1.5, "רבע ונקודה"], [2, "חצי"], [3, "חצי ונקודה"], [4, "שלם"]];

type Entry = { scale: ScaleId; sharps: number; meter: Meter; upbeat: number; cells: { p: SpelledPitch | null; dur: number }[] };
type Taste = { length: Length; climb: Climb; off: Kind[]; /** in a blues: the motif moves with the chords */ follow: boolean };
type Round = { ask: Ask; pieces: Piece[]; id: number };

const following = (dur = 1) => (dur < 1 ? dur : 1);
/** Always one empty place after the last note, until the motif is full. */
const open = (cells: Entry["cells"]): Entry["cells"] => (cells.length < MOST && (!cells.length || cells[cells.length - 1].p) ? [...cells, { p: null, dur: following(cells[cells.length - 1]?.dur) }] : cells);

const fromExample = (e: Example): Entry => {
  const durs = rhythmsOf(e);
  return { scale: e.scale, sharps: e.sharps, meter: e.meter, upbeat: e.upbeat, cells: open(readNotes(e.notes).map((p, i) => ({ p, dur: durs[i] }))) };
};
const FIRST: Taste = { length: 13, climb: "waves", off: [], follow: true };

function restore(): { entry: Entry; taste: Taste } {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (s) {
      const { entry: e, taste: t } = s;
      const cells = (e.cells as [string | null, number][]).slice(0, MOST).map(([p, dur]) => ({ p: p ? readNote(p) : null, dur: DURS.some(([d]) => d === dur) ? dur : 1 }));
      const meter = METERS.find((m) => m.join() === String(e.meter)) ?? METERS[0];
      if (SCALES.some((x) => x.id === e.scale) && Math.abs(e.sharps) <= 6 && (t.length === BLUES || LENGTHS.includes(t.length)) && CLIMBS.some((c) => c.id === t.climb))
        return { entry: { scale: e.scale, sharps: e.sharps, meter, upbeat: e.upbeat * Q < barOf(meter) ? e.upbeat : 0, cells: open(cells) }, taste: { length: t.length, climb: t.climb, off: KINDS.filter((k) => k !== "O" && t.off?.includes(k)), follow: t.follow !== false } };
    }
  } catch {
    /* saved by an older version, or no storage at all */
  }
  return { entry: fromExample(EXAMPLES[0]), taste: FIRST };
}

/** What still stands between the notes and a motif. */
function troubleOf(e: Entry): string | null {
  const notes = e.cells.filter((c) => c.p);
  const hole = e.cells.findIndex((c, i) => !c.p && e.cells.slice(i + 1).some((x) => x.p));
  if (hole >= 0) return `חסר צליל במקום ${hole + 1}`;
  if (notes.length < LEAST) return "צריך לפחות שלושה צלילים";
  let t = 0;
  const starts = notes.map((n) => { const at = t; t += n.dur; return at; });
  if (e.upbeat && !starts.includes(e.upbeat)) return "הקדמה צריכה להיגמר בין שני צלילים";
  if ((t - e.upbeat) * Q > 2 * barOf(e.meter)) return "המוטיב ארוך מדי: עד שתי תיבות";
  return null;
}

export function Workshop() {
  const [first] = useState(restore);
  const [entry, setEntry] = useState<Entry>(first.entry);
  const [taste, setTaste] = useState<Taste>(first.taste);
  /** changes when the motif is replaced as a whole, to start the editor afresh */
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [round, setRound] = useState<Round | null>(null);
  const [about, setAbout] = useState<string | null>(null);
  const player = usePlayer();
  const outRef = useRef<HTMLElement>(null);
  const turn = useRef(0);
  const { scale, sharps, meter, upbeat, cells } = entry;
  const home = useMemo(() => homeOf(scale, sharps), [scale, sharps]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ entry: { ...entry, cells: cells.map((c) => [c.p ? noteText(c.p) : null, c.dur]) }, taste }));
    } catch {
      /* private mode: nothing is kept */
    }
  }, [entry, cells, taste]);

  const forget = () => {
    turn.current += 1;
    player.stop();
    setBusy(false);
    setRound(null);
  };
  const change = (patch: Partial<Entry>, fresh = false) => {
    forget();
    setEntry((e) => ({ ...e, ...patch }));
    if (fresh) {
      setStamp((s) => s + 1);
      setAbout(null);
    }
  };
  const prefer = (patch: Partial<Taste>) => {
    forget();
    setTaste((t) => ({ ...t, ...patch }));
  };
  const setHome = (nextScale: ScaleId, nextSharps: number) => {
    // the notes keep their lines and spaces and take the new signature; in the chromatic language they stay as they sound
    const h = homeOf(nextScale, nextSharps);
    // whoever comes to a scale of jazz comes for a blues first
    if (languageOf(nextScale) === "jazz" && languageOf(scale) !== "jazz") prefer({ length: BLUES });
    change({ scale: nextScale, sharps: nextSharps, cells: nextScale === "chromatic" ? cells : cells.map((c) => ({ ...c, p: c.p && { ...c.p, alter: h.alters[c.p.letter] } })) }, true);
  };

  const trouble = troubleOf(entry);
  const motif = useMemo((): Motif | null => (trouble ? null : { notes: cells.flatMap((c) => (c.p ? [{ p: c.p, dur: c.dur * Q }] : [])), upbeat: upbeat * Q }), [cells, upbeat, trouble]);
  const family = useMemo(() => (motif ? familyOf(motif, home, meter) : null), [motif, home, meter]);

  const run = async (more = false) => {
    if (!motif) return;
    const ask: Ask = more && round ? round.ask : { motif, home, meter, length: taste.length, climb: taste.climb, kinds: KINDS.filter((k) => !taste.off.includes(k)), follow: taste.follow };
    const had = more && round ? round.pieces : [];
    if (!more) forget();
    setBusy(true);
    const mine = turn.current;
    const pieces = await order(ask, 3, had.length);
    if (mine !== turn.current) return;
    setBusy(false);
    setRound({ ask, pieces: [...had, ...pieces], id: more && round ? round.id : mine });
    if (!more) requestAnimationFrame(() => outRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const homes = MAJOR_KEYS_WB.filter((k) => Math.abs(k.sharps) <= 6 && !(scale === "chromatic" && k.sharps === -6));
  return (
    <div className="tool-wrap">
      <div className="workbook">
        <a className="wb-back" href="#/">
          → לדף הבית
        </a>
      </div>
      <div className="kicker">כלי · מרעיון קטן לקטע שלם</div>
      <h1>סדנת המוטיב</h1>
      <p className="lede">כתבו 3 עד 6 צלילים. הסדנה תראה מה אפשר לעשות מהם, ותבנה מהם קטע שלם.</p>

      <section className="hz-panel">
        <div className="hz-row">
          <select className="hz-select" value={scale} onChange={(e) => setHome(e.target.value as ScaleId, sharps)} aria-label="שפה">
            {SCALES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.he}
              </option>
            ))}
          </select>
          <select className="hz-select" value={sharps} onChange={(e) => setHome(scale, Number(e.target.value))} aria-label="צליל הבית">
            {homes.map((k) => {
              const h = homeOf(scale, k.sharps);
              return (
                <option key={k.sharps} value={k.sharps}>
                  {scale === "chromatic" ? `הבית: ${nameHeOf(h.tonic)}` : `${h.nameHe} (${sigLabel(k.sharps)})`}
                </option>
              );
            })}
          </select>
          <select className="hz-select" dir="ltr" value={meter.join("/")} aria-label="משקל"
            onChange={(e) => {
              const m = METERS.find((x) => x.join("/") === e.target.value)!;
              change({ meter: m, upbeat: upbeat * Q < barOf(m) ? upbeat : 0 }, true);
            }}>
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
          <select className="hz-select hz-examples" value="" aria-label="דוגמאות"
            onChange={(e) => {
              const ex = EXAMPLES.find((x) => x.id === e.target.value);
              if (!ex) return;
              change(fromExample(ex), true);
              if (ex.length) prefer({ length: ex.length });
              else if (taste.length === BLUES) prefer({ length: FIRST.length });
              setAbout(ex.note ?? null);
            }}>
            <option value="">דוגמאות</option>
            {EXAMPLES.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </div>
        <MotifEditor key={stamp} entry={entry} home={home} player={player} onChange={(c) => change({ cells: c })} />
        <div className="hz-row hz-foot">
          <span className="hz-note">{about ?? <>לחצו על החמשה כדי לכתוב, או הקלידו <bdi dir="ltr">C, D, E…</bdi></>}</span>
          <button className="wb-chip" onClick={() => change({ cells: [{ p: null, dur: 1 }] }, true)}>
            מוטיב חדש
          </button>
        </div>
      </section>

      {family && motif && (
        <FamilyView family={family} motif={motif} home={home} off={taste.off} onToggle={(k) => prefer({ off: taste.off.includes(k) ? taste.off.filter((x) => x !== k) : [...taste.off, k] })} />
      )}

      <section className="hz-settings">
        <div className="hz-row">
          <span className="wb-chips-label">אורך</span>
          <div className="wb-chips" role="group" aria-label="אורך הקטע בתיבות">
            {LENGTHS.map((n) => (
              <button key={n} className={"wb-chip" + (taste.length === n ? " sel" : "")} aria-pressed={taste.length === n} onClick={() => prefer({ length: n })}>
                {n} תיבות
              </button>
            ))}
            <button className={"wb-chip" + (taste.length === BLUES ? " sel" : "")} aria-pressed={taste.length === BLUES} onClick={() => prefer({ length: BLUES })}>
              בלוז, 12
            </button>
          </div>
          <span className="hz-note">השיא אחרי {CLIMAX[taste.length]}</span>
        </div>
        {taste.length === BLUES && scale !== "chromatic" && scale !== "melodic" && (
          <>
            <div className="hz-row">
              <span className="wb-chips-label">המוטיב</span>
              <div className="wb-chips" role="group" aria-label="מה עושה המוטיב כשהאקורד מתחלף">
                {[true, false].map((f) => (
                  <button key={String(f)} className={"wb-chip" + (taste.follow === f ? " sel" : "")} aria-pressed={taste.follow === f} onClick={() => prefer({ follow: f })}>
                    {f ? "זז עם האקורדים" : "נשאר במקום"}
                  </button>
                ))}
              </div>
            </div>
            <p className="hz-note hz-hint">{taste.follow ? "כשהאקורד מתחלף, המוטיב מתחיל מהשורש החדש." : "אותו סולם לכל אורך הבלוז, והאקורדים מתחלפים מתחתיו."}</p>
          </>
        )}
        <div className="hz-row">
          <span className="wb-chips-label">העלייה</span>
          <div className="wb-chips" role="group" aria-label="איך עולים לשיא">
            {CLIMBS.map((c) => (
              <button key={c.id} className={"wb-chip" + (taste.climb === c.id ? " sel" : "")} aria-pressed={taste.climb === c.id} onClick={() => prefer({ climb: c.id })}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <p className="hz-note hz-hint">{CLIMBS.find((c) => c.id === taste.climb)!.hint}</p>
        <div className="wb-actions">
          <button className="hz-go" onClick={() => void run()} disabled={!motif || busy}>
            {busy ? "מלחין…" : "להלחין"}
          </button>
          {trouble && <span className="hz-note">{trouble}</span>}
        </div>
      </section>

      <section ref={outRef} className="hz-results" aria-live="polite">
        {round && round.pieces.length > 0 && <Bench key={round.id} pieces={round.pieces} busy={busy} player={player} onMore={() => void run(true)} />}
      </section>

      <details className="hz-details">
        <summary>איך זה עובד</summary>
        <ul>
          <li>בבלוז יש שלוש שורות של ארבע תיבות. השורה השנייה חוזרת על הראשונה מעל האקורד הרביעי, והשלישית עונה לשתיהן.</li>
          <li>בשאר הצורות אורכי הקטע והמשפטים הם מספרי פיבונאצ׳י, ולכן חתך הזהב נופל בדיוק על תחילת תיבה.</li>
          <li>קודם נקבעת ההרמוניה, ואז המנגינה נבנית מההתחלה לסוף. כל אבן בה היא המוטיב באחת הצורות שלו.</li>
          <li>הצליל הגבוה ביותר מופיע פעם אחת: בחתך הזהב, ובבלוז בתחילת השורה השלישית.</li>
          <li>בשפה הכרומטית המרווחים מדויקים, והקטע מתרחק מהבית עד הטריטון שמולו וחוזר.</li>
          <li>המוטיב שכתבתם פותח את הקטע בדיוק כמו שהוא.</li>
        </ul>
      </details>
    </div>
  );
}

/* ================= writing the motif ================= */

function MotifEditor({ entry, home, player, onChange }: { entry: Entry; home: Home; player: ReturnType<typeof usePlayer>; onChange: (cells: Entry["cells"]) => void }) {
  const { cells, meter } = entry;
  const upbeat = entry.upbeat * Q;
  const page = useMemo(() => {
    const l = lineOf(cells.map((c) => ({ p: c.p, dur: c.dur * Q })));
    const w = write(l, { meter, upbeat });
    // an empty place waits for a note; it is not a silence
    return { ...w, notes: w.notes.map((n, k) => ({ ...n, rest: false, tie: !!w.notes[k + 1] && w.owner[k + 1] === w.owner[k] })), bars: barsOf(l.reduce((a, x) => a + x.dur, 0), meter, upbeat).map((x) => x / Q) };
  }, [cells, meter, upbeat]);
  const starts = page.owner.map((i, k) => page.first[i] === k);
  const voices = useMemo<EditorVoice[]>(
    () => [{ name: "המוטיב", staff: 0, durs: page.notes.map((n) => n.dur), ties: page.notes.map((n) => !!n.tie), span: [26, 39], home: { ...home.tonic, octave: home.tonic.letter > 4 ? 4 : 5 } }],
    [page, home]
  );
  const events: SeqEvent[] = [];
  let t = 0;
  page.notes.forEach((n, k) => {
    events.push(n.p && starts[k] ? { midi: midiOf(n.p), time: t, dur: cells[page.owner[k]].dur, idx: k } : { midi: [], time: t, dur: 0.1, idx: k });
    t += n.dur;
  });
  return (
    <PassageEditor
      flow
      roomy
      tight
      voices={voices}
      notes={[page.notes.map((n) => n.p)]}
      locked={[starts.map((x) => !x)]}
      keySig={home.vex}
      meter={meter}
      bars={page.bars}
      extra={(col) => {
        const i = page.owner[Math.min(col, page.owner.length - 1)] ?? 0;
        return (
          <div className="hz-durs">
            <div className="pe-group" dir="ltr" role="group" aria-label="אורך הצליל">
              {DURS.map(([d, label]) => (
                <button key={d} className={"pe-key" + (cells[i].dur === d ? " on" : "")} aria-pressed={cells[i].dur === d} aria-label={label} title={label}
                  onClick={() => onChange(cells.map((c, k) => (k === i ? { ...c, dur: d } : k === i + 1 && !c.p ? { ...c, dur: following(d) } : c)))}>
                  <NoteIcon dur={d} />
                </button>
              ))}
            </div>
            {cells[i].p && cells.length > 1 && (
              <button className="pe-rn word" onClick={() => onChange(open(cells.filter((_, k) => k !== i)))}>
                מחיקה
              </button>
            )}
            <PlayButton label="נגנו" events={events} bpm={92} player={player} />
          </div>
        );
      }}
      onChange={(next, touched) => {
        const i = page.owner[touched.note];
        onChange(open(cells.map((c, k) => (k === i ? { ...c, p: next[0][touched.note] } : c))));
      }}
      highlight={player.index}
      label="המוטיב"
    />
  );
}

/* ================= the family ================= */

const pitchesOf = (s: Shape, motif: Motif, home: Home): SpelledPitch[] =>
  s.kind === "O" ? motif.notes.map((n) => n.p)
  : home.scale === "chromatic" ? spellLine(s.notes.map((n) => n.s)).map((p, i) => (!i && midiOf(p) === midiOf(motif.notes[0].p) ? motif.notes[0].p : p))
  : s.notes.map((n) => pitchOfTone(n, home));

/** The width that a few notes need to stand on one line, before they are made smaller. */
const roomFor = (n: number, home: Home) => 84 + 12 * Math.abs(home.sharps) * (home.scale === "chromatic" ? 0 : 1) + n * (home.scale === "chromatic" ? 52 : 44);

function FamilyView({ family, motif, home, off, onToggle }: { family: Family; motif: Motif; home: Home; off: Kind[]; onToggle: (k: Kind) => void }) {
  return (
    <section className="mt-family">
      <h2>המשפחה</h2>
      <p className="hz-note">לחצו על כרטיס כדי לשמוע. הסדנה תשתמש רק בצורות המסומנות.</p>
      <div className="mt-cards" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, max(var(--mt-least), ${Math.round(roomFor(motif.notes.length, home) * 0.44 + 24)}px)), 1fr))` }}>
        {KINDS.map((k) => (
          <FamilyCard key={k} kind={k} shape={family[k]} motif={motif} home={home} on={!off.includes(k)} onToggle={() => onToggle(k)} />
        ))}
      </div>
    </section>
  );
}

function FamilyCard({ kind, shape, motif, home, on, onToggle }: { kind: Kind; shape: Family[Kind]; motif: Motif; home: Home; on: boolean; onToggle: () => void }) {
  const player = usePlayer();
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(180);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const here = isShape(shape) ? shape : null;
  const ps = here ? pitchesOf(here, motif, home) : [];
  const listen = () => {
    if (!here) return;
    if (player.playing) {
      player.stop();
      return;
    }
    let t = 0;
    void player.play(here.notes.map((n, i) => { const time = t; t += n.dur / Q; return { midi: midiOf(ps[i]), time, dur: n.dur / Q, idx: i }; }), 92);
  };
  return (
    <div className={"mt-card" + (here ? "" : " none") + (on ? "" : " off")}>
      <div className="mt-head" ref={box}>
        <b>{KIND_HE[kind]}</b>
        {here && kind !== "O" && (
          <button className={"mt-use" + (on ? " on" : "")} role="switch" aria-checked={on} aria-label={`להשתמש ב${KIND_HE[kind]}`} onClick={onToggle}>
            {on ? "✓" : ""}
          </button>
        )}
      </div>
      {here ? (
        <div className="mt-play" style={{ zoom: Math.min(0.8, Math.max(0.4, width / roomFor(here.notes.length, home))) }} role="button" tabIndex={0} aria-label={`השמעה: ${KIND_HE[kind]}`} onClick={listen}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); listen(); } }}>
          <Passage voices={[{ staff: 0, notes: here.notes.map((n, i) => ({ p: ps[i], dur: n.dur / Q })) }]} keySig={home.vex} tight highlight={player.index} label={KIND_HE[kind]} />
        </div>
      ) : null}
      <small>{here ? saysOf(kind, home.scale === "chromatic") : missingText(kind, shape as Exclude<Family[Kind], Shape>)}</small>
    </div>
  );
}
