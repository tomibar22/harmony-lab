import { useEffect, useMemo, useRef } from "react";
import { Articulation, Barline, Beam, Dot, Formatter, Modifier, Parenthesis, Renderer, Stave, StaveNote, TickContext, Tuplet, Voice } from "../components/vex";
import { cssVar, elementOf, useRoom, useThemeVersion } from "../components/engraveBase";
import { Beat, Layer, ROLE_HE, barOf, countOf, layersOf, unitOf } from "./engine/line";
import { UNIT_QUARTERS, writeLine } from "./engine/notes";

const LEAD = 14;
const NAMES = 46;
/** bars of a line, and how wide one of them must be */
function measure(layers: Layer[], bar: number) {
  const beats = layers[0].line.beats;
  const most = Math.max(...layers.map((l) => Math.max(...Array.from({ length: Math.ceil(beats / bar) }, (_, i) => l.line.groups.filter((g) => g.t >= i * bar - 1e-6 && g.t < (i + 1) * bar - 1e-6).reduce((n, g) => n + g.cells.length, 0)))));
  return { bars: Math.ceil(beats / bar - 1e-6), least: Math.max(110, most * 15 + 26), good: Math.max(150, most * 23 + 30) };
}

/** The same strokes in ordinary notation, one line for every layer but the foot. */
export function RhythmStaff({ beat, at, label = "הדפוס בתווים" }: { beat: Beat; at?: number | null; label?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const room = useRoom(host);
  const theme = useThemeVersion();
  const layers = useMemo(() => layersOf(beat).filter((l) => l.role !== "pulse"), [beat]);
  const drawn = useRef<{ t: number; len: number; el: SVGGElement }[]>([]);
  const bar = barOf(beat);

  useEffect(() => {
    const el = host.current;
    if (!el || !room) return;
    el.innerHTML = "";
    drawn.current = [];
    const { bars, least, good } = measure(layers, bar);
    const names = layers.length > 1 ? NAMES : 0;
    const inner = room - names - LEAD - 8;
    const per = Math.max(1, Math.min(bars, Math.floor(inner / least)));
    const rows = Math.ceil(bars / per);
    const width = Math.min(good * 1.25, inner / per);
    const GAP = 62;
    const system = layers.length * GAP + 26;
    const renderer = new Renderer(el, Renderer.Backends.SVG);
    renderer.resize(room, rows * system + 20);
    const ctx = renderer.getContext();
    const svg = el.querySelector("svg")!;
    const ink = cssVar("--notation") || "#2a333e";
    svg.setAttribute("fill", ink);
    svg.setAttribute("stroke", ink);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label);
    layers.forEach(({ line, role }, li) => {
      const written = writeLine(line, unitOf(beat));
      const signs = new Set(line.strokes.map((s) => (s.sign === "o" || s.sign === "O" ? "low" : "high")));
      const two = signs.size > 1;
      for (let b = 0; b < bars; b++) {
        const x = LEAD + names + (b % per) * width;
        const y = Math.floor(b / per) * system + li * GAP - 4;
        const stave = new Stave(x, y, width);
        stave.setConfigForLines([0, 1, 2, 3, 4].map((i) => ({ visible: i === 2 })));
        stave.setBegBarType(b % per ? Barline.type.NONE : Barline.type.SINGLE);
        stave.setEndBarType(b === bars - 1 ? Barline.type.END : Barline.type.SINGLE);
        stave.setContext(ctx).draw();
        if (names && b % per === 0) {
          const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
          t.setAttribute("x", String(LEAD + names - 8));
          t.setAttribute("y", String(stave.getYForLine(2) + 4));
          t.setAttribute("text-anchor", "end");
          t.setAttribute("class", "rh-staff-name");
          t.textContent = ROLE_HE[role];
          svg.appendChild(t);
        }
        const [notes, beams, tuplets, when]: [StaveNote[], Beam[], Tuplet[], { t: number; len: number }[]] = [[], [], [], []];
        for (const c of written) {
          if (c.t < b * bar - 1e-6 || c.t >= (b + 1) * bar - 1e-6) continue;
          const made = c.glyphs.map((g, i) => {
            const low = g.sign === "o" || g.sign === "O";
            const key = g.rest || !two ? "b/4" : low ? "a/4" : "c/5";
            const n = new StaveNote({ keys: g.sign === "b" && !g.rest ? ["a/4", "c/5"] : [key], duration: g.rest ? `${g.dur}r` : g.dur, dots: g.dots, stemDirection: role === "left" ? -1 : 1 });
            if (g.dots) Dot.buildAndAttach([n], { all: true });
            if (g.sign === "X" || g.sign === "O") n.addModifier(new Articulation("a>").setPosition(role === "left" ? Modifier.Position.BELOW : Modifier.Position.ABOVE), 0);
            if (g.sign === "g") Parenthesis.buildAndAttach([n]);
            when.push({ t: g.t, len: (c.glyphs[i + 1]?.t ?? c.t + c.span) - g.t });
            return n;
          });
          notes.push(...made);
          // strokes shorter than a quarter hang on one beam, also over a rest between them
          const short = (i: number) => /^(8|16|32)$/.test(c.glyphs[i].dur);
          const from = c.glyphs.findIndex((g, i) => !g.rest && short(i));
          let to = c.glyphs.length - 1;
          while (to > from && (c.glyphs[to].rest || !short(to))) to--;
          const run = made.slice(from, to + 1);
          if (from >= 0 && run.length > 1 && c.glyphs.slice(from, to + 1).every((_, i) => short(from + i))) beams.push(new Beam(run));
          if (c.tuplet && made.length > 1) tuplets.push(new Tuplet(made, { numNotes: c.tuplet.num, notesOccupied: c.tuplet.of, bracketed: !beams.some((x) => x.getNotes().length === made.length) }));
        }
        // short beats that are felt together hang together
        if (beat.feel) {
          const starts = countOf(beat);
          const home = (t: number) => starts.filter((x) => x <= (t % bar) + 1e-6).length;
          for (let i = 0; i < notes.length; ) {
            let to = i;
            while (to < notes.length && !notes[to].isRest() && notes[to].getDuration() === "8" && home(when[to].t) === home(when[i].t)) to++;
            if (to - i > 1) beams.push(new Beam(notes.slice(i, to)));
            i = Math.max(to, i + 1);
          }
        }
        const voice = new Voice({ numBeats: 4, beatValue: 4 }).setMode(Voice.Mode.SOFT);
        voice.addTickables(notes);
        new Formatter().joinVoices([voice]).format([voice], width - 20);
        notes.forEach((n) => n.setStave(stave));
        const [x0, wide] = [x + 16, width - 26];
        notes.forEach((n, i) => {
          const tc = n.getTickContext() as TickContext;
          const alone = when[i].len >= bar - 1e-6 && n.isRest();
          tc.setX(tc.getX() + x0 + (alone ? wide / 2 - 6 : ((when[i].t - b * bar) / bar) * wide) - n.getAbsoluteX());
        });
        voice.draw(ctx, stave);
        beams.forEach((q) => q.setContext(ctx).draw());
        tuplets.forEach((q) => q.setTupletLocation(role === "left" ? -1 : 1).setContext(ctx).draw());
        notes.forEach((n, i) => { const g = elementOf(n); if (g && !n.isRest()) drawn.current.push({ ...when[i], el: g }); });
      }
    });
    svg.setAttribute("viewBox", `0 0 ${room} ${rows * system + 20}`);
  }, [layers, room, theme, bar, beat, label]);

  useEffect(() => {
    const lit = cssVar("--gold");
    for (const { t, len, el } of drawn.current) {
      const on = at !== null && at !== undefined && at >= t - 1e-6 && at < t + len - 1e-6;
      el.style.fill = on ? lit : "";
      el.style.stroke = on ? lit : "";
    }
  }, [at, room, theme, layers]);

  return <div ref={host} className="rh-staff" dir="ltr" data-quarters={UNIT_QUARTERS[unitOf(beat)]} />;
}
