import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Passage, PassageTap, PVoice, CellTone, Bracket, gridOf, Clefs } from "../components/Passage";
import { signatureAlters } from "../components/engraveBase";
import { NumeralText } from "./Rich";
import { playNote } from "../engine/audio";
import { nearestTo } from "../engine/tonal";
import { SpelledPitch, diaOf, midiOf, nameHeOf, pitchFromDia } from "./pitch";
import { PianoKeysButton, usePianoKeys } from "./PianoKeys";
import { otherName, reach, spellKey } from "./spelling";

/** One line of the texture: where it is written and how far it may go. */
export type EditorVoice = {
  name: string;
  staff: 0 | 1;
  stem?: 1 | -1;
  durs: number[];
  rests?: boolean[];
  /** ties[i]: note i is held into the next, once both are the same */
  ties?: boolean[];
  /** more printed notes on the stem of a printed one: a chord that stays as it is */
  more?: (SpelledPitch[] | undefined)[];
  /** staff positions the line may reach, as diatonic numbers */
  span: [number, number];
  /** where an opening note is suggested when there is nothing to follow */
  home: SpelledPitch;
};

export type Notes = (SpelledPitch | null)[][];

const sameNote = (p: SpelledPitch | null, q: SpelledPitch | null | undefined) => !!p && !!q && midiOf(p) === midiOf(q);

const LETTER_KEYS: Record<string, number> = { c: 0, d: 1, e: 2, f: 3, g: 4, a: 5, b: 6 };

type Focus = { voice: number; note: number };

/** Note entry for a passage in several voices.
 *
 *  One cell is active: a voice in a column. Tapping the staff writes there and
 *  leaves the focus on the note just written, so ▲▼ and accidentals correct it;
 *  nothing advances by itself. Printed voices are locked and drawn softer. */
export function PassageEditor({
  voices,
  notes,
  locked,
  onChange,
  keySig,
  meter,
  bars,
  tones,
  numerals,
  numeralTones,
  numeralKeys,
  figures,
  brackets,
  marks,
  markTones,
  symbols,
  fermatas,
  doubles,
  lead,
  palette,
  paletteText,
  chosen,
  onNumeral,
  numeralLocked,
  highlight,
  focusRequest,
  disabled,
  flow,
  tight,
  spaced,
  roomy,
  clefs,
  label,
  playSlot,
  extra,
}: {
  voices: EditorVoice[];
  notes: Notes;
  locked: boolean[][];
  onChange: (next: Notes, touched: Focus) => void;
  keySig: string;
  meter?: [number, number];
  bars?: number[];
  tones?: (CellTone | null)[][];
  numerals?: (string | null)[];
  numeralTones?: (CellTone | null)[];
  numeralKeys?: string[];
  figures?: (string[] | null)[];
  brackets?: Bracket[];
  marks?: (string | null)[];
  markTones?: (CellTone | null)[];
  /** chord symbols over the staff */
  symbols?: (string | null)[];
  fermatas?: boolean[];
  /** the voice whose notes the arrows follow when nothing is to be written */
  lead?: number;
  /** offer double sharps and flats (only keys that need them) */
  doubles?: boolean;
  /** chord labels to choose from for the active column */
  palette?: string[];
  /** wording of the palette when the labels are not chords */
  paletteText?: (label: string) => string;
  /** what has been chosen per column; the numerals when omitted */
  chosen?: (string | null)[];
  onNumeral?: (col: number, label: string | null) => void;
  numeralLocked?: boolean[];
  highlight: number | null;
  /** move the focus from outside, e.g. when a remark is tapped */
  focusRequest?: { voice: number | null; col: number; stamp: number } | null;
  disabled?: boolean;
  /** typing letters runs along the line: the next letter writes the next note */
  flow?: boolean;
  /** see `Passage` */
  tight?: boolean;
  /** the first signs clear of the clef, the last heads clear of the double bar */
  spaced?: boolean;
  /** smaller notes on a phone, so that more of the music shares a line */
  roomy?: boolean;
  /** clefs other than treble over bass */
  clefs?: Clefs;
  label: string;
  playSlot?: ReactNode | ((col: number) => ReactNode);
  /** a row of the caller's own under the staff, for the active column */
  extra?: (col: number) => ReactNode;
}) {
  const pv: PVoice[] = useMemo(
    () =>
      voices.map((v, vi) => ({
        staff: v.staff,
        stem: v.stem,
        notes: v.durs.map((dur, i) => ({ p: notes[vi][i], dur, rest: v.rests?.[i], ...(v.more?.[i] && { more: v.more[i] }), tie: v.ties?.[i] && sameNote(notes[vi][i], notes[vi][i + 1]) })),
      })),
    [voices, notes]
  );
  const grid = useMemo(() => gridOf(pv, bars), [pv, bars]);
  const nCols = grid.onsets.length;

  const isOpen = (f: Focus) => !locked[f.voice][f.note] && !voices[f.voice].rests?.[f.note];
  /** the note of a voice sounding at a column */
  const noteAt = (voice: number, col: number): number => {
    const cs = grid.cols[voice];
    let k = 0;
    while (k + 1 < cs.length && cs[k + 1] <= col) k += 1;
    return k;
  };
  const openVoices = voices.map((_, vi) => vi).filter((vi) => locked[vi].some((l) => !l));
  // writing starts from the lowest voice that is not printed
  const [focus, setFocus] = useState<Focus>(() => {
    const voice = openVoices[openVoices.length - 1] ?? lead ?? 0;
    const empty = notes[voice].findIndex((p, i) => !p && isOpen({ voice, note: i }));
    const first = notes[voice].findIndex((_, i) => isOpen({ voice, note: i }));
    const asked = openVoices.length ? -1 : grid.cols[voice].findIndex((c) => !numeralLocked?.[c]);
    return { voice, note: Math.max(0, empty >= 0 ? empty : first, asked) };
  });
  const typing = useRef(false);
  /** the active cell was chosen by hand, and may be written over */
  const aimed = useRef(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  /** someone is writing here: from the first touch until a touch elsewhere */
  const rootRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (!live) return;
    const off = (e: PointerEvent) => { if (!rootRef.current?.contains(e.target as Node)) setLive(false); };
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, [live]);
  const col = grid.cols[focus.voice][focus.note];
  const cur = notes[focus.voice][focus.note];
  const editable = !disabled && openVoices.length > 0 && isOpen(focus);

  useEffect(() => {
    if (!focusRequest) return;
    const { voice, col: c } = focusRequest;
    const vi = voice != null && openVoices.includes(voice) ? voice : focus.voice;
    const at = Math.max(0, Math.min(nCols - 1, c));
    typing.current = false;
    aimed.current = true;
    setFocus({ voice: vi, note: noteAt(vi, at) });
    setReveal((x) => x + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusRequest?.stamp]);

  /* after an arrow or a remark - never after a tap - bring the active column
     out from under the page header or the toolbar */
  const [reveal, setReveal] = useState(0);
  useEffect(() => {
    if (!reveal) return;
    const band = hostRef.current?.querySelector(`[data-col="${col}"]`)?.getBoundingClientRect();
    if (!band) return;
    const top = marks?.[col] ? 100 : 72;
    const bottom = Math.min(barRef.current?.getBoundingClientRect().top ?? innerHeight, innerHeight) - 26;
    const by = band.top < top ? band.top - top : band.bottom > bottom ? Math.min(band.bottom - bottom, band.top - top) : 0;
    if (by) window.scrollBy({ top: by });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reveal]);

  /* the caller's row may grow with the note just tapped: keep the note in view */
  const varies = !!extra;
  const shown = useRef(col);
  useEffect(() => {
    if (!varies || shown.current === col || !barRef.current) return;
    shown.current = col;
    const band = hostRef.current?.querySelector(`[data-col="${col}"]`)?.getBoundingClientRect();
    const bar = barRef.current.getBoundingClientRect();
    if (!band || band.top < 0 || band.top > innerHeight) return;
    const by = Math.min(band.bottom + 8 - bar.top, band.top - (marks?.[col] ? 100 : 72));
    if (by > 0) window.scrollBy({ top: by, behavior: "smooth" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [col, varies]);

  /* ---- what a new note looks like ---- */
  const alters = useMemo(() => signatureAlters(keySig), [keySig]);
  /** accidental in force on a line: earlier in this bar, else the signature */
  const alterAt = (voice: number, c: number, dia: number): number => {
    const m = grid.measures.find((x) => c >= x.first && c <= x.last);
    let alter = alters[((dia % 7) + 7) % 7];
    if (bars && m)
      for (let k = m.first; k < c; k++)
        voices.forEach((v, vi) => {
          if (v.staff !== voices[voice].staff) return;
          const ni = grid.cols[vi].indexOf(k);
          const p = ni >= 0 ? notes[vi][ni] : null;
          if (p && diaOf(p) === dia) alter = p.alter;
        });
    return alter;
  };
  /** the note a voice would continue from: its neighbour before, or after */
  const anchor = (f: Focus): SpelledPitch => {
    const line = notes[f.voice];
    for (let k = f.note - 1; k >= 0; k--) if (line[k]) return line[k]!;
    for (let k = f.note + 1; k < line.length; k++) if (line[k]) return line[k]!;
    return voices[f.voice].home;
  };
  const clampDia = (voice: number, dia: number) =>
    Math.max(voices[voice].span[0], Math.min(voices[voice].span[1], dia));

  const write = (f: Focus, p: SpelledPitch | null, sound = true) => {
    if (disabled || !isOpen(f)) return;
    onChange(
      notes.map((line, vi) => (vi === f.voice ? line.map((x, i) => (i === f.note ? p : x)) : line)),
      f
    );
    setFocus(f);
    if (p && sound) void playNote(midiOf(p));
  };

  const nudge = (delta: number, octave = false) => {
    if (!editable) return;
    if (!cur) {
      const a = anchor(focus);
      const dia = clampDia(focus.voice, diaOf(a));
      write(focus, pitchFromDia(dia, alterAt(focus.voice, col, dia)));
      return;
    }
    const dia = clampDia(focus.voice, diaOf(cur) + delta * (octave ? 7 : 1));
    if (dia === diaOf(cur)) return;
    write(focus, pitchFromDia(dia, octave ? cur.alter : alterAt(focus.voice, col, dia)));
  };
  const setAlter = (alter: number) => {
    if (cur && editable) write(focus, { ...cur, alter });
  };
  const stops = (k: number) =>
    isOpen({ voice: focus.voice, note: k }) || (!!palette && (!chosen || !numeralLocked?.[grid.cols[focus.voice][k]]));
  /** previous / next note of the same voice that can be written */
  const travel = (dir: 1 | -1) => {
    typing.current = false;
    aimed.current = true;
    for (let k = focus.note + dir; k >= 0 && k < notes[focus.voice].length; k += dir)
      if (stops(k)) {
        setFocus({ voice: focus.voice, note: k });
        setReveal((x) => x + 1);
        return;
      }
  };
  const canTravel = (dir: 1 | -1) => {
    for (let k = focus.note + dir; k >= 0 && k < notes[focus.voice].length; k += dir)
      if (stops(k)) return true;
    return false;
  };

  /* ---- tapping the staff ---- */
  const tap = ({ col: c, staff, dia }: PassageTap) => {
    hostRef.current?.focus({ preventScroll: true });
    typing.current = false;
    aimed.current = true;
    if (disabled) return;
    if (staff === null) {
      setFocus({ voice: focus.voice, note: noteAt(focus.voice, c) });
      return;
    }
    const here = openVoices
      .filter((vi) => voices[vi].staff === staff)
      .map((vi) => ({ voice: vi, note: noteAt(vi, c) }))
      .filter(isOpen);
    if (!here.length) {
      setFocus({ voice: focus.voice, note: noteAt(focus.voice, c) });
      const sounding = voices.flatMap((v, vi) => [notes[vi][noteAt(vi, c)], ...(v.more?.[noteAt(vi, c)] ?? [])]).filter((p): p is SpelledPitch => !!p);
      if (sounding.length) void playNote(sounding.map(midiOf));
      return;
    }
    const valueOf = (f: Focus) => notes[f.voice][f.note];
    const dist = (f: Focus) => Math.abs(diaOf(valueOf(f)!) - dia);
    const filled = here.filter(valueOf).sort((x, y) => dist(x) - dist(y));
    const empty = here.filter((f) => !valueOf(f));
    const mine = here.find((f) => f.voice === focus.voice);
    // on a note: pick it up. On an empty spot: the active voice writes there,
    // else the lowest voice of this staff that still waits for a note
    if (filled.length && (dist(filled[0]) === 0 || (!empty.length && dist(filled[0]) === 1))) {
      setFocus(filled[0]);
      void playNote(midiOf(valueOf(filled[0])!));
      return;
    }
    const target = mine && !valueOf(mine) ? mine : (empty[empty.length - 1] ?? mine ?? filled[0]);
    const d = clampDia(target.voice, dia);
    write(target, pitchFromDia(d, alterAt(target.voice, grid.cols[target.voice][target.note], d)));
  };

  /* ---- a piano keyboard ---- */
  const minor = /m$/.test(keySig);
  const nameKey = (f: Focus, midi: number): SpelledPitch => {
    const c = grid.cols[f.voice][f.note];
    const near = [...notes[f.voice].slice(0, f.note).reverse(), ...notes[f.voice].slice(f.note + 1)].filter((p): p is SpelledPitch => !!p);
    return spellKey(reach(midi, voices[f.voice].span), { alters, minor, near: near.slice(0, 1), inForce: (dia) => alterAt(f.voice, c, dia) });
  };
  /** the open voices that begin a note in a column, from the top down */
  const opensAt = (c: number): Focus[] => openVoices.map((voice) => ({ voice, note: noteAt(voice, c) })).filter((f) => isOpen(f) && grid.cols[f.voice][f.note] === c);
  const played = (midis: number[]) => {
    if (disabled || !openVoices.length) return;
    // go on from the note just written; a note that was there before is changed only if it was picked
    const going = typing.current && !!cur;
    if (!going && cur && !aimed.current) return;
    if (midis.length > 1 && openVoices.length > 1) {
      let c = col;
      if (going) do c += 1; while (c < nCols && !opensAt(c).length);
      if (c >= nCols) return;
      const printed = voices.flatMap((v, vi) => (locked[vi][noteAt(vi, c)] ? [notes[vi][noteAt(vi, c)], ...(v.more?.[noteAt(vi, c)] ?? [])] : [])).flatMap((p) => (p ? [midiOf(p)] : []));
      const all = opensAt(c);
      const empty = all.filter((f) => !notes[f.voice][f.note]);
      const down = [...midis].sort((a, b) => b - a);
      // the chord may be played as it is missing, or whole, together with what is printed
      const rest = down.filter((m) => !printed.includes(m));
      const fresh = [down, rest].find((l) => l.length === all.length || l.length === empty.length);
      if (!fresh?.length) return;
      const to = fresh.length === all.length ? all : empty;
      const next = notes.map((line) => [...line]);
      to.forEach((f, i) => (next[f.voice][f.note] = nameKey(f, fresh[i])));
      typing.current = true;
      const last = to.find((f) => f.voice === focus.voice) ?? to[to.length - 1];
      onChange(next, last);
      setFocus(last);
      setReveal((x) => x + 1);
      return;
    }
    const after = notes[focus.voice].findIndex((_, i) => i > focus.note && isOpen({ voice: focus.voice, note: i }));
    if (going && after < 0) return;
    const at = going ? { voice: focus.voice, note: after } : focus;
    if (!isOpen(at)) return;
    typing.current = true;
    write(at, nameKey(at, midis[midis.length - 1]), false);
    if (at !== focus) setReveal((x) => x + 1);
  };
  const piano = usePianoKeys(hostRef, !disabled && openVoices.length > 0, played);
  const other = cur && editable ? otherName(cur, doubles) : null;

  /* ---- keyboard ---- */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k in LETTER_KEYS && !(k === "b" && e.shiftKey)) {
      if (!editable) return;
      const after = notes[focus.voice].findIndex((_, i) => i > focus.note && isOpen({ voice: focus.voice, note: i }));
      const at = flow && typing.current && cur && after >= 0 ? { voice: focus.voice, note: after } : focus;
      typing.current = true;
      // the nearest such note that this voice can reach
      const near = diaOf(nearestTo(LETTER_KEYS[k], 0, cur ?? anchor(focus)));
      const [low, high] = voices[focus.voice].span;
      const dia = near < low ? near + 7 : near > high ? near - 7 : near;
      write(at, pitchFromDia(dia, alterAt(at.voice, grid.cols[at.voice][at.note], dia)));
      if (at !== focus) setReveal((x) => x + 1);
    } else if (e.key === "ArrowUp") nudge(1, e.shiftKey);
    else if (e.key === "ArrowDown") nudge(-1, e.shiftKey);
    else if (e.key === "ArrowRight") travel(1);
    else if (e.key === "ArrowLeft") travel(-1);
    else if (e.key === "Backspace" || e.key === "Delete") write(focus, null, false);
    else if (e.key === "#" || e.key === "+") cur && setAlter(Math.min(2, cur.alter + 1));
    else if (e.key === "-" || e.key === "B") cur && setAlter(Math.max(-2, cur.alter - 1));
    else if (e.key === "0" || e.key === "=" || k === "n") setAlter(0);
    else return;
    e.preventDefault();
  };

  const toneGrid = notes.map((line, vi) =>
    line.map((_, i): CellTone | null => {
      const t = tones?.[vi]?.[i];
      if (t) return t;
      if (!disabled && vi === focus.voice && i === focus.note && isOpen(focus)) return "active";
      return locked[vi][i] && openVoices.length ? "soft" : null;
    })
  );
  const placeholders = disabled
    ? []
    : openVoices
        .map((vi) => ({ voice: vi, note: noteAt(vi, col) }))
        .filter((f) => isOpen(f) && !notes[f.voice][f.note] && grid.cols[f.voice][f.note] === col)
        .map((f) => ({ voice: f.voice, at: anchor(f), active: f.voice === focus.voice }));

  const slot = typeof playSlot === "function" ? playSlot(col) : playSlot;
  const accidentals = [
    ...(doubles ? [{ a: -2, g: "𝄫", he: "במול כפול" }] : []),
    { a: -1, g: "♭", he: "במול" },
    { a: 0, g: "♮", he: "בקר" },
    { a: 1, g: "♯", he: "דיאז" },
    ...(doubles ? [{ a: 2, g: "𝄪", he: "דיאז כפול" }] : []),
  ];

  return (
    <div className="pe" ref={rootRef} onPointerDown={() => setLive(true)} onKeyDown={() => setLive(true)}>
      <div
        className="pe-staff"
        ref={hostRef}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={onKeyDown}
        role="application"
        aria-label={label}
      >
        <Passage
          voices={pv}
          keySig={keySig}
          meter={meter}
          bars={bars}
          numerals={numerals}
          numeralTones={numeralTones}
          numeralKeys={numeralKeys}
          figures={figures}
          brackets={brackets}
          marks={marks}
          symbols={symbols}
          markTones={markTones}
          fermatas={fermatas}
          tones={toneGrid}
          highlight={highlight}
          activeCol={disabled ? null : col}
          placeholders={placeholders}
          onTap={tap}
          steady={openVoices.length > 0}
          tight={tight}
          spaced={spaced}
          roomy={roomy}
          clefs={clefs}
          label={label}
        />
      </div>
      {!disabled && (
        <div className={"pe-bar" + (flow ? " flow" : "") + (flow && !live ? " rest" : "")} dir="rtl" ref={barRef}>
          {extra?.(col)}
          {palette && (
            <div className="pe-palette" dir={paletteText ? "rtl" : "ltr"} role="radiogroup" aria-label={paletteText ? "סוג הצליל" : "דרגת האקורד"}>
              {palette.map((p) => (
                <button
                  key={p}
                  role="radio"
                  aria-checked={(chosen ?? numerals)?.[col] === p}
                  className={"pe-rn" + (paletteText ? " word" : "") + ((chosen ?? numerals)?.[col] === p ? " on" : "")}
                  disabled={numeralLocked?.[col]}
                  onClick={() => onNumeral?.(col, (chosen ?? numerals)?.[col] === p ? null : p)}
                >
                  {paletteText ? paletteText(p) : <NumeralText n={p} />}
                </button>
              ))}
            </div>
          )}
          {openVoices.length > 0 && (
            <div className="pe-row">
              {openVoices.length > 1 && (
                <div className="pe-voices" role="group" aria-label="בחירת קול">
                  {openVoices.map((vi) => (
                    <button
                      key={vi}
                      className={"si-voice" + (focus.voice === vi ? " on" : "") + (notes[vi][noteAt(vi, col)] ? " filled" : "")}
                      onClick={() => {
                        typing.current = false;
                        aimed.current = true;
                        setFocus({ voice: vi, note: noteAt(vi, col) });
                      }}
                    >
                      {voices[vi].name}
                    </button>
                  ))}
                </div>
              )}
              <span className="pe-name" aria-live="polite">
                {cur ? nameHeOf(cur) : ""}
              </span>
              <PianoKeysButton me={piano} other={other} onRename={(p) => write(focus, p)} />
              {slot}
            </div>
          )}
          <div className="pe-row pe-keys" dir="ltr">
            <div className="pe-group">
              <button className="pe-key" onClick={() => travel(-1)} disabled={!canTravel(-1)} aria-label="לתו הקודם">
                ◀
              </button>
              <button className="pe-key" onClick={() => travel(1)} disabled={!canTravel(1)} aria-label="לתו הבא">
                ▶
              </button>
            </div>
            {openVoices.length > 0 ? (
              <>
                <div className="pe-group">
                  <button className="pe-key wide" onClick={() => nudge(1)} disabled={!editable} aria-label="צליל מעלה">
                    ▲
                  </button>
                  <button className="pe-key wide" onClick={() => nudge(-1)} disabled={!editable} aria-label="צליל מטה">
                    ▼
                  </button>
                </div>
                <div className="pe-group">
                  {accidentals.map(({ a, g, he }) => (
                    <button
                      key={a}
                      className={"pe-key" + (cur && cur.alter === a && a !== 0 ? " on" : "")}
                      onClick={() => setAlter(a)}
                      disabled={!cur || !editable}
                      aria-label={he}
                    >
                      {g}
                    </button>
                  ))}
                  <button
                    className="pe-key"
                    onClick={() => write(focus, null, false)}
                    disabled={!cur || !editable}
                    aria-label="מחיקת התו"
                  >
                    ✕
                  </button>
                </div>
              </>
            ) : (
              slot
            )}
          </div>
        </div>
      )}
    </div>
  );
}
