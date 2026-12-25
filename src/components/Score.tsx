import { useEffect, useMemo, useRef } from "react";
import { BarNote, Barline, Beam, Dot, Formatter, Renderer, Stave, StaveNote, StaveTie, Voice } from "vexflow";
import { playNote } from "../engine/audio";
import { addAccidentals, cssVar, elementOf, fitWidth, useRoom, useThemeVersion } from "./engraveBase";
import { drawDegree, drawFigures, drawNumeral, drawWord } from "./engraveText";

export type ScoreNote = {
  keys: string[];            // VexFlow keys, e.g. ["c/4"] or ["g/3","b/3","d/4"]
  duration?: string;         // "w" | "h" | "q" | "8" | "16" (default "w")
  dots?: number;
  midi: number[];            // for click-playback + sequencing
  kind?: "stable" | "active" | "plain";
  beam?: string;             // notes sharing a beam id get beamed together
  degree?: string;           // scale-degree number drawn with a caret above
  mark?: string;             // plain marking above (P, N, ½ …)
  sub?: string;              // Hebrew label below
  fig?: string;              // figured-bass numbers below, stacked ("6/4" → 6 over 4)
  tie?: boolean;             // tie this note to the next one
  bar?: boolean;             // entry is a barline, not a note (keys/midi ignored)
};

type Props = {
  notes: ScoreNote[];
  clef?: "treble" | "bass";
  keySig?: string;           // VexFlow key signature, e.g. "F", "Bb", "Am"
  timeSig?: string;          // VexFlow time signature, e.g. "3/4", "6/8"
  even?: boolean;            // space notes uniformly instead of by duration (for value charts)
  accidentalKey?: string;    // key context for automatic accidentals (default keySig or "C")
  width?: number;
  clickable?: boolean;
  highlightIndex?: number | null;
  ariaLabel?: string;
};

type LineProps = Props & { opens?: boolean };

/** The narrowest a staff can be set: room for the notes, and for the words under
 *  them (which may take two rows) and over them. */
function leastWidth(notes: ScoreNote[], lead: number): number {
  const sum = (f: (n: ScoreNote) => number) => notes.reduce((t, n) => t + f(n), 0);
  const heads = sum((n) => (n.bar ? 14 : /[♯♭#b]/.test(n.keys.map((k) => k.slice(1)).join("")) ? 38 : n.duration && n.duration !== "w" ? 24 : 28));
  const subs = sum((n) => (n.sub ? n.sub.length * 6.4 + 10 : 0)) / 1.8;
  const marks = sum((n) => (n.mark ? n.mark.length * 8 + 10 : 0));
  return Math.ceil(lead + Math.max(heads, subs, marks));
}

/** marks that name a chord or a beat stand in one row; P, N, AP… hug their note */
const ROW_MARK = /^([IVXivx♭♯°]|It|Ger|Fr|CT|A6)|[\u0590-\u05ff]/;

const leadOf = (keySig?: string, timeSig?: string) => 62 + (keySig ? 30 : 0) + (timeSig ? 24 : 0);

/** Whole measures gathered into lines that fit the room, as [from, to) pairs. */
function breakLines(notes: ScoreNote[], room: number, keySig?: string, timeSig?: string): [number, number][] {
  const lines: [number, number][] = [];
  let from = 0;
  let to = 0;
  for (let i = 0; i <= notes.length; i++) {
    if (i < notes.length && !notes[i].bar) continue;
    if (to > from && leastWidth(notes.slice(from, i), leadOf(keySig, from === 0 ? timeSig : undefined)) > room && !notes[to - 1].tie) {
      lines.push([from, to]);
      from = to + 1;
    }
    to = i;
  }
  if (from < notes.length) lines.push([from, notes.length]);
  return lines;
}

/** A line of music. On a phone a metred line that would have to be shrunk is
 *  broken at its barlines instead. */
export function Score(props: Props) {
  const { notes, keySig, timeSig, highlightIndex = null } = props;
  const box = useRef<HTMLDivElement>(null);
  const room = useRoom(box);
  const tight = room > 0 && !!timeSig && notes.some((n) => n.bar) && leastWidth(notes, leadOf(keySig, timeSig)) > room * 1.15;
  const lines = useMemo(
    () => (tight ? breakLines(notes, room, keySig, timeSig) : [[0, notes.length] as [number, number]]).map(([a, b]) => ({ a, b, notes: a === 0 && b === notes.length ? notes : notes.slice(a, b) })),
    [notes, room, keySig, timeSig, tight]
  );
  return (
    <div ref={box}>
      {lines.map((l, i) => (
        <ScoreLine
          key={l.a}
          {...props}
          notes={l.notes}
          width={lines.length > 1 ? room : props.width}
          opens={i === 0}
          highlightIndex={highlightIndex !== null && highlightIndex >= l.a && highlightIndex < l.b ? highlightIndex - l.a : null}
        />
      ))}
    </div>
  );
}

function ScoreLine({
  notes,
  clef = "treble",
  keySig,
  timeSig,
  even = false,
  accidentalKey,
  width,
  clickable = true,
  highlightIndex = null,
  ariaLabel,
  opens = true,
}: LineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const noteEls = useRef<(SVGGElement | null)[]>([]);
  const themeVersion = useThemeVersion();
  const room = useRoom(ref);
  const asked = width ?? Math.max(300, 90 + notes.length * 58);
  const w = fitWidth(asked, room, leastWidth(notes, leadOf(keySig, timeSig)));

  // engrave
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.innerHTML = "";

    const renderer = new Renderer(host, Renderer.Backends.SVG);
    renderer.resize(w, 240); // trimmed below, once the content is known
    const context = renderer.getContext();

    const stave = new Stave(4, 32, w - 10);
    stave.addClef(clef);
    if (keySig) stave.addKeySignature(keySig);
    if (timeSig && opens) stave.addTimeSignature(timeSig);
    // a staff without a metre is a diagram, not a measure: no closing barline
    stave.setBegBarType(Barline.type.NONE);
    stave.setEndBarType(timeSig ? Barline.type.SINGLE : Barline.type.NONE);
    // a long label under or over the first note must not run into the clef
    const wide = Math.max((notes[0]?.sub?.length ?? 0) * 6, (notes[0]?.mark?.length ?? 0) * 7);
    if (wide > 44) stave.setNoteStartX(stave.getNoteStartX() + Math.min(40, wide / 2 - 20));
    stave.setContext(context).draw();

    if (notes.length === 0) {
      // signature-only staff (e.g. circle-of-fifths panel)
      const svg = host.querySelector("svg")!;
      const notation0 = cssVar("--notation") || "#2a333e";
      svg.setAttribute("fill", notation0);
      svg.setAttribute("stroke", notation0);
      if (ariaLabel) svg.setAttribute("aria-label", ariaLabel);
      noteEls.current = [];
      const y = stave.getYForLine(0) - 24;
      const h = stave.getYForLine(4) + 24 - y;
      renderer.resize(w, h);
      svg.setAttribute("viewBox", `0 ${y} ${w} ${h}`);
      return;
    }

    const vexNotes = notes.map((n) => {
      if (n.bar) return new BarNote();
      const sn = new StaveNote({ keys: n.keys, duration: n.duration ?? "w", clef });
      if (n.dots) Dot.buildAndAttach([sn], { all: true });
      return sn;
    });

    const voice = new Voice({ numBeats: 4, beatValue: 4 });
    voice.setMode(Voice.Mode.SOFT);
    voice.addTickables(vexNotes);
    addAccidentals(
      vexNotes.map((vn) => (vn instanceof StaveNote ? vn : null)),
      notes.map((n) => (n.bar ? null : n.keys)),
      keySig ?? accidentalKey ?? "C",
      !!timeSig
    );

    const beams: Beam[] = [];
    let group: StaveNote[] = [];
    let groupId: string | undefined;
    const flushBeam = () => {
      if (group.length > 1) beams.push(new Beam(group));
      group = [];
      groupId = undefined;
    };
    notes.forEach((n, i) => {
      if (n.beam && n.beam === groupId) group.push(vexNotes[i] as StaveNote);
      else {
        flushBeam();
        if (n.beam) {
          groupId = n.beam;
          group = [vexNotes[i] as StaveNote];
        }
      }
    });
    flushBeam();

    new Formatter(even ? { softmaxFactor: 1 } : undefined).joinVoices([voice]).format([voice], stave.getNoteEndX() - stave.getNoteStartX() - 26);
    voice.draw(context, stave);
    beams.forEach((b) => b.setContext(context).draw());
    notes.forEach((n, i) => {
      const a = vexNotes[i];
      const b = vexNotes[i + 1];
      if (n.tie && a instanceof StaveNote && b instanceof StaveNote) {
        // tie only the notes the two entries share (a held voice inside a chord)
        const firstIndexes: number[] = [];
        const lastIndexes: number[] = [];
        n.keys.forEach((k, ki) => {
          const li = notes[i + 1].keys.indexOf(k);
          if (li >= 0) {
            firstIndexes.push(ki);
            lastIndexes.push(li);
          }
        });
        if (firstIndexes.length) {
          new StaveTie({ firstNote: a, lastNote: b, firstIndexes, lastIndexes }).setContext(context).draw();
        }
      }
    });

    const svg = host.querySelector("svg")!;
    svg.setAttribute("role", "img");
    if (ariaLabel) svg.setAttribute("aria-label", ariaLabel);

    // theme recolor: VexFlow paints via fill/stroke inherited from the svg root
    const notation = cssVar("--notation") || "#2a333e";
    svg.setAttribute("fill", notation);
    svg.setAttribute("stroke", notation);

    const colorOf = (kind?: ScoreNote["kind"]) =>
      kind === "stable" ? cssVar("--stable") : kind === "active" ? cssVar("--accent") : notation;

    noteEls.current = vexNotes.map((vn, i) => {
      const el = elementOf(vn);
      const n = notes[i];
      if (el) {
        if (n.kind && n.kind !== "plain") {
          el.style.fill = colorOf(n.kind);
          el.style.stroke = colorOf(n.kind);
        }
        if (clickable && n.midi.length) {
          // the svg root ships with pointer-events="none" - re-enable on the note group
          el.style.pointerEvents = "auto";
          el.classList.add("clickable-note");
          el.addEventListener("click", () => void playNote(n.midi));
        }
      }
      return el;
    });

    // ledger lines (and a few other primitives) ship with a hard-coded
    // stroke="#444" that ignores the theme - strip it so they inherit the
    // notation colour like everything else
    svg.querySelectorAll('[stroke="#444"]').forEach((el) => el.removeAttribute("stroke"));
    svg.querySelectorAll('[fill="#444"]').forEach((el) => el.removeAttribute("fill"));

    // labels drawn inside the SVG so responsive scaling keeps alignment.
    // Degrees and marks sit just above the staff (or the highest notehead),
    // not at a fixed height - a fixed y left them floating far above the staff.
    const staffTop = stave.getYForLine(0);
    const staffBottom = stave.getYForLine(4);
    const boxes = vexNotes.map((vn) => (vn instanceof StaveNote ? vn.getBoundingBox() : null));
    const noteTops = boxes.map((bb) => (bb ? bb.getY() : staffTop));
    const noteBottoms = boxes.map((bb) => (bb ? bb.getY() + bb.getH() : staffBottom));
    // the clef's own curl reaches above the staff, so the row starts over it
    const labelY = Math.min(staffTop - 14, ...noteTops.map((y) => y - 10));
    const figY = Math.max(staffBottom, ...noteBottoms) + 18;
    // content extent tracking so the SVG can be trimmed to what was engraved -
    // the fixed canvas left a large blank band above and below the staff
    let extTop = Math.min(staffTop - 14, ...noteTops.map((y) => y - 4));
    let extBottom = Math.max(staffBottom + 20, ...noteBottoms.map((y) => y + 4));
    const subs: { x: number; text: string }[] = [];
    const ink = cssVar("--ink");
    const rows = Math.max(0, ...notes.map((n) => n.fig?.split("/").length ?? 0));
    vexNotes.forEach((vn, i) => {
      const n = notes[i];
      if (n.bar) return;
      const x = vn.getAbsoluteX() + 6;
      if (n.degree) {
        drawDegree(svg, n.degree, x, labelY, colorOf(n.kind), 15);
        extTop = Math.min(extTop, labelY - 20);
      }
      if (n.mark) {
        const y = ROW_MARK.test(n.mark) ? labelY : Math.min(staffTop - 6, noteTops[i] - 6);
        if (/[\u0590-\u05ff]/.test(n.mark)) drawWord(svg, n.mark, x, y, colorOf(n.kind), 12.5);
        else drawNumeral(svg, n.mark, x, y, colorOf(n.kind), 14.5);
        extTop = Math.min(extTop, y - 17);
      }
      if (n.fig) {
        // a lone figure sits on the lower row, where the "3" of 5/3 would be
        const digits = n.fig.split("/");
        drawFigures(svg, digits, x, figY + (rows - digits.length) * 13.5, ink, 14);
        extBottom = Math.max(extBottom, figY + (rows - 1) * 13.5 + 5);
      }
      if (n.sub) subs.push({ x, text: n.sub });
    });

    // words flow below everything else; a word that would run into its
    // neighbour takes the next row down, and none may leave the page
    if (subs.length) {
      const soft = cssVar("--ink-soft");
      const base = extBottom + 13;
      const ends: number[] = [];
      subs.forEach(({ x, text }) => {
        const el = drawWord(svg, text, x, base, soft, 12.5);
        const half = el.getComputedTextLength() / 2;
        const at = Math.min(w - 3 - half, Math.max(3 + half, x));
        let row = ends.findIndex((end) => at - half >= end + 7);
        if (row < 0) row = ends.length;
        ends[row] = at + half;
        el.setAttribute("x", String(at));
        el.setAttribute("y", String(base + row * 16));
      });
      extBottom = base + (ends.length - 1) * 16 + 5;
    }

    // trim the canvas to the engraved content - no dead space above or below
    const top = Math.floor(extTop);
    const bottom = Math.ceil(extBottom);
    renderer.resize(w, bottom - top);
    svg.setAttribute("viewBox", `0 ${top} ${w} ${bottom - top}`);
    svg.setAttribute("width", String(w));
    svg.setAttribute("height", String(bottom - top));
  }, [notes, clef, keySig, timeSig, even, accidentalKey, w, clickable, ariaLabel, opens, themeVersion]);

  // playback highlight (group-level fill/stroke override, restoring the kind colour)
  useEffect(() => {
    const gold = cssVar("--gold");
    const colorOf = (kind?: ScoreNote["kind"]) =>
      kind === "stable" ? cssVar("--stable") : kind === "active" ? cssVar("--accent") : "";
    noteEls.current.forEach((el, i) => {
      if (!el) return;
      if (i === highlightIndex) {
        el.style.fill = gold;
        el.style.stroke = gold;
      } else {
        el.style.fill = colorOf(notes[i]?.kind);
        el.style.stroke = colorOf(notes[i]?.kind);
      }
    });
  }, [highlightIndex, notes]);

  return <div className="score" ref={ref} />;
}
