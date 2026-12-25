import { useEffect, useRef } from "react";
import { Formatter, Renderer, Stave, StaveConnector, StaveNote, Voice } from "vexflow";
import { playNote, SeqEvent } from "../engine/audio";
import { addAccidentals, cssVar, elementOf, fitWidth, useRoom, useThemeVersion } from "./engraveBase";
import { drawNumeral } from "./engraveText";

/** One four-voice chord: [VexFlow key, midi] per voice. */
export type Satb = { s: [string, number]; a: [string, number]; t: [string, number]; b: [string, number] };

export const chordSeq = (chords: Satb[], durBeats = 1.4): SeqEvent[] =>
  chords.map((c, i) => ({
    midi: [c.b[1], c.t[1], c.a[1], c.s[1]],
    time: i * durBeats,
    dur: durBeats * 1.04,
    idx: i,
  }));

const hasSign = (c: Satb) => [c.s, c.a, c.t, c.b].some(([key]) => key.length > 3);

/** SATB on a joined grand staff: soprano+alto in treble, tenor+bass in bass,
 *  braced together and formatted as one system so the voices line up vertically -
 *  a single keyboard instrument, not two disconnected lines. */
export function SatbScores({
  chords,
  marks,
  highlight,
  width,
  label,
  accidentalKey,
  keySig,
}: {
  chords: Satb[];
  marks?: (string | undefined)[];
  highlight: number | null;
  width?: number;
  label: string;
  accidentalKey?: string;
  keySig?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const upperEls = useRef<(SVGGElement | null)[]>([]);
  const lowerEls = useRef<(SVGGElement | null)[]>([]);
  const themeVersion = useThemeVersion();
  const room = useRoom(ref);
  const w = fitWidth(width ?? Math.max(300, 90 + chords.length * 58), room, (keySig ? 104 : 74) + chords.reduce((sum, c) => sum + (hasSign(c) ? 44 : 36), 0));

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.innerHTML = "";

    const upperY = 38;
    // staves start at x=16 so the brace (drawn to their left) isn't clipped
    const engrave = (lowerY: number) => {
      host.innerHTML = "";
      const renderer = new Renderer(host, Renderer.Backends.SVG);
      renderer.resize(w, lowerY + 90);
      const context = renderer.getContext();

      const upper = new Stave(16, upperY, w - 22);
      upper.addClef("treble");
      if (keySig) upper.addKeySignature(keySig);
      const lower = new Stave(16, lowerY, w - 22);
      lower.addClef("bass");
      if (keySig) lower.addKeySignature(keySig);
      const noteStart = Math.max(upper.getNoteStartX(), lower.getNoteStartX());
      upper.setNoteStartX(noteStart);
      lower.setNoteStartX(noteStart);
      upper.setContext(context).draw();
      lower.setContext(context).draw();

      // brace + single left line join the two staves into one instrument
      new StaveConnector(upper, lower).setType(StaveConnector.type.BRACE).setContext(context).draw();
      new StaveConnector(upper, lower).setType(StaveConnector.type.SINGLE_LEFT).setContext(context).draw();

      const upperNotes = chords.map(
        (c) => new StaveNote({ keys: [c.a[0], c.s[0]], duration: "w", clef: "treble" })
      );
      const lowerNotes = chords.map(
        (c) => new StaveNote({ keys: [c.b[0], c.t[0]], duration: "w", clef: "bass" })
      );

      const key = keySig ?? accidentalKey ?? "C";
      const upperVoice = new Voice({ numBeats: 4, beatValue: 4 }).setMode(Voice.Mode.SOFT);
      upperVoice.addTickables(upperNotes);
      const lowerVoice = new Voice({ numBeats: 4, beatValue: 4 }).setMode(Voice.Mode.SOFT);
      lowerVoice.addTickables(lowerNotes);
      addAccidentals(upperNotes, chords.map((c) => [c.a[0], c.s[0]]), key, false);
      addAccidentals(lowerNotes, chords.map((c) => [c.b[0], c.t[0]]), key, false);

      // one formatter over both voices → identical x-positions, aligned chords
      new Formatter().joinVoices([upperVoice]).joinVoices([lowerVoice]).format([upperVoice, lowerVoice], upper.getNoteEndX() - noteStart - 24);
      upperVoice.draw(context, upper);
      lowerVoice.draw(context, lower);
      return { renderer, upper, lower, upperNotes, lowerNotes };
    };

    // first pass at the default grand-staff gap; if low treble notes and high
    // bass notes would collide between the staves, push the lower stave down
    let lowerY = 112;
    let engraved = engrave(lowerY);
    {
      const bbBottom = (vn: StaveNote) => {
        const bb = vn.getBoundingBox();
        return bb ? bb.getY() + bb.getH() : -Infinity;
      };
      const bbTop = (vn: StaveNote) => {
        const bb = vn.getBoundingBox();
        return bb ? bb.getY() : Infinity;
      };
      const upperBottom = Math.max(engraved.upper.getYForLine(4), ...engraved.upperNotes.map(bbBottom));
      const lowerTop = Math.min(engraved.lower.getYForLine(0), ...engraved.lowerNotes.map(bbTop));
      const overlap = upperBottom + 10 - lowerTop;
      if (overlap > 0) {
        lowerY += Math.ceil(overlap);
        engraved = engrave(lowerY);
      }
    }
    const { renderer, upper, lower, upperNotes, lowerNotes } = engraved;

    const svg = host.querySelector("svg")!;
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label);
    const notation = cssVar("--notation") || "#2a333e";
    svg.setAttribute("fill", notation);
    svg.setAttribute("stroke", notation);
    // ledger lines ship with a hard-coded stroke="#444" that ignores the
    // theme - strip it so they inherit the notation colour
    svg.querySelectorAll('[stroke="#444"]').forEach((el) => el.removeAttribute("stroke"));
    svg.querySelectorAll('[fill="#444"]').forEach((el) => el.removeAttribute("fill"));

    const bind = (vn: StaveNote, midi: number[]) => {
      const el = elementOf(vn);
      if (el && midi.length) {
        el.style.pointerEvents = "auto";
        el.classList.add("clickable-note");
        el.addEventListener("click", () => void playNote(midi));
      }
      return el;
    };
    upperEls.current = upperNotes.map((vn, i) => bind(vn, [chords[i].a[1], chords[i].s[1]]));
    lowerEls.current = lowerNotes.map((vn, i) => bind(vn, [chords[i].b[1], chords[i].t[1]]));

    // Fit the drawing to what was engraved, by note boxes and not svg.getBBox(),
    // whose font em-boxes overshoot. The numerals stand under the lower staff, as
    // they do in the workbooks and the harmonizer.
    const boxes = (notes: StaveNote[]) => notes.map((vn) => vn.getBoundingBox());
    const noteTop = Math.min(upper.getYForLine(0) - 14, ...boxes(upperNotes).map((bb) => bb.getY() - 4));
    const lowest = Math.max(lower.getYForLine(4), ...boxes(lowerNotes).map((bb) => bb.getY() + bb.getH()));
    const labelY = lowest + 22;
    const ink = cssVar("--ink");
    lowerNotes.forEach((vn, i) => {
      const m = marks?.[i];
      if (m) drawNumeral(svg, m, vn.getAbsoluteX() + 6, labelY, ink, 14.5);
    });
    const noteBottom = marks?.some(Boolean) ? labelY + 7 : Math.max(lower.getYForLine(4) + 14, lowest + 4);
    const top = Math.floor(noteTop);
    const bottom = Math.ceil(noteBottom);
    renderer.resize(w, bottom - top);
    svg.setAttribute("viewBox", `0 ${top} ${w} ${bottom - top}`);
    svg.setAttribute("width", String(w));
    svg.setAttribute("height", String(bottom - top));
  }, [chords, marks, w, label, accidentalKey, keySig, themeVersion]);

  // playback highlight: gold on the active chord's notes in both staves
  useEffect(() => {
    const gold = cssVar("--gold");
    const paint = (els: (SVGGElement | null)[]) =>
      els.forEach((el, i) => {
        if (!el) return;
        const on = i === highlight;
        el.style.fill = on ? gold : "";
        el.style.stroke = on ? gold : "";
      });
    paint(upperEls.current);
    paint(lowerEls.current);
  }, [highlight]);

  return <div className="score" ref={ref} />;
}
