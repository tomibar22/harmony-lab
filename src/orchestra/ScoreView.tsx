import "./orchestra.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { Annotation, Articulation, Barline, Beam, Curve, Dot, Formatter, Fraction, Renderer, Stave, StaveConnector, StaveLine, StaveNote, StaveTie, Tremolo, Tuplet, Voice } from "../components/vex";
import { addAccidentals, cssVar, elementOf, useRoom, useThemeVersion } from "../components/engraveBase";
import { PlayIcon, StopIcon } from "../components/icons";
import { keyOf, midiOf, vexKeyOf } from "../workbook/pitch";
import type { SpelledPitch } from "../workbook/pitch";
import { Clef, partName } from "./engine/instruments";
import { OPart, OrchScore, ONote, clefFor, hitsOf, readScore, written, writtenSig } from "./engine/score";
import { useOrchestra } from "./engine/sound";

const VEX_DUR: Record<string, [string, number]> = {
  "4": ["w", 0], "3": ["h", 1], "2": ["h", 0], "1.5": ["q", 1], "1": ["q", 0], "0.75": ["8", 1], "0.5": ["8", 0], "0.25": ["16", 0], "0.375": ["16", 1], "0.125": ["32", 0],
  "0.333333": ["8", 0], "0.666667": ["q", 0], "0.166667": ["16", 0],
};
const durOf = (d: number) => VEX_DUR[String(Math.round(d * 1e6) / 1e6)] ?? ["q", 0];
const isTriplet = (d: number) => [0.333333, 0.666667, 0.166667].includes(Math.round(d * 1e6) / 1e6);

const ART_TEXT: Record<string, string> = { pizz: "pizz.", arco: "arco", trem: "trem.", pont: "sul pont.", tasto: "sul tasto", sord: "con sord.", legno: "col legno", harm: "harm.", spicc: "spicc.", flz: "flz.", mute: "mute", stopped: "+", open: "open" };

/** One staff of the score: a part, or one hand of a part on two staves. */
type Staff = { part: number; clef: Clef; notes: ONote[]; pick: (p: SpelledPitch[]) => SpelledPitch[]; sig: number; first: boolean; grand?: "top" | "bottom"; /** a right hand, braced to the left one under it */ brace?: true; /** a left hand: its name is that of the right one */ quiet?: true };

function staffsOf(parts: OPart[], sig: number, asWritten: boolean): Staff[] {
  const out: Staff[] = [];
  parts.forEach((p, pi) => {
    // an instrument an octave away from its notes is written so even in a score at concert pitch
    const octave = !!p.i.writes && p.i.writes[1] % 12 === 0;
    const shown = (q: SpelledPitch[]) => (asWritten || octave ? q.map((x) => written(p.i, x)) : q);
    const s = asWritten ? writtenSig(p.i, sig) : sig;
    if (p.hand) {
      const all = p.notes.flatMap((n) => (n.p ? n.p.map(midiOf) : []));
      const clef = clefFor({ ...p.i, clefs: p.hand === "r" ? ["treble", "bass"] : ["bass", "treble"] }, all);
      out.push({ part: pi, clef, notes: p.notes, pick: shown, sig: s, first: true, ...(p.hand === "r" ? { brace: true as const } : { quiet: true as const }) });
    } else if (p.i.grand) {
      out.push({ part: pi, clef: "treble", notes: p.notes, pick: (q) => shown(q).filter((x) => midiOf(x) >= 60), sig: s, first: true, grand: "top" });
      out.push({ part: pi, clef: "bass", notes: p.notes, pick: (q) => shown(q).filter((x) => midiOf(x) < 60), sig: s, first: false, grand: "bottom" });
    } else {
      const all = p.notes.flatMap((n) => (n.p ? shown(n.p).map(midiOf) : []));
      out.push({ part: pi, clef: clefFor(p.i, all), notes: p.notes, pick: shown, sig: s, first: true });
    }
  });
  return out;
}

/** The bars of a part: notes by bar, from the meter (or one bar when there is none). */
function barsOf(notes: ONote[], barLen: number, lead = 0): ONote[][] {
  const bars: ONote[][] = [];
  for (const n of notes) (bars[lead ? (n.start < lead - 1e-6 ? 0 : 1 + Math.floor((n.start - lead) / barLen + 1e-6)) : Math.floor(n.start / barLen + 1e-6)] ??= []).push(n);
  return bars.map((b) => b ?? []);
}

/** A score for many instruments. A tap on a name plays that part alone; a second tap brings the others back. */
export function ScoreView({ score, caption, label = "השמיעו", only: fixedOnly }: { score: OrchScore; caption?: string; label?: string; /** start with these parts alone */ only?: number[] }) {
  const parts = readScore(score);
  const transposes = parts.some((p) => p.i.writes && p.i.writes[1] % 12 !== 0);
  const [asWritten, setWritten] = useState(false);
  const [alone, setAlone] = useState<Set<number> | null>(fixedOnly ? new Set(fixedOnly) : null);
  const player = useOrchestra();
  const box = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const room = useRoom(box);
  const theme = useThemeVersion();
  const els = useRef<{ el: SVGGElement; at: number; part: number }[]>([]);
  const [rows, setRows] = useState<{ y: number; h: number; part: number; grand?: string }[][]>([]);

  const meter = score.meter ?? [4, 4];
  const barLen = (meter[0] * 4) / meter[1];
  const staffs = useMemo(() => staffsOf(parts, score.sig ?? 0, asWritten), [parts, score.sig, asWritten]);
  const LABEL = room < 520 ? 58 : 92;

  useEffect(() => {
    const el = host.current;
    if (!el || room === 0) return;
    el.innerHTML = "";
    els.current = [];
    const W = room - LABEL;
    // an upbeat: what the first bar of the first part holds, when it is less than a bar
    const first = parts[0]?.bars[0] ?? barLen;
    const lead = first > 1e-6 && first < barLen - 1e-6 && (parts[0]?.bars.length ?? 0) > 1 ? first : 0;
    const byStaff = staffs.map((s) => barsOf(s.notes, barLen, lead));
    const nBars = Math.max(...byStaff.map((b) => b.length));
    // how wide each bar wants to be: the busiest staff decides
    const want = Array.from({ length: nBars }, (_, b) => 26 + Math.max(...byStaff.map((bars) => (bars[b] ?? []).reduce((a, n) => a + (n.dur < 0.5 ? 17 : n.dur < 1 ? 21 : 26), 0))));
    // what the clef, the signature and the meter take, before the first note of a system
    const LEAD = 14 + Math.max(...staffs.map((s) => {
      const st = new Stave(0, 0, 400).addClef(s.clef === "percussion" ? "percussion" : s.clef);
      if (s.clef !== "percussion") st.addKeySignature(keyOf(s.sig, "major").vex);
      st.addTimeSignature(`${meter[0]}/${meter[1]}`);
      return st.getNoteStartX();
    }));
    const systems: number[][] = [];
    let cur: number[] = [];
    let used = LEAD;
    for (let b = 0; b < nBars; b++) {
      if (cur.length && used + want[b] > W) { systems.push(cur); cur = []; used = LEAD; }
      cur.push(b);
      used += want[b];
    }
    if (cur.length) systems.push(cur);

    const STEP = 90;
    const GAP = 46;
    const height = systems.length * (staffs.length * STEP + GAP) + 20;
    const renderer = new Renderer(el, Renderer.Backends.SVG);
    renderer.resize(W, height);
    const ctx = renderer.getContext();
    const notation = cssVar("--notation") || "#2a333e";
    const layout: { y: number; h: number; part: number; grand?: string }[][] = [];

    systems.forEach((bars, si) => {
      const top = 10 + si * (staffs.length * STEP + GAP);
      const total = bars.reduce((a, b) => a + want[b], 0);
      const scale = (W - 8 - LEAD) / total;
      layout.push(staffs.map((s, k) => ({ y: top + k * STEP + 28, h: 42, part: s.part, grand: s.quiet ? "bottom" : s.brace ? "top" : s.grand })));
      let x = 2;
      const firstStaves: Stave[] = [];
      const slurs = new Map<number, StaveNote>();
      bars.forEach((b, bi) => {
        const w = want[b] * scale + (bi === 0 ? LEAD : 0);
        const staves = staffs.map((s, k) => {
          const st = new Stave(x, top + k * STEP, w);
          if (bi === 0) {
            st.addClef(s.clef);
            if (s.clef !== "percussion") st.addKeySignature(keyOf(s.sig, "major").vex);
            if (si === 0) st.addTimeSignature(`${meter[0]}/${meter[1]}`);
          }
          if (b === nBars - 1) st.setEndBarType(Barline.type.END);
          return st;
        });
        const startX = Math.max(...staves.map((st) => st.getNoteStartX()));
        staves.forEach((st) => { st.setNoteStartX(startX); st.setContext(ctx).draw(); });
        if (bi === 0) firstStaves.push(...staves);

        const voices: Voice[] = [];
        const extras: (() => void)[] = [];
        staffs.forEach((s, k) => {
          // a hand with nothing to play in a bar gets one rest for the whole bar
          const raw = byStaff[k][b] ?? [];
          const ns = raw.some((n) => n.p && s.pick(n.p).length) ? raw : [];
          const filled = ns.length ? ns : [{ p: null, start: b * barLen, dur: b === 0 && lead ? lead : barLen, art: "arco", dyn: 4 } as ONote];
          const vexNotes = filled.map((n) => {
            const pitches = n.p ? s.pick(n.p) : [];
            const [d, dots] = n.p || ns.length ? durOf(n.dur) : ["w", 0];
            const rest = !pitches.length;
            const keys = rest ? [s.clef === "bass" ? "d/3" : s.clef === "alto" ? "c/4" : s.clef === "tenor" ? "a/3" : "b/4"] : s.clef === "percussion" ? ["c/5"] : pitches.map(vexKeyOf);
            const sn = new StaveNote({ keys, duration: d + (rest ? "r" : ""), clef: s.clef === "percussion" ? "treble" : s.clef, autoStem: !rest });
            if (dots) Dot.buildAndAttach([sn], { all: true });
            if (!rest) {
              if (n.stacc) sn.addModifier(new Articulation("a.").setPosition(3));
              if (n.accent) sn.addModifier(new Articulation("a>").setPosition(3));
              if (n.art === "harm") sn.addModifier(new Articulation("ah").setPosition(3));
              if (n.art === "trem" && s.first) sn.addModifier(new Tremolo(3));
            }
            if (s.first || s.grand === "bottom") {
              if (n.mark && (s.grand !== "bottom")) sn.addModifier(new Annotation(n.mark).setFont("Times New Roman", 14, "bold", "italic").setVerticalJustification(Annotation.VerticalJustify.BOTTOM));
              if (n.artMark && s.grand !== "bottom") sn.addModifier(new Annotation(ART_TEXT[n.artMark] ?? n.artMark).setFont("Times New Roman", 12, "normal", "italic").setVerticalJustification(Annotation.VerticalJustify.TOP));
            }
            return { sn, n, rest, pitches };
          });
          addAccidentals(vexNotes.map((v) => (v.rest || s.clef === "percussion" ? null : v.sn)), vexNotes.map((v) => (v.rest ? [] : v.pitches.map(vexKeyOf))), keyOf(s.sig, "major").vex, true);
          const voice = new Voice({ numBeats: meter[0], beatValue: meter[1] }).setMode(Voice.Mode.SOFT);
          voice.addTickables(vexNotes.map((v) => v.sn));
          voices.push(voice);
          // triplets, beams, ties and slurs are drawn once the notes have their places
          const trip: StaveNote[][] = [];
          let run: StaveNote[] = [];
          vexNotes.forEach((v) => { if (isTriplet(v.n.dur)) { run.push(v.sn); if (run.length === 3) { trip.push(run); run = []; } } });
          const tuplets = trip.map((t) => new Tuplet(t));
          const beams = Beam.generateBeams(vexNotes.map((v) => v.sn), { groups: meter[1] === 8 ? [new Fraction(3, 8)] : [new Fraction(1, 4)], beamRests: false });
          extras.push(() => {
            beams.forEach((bm) => bm.setContext(ctx).draw());
            tuplets.forEach((t) => t.setContext(ctx).draw());
            vexNotes.forEach((v, vi) => {
              const next = vexNotes[vi + 1];
              if (v.n.tie && next && !v.rest && !next.rest) new StaveTie({ firstNote: v.sn, lastNote: next.sn, firstIndexes: v.pitches.map((_, i) => i), lastIndexes: v.pitches.map((_, i) => i) }).setContext(ctx).draw();
              if (v.n.gliss && next && !v.rest && !next.rest) new StaveLine({ firstNote: v.sn, lastNote: next.sn, firstIndexes: [0], lastIndexes: [0] }).setText("gliss.").setContext(ctx).draw();
              // a slur may cross bar lines, but not the end of a system
              if (v.n.slurFrom && !v.rest) slurs.set(k, v.sn);
              if (v.n.slurTo && !v.rest && slurs.has(k)) {
                new Curve(slurs.get(k)!, v.sn, { thickness: 2 }).setContext(ctx).draw();
                slurs.delete(k);
              }
              const g = elementOf(v.sn);
              if (g && !v.rest) els.current.push({ el: g, at: v.n.start, part: s.part });
            });
          });
          voice.setStave(staves[k]);
        });
        const fmt = new Formatter();
        voices.forEach((v) => fmt.joinVoices([v]));
        fmt.format(voices, Math.max(40, staves[0].getNoteEndX() - startX - 12));
        voices.forEach((v, k) => v.draw(ctx, staves[k]));
        extras.forEach((f) => f());
        x += w;
      });
      // a line binds the system, a bracket each family, a brace each instrument on two staves
      if (firstStaves.length > 1) new StaveConnector(firstStaves[0], firstStaves[firstStaves.length - 1]).setType("singleLeft").setContext(ctx).draw();
      staffs.forEach((s, k) => {
        if ((s.grand === "top" || s.brace) && firstStaves[k + 1]) new StaveConnector(firstStaves[k], firstStaves[k + 1]).setType("brace").setContext(ctx).draw();
      });
      let from = 0;
      for (let k = 1; k <= staffs.length; k++) {
        const fam = (j: number) => parts[staffs[j].part].i.family;
        if (k === staffs.length || fam(k) !== fam(from)) {
          if (k - from > 1 || staffs.length > 2) new StaveConnector(firstStaves[from], firstStaves[k - 1]).setType("bracket").setContext(ctx).draw();
          from = k;
        }
      }
    });
    const svg = el.querySelector("svg")!;
    svg.setAttribute("fill", notation);
    svg.setAttribute("stroke", notation);
    svg.setAttribute("role", "img");
    setRows(layout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [staffs, room, theme, barLen]);

  // the notes that sound now, lit
  useEffect(() => {
    const accent = cssVar("--accent");
    for (const { el, at } of els.current) {
      const on = player.at !== null && Math.abs(at - player.at) < 1e-6;
      el.style.fill = on ? accent : "";
      el.style.stroke = on ? accent : "";
    }
  }, [player.at]);

  // muted parts fade
  useEffect(() => {
    for (const { el, part } of els.current) el.style.opacity = alone && !alone.has(part) ? "0.32" : "";
  }, [alone, rows]);

  const hits = useMemo(() => hitsOf(score, alone ? (p) => alone.has(p) : undefined), [score, alone]);
  const toggle = (p: number, with2?: number) => {
    player.stop();
    setAlone((a) => (a && a.has(p) ? null : new Set(with2 === undefined ? [p] : [p, with2])));
  };

  return (
    <div className="or-score">
      <div className="or-score-bar">
        <button className={`play-btn${player.playing ? " playing" : ""}`} onClick={() => (player.playing ? player.stop() : void player.play(hits, score.bpm ?? 80))}>
          {player.playing ? <StopIcon /> : <PlayIcon />}
          {player.playing ? "עצרו" : alone ? `רק ${parts[[...alone][0]].name ?? parts[[...alone][0]].i.he}` : label}
        </button>
        {alone && <button className="play-opt" onClick={() => { player.stop(); setAlone(null); }}>כולם</button>}
        {transposes && (
          <span className="or-toggle" role="group" aria-label="איך לקרוא">
            <button className={asWritten ? "" : "on"} onClick={() => setWritten(false)}>צליל נשמע</button>
            <button className={asWritten ? "on" : ""} onClick={() => setWritten(true)}>צליל כתוב</button>
          </span>
        )}
      </div>
      <div className="or-score-body" dir="ltr" ref={box}>
        <div className="or-names" style={{ width: LABEL }}>
          {rows.flatMap((sys, si) =>
            sys.filter((r) => r.grand !== "bottom").map((r) => {
              const p = parts[r.part];
              const name = p.name ?? (asWritten ? partName(p.i) : p.i.he);
              return (
                <button key={`${si}-${r.part}`} className={"or-name" + (alone?.has(r.part) ? " on" : alone ? " off" : "")} style={{ top: r.y - 8, height: r.grand ? 90 + 20 : 20 }} onClick={() => toggle(r.part, parts[r.part].hand === "r" ? r.part + 1 : undefined)} title="לשמוע לבד">
                  {name}
                </button>
              );
            })
          )}
        </div>
        <div className="or-staves" ref={host} />
      </div>
      {caption && <p className="or-caption">{caption}</p>}
    </div>
  );
}
