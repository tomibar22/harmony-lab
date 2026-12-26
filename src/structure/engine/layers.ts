/** One passage and the layers under it. Every note knows how deep it reaches; from that
 *  come the thinner versions of the passage, and the reason each note is there. No UI here. */

import type { SeqEvent } from "../../engine/audio";
import { bassTone, parseChord } from "../../engine/chords";
import type { VoiceName } from "../../engine/voiceLeading";
import { noteText } from "../../workbook/notes";
import { Key, SpelledPitch, diaOf, midiOf, nameHeOf } from "../../workbook/pitch";
import { Music, readMusic } from "../../twentieth/engine/music";

/** What a note does for the notes that are deeper than it. */
export type Role = "S" | "P" | "N" | "I" | "A" | "H" | "E" | "R" | "M" | "U" | "T";
export const ROLE_HE: Record<Role, string> = {
  S: "שלד",
  P: "עובר",
  N: "שכן",
  I: "שכן חלקי",
  A: "קפיצה באקורד",
  H: "חזרה",
  E: "הקדמה",
  R: "מעבר אוקטבה",
  M: "קול פנימי",
  U: "לפני השלד",
  T: "אחרי השלד",
};

export type Layered = Music & {
  /** the depth of every attack, voice by voice: "0 2 1 0". 0 is the skeleton. A capital letter
   *  names its role where the notes alone do not tell; a small one puts it in a voice of its own */
  deep: Partial<Record<VoiceName, string>>;
  /** the home note, for the degrees */
  tonic: string;
  /** numerals per column with their depth: "0:I . 2:V6 0:V 0:I" */
  roots?: string;
  /** how the skeleton ends: closed on 1 unless said otherwise */
  ends?: "open" | "free";
  /** columns before which the skeleton is cut and begins again */
  cut?: number[];
  /** from column to column the bass stands still under chords that are not built on it */
  pedal?: [number, number];
  /** two voices trade their notes between these columns */
  cross?: [number, number][];
  /** the same figure in several places: notes of one voice, by their numbers */
  figures?: { voice?: VoiceName; notes: number[] }[];
};

export type LNote = {
  id: string;
  voice: VoiceName;
  /** its number among the attacks of its voice */
  n: number;
  p: SpelledPitch;
  more: SpelledPitch[];
  t: number;
  dur: number;
  col: number;
  lv: number;
  /** a voice inside a voice */
  stream: string;
  role: Role | null;
  /** the deeper notes on both its sides */
  from?: LNote;
  to?: LNote;
};

/** The passage as it is printed, with the numerals of all layers. */
export const surfaceOf = (x: Layered): Music => (x.rn || !x.roots ? x : { ...x, rn: x.roots.replace(/\d:/g, "") });

const apart = (a: SpelledPitch, b: SpelledPitch) => Math.abs(midiOf(a) - midiOf(b));
/** one step of a scale, or half of one */
const step = (a: SpelledPitch, b: SpelledPitch) => apart(a, b) > 0 && apart(a, b) <= 3 && Math.abs(diaOf(a) - diaOf(b)) <= 1;
const sweet = (a: SpelledPitch, b: SpelledPitch) => [0, 3, 4, 5, 7, 8, 9].includes(apart(a, b) % 12);
const same = (a: SpelledPitch, b: SpelledPitch) => midiOf(a) === midiOf(b);

const READ = new WeakMap<Layered, LNote[]>();
export function notesOf(x: Layered): LNote[] {
  const old = READ.get(x);
  if (old) return old;
  const r = readMusic(x);
  const out: LNote[] = [];
  r.names.forEach((voice, v) => {
    const text = x.deep[voice];
    if (!text) return;
    const marks = text.split(/\s+/).filter((t) => t && t !== "|");
    let t = 0;
    let n = 0;
    let held: LNote | null = null;
    r.voices[v].notes.forEach((c, i) => {
      if (c.p) {
        if (held) held.dur += c.dur;
        else {
          const m = /^(\d)([A-Z]?)([a-z]?)$/.exec(marks[n] ?? "");
          if (!m) throw new Error(`${voice} has no depth for note ${n + 1} in "${text}"`);
          held = { id: `${voice}${n}`, voice, n, p: c.p, more: c.more ?? [], t, dur: c.dur, col: r.cols[v][i], lv: Number(m[1]), stream: m[3], role: (m[2] || null) as Role | null };
          out.push(held);
          n += 1;
        }
        if (!c.tie) held = null;
      } else held = null;
      t += c.dur;
    });
    if (marks.length !== n) throw new Error(`${voice}: ${marks.length} depths for ${n} notes`);
  });
  for (const line of linesIn(out)) explain(line);
  READ.set(x, out);
  return out;
}

const linesIn = (notes: LNote[]) => {
  const by = new Map<string, LNote[]>();
  for (const n of notes) by.set(n.voice + n.stream, [...(by.get(n.voice + n.stream) ?? []), n]);
  return [...by.values()];
};

/** Why every note of one line is there, from its two deeper neighbours. */
function explain(line: LNote[]) {
  const top = Math.max(...line.map((n) => n.lv));
  for (const n of line) if (n.lv === 0) n.role ??= "S";
  for (let k = 1; k <= top; k++) {
    let run: LNote[] = [];
    let a: LNote | undefined;
    const close = (b?: LNote) => {
      if (run.length) judge(run, a, b);
      run = [];
      a = b;
    };
    for (const n of line) {
      if (n.lv < k) close(n);
      else if (n.lv === k) run.push(n);
    }
    close();
  }
}

function judge(run: LNote[], a?: LNote, b?: LNote) {
  for (const n of run) [n.from, n.to] = [a, b];
  const put = (n: LNote, role: Role) => (n.role ??= role);
  if (!a || !b) return run.forEach((n) => put(n, a || b ? (a ? "T" : "U") : "M"));
  const path = [a, ...run, b].map((n) => n.p);
  const turns = path.slice(1).map((p, i) => midiOf(p) - midiOf(path[i]));
  const way = Math.sign(midiOf(b.p) - midiOf(a.p));
  const walks = path.slice(1).every((p, i) => same(p, path[i]) || step(p, path[i]));
  // in one direction, step by step, from here to there
  if (way && walks && turns.every((d) => d === 0 || Math.sign(d) === way)) return run.forEach((n) => put(n, same(n.p, a.p) ? "H" : same(n.p, b.p) ? "E" : "P"));
  const back = same(a.p, b.p);
  run.forEach((n) => {
    if (same(n.p, a.p)) return put(n, "H");
    if (back && step(n.p, a.p)) return put(n, "N");
    if (same(n.p, b.p)) return put(n, "E");
    if ((n === run[run.length - 1] && step(n.p, b.p)) || (n === run[0] && step(n.p, a.p))) return put(n, "I");
    if (apart(n.p, a.p) % 12 === 0 || apart(n.p, b.p) % 12 === 0) return put(n, "R");
    if (sweet(n.p, a.p) || sweet(n.p, b.p)) return put(n, "A");
  });
}

export const depthOf = (x: Layered) => Math.max(1, ...notesOf(x).map((n) => n.lv));

const heard = new WeakMap<Layered, Map<number, LNote[]>>();
/** The notes that reach a layer. Each is held until the next one of its line. */
export function layer(x: Layered, depth: number): LNote[] {
  const all = notesOf(x);
  if (depth >= depthOf(x)) return all;
  const known = heard.get(x) ?? new Map<number, LNote[]>();
  heard.set(x, known);
  if (!known.has(depth)) {
    const end = Math.max(...all.map((n) => n.t + n.dur));
    known.set(depth, linesIn(all.filter((n) => n.lv <= depth)).flatMap((l) => l.map((n, i) => ({ ...n, dur: (l[i + 1]?.t ?? end) - n.t }))));
  }
  return known.get(depth)!;
}

/** A layer as sound, every note in its own place in time. */
export function layerSeq(x: Layered, depth: number): SeqEvent[] {
  const notes = layer(x, depth);
  const most = Math.max(2, new Set(notes.map((n) => n.voice + n.stream)).size + Math.max(0, ...notes.map((n) => n.more.length)));
  return notes.map((n) => ({ midi: [n.p, ...n.more].map(midiOf), time: n.t, dur: n.dur, idx: n.col, vel: (n.voice === "s" ? 0.95 : 0.8) * Math.sqrt(n.more.length + 1) * Math.sqrt(2 / most) }));
}

/** The whole passage, with one layer standing out of it. */
export function outSeq(seq: SeqEvent[], x: Layered, depth: number): SeqEvent[] {
  const strong = layer(x, depth);
  const soft = seq.map((e) => ({ ...e, vel: (e.vel ?? 0.7) * 0.42 }));
  return [...soft, ...strong.map((n): SeqEvent => ({ midi: midiOf(n.p), time: n.t, dur: Math.max(n.dur * 0.5, Math.min(n.dur, 1)), idx: n.col, vel: n.voice === "s" ? 0.95 : 0.75 }))].sort((p, q) => p.time - q.time);
}

/* ---------------- numerals and degrees ---------------- */

export type Root = { col: number; lv: number; label: string };
export const rootsOf = (x: Layered): Root[] =>
  (x.roots ?? "").split(/\s+/).filter((t) => t && t !== "|").flatMap((t, col) => {
    const m = /^(\d):(.+)$/.exec(t);
    return m ? [{ col, lv: Number(m[1]), label: m[2] }] : [];
  });

export const degreeOf = (x: Pick<Layered, "tonic">, p: SpelledPitch) => ((p.letter - "CDEFGAB".indexOf(x.tonic[0])) % 7 + 7) % 7 + 1;

/* ---------------- words ---------------- */

const at = (n?: LNote) => (n ? nameHeOf(n.p) : "");
/** One sentence about a note, for whoever touches it. */
export function tell(n: LNote): string {
  const who = nameHeOf(n.p);
  const deeper = n.from && n.to;
  switch (n.role) {
    case "S": return `${who}: צליל של השלד.`;
    case "P": return `${who}: עובר בין ${at(n.from)} ל־${at(n.to)}.`;
    case "N": return `${who}: שכן של ${at(n.from)}.`;
    case "I": return `${who}: שכן חלקי, ${step(n.p, n.to!.p) ? `נוחת על ${at(n.to)}` : `יוצא מ־${at(n.from)}`}.`;
    case "A": return `${who}: קפיצה באקורד${deeper ? `, בין ${at(n.from)} ל־${at(n.to)}` : ""}.`;
    case "H": return `${who}: עדיין ${at(n.from)}, הצליל חוזר.`;
    case "E": return `${who}: מקדים את ${at(n.to)}.`;
    case "R": return `${who}: אותו צליל באוקטבה אחרת.`;
    case "M": return `${who}: צליל של קול פנימי.`;
    case "U": return `${who}: בדרך אל ${at(n.to)}, הצליל הראשון של השלד.`;
    case "T": return `${who}: אחרי שהשלד כבר נסגר.`;
    default: return who;
  }
}

/* ---------------- back into notation ---------------- */

const VALUES: [number, string][] = [[4, "w"], [3, "h."], [2, "h"], [1.5, "q."], [1, "q"], [0.75, "e."], [0.5, "e"], [0.25, "s"]];
/** A line of notes as text, cut and tied at the barlines. */
export function lineText(notes: { p: SpelledPitch | null; dur: number }[], bar?: number): string {
  const out: string[] = [];
  let t = 0;
  let last = "";
  const near = (x: number) => Math.round(x * 1e4) / 1e4;
  for (const n of notes) {
    let left = near(n.dur);
    while (left > 1e-6) {
      const room = bar ? near(bar - (t % bar)) : left;
      const part = Math.min(left, room);
      const [d, name] = VALUES.find(([v]) => v <= part + 1e-6) ?? [part, "?"];
      if (name === "?") throw new Error(`no value for ${part}`);
      left = near(left - d);
      t = near(t + d);
      if (name !== last) out.push((last = name));
      out.push((n.p ? noteText(n.p) : "-") + (n.p && left > 1e-6 ? "~" : ""));
      if (bar && Math.abs(t % bar) < 1e-6) out.push("|");
    }
  }
  if (out[out.length - 1] === "|") out.pop();
  return out.join(" ");
}

/** A layer set down as plain chords, without its rhythm: what is left when time is taken out. */
export function plain(x: Layered, depth: number): Music {
  const notes = layer(x, depth).filter((n) => !n.stream);
  const cols = [...new Set(notes.map((n) => n.col))].sort((a, b) => a - b);
  const names = (["s", "a", "t", "b"] as const).filter((v) => notes.some((n) => n.voice === v));
  const text = (v: VoiceName) => {
    const mine = notes.filter((n) => n.voice === v);
    const lead = cols.indexOf(mine[0].col);
    return lineText([...(lead ? [{ p: null, dur: lead * 2 }] : []), ...mine.map((n, i) => ({ p: n.p, dur: 2 * ((mine[i + 1] ? cols.indexOf(mine[i + 1].col) : cols.length) - cols.indexOf(n.col)) }))]);
  };
  return { sig: x.sig, bpm: 60, ...Object.fromEntries(names.map((v) => [v, text(v)])) };
}

/* ---------------- does the picture fit the harmony ---------------- */

const SHARPS_OF: Record<string, number> = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, "F#": 6, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6 };
export const keyIn = (x: Pick<Layered, "tonic" | "sig">): Pick<Key, "tonic" | "mode"> => ({
  tonic: { letter: "CDEFGAB".indexOf(x.tonic[0]), alter: x.tonic[1] === "b" ? -1 : x.tonic[1] === "#" ? 1 : 0 },
  mode: SHARPS_OF[x.tonic] === (x.sig ?? 0) ? "major" : "minor",
});
const pc = (p: Pick<SpelledPitch, "letter" | "alter">) => ((midiOf({ ...p, octave: 4 }) % 12) + 12) % 12;

/** Where the numerals and the notes disagree, in words. Nothing: they agree. */
export function quarrels(x: Layered): string[] {
  const r = readMusic(x);
  const notes = notesOf(x);
  const out: string[] = [];
  const key = keyIn(x);
  for (const root of rootsOf(x)) {
    const spec = parseChord(root.label, key);
    const tones = new Set(spec.tones.map(pc));
    r.names.forEach((v, i) => {
      const k = r.voices[i].notes.findIndex((_, j) => r.cols[i][j] <= root.col && (r.cols[i][j + 1] ?? Infinity) > root.col);
      const cell = r.voices[i].notes[k];
      if (!cell?.p) return;
      const here = [cell.p, ...(cell.more ?? [])];
      if (v === "b" && x.pedal && root.col >= x.pedal[0] && root.col <= x.pedal[1]) return;
      if (v === "b") { const low = here.reduce((p, q) => (midiOf(q) < midiOf(p) ? q : p)); if (pc(low) !== pc(bassTone(spec))) out.push(`${root.label} at ${root.col}: bass is ${noteText(low)}`); }
      for (const p of here) {
        if (tones.has(pc(p))) continue;
        const known = notes.filter((n) => n.voice === v && n.col <= root.col).pop();
        // an inner voice that nobody asked about may pass, lean on a neighbour, or be late
        const [was, then] = [k - 1, k + 1].map((j) => { const c = r.voices[i].notes[j]; return c?.p ? [c.p, ...(c.more ?? [])] : []; });
        if (!known && (v === "a" || v === "t") && then.some((q) => step(q, p)) && was.some((q) => step(q, p) || same(q, p))) continue;
        if (v !== "b" && known && known.role !== "S" && known.lv > root.lv) continue;
        out.push(`${root.label} at ${root.col}: ${v} has ${noteText(p)}`);
      }
    });
  }
  return out;
}

/** What is wrong with the depths of a passage. Nothing: every note has its reason. */
export function doubts(x: Layered): string[] {
  const notes = notesOf(x);
  const out = notes.filter((n) => !n.role).map((n) => `${n.id} ${noteText(n.p)} has no reason (between ${n.from && noteText(n.from.p)} and ${n.to && noteText(n.to.p)})`);
  const alone = readMusic(x).names.length === 1;
  const frame = (v: VoiceName) => notes.filter((n) => n.lv === 0 && (v === "b" && alone ? n.stream === "b" : n.voice === v && !n.stream));
  const top = frame("s");
  const low = frame("b");
  if (!top.length) out.push("no skeleton");
  if (x.ends !== "free") {
    // the skeleton of a melody goes down by step, and begins again only after a cut
    top.slice(1).forEach((n, i) => {
      const a = top[i];
      if (x.cut?.some((c) => a.col < c && n.col >= c)) return;
      if (diaOf(a.p) - diaOf(n.p) !== 1) out.push(`the skeleton goes ${noteText(a.p)} ${noteText(n.p)}`);
    });
    const last = degreeOf(x, top[top.length - 1].p);
    if ((x.ends === "open") === (last === 1)) out.push(`ends on ${last}`);
    if (low.length && x.ends !== "open" && degreeOf(x, low[low.length - 1].p) !== 1) out.push("the bass does not come home");
  }
  if (x.roots) { const n = x.roots.split(/\s+/).filter((t) => t && t !== "|").length; const c = readMusic(x).onsets.length; if (n !== c) out.push(`${n} numerals for ${c} columns`); }
  return [...out, ...quarrels(x)];
}
