/** Life over the skeleton: passing tones, neighbours, chord skips and
 *  suspensions, laid on a finished setting.
 *
 *  Every free voice gets, chord by chord, all the small moves its two chord
 *  tones allow. A search over the whole piece then picks which voices move and
 *  when, listening to every moment - the beats and what falls between them -
 *  so a fifth hidden between two eighths is heard as well as one on the beat.
 *  The result is read once more, independently, before anyone sees it. */

import { ChordSpec, chroma, mod12 } from "../../engine/chords";
import { FigureKind } from "../../engine/figuration";
import { RANGES, VOICES, VOICE_HE, VoiceName } from "../../engine/voiceLeading";
import { Key, SpelledPitch, diaOf, midiOf, nameHeOf, pitchFromDia, spellScale } from "../../workbook/pitch";
import type { Setting } from "./engine";
import type { Timed } from "./time";

export type Kind = "passing" | "neighbor" | "suspension" | "skip" | "anticipation";
export const KINDS: Kind[] = ["passing", "neighbor", "suspension", "skip", "anticipation"];
export type Motion = "none" | "gentle" | "flowing";

export type Note = {
  p: SpelledPitch;
  /** counted from the beginning of the piece, in quarters */
  at: number;
  dur: number;
  slot: number;
  /** what an ornamental note is doing; null for the skeleton's own */
  kind: FigureKind | null;
  /** held into the next note */
  tie?: boolean;
};

/** One small move: `at` is the slot where it is heard. */
export type Figure = { slot: number; voice: VoiceName; id: string; kind: Kind; /** "4–3" and the like */ figure?: string };

export type Decorated = { voices: Record<VoiceName, Note[]>; figures: Figure[] };

export type Taste = {
  motion: Motion;
  kinds?: Kind[];
  /** "slot:voice" → id of a figure that must be there, or "-" for none */
  pins?: Record<string, string>;
  /** other numbers give other versions */
  variant?: number;
};

export const pinKey = (slot: number, voice: VoiceName) => `${slot}:${voice}`;

/* ================= the small moves of one voice ================= */

type Event = { p: SpelledPitch; m: number; at: number; dur: number; kind: FigureKind | null };

/** What a voice does during one slot. */
type Cell = {
  events: Event[];
  /** begins with the note of the slot before, held */
  late: boolean;
  /** its last note is held into the next slot */
  tie: boolean;
  figures: Figure[];
  cost: number;
};

const EPS = 1e-6;
const isTone = (spec: ChordSpec, p: SpelledPitch) => spec.tones.some((t) => chroma(t) === chroma(p));

/** How the note between is spelled: the key's own way first, the chord's way
 *  when the chord has that letter, and never a step wider than a whole tone. */
function spellings(dia: number, from: SpelledPitch, to: SpelledPitch, spec: ChordSpec, key: Key, next: ChordSpec | null): { p: SpelledPitch; cost: number }[] {
  const bare = pitchFromDia(dia);
  const fits = (p: SpelledPitch) =>
    [from, to].every((q) => {
      const d = Math.abs(midiOf(p) - midiOf(q));
      return d === 1 || d === 2;
    });
  const own = spec.tones.find((t) => t.letter === bare.letter);
  if (own) {
    const p = { ...bare, alter: own.alter };
    return fits(p) ? [{ p, cost: 0 }] : [];
  }
  const scale = spellScale({ ...key.tonic, octave: 4 }, key.mode, "natural");
  const plain = scale.find((t) => t.letter === bare.letter)!.alter;
  const degree = ((((bare.letter - key.tonic.letter) % 7) + 7) % 7) + 1;
  const up = diaOf(to) > diaOf(from) || (diaOf(to) === diaOf(from) && dia < diaOf(to));
  const out: { p: SpelledPitch; cost: number }[] = [];
  const offer = (alter: number, cost: number) => {
    const p = { ...bare, alter };
    if (!fits(p) || out.some((x) => x.p.alter === alter)) return;
    const jars = next?.tones.some((t) => t.letter === p.letter && t.alter !== alter) ? 0.7 : 0;
    out.push({ p, cost: cost + jars });
  };
  if (key.mode === "minor" && degree === 7) {
    offer(up ? plain + 1 : plain, 0);
  } else if (key.mode === "minor" && degree === 6) {
    if (up && diaOf(to) !== diaOf(from)) offer(plain + 1, 0);
    else {
      offer(plain, 0);
      if (spec.ltPc != null) offer(plain + 1, 0.2);
    }
  } else offer(plain, 0);
  // a borrowed or applied chord may bend the scale around it
  if (!out.length && (spec.secondaryOf != null || next?.secondaryOf != null || spec.tones.some((t) => scale.every((x) => x.letter !== t.letter || x.alter !== t.alter))))
    for (const a of [plain - 1, plain + 1]) if (Math.abs(a) <= 1) offer(a, 0.7);
  return out;
}

/** Where a suspension gives way. */
const splitOf = (dur: number) => (dur >= 4 ? 2 : dur >= 2 ? 1 : dur / 2);

/** The names of suspensions by the distance over the bass, in steps. */
const SUSPENDED: Record<number, string> = { 1: "9–8", 3: "4–3", 6: "7–6" };

type Ground = {
  setting: Setting;
  time: Timed;
  given: VoiceName;
  isEnd: boolean[];
};

/** Can this voice come late into slot i, holding what it had? */
function suspension(g: Ground, v: VoiceName, i: number): string | null {
  const { chords, specs } = g.setting;
  if (i < 1 || g.isEnd[i - 1] || v === g.given) return null;
  const [h, r] = [chords[i - 1][v], chords[i][v]];
  if (diaOf(h) - diaOf(r) !== 1) return null;
  const fall = midiOf(h) - midiOf(r);
  if (fall !== 1 && fall !== 2) return null;
  if (g.setting.opts[i - 1].spec.kind === "cad64" || specs[i].kind === "cad64") return null;
  if (isTone(specs[i], h) || specs[i].tones.some((t) => t.letter === h.letter)) return null;
  const others = VOICES.filter((o) => o !== v);
  const doubled = others.filter((o) => chroma(chords[i][o]) === chroma(r));
  if (v === "b") {
    // the second above it is what makes the bass move
    const up = others.some((o) => (((diaOf(chords[i][o]) - diaOf(h)) % 7) + 7) % 7 === 1);
    return up && !doubled.length ? "2–3" : null;
  }
  const over = diaOf(h) - diaOf(chords[i].b);
  const name = SUSPENDED[((over % 7) + 7) % 7];
  if (!name) return null;
  if (name === "9–8") return over >= 8 && doubled.every((o) => o === "b") ? name : null;
  return doubled.length ? null : name;
}

/** Everything voice v may do during slot i. */
function cellsOf(g: Ground, v: VoiceName, i: number, kinds: ReadonlySet<Kind>): Cell[] {
  const { setting, time, isEnd } = g;
  const slot = time.slots[i];
  const spec = setting.specs[i];
  const here = setting.chords[i][v];
  const last = i === time.slots.length - 1;
  const next = last || isEnd[i] ? null : setting.chords[i + 1][v];
  const nextSpec = next ? setting.specs[i + 1] : null;
  const key = setting.inKey[i];
  const d = slot.dur;
  const ev = (p: SpelledPitch, at: number, dur: number, kind: FigureKind | null): Event => ({ p, m: midiOf(p), at, dur, kind });

  if (v === g.given) {
    // the line itself, with its own quick notes
    const run = [{ p: here, at: 0, dur: slot.inside[0]?.at ?? d }, ...slot.inside];
    return [{ events: run.map((x, k) => ev(x.p, x.at, x.dur, k === 0 ? null : isTone(spec, x.p) ? "skip" : "passing")), late: false, tie: false, figures: [], cost: 0 }];
  }

  const heads: { late: boolean; split: number; figures: Figure[]; cost: number }[] = [{ late: false, split: 0, figures: [], cost: 0 }];
  const name = kinds.has("suspension") && d >= 1 - EPS ? suspension(g, v, i) : null;
  if (name) {
    const cadence = spec.family.startsWith("D") && (isEnd[i] || isEnd[i + 1]) ? -0.75 : 0;
    const by = name === "4–3" ? 0 : name === "7–6" ? -0.3 : -0.25;
    heads.push({ late: true, split: splitOf(d), figures: [{ slot: i, voice: v, id: "s", kind: "suspension", figure: name }], cost: by + cadence + (slot.weight === 3 ? 0.1 : 0) });
  }

  type Tail = { id: string; kind: Kind; notes: Event[]; cost: number };
  const tails: Tail[] = [];
  if (next && d >= 1 - EPS) {
    const span = diaOf(next) - diaOf(here);
    const dir = Math.sign(span);
    const half = d - 0.5;
    /** a single note late in the slot; long slots may give it a full beat */
    const late = (id: string, kind: Kind, p: SpelledPitch, cost: number, as: FigureKind = kind) => {
      tails.push({ id, kind, notes: [ev(p, half, 0.5, as)], cost });
      if (d >= 2 - EPS) tails.push({ id: `${id}q`, kind, notes: [ev(p, d - 1, 1, as)], cost: cost + 0.05 });
    };
    const shy = v === "s" ? 0.2 : 0;
    const lt = spec.ltPc != null && chroma(here) === spec.ltPc;
    if (Math.abs(span) === 2 && kinds.has("passing"))
      for (const x of spellings(diaOf(here) + dir, here, next, spec, key, nextSpec)) {
        const tone = isTone(spec, x.p);
        late("p", "passing", x.p, x.cost + shy + (lt ? 0.5 : 0), tone ? "skip" : "passing");
      }
    if (Math.abs(span) === 3 && d >= 2 - EPS && kinds.has("passing")) {
      const [d1, d2] = [diaOf(here) + dir, diaOf(here) + 2 * dir];
      const guess = pitchFromDia(d2);
      for (const alter of [-1, 0, 1]) {
        const second = { ...guess, alter };
        const firsts = spellings(d1, here, second, spec, key, nextSpec);
        const seconds = firsts.length ? spellings(d2, firsts[0].p, next, spec, key, nextSpec) : [];
        const hit = seconds.find((x) => x.p.alter === alter);
        if (!hit) continue;
        const as = (p: SpelledPitch): FigureKind => (isTone(spec, p) ? "skip" : "passing");
        tails.push({ id: "pp", kind: "passing", notes: [ev(firsts[0].p, d - 1, 0.5, as(firsts[0].p)), ev(hit.p, half, 0.5, as(hit.p))], cost: firsts[0].cost + hit.cost + shy - 0.1 });
        break;
      }
    }
    if (span === 0 && midiOf(here) === midiOf(next) && kinds.has("neighbor"))
      for (const way of [1, -1])
        for (const x of spellings(diaOf(here) + way, here, next, spec, key, nextSpec))
          if (!isTone(spec, x.p)) late(way > 0 ? "n+" : "n-", "neighbor", x.p, x.cost + 0.8 + shy + (way > 0 ? 0 : 0.05));
    const bound = lt || (spec.isSeventh && chroma(here) === chroma(spec.tones[3]));
    if (kinds.has("skip") && !bound && spec.kind !== "cad64" && !(setting.opts[i].passing))
      for (const t of spec.tones)
        for (const octave of [here.octave - 1, here.octave, here.octave + 1]) {
          const p = { ...t, octave };
          const leap = diaOf(p) - diaOf(here);
          const on = diaOf(next) - diaOf(p);
          if (Math.abs(leap) < 2 || Math.abs(leap) > 5 || Math.abs(on) !== 1 || Math.abs(midiOf(next) - midiOf(p)) > 2) continue;
          if (chroma(p) === spec.ltPc && on !== 1) continue;
          const seventh = spec.isSeventh && chroma(p) === chroma(spec.tones[3]);
          if (seventh && on !== -1) continue;
          if (v === "b" && (chroma(p) === chroma(spec.tones[2]) || seventh)) continue;
          late(`c${leap}`, "skip", p, (v === "b" ? 0.5 : 0.7) + shy + (Math.abs(leap) > 2 ? 0.15 : 0));
        }
    if (kinds.has("anticipation") && v === "s" && isEnd[i + 1] && Math.abs(span) === 1 && spec.family.startsWith("D") && !isTone(spec, next))
      late("a", "anticipation", next, 0.55);
  }

  const out: Cell[] = [];
  for (const h of heads) {
    const free = d - h.split;
    const body = (stop: number): Event[] =>
      h.late
        ? [ev(setting.chords[i - 1][v], 0, h.split, "suspension"), ev(here, h.split, stop - h.split, null)]
        : [ev(here, 0, stop, null)];
    out.push({ events: body(d), late: h.late, tie: false, figures: h.figures, cost: h.cost });
    if (next && kinds.has("suspension") && time.slots[i + 1].dur >= 1 - EPS && suspension(g, v, i + 1))
      out.push({ events: body(d), late: h.late, tie: true, figures: h.figures, cost: h.cost });
    for (const t of tails) {
      const start = t.notes[0].at;
      if (h.late && start < h.split + 0.5 - EPS) continue;
      if (free <= 0) continue;
      out.push({ events: [...body(start), ...t.notes], late: h.late, tie: false, figures: [...h.figures, { slot: i, voice: v, id: t.id, kind: t.kind }], cost: h.cost + t.cost });
    }
  }
  return out;
}

/* ================= all voices together ================= */

type Moment = { at: number; m: number[]; event: Event[]; fresh: boolean[] };

/** One slot, all four voices. */
type State = {
  cells: Cell[];
  first: Moment;
  last: Moment;
  /** the sound half a beat before the next chord, when something moves there */
  off: Moment | null;
  late: number;
  tie: number;
  moves: boolean;
  own: number;
};

const PAIRS = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]] as const;
const perfect = (x: number) => x === 0 || x === 7;

/** Two perfect intervals of one kind in a row, both voices moving. */
function parallel(a: number[], b: number[]): boolean {
  for (const [p, q] of PAIRS) {
    if (a[p] === b[p] || a[q] === b[q]) continue;
    const v = mod12(a[p] - a[q]);
    if (perfect(v) && mod12(b[p] - b[q]) === v) return true;
  }
  return false;
}

function momentsOf(cells: Cell[]): Moment[] {
  const at = [...new Set(cells.flatMap((c) => c.events.map((e) => e.at)))].sort((x, y) => x - y);
  return at.map((t) => {
    const event = cells.map((c) => c.events.reduce((best, e) => (e.at <= t + EPS ? e : best), c.events[0]));
    return { at: t, event, m: event.map((e) => e.m), fresh: event.map((e) => Math.abs(e.at - t) < EPS) };
  });
}

/** Price of what sounds inside one slot; null = not to be heard. */
function within(moments: Moment[], spec: ChordSpec): number | null {
  let cost = 0;
  for (let k = 0; k < moments.length; k++) {
    const { m, event, fresh } = moments[k];
    if (m[0] < m[1] || m[1] < m[2] || m[2] < m[3]) return null;
    if (k > 0 && parallel(moments[k - 1].m, m)) return null;
    const alive = event.map((e, v) => fresh[v] && e.kind != null);
    if (!alive.some(Boolean)) continue;
    if (m[0] - m[1] > 12 || m[1] - m[2] > 12) cost += 0.4;
    for (let v = 0; v < 4; v++) {
      if (!alive[v]) continue;
      const p = event[v].p;
      for (let o = 0; o < 4; o++) {
        if (o === v) continue;
        const q = event[o].p;
        if (q.letter === p.letter && q.alter !== p.alter) return null;
        if (spec.ltPc != null && spec.family.startsWith("D") && mod12(m[v]) === spec.ltPc && mod12(m[o]) === spec.ltPc) return null;
        const gap = Math.abs(m[v] - m[o]);
        if (gap === 0) cost += Math.abs(v - o) === 1 ? 0.7 : 0.4;
        else if (gap === 1) cost += 1.1;
        else if (gap === 2) cost += 0.15;
        else if (gap === 13) cost += 0.35;
        // two ornaments at once should agree with each other
        if (o > v && alive[o]) {
          const x = mod12(m[v] - m[o]);
          cost += [3, 4, 8, 9].includes(x) ? -0.12 : perfect(x) ? 0.45 : 1.3;
        }
      }
    }
  }
  return cost;
}

const NOTHING: State[] = [];
const ALL: ReadonlySet<Kind> = new Set(KINDS);

function statesOf(g: Ground, i: number, taste: Taste, kinds: ReadonlySet<Kind>, bans: ReadonlySet<string>): State[] {
  const slot = g.time.slots[i];
  const spec = g.setting.specs[i];
  const flowing = taste.motion === "flowing";
  // what was asked for by hand comes in whatever the general choice is
  const byHand = Object.values(taste.pins ?? {}).some((x) => x !== "-");
  const menu = VOICES.map((v) => {
    const pin = taste.pins?.[pinKey(i, v)];
    return cellsOf(g, v, i, byHand ? ALL : kinds)
      .filter((c) => c.figures.every((f) => kinds.has(f.kind) || f.id === pin))
      .filter((c) => c.events.every((e) => v === g.given || (e.m >= RANGES[v][0] && e.m <= RANGES[v][1])))
      .filter((c) => c.figures.every((f) => !bans.has(`${f.slot}:${f.voice}:${f.id}`)))
      .map((c) => {
        const want = pin == null ? 0 : (pin === "-" ? c.figures.length === 0 : c.figures.some((f) => f.id === pin)) ? 0 : 40;
        const mood = c.figures.reduce((s, f) => s + (taste.variant ? 0.55 * noise(taste.variant, i, f.voice + f.id) : 0), 0);
        return { ...c, cost: c.cost + want + mood };
      });
  });
  const out: State[] = [];
  const pinned = VOICES.filter((v) => (taste.pins?.[pinKey(i, v)] ?? "-") !== "-").length;
  for (const s of menu[0]) for (const a of menu[1]) for (const t of menu[2]) for (const b of menu[3]) {
    const cells = [s, a, t, b];
    const busy = cells.filter((c) => c.figures.length).length;
    if (busy > Math.max(2 + (flowing ? 1 : 0), pinned)) continue;
    const moments = momentsOf(cells);
    const sound = within(moments, spec);
    if (sound == null) continue;
    let own = sound + s.cost + a.cost + t.cost + b.cost;
    // the pulse of eighths: one voice at a time keeps it going
    const between = moments.filter((m) => m.at > EPS);
    const moves = between.length > 0;
    const beats = Math.max(1, Math.round(slot.dur));
    const covered = Math.min(beats, between.length);
    own -= flowing ? 0.8 * covered : 0.12 * Math.min(1, covered);
    if (busy > 1) own += flowing ? 0.3 * (busy - 1) + (busy > 2 ? 0.9 : 0) : 0.8 * (busy - 1);
    const late = cells.reduce((x, c, v) => x | (c.late ? 1 << v : 0), 0);
    const tie = cells.reduce((x, c, v) => x | (c.tie ? 1 << v : 0), 0);
    // a suspension is worth more for being rare
    if (late) own += flowing ? 1.1 : 0.42;
    if (late & (late - 1)) own += 0.5;
    out.push({ cells, first: moments[0], last: moments[moments.length - 1], off: between[0] ?? null, late, tie, moves, own });
  }
  return out.length ? out.sort((x, y) => x.own - y.own).slice(0, 260) : NOTHING;
}

/** The same small whim for the same place, every time. */
function noise(seed: number, i: number, id: string): number {
  let h = 2166136261 ^ (seed * 7919) ^ (i * 104729);
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h ^= h >>> 13;
  h = Math.imul(h, 1540483477);
  return (((h ^ (h >>> 15)) >>> 0) / 4294967295) * 2 - 1;
}

/** Price of going from one slot to the next; null = forbidden. */
function between(x: State, y: State, boundary: boolean, flowing: boolean): number | null {
  if (boundary) return x.tie || y.late ? null : 0;
  if (x.tie !== y.late) return null;
  const [a, b] = [x.last.m, y.first.m];
  let cost = 0;
  const plain = !x.moves && !y.late;
  if (!plain && parallel(a, b)) return null;
  if (x.off && y.off && x.off.at > EPS) {
    // fifths and octaves on two offbeats in a row are heard too
    if (parallel(x.off.m, y.off.m)) cost += 0.6;
  }
  if (x.moves)
    for (let v = 0; v < 4; v++) {
      if (!x.last.fresh[v] || x.last.event[v].kind == null) continue;
      for (let o = 0; o < 4; o++) {
        if (o === v) continue;
        const [p, q] = [x.last.event[v].p, y.first.event[o].p];
        if (p.letter === q.letter && p.alter !== q.alter) cost += 0.9;
        // stepping over where the neighbour goes next
        if ((o < v && a[v] > b[o]) || (o > v && a[v] < b[o])) cost += 0.45;
      }
    }
  // the same turn in the same voice twice running soon grows tiresome
  for (let v = 0; v < 4; v++) {
    const [f, h] = [x.cells[v].figures[0], y.cells[v].figures[0]];
    if (f && h && f.kind === "neighbor" && h.kind === "neighbor") cost += 0.3;
  }
  if (flowing) cost += x.moves === y.moves ? -0.08 : 0;
  else if (x.moves && y.moves) cost += 0.45;
  return cost;
}

/* ================= the search ================= */

const groundOf = (setting: Setting, time: Timed, given: VoiceName): Ground => {
  const n = time.slots.length;
  return { setting, time, given, isEnd: time.slots.map((_, i) => i === n - 1 || time.ends.includes(i)) };
};

function walk(g: Ground, taste: Taste, bans: ReadonlySet<string>): State[] | null {
  const kinds = new Set<Kind>(taste.motion === "none" ? [] : (taste.kinds ?? KINDS));
  const flowing = taste.motion === "flowing";
  const cols = g.time.slots.map((_, i) => statesOf(g, i, taste, kinds, bans));
  if (cols.some((c) => !c.length)) return null;
  let cost = cols[0].map((s) => (s.late ? Infinity : s.own));
  const backs: number[][] = [];
  for (let i = 1; i < cols.length; i++) {
    const next = cols[i].map(() => Infinity);
    const back = cols[i].map(() => -1);
    cols[i].forEach((y, j) => {
      cols[i - 1].forEach((x, k) => {
        if (cost[k] + y.own >= next[j]) return;
        const c = between(x, y, g.isEnd[i - 1], flowing);
        if (c == null || cost[k] + c + y.own >= next[j]) return;
        next[j] = cost[k] + c + y.own;
        back[j] = k;
      });
    });
    backs.push(back);
    cost = next;
  }
  const final = cost.map((c, j) => (cols[cols.length - 1][j].tie ? Infinity : c));
  let j = final.indexOf(Math.min(...final));
  if (!Number.isFinite(final[j])) return null;
  const out: State[] = [];
  for (let i = cols.length - 1; i >= 0; i--) {
    out[i] = cols[i][j];
    if (i > 0) j = backs[i - 1][j];
  }
  return out;
}

function writeOut(g: Ground, states: State[]): Decorated {
  const { slots } = g.time;
  const voices = {} as Record<VoiceName, Note[]>;
  VOICES.forEach((v, vi) => {
    const line: Note[] = [];
    states.forEach((s, i) => {
      const cell = s.cells[vi];
      cell.events.forEach((e, k) => {
        const before = line[line.length - 1];
        const held = k === 0 && before && midiOf(before.p) === e.m && (cell.late || (v === g.given && slots[i].held));
        if (held) before.tie = true;
        line.push({ p: e.p, at: slots[i].start + e.at, dur: e.dur, slot: i, kind: e.kind });
      });
    });
    voices[v] = line;
  });
  return { voices, figures: states.flatMap((s) => s.cells.flatMap((c) => c.figures)) };
}

/** Lay ornaments on a setting. The bare skeleton always works, so there is
 *  always an answer; a figure the proofreading refuses is simply left out. */
export function decorate(setting: Setting, time: Timed, given: VoiceName, taste: Taste): Decorated {
  const g = groundOf(setting, time, given);
  const bans = new Set<string>();
  for (let k = 0; k < 8; k++) {
    const states = walk(g, taste, bans);
    if (!states) break;
    const done = writeOut(g, states);
    const wrong = proofread(done, setting, time, given).filter((f) => f.figures.length);
    if (!wrong.length) return done;
    wrong.forEach((w) => w.figures.forEach((f) => bans.add(`${f.slot}:${f.voice}:${f.id}`)));
  }
  const bare = walk(g, { motion: "none" }, new Set());
  return bare ? writeOut(g, bare) : writeOut(g, bareStates(g));
}

/** The skeleton as it is, whatever it sounds like. */
function bareStates(g: Ground): State[] {
  return g.time.slots.map((_, i) => {
    const cells = VOICES.map((v) => cellsOf(g, v, i, new Set())[0]);
    const m = momentsOf(cells);
    return { cells, first: m[0], last: m[m.length - 1], off: null, late: 0, tie: 0, moves: m.length > 1, own: 0 };
  });
}

/* ================= a second reading ================= */

export type Slip = { at: number; voices: VoiceName[]; text: string; figures: Figure[] };

/** Read the finished page moment by moment, knowing nothing of how it was
 *  made: ranges, crossings, parallels, and how each dissonance is treated. */
export function proofread(d: Decorated, setting: Setting, time: Timed, given: VoiceName): Slip[] {
  const out: Slip[] = [];
  const near = (at: number, voices: VoiceName[]) =>
    d.figures.filter((f) => {
      const s = time.slots[f.slot];
      return voices.includes(f.voice) && s.start <= at + EPS && at <= s.start + s.dur + EPS;
    });
  const slip = (at: number, voices: VoiceName[], text: string) => out.push({ at, voices, text, figures: near(at, voices) });
  const starts = [...new Set(VOICES.flatMap((v) => d.voices[v].map((n) => n.at)))].sort((x, y) => x - y);
  const closes = new Set([...time.ends, time.slots.length - 1].map((i) => time.slots[i].start + time.slots[i].dur));
  const cursor = { s: 0, a: 0, t: 0, b: 0 };
  let before: Record<VoiceName, number> | null = null;
  for (const at of starts) {
    const now = {} as Record<VoiceName, number>;
    for (const v of VOICES) {
      const line = d.voices[v];
      while (cursor[v] + 1 < line.length && line[cursor[v] + 1].at <= at + EPS) cursor[v]++;
      now[v] = midiOf(line[cursor[v]].p);
    }
    if (now.s < now.a) slip(at, ["s", "a"], "הצטלבות");
    if (now.a < now.t) slip(at, ["a", "t"], "הצטלבות");
    if (now.t < now.b) slip(at, ["t", "b"], "הצטלבות");
    if (before && !closes.has(at))
      for (let p = 0; p < 4; p++)
        for (let q = p + 1; q < 4; q++) {
          const [x, y] = [VOICES[p], VOICES[q]];
          if (now[x] === before[x] || now[y] === before[y]) continue;
          const [v1, v2] = [mod12(before[x] - before[y]), mod12(now[x] - now[y])];
          if (v1 === v2 && (v1 === 0 || v1 === 7)) slip(at, [x, y], v1 ? "קווינטות מקבילות" : "אוקטבות מקבילות");
        }
    before = now;
  }
  for (const v of VOICES) {
    const line = d.voices[v];
    line.forEach((n, k) => {
      if (v === given) return;
      const m = midiOf(n.p);
      if (m < RANGES[v][0] || m > RANGES[v][1]) slip(n.at, [v], "חריגה מן הטווח");
      const [prev, next] = [line[k - 1], line[k + 1]];
      if (isTone(setting.specs[n.slot], n.p)) return;
      const step = (a?: Note, b?: Note) => !!a && !!b && Math.abs(diaOf(a.p) - diaOf(b.p)) === 1 && [1, 2].includes(Math.abs(midiOf(a.p) - midiOf(b.p)));
      const heldIn = !!prev && midiOf(prev.p) === m;
      const down = step(n, next) && diaOf(next!.p) < diaOf(n.p);
      const good =
        n.kind === "suspension" ? heldIn && !!prev.tie && down && next!.slot === n.slot
        : n.kind === "anticipation" ? !!next && midiOf(next.p) === m
        : step(prev, n) && step(n, next);
      if (!good) slip(n.at, [v], "צליל זר בלי טיפול");
    });
  }
  return out;
}

/* ================= in words ================= */

/** What an ornament on the page does, and the unit that teaches it. */
export function tell(f: Figure, d: Decorated): { text: string; unit: string } {
  const line = d.voices[f.voice];
  const voice = `ה${VOICE_HE[f.voice]}`;
  const inside = line.flatMap((n, k) => (n.slot === f.slot ? [k] : []));
  const name = (k: number) => nameHeOf(line[k].p);
  if (f.kind === "suspension") {
    const k = inside[0];
    return { text: `${voice} מחזיק את ${name(k)} מהאקורד הקודם, והצליל נפתר בצעד למטה אל ${name(k + 1)}.`, unit: "19" };
  }
  // the ornament closes the slot
  const last = inside[inside.length - 1];
  if (f.kind === "anticipation") return { text: `${voice} מקדים את ${name(last)} של האקורד הבא.`, unit: "19" };
  if (f.kind === "neighbor") return { text: `${voice} יוצא מ${name(last - 1)} אל ${name(last)}, צליל שכן, וחוזר.`, unit: "18" };
  if (f.kind === "skip") return { text: `${voice} קופץ אל ${name(last)}, צליל של אותו אקורד, וממשיך ממנו בצעד.`, unit: "18" };
  if (f.id === "pp") return { text: `${voice} ממלא בצעדים, ${name(last - 1)} ו${name(last)}, את הדרך מ${name(last - 2)} אל ${name(last + 1)}.`, unit: "18" };
  return { text: `${voice} עובר דרך ${name(last)} בדרך מ${name(last - 1)} אל ${name(last + 1)}.`, unit: "18" };
}

/* ================= what else could be here ================= */

export type Choice = { figure: Figure; on: boolean };

/** Every ornament that would work at this chord, the ones in use marked. */
export function choicesAt(setting: Setting, time: Timed, given: VoiceName, taste: Taste, now: Decorated, slot: number): Choice[] {
  const g = groundOf(setting, time, given);
  const out: Choice[] = [];
  for (const v of VOICES) {
    if (v === given) continue;
    const seen = new Set<string>();
    for (const c of cellsOf(g, v, slot, ALL))
      for (const f of c.figures) {
        if (seen.has(f.id) || f.id.endsWith("q")) continue;
        seen.add(f.id);
        const on = now.figures.some((x) => x.slot === slot && x.voice === v && x.id.replace(/q$/, "") === f.id);
        if (on || possible(setting, time, given, taste, f)) out.push({ figure: f, on });
      }
  }
  return out;
}

function possible(setting: Setting, time: Timed, given: VoiceName, taste: Taste, f: Figure): boolean {
  const tried = decorate(setting, time, given, { ...taste, pins: { ...taste.pins, [pinKey(f.slot, f.voice)]: f.id } });
  return tried.figures.some((x) => x.slot === f.slot && x.voice === f.voice && x.id === f.id);
}
