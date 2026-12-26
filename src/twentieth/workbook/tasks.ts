/** The exercises of this book as data, and how their answers are found. No UI here. */

import type { VoiceName } from "../../engine/voiceLeading";
import type { Notes } from "../../workbook/PassageEditor";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";
import { Fn, TIE_HE, Tie, fnOf, tieOf } from "../engine/axis";
import { greekOf } from "../engine/greek";
import { Kind, centreOf, handsOf, isKind, rootOf } from "../engine/kinds";
import { Music, readMusic } from "../engine/music";
import { reflectSpelled, spellMidi } from "../engine/rows";
import { ORNAMENT_HE, crossings, ornaments } from "../engine/ornament";
import { Remark, RuleId, Want, checkMusic } from "../engine/rules";
import { CYCLE_HE, DRAWER_HE, addedOf, FAMILY_HE, FOURTHS_HE, SEVENTH_WORD, TRIAD_HE, Cycle, Tension, cycleOf, drawerOf, familyOf, fourthsOf, mod12, pairsOf, secondsOf, seventhOf, tensionOf, thirdsOf, triadOf } from "../engine/sonority";
import { symbolAt, upperName } from "../engine/changes";
import { memberOf, readSymbol, rootPc, showSort, showSymbol, sortOf } from "../engine/symbols";
import { ScaleId, numeral, scaleOf, scalePcs, spell } from "../engine/scales";
import { note } from "../../workbook/notes";

type Named = { /** the name of the key, the mode or the material */ key?: string };

/** Build one chord on the keys of a piano. */
export type KeysItem = Named & { kind: "keys"; prompt: string; given?: string; range: [string, string]; flats?: boolean; want: Want[]; model: string; why: string };
/** Write one or more lines of a passage. The music here is a model solution. */
export type WriteItem = Music & Named & { kind: "write"; prompt: string; open: VoiceName[]; hints?: Partial<Record<VoiceName, number[]>>; want: Want[]; why: string };
export type Ask =
  | "tension" | "triad" | "seventh" | "family" | "fourths" | "seconds" | "drawer" | "cycle" | "root" | "size" | "height" | "added" | "upper" | "lower" | "ornament" | "step" | "greek" | "tie"
  /** the chord symbol itself, or only its kind; the symbols are then not shown */
  | "symbol" | "sort"
  /** which member of its chord the lowest or the highest note is */
  | { member: "low" | "high" }
  /** the triad of the right hand against the root of the symbol */
  | "over"
  | { mirror: string }
  | { fn: string }
  | { degree: [string, ScaleId] }
  | { given: (string | null)[] };
/** Name every chord, or every step between two. */
export type LabelItem = Music & Named & { kind: "label"; prompt: string; ask: Ask; palette: string[]; fixed?: number[]; why: string };
export type Find = { is: Kind } | { out: [string, ScaleId] } | { tell: [string, ScaleId] } | { cycle: Cycle } | { holds: Tension } | { ornament: true } | { cross: true } | { fn: [string, Fn] } | { step: number[] } | { tie: Tie } | { cols: number[] }
  /** notes of the melody that are these members of their chord, or that lie outside its scale */
  | { member: string[] } | { outside: true };
export type TapItem = Music & Named & { kind: "tap"; prompt: string; find: Find; why: string };
export type HuntItem = Music & Named & { kind: "hunt"; /** what the passage set out to do */ prompt: string; want: Want[]; plant: RuleId | null; fix?: Pick<Music, "s" | "a" | "t" | "b">; why: string };
export type EarItem = Music & { kind: "ear"; prompt: string; options: string[]; answer: number; why: string; scores?: Music[]; is?: Want[] };
export type QuizItem = Named & { kind: "quiz"; prompt: string; options: string[]; answer: number; why: string; music?: Music; scores?: Music[]; mark?: number[]; is?: Want[] };
export type OpenItem = { kind: "open"; prompt: string; steps: string[]; music?: Music };
export type TcItem = KeysItem | WriteItem | LabelItem | TapItem | HuntItem | EarItem | QuizItem | OpenItem;
export type TcExercise = { id: string; title: string; instructions: string; items: TcItem[] };
export type TcWorkbook = { unit: number; title: string; lede: string; exercises: TcExercise[] };

/* ---------------- naming ---------------- */

/** One word for each class of tension, for a button. */
export const TENSION_WORD: Record<Tension, string> = { open: "פתוח", soft: "רך", fourth: "קוורטה", mild: "מתון", tritone: "טריטון", sharp: "חריף" };
export const secondsWord = (form: string) => [...form].map((x) => (x === "M" ? "גדולה" : "קטנה")).join(" ו");

export function labelAnswer(it: LabelItem): (string | null)[] {
  const r = readMusic(it);
  const m = r.chords.map((c) => c.map(midiOf));
  const ask = it.ask;
  if (typeof ask === "object" && "given" in ask) return ask.given;
  const each = (f: (x: number[], c: number) => string | null | undefined) => m.map((x, c) => (x.length ? (f(x, c) ?? null) : null));
  // one answer for every symbol, at the place where it is written
  const written = (c: number) => (c && symbolAt(it, c) === symbolAt(it, c - 1) ? null : symbolAt(it, c));
  if (ask === "symbol" || ask === "sort") return m.map((_, c) => { const t = written(c); return t && (ask === "symbol" ? showSymbol(t) : showSort(t)); });
  if (typeof ask === "object" && "member" in ask) return each((x, c) => { const t = symbolAt(it, c); return t && memberOf(readSymbol(t), ask.member === "low" ? x[0] : x[x.length - 1]); });
  if (ask === "over") {
    const s = r.names.indexOf("s");
    return m.map((_, c) => { const n = r.voices[s].notes[r.cols[s].indexOf(c)]; const t = symbolAt(it, c); return n?.p && t ? upperName(readSymbol(t), [n.p, ...(n.more ?? [])].map(midiOf)) : null; });
  }
  if (typeof ask === "object" && "mirror" in ask) return each((x, c) => (x.length === 1 ? nameHeOf(reflectSpelled(r.chords[c][0], note(ask.mirror))) : null));
  if (typeof ask === "object" && "fn" in ask) return each((x) => { const at = centreOf(x); return at === null ? null : fnOf(at, mod12(midiOf(note(`${ask.fn}4`)))); });
  if (typeof ask === "object") {
    const pcs = scalePcs(`${ask.degree[0]}4`, ask.degree[1]);
    return each((x) => {
      const root = rootOf(x);
      return root === null ? null : numeral(pcs.indexOf(root) + 1, triadOf(x)?.q ?? null);
    });
  }
  if (ask === "ornament") return ornaments(it).map((o) => (o && o !== "chord" ? ORNAMENT_HE[o] : null));
  switch (ask) {
    // how far the top note came, and how its chord stands to the one before it
    case "step": return each((x, c) => (c && m[c - 1].length ? String(Math.abs(x[x.length - 1] - m[c - 1][m[c - 1].length - 1])) : null));
    case "tie": return each((x, c) => { const [a, b] = [c ? centreOf(m[c - 1]) : null, centreOf(x)]; return a === null || b === null ? null : TIE_HE[tieOf(a, b)]; });
    case "greek": return each((x) => greekOf(x)?.g);
    case "tension": return each((x) => TENSION_WORD[tensionOf(x[x.length - 1] - x[0])]);
    case "size": return each((x) => String(x[x.length - 1] - x[0]));
    // the triad in one hand of a polychord
    case "upper": case "lower": return each((x, c) => {
      const h = handsOf(x);
      const t = h && triadOf(ask === "upper" ? h.high : h.low);
      const p = t && r.chords[c].find((q) => mod12(midiOf(q)) === t.root);
      return p && `${nameHeOf(p)}${t.q === "m" ? " מינור" : ""}`;
    });
    // what was laid beside a triad that stands on the bass
    case "added": return each((x) => {
      const a = addedOf(x);
      return a && a.root === mod12(Math.min(...x)) ? a.added.map((s) => ({ 2: "2", 5: "4", 6: "♯4", 9: "6" })[s] ?? "?").join("+") : triadOf(x) ? "נקי" : null;
    });
    case "height": return each((x) => (thirdsOf(x) ? String(2 * new Set(x.map(mod12)).size - 1) : null));
    case "triad": return each((x) => (triadOf(x) ? TRIAD_HE[triadOf(x)!.q] : null));
    case "seventh": return each((x) => (seventhOf(x) ? SEVENTH_WORD[seventhOf(x)!.q] : null));
    case "family": return each((x) => FAMILY_HE[familyOf(x)]);
    case "fourths": return each((x) => FOURTHS_HE[fourthsOf(x)?.form ?? ""]);
    case "seconds": return each((x) => (secondsOf(x) ? secondsWord(secondsOf(x)!.form) : null));
    case "drawer": return each((x) => DRAWER_HE[drawerOf(x)]);
    case "root": return each((x, c) => { const pc = rootOf(x); const p = r.chords[c].find((q) => mod12(midiOf(q)) === pc); return p && nameHeOf(p); });
    case "cycle": {
      const roots = m.map(rootOf);
      return roots.map((x, i) => (i && x !== null && roots[i - 1] !== null ? CYCLE_HE[cycleOf(roots[i - 1]!, x)] : null));
    }
  }
}
/** extension of a tertian chord, for a word on a button */
export const sizeWord = (m: number[]) => ({ 3: "משולש", 4: "ספטאקורד", 5: "נונאקורד", 6: "אקורד 11", 7: "אקורד 13" })[thirdsOf(m) ? new Set(m.map(mod12)).size : 0] ?? null;

export function tapAnswer(it: TapItem): number[] {
  const r = readMusic(it);
  const f = it.find;
  if ("cols" in f) return f.cols;
  if ("cross" in f) return crossings(it);
  if ("ornament" in f) return ornaments(it).flatMap((o, c) => (o && o !== "chord" ? [c] : []));
  const m = r.chords.map((c) => c.map(midiOf));
  const at = (ok: (x: number[], c: number) => boolean) => m.flatMap((x, c) => (x.length && ok(x, c) ? [c] : []));
  if ("is" in f) return at((x) => isKind(x, f.is));
  if ("fn" in f) { const home = mod12(midiOf(note(`${f.fn[0]}4`))); return at((x) => { const c = centreOf(x); return c !== null && fnOf(c, home) === f.fn[1]; }); }
  if ("tie" in f) return at((x, c) => { const [a, b] = [c ? centreOf(m[c - 1]) : null, centreOf(x)]; return a !== null && b !== null && tieOf(a, b) === f.tie; });
  if ("step" in f) return at((x, c) => c > 0 && m[c - 1].length > 0 && f.step.includes(Math.abs(x[x.length - 1] - m[c - 1][m[c - 1].length - 1])));
  if ("holds" in f) return at((x) => pairsOf(x).some((p) => p.tension === f.holds));
  const fresh = (c: number) => r.voices.flatMap((v, vi) => { const n = v.notes[r.cols[vi].indexOf(c)]; return n?.p ? [n.p, ...(n.more ?? [])].map((p) => mod12(midiOf(p))) : []; });
  if ("member" in f || "outside" in f) {
    const s = r.names.indexOf("s");
    return m.flatMap((_, c) => {
      const n = r.voices[s].notes[r.cols[s].indexOf(c)];
      const t = symbolAt(it, c);
      if (!n?.p || !t || (r.voices[s].notes[r.cols[s].indexOf(c) - 1]?.tie)) return [];
      const y = readSymbol(t);
      const hit = "member" in f ? f.member.includes(memberOf(y, midiOf(n.p))) : !scaleOf(sortOf(y).scale).semis.includes(mod12(midiOf(n.p) - rootPc(y)));
      return hit ? [c] : [];
    });
  }
  if ("out" in f) {
    const pcs = scalePcs(`${f.out[0]}4`, f.out[1]);
    return at((_, c) => fresh(c).some((x) => !pcs.includes(x)));
  }
  if ("tell" in f) {
    const t = mod12(midiOf(spell(`${f.tell[0]}4`, f.tell[1])[scaleOf(f.tell[1]).tell! - 1]));
    return at((_, c) => fresh(c).includes(t));
  }
  const roots = m.map(rootOf);
  return at((_, c) => c > 0 && roots[c] !== null && roots[c - 1] !== null && cycleOf(roots[c - 1]!, roots[c]!) === f.cycle);
}

/* ---------------- building and writing ---------------- */

const chordOf = (text: string): Music => ({ s: `w ${text.split(/\s+/).join("+")}` });
export const keysNotes = (it: KeysItem) => ({ given: (it.given?.split(/\s+/) ?? []).map(note), model: it.model.split(/\s+/).map(note) });
export const checkKeys = (it: KeysItem, midis: number[]): Remark[] =>
  checkMusic(chordOf(midis.map((m) => { const p = spellLike(m, it); return `${"CDEFGAB"[p.letter]}${p.alter > 0 ? "#".repeat(p.alter) : "b".repeat(-p.alter)}${p.octave}`; }).join(" ")), it.want);

/** A key of the piano, spelled as the exercise spells it. */
export function spellLike(midi: number, it: KeysItem): SpelledPitch {
  const { given, model } = keysNotes(it);
  const known = [...given, ...model].find((p) => mod12(midiOf(p)) === mod12(midi));
  if (!known) return spellMidi(midi, it.flats);
  const octave = known.octave + (midi - midiOf(known)) / 12;
  return { ...known, octave };
}

/** The page a student starts from: the open lines are empty but for the hints. */
export function startOf(it: WriteItem): Notes {
  const r = readMusic(it);
  return r.voices.map((v, vi) => v.notes.map((n, i) => (it.open.includes(r.names[vi]) && !it.hints?.[r.names[vi]]?.includes(i) ? null : n.p)));
}

const VALUE: [number, string][] = [[4, "w"], [3, "h."], [2, "h"], [1.5, "q."], [1, "q"], [0.75, "e."], [0.5, "e"], [0.25, "s"]];
const nameOf = (p: SpelledPitch) => `${"CDEFGAB"[p.letter]}${p.alter > 0 ? "#".repeat(p.alter) : "b".repeat(-p.alter)}${p.octave}`;

/** What a student wrote, as a passage. Missing notes are silent. */
export function written(it: WriteItem, notes: Notes): Music {
  const r = readMusic(it);
  const lines = Object.fromEntries(
    r.names.map((n, vi) => {
      let [bar, left] = [0, r.bars?.[0] ?? Infinity];
      const out: string[] = [];
      r.voices[vi].notes.forEach((x, i) => {
        if (left <= 1e-6) {
          out.push("|");
          bar += 1;
          left = r.bars![bar];
        }
        left -= x.dur;
        const value = VALUE.find(([d]) => Math.abs(d - x.dur) < 1e-6)?.[1] ?? "3e";
        const p = notes[vi][i];
        const next = notes[vi][i + 1];
        out.push(value, x.rest ? "-" : p ? [p, ...(x.more ?? [])].map(nameOf).join("+") + (x.tie && next && midiOf(next) === midiOf(p) ? "~" : "") : "_");
      });
      return [n, out.join(" ")];
    })
  );
  return { sig: it.sig, meter: it.meter, ...(it.changes && { changes: it.changes }), ...lines };
}

export const checkWritten = (it: WriteItem, notes: Notes) => checkMusic(written(it, notes), it.want);
export const fixOf = (it: HuntItem): Music => ({ ...it, ...it.fix });
export const huntAnswer = (it: HuntItem): Remark | null => (it.plant ? (checkMusic(it, it.want).find((r) => r.rule === it.plant) ?? null) : null);

/** The scores to choose from. What they leave out, such as the meter and the signature, is as in the music that is heard. */
export const scoresOf = (it: EarItem): Music[] | undefined => it.scores?.map((m) => ({ ...(it.meter && !m.meters && { meter: it.meter }), sig: it.sig, bpm: it.bpm, swing: it.swing, click: it.click, count: it.count, ...m }));
