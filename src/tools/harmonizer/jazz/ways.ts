/** Four ways to put a melody and its chord symbols into two hands: a skeleton, a left
 *  hand without roots, triads that hang from the melody, and a melody that draws four
 *  voices after it. Every way gives the page and the sound from the same notes. */

import { PNote, PVoice, gridOf } from "../../../components/Passage";
import { SeqEvent } from "../../../engine/audio";
import { misfit, readSymbol } from "../../../twentieth/engine/symbols";
import { pile, simple, toneOf } from "../../../jazz/engine/voicings";
import { SpelledPitch, midiOf, spellScale } from "../../../workbook/pitch";
import { barsOf, pieces } from "../time";
import { Change, SORTS_OF, Tune, fitOf, heardIn, inKey, mod12, symOf } from "./changes";

export type Way = "shell" | "rootless" | "upper" | "block";
export const WAYS: Way[] = ["shell", "rootless", "upper", "block"];
export type Struck = { at: number; dur: number; ps: SpelledPitch[]; part: "line" | "chords" };
export type Sheet = {
  voices: PVoice[]; bars: number[]; onsets: number[]; slotOf: number[]; colOf: number[]; line: number;
  /** the symbols as this way plays them: a triad over a dominant changes its colour */
  symbols: string[];
  sounds: Struck[];
};

const EPS = 1e-6;
const rootOf = (sym: string) => mod12(midiOf(readSymbol(sym).root));
type Note = Tune["notes"][number];
const over = (t: Tune, c: { start: number; dur: number }): Note[] => t.notes.filter((n) => n.at < c.start + c.dur - EPS && n.at + n.dur > c.start + EPS);
const lowest = (t: Tune, c: Change) => Math.min(...over(t, c).map((n) => midiOf(n.p)));
/** a bass where it speaks clearly */
const bassAt = (sym: string, last: number | null, roof = 60): SpelledPitch => {
  const p = toneOf(sym, "1", 33);
  const up = { ...p, octave: p.octave + 1 };
  if (midiOf(p) >= roof) return { ...p, octave: p.octave - 1 };
  if (midiOf(up) > 48 || midiOf(up) >= roof) return p;
  const near = last ?? 41;
  return Math.abs(midiOf(up) - near) < Math.abs(midiOf(p) - near) ? up : p;
};

/** A chord of the key keeps to the key: the ninth of iii would be a note from outside. */
const keyPcs = (t: Tune) => new Set(spellScale({ ...t.key.tonic, octave: 4 }, t.key.mode, "natural").map((p) => mod12(midiOf(p))));
const isOwn = (t: Tune, c: Change) => (c.q === "min" || c.q === "maj") && inKey(c, t.key);

/* ---------------- the skeleton ---------------- */

const GUIDES: Record<string, [string, string]> = { "6": ["3", "6"], "69": ["3", "6"], m6: ["3", "6"], "7sus": ["4", "7"], dim7: ["3", "7"] };
const guidesOf = (sort: string) => GUIDES[sort] ?? ["3", "7"];

/** A root and one note more; the third and the seventh take turns, so the thumb hardly moves. */
function shells(t: Tune, cs: Change[]): SpelledPitch[][] {
  let last: [number, number] | null = null;
  return cs.map((c) => {
    const sym = symOf(c);
    const roof = lowest(t, c);
    const all = guidesOf(c.sort).flatMap((g) => [36, 41, 46].flatMap((low) => {
      const r = toneOf(sym, "1", low);
      return [0, 12].map((up) => [r, toneOf(sym, g, midiOf(r) + 1 + up)]);
    })).filter(([r, x]) => midiOf(r) <= 53 && midiOf(x) < roof && midiOf(x) - midiOf(r) <= 16);
    const cost = ([r, x]: SpelledPitch[]) => {
      const [a, b] = [midiOf(r), midiOf(x)];
      // a third in the depths growls
      return (b - a < 5 ? (a < 45 ? 5 : 2.5) : 0) + (b < 48 ? 0.4 * (48 - b) : b > 62 ? 0.3 * (b - 62) : 0) + (last ? 0.35 * Math.abs(b - last[1]) + 0.08 * Math.abs(a - last[0]) : 0.1 * Math.abs(b - 55)) + (b - a > 12 ? 0.8 : 0);
    };
    const best = all.sort((x, y) => cost(x) - cost(y))[0] ?? [toneOf(sym, "1", 33)];
    last = [midiOf(best[0]), midiOf(best[1] ?? best[0])];
    return best;
  });
}

/* ---------------- without a root ---------------- */

const FORMS: Record<string, [string, string]> = {
  maj7: ["3 5 7 9", "7 9 3 5"], maj9: ["3 5 7 9", "7 9 3 5"], maj13: ["3 13 7 9", "7 9 3 13"], "6": ["3 5 6 9", "6 9 3 5"], "69": ["3 5 6 9", "6 9 3 5"], "maj7#11": ["3 ♯11 7 9", "7 9 3 ♯11"], "maj7#5": ["3 ♯5 7 9", "7 9 3 ♯5"],
  m7: ["3 5 7 9", "7 9 3 5"], m9: ["3 5 7 9", "7 9 3 5"], m11: ["3 11 7 9", "7 9 3 11"], m6: ["3 5 6 9", "6 9 3 5"], mM7: ["3 5 7 9", "7 9 3 5"],
  "7": ["3 13 7 9", "7 9 3 13"], "9": ["3 5 7 9", "7 9 3 5"], "13": ["3 13 7 9", "7 9 3 13"], "7b9": ["3 5 7 ♭9", "7 ♭9 3 5"], "13b9": ["3 13 7 ♭9", "7 ♭9 3 13"], "7#9": ["3 5 7 ♯9", "7 ♯9 3 5"],
  "7#11": ["3 ♯11 7 9", "7 9 3 ♯11"], "13#11": ["3 ♯11 13 7", "7 3 ♯11 13"], "7b13": ["3 ♭13 7 9", "7 9 3 ♭13"], "7alt": ["3 ♭13 7 ♯9", "7 ♯9 3 ♭13"], "7sus": ["4 13 7 9", "7 9 4 13"],
  m7b5: ["3 5 7 1", "7 1 3 5"], dim7: ["3 5 7 1", "7 1 3 5"],
};
/** the notes without which the symbol is not true, for a hand that has little room */
const CORE = (sort: string): string[] => { const [a, b] = guidesOf(sort); return [`${a} ${b}`, `${b} ${a}`]; };

/** Four notes around middle C, under the melody; two when it comes down to them. */
export function rootless(t: Tune, cs: Change[]): SpelledPitch[][] {
  let last: number[] | null = null;
  const own = keyPcs(t);
  return cs.map((c, i) => {
    const plainNinth = c.q !== "min" || !isOwn(t, c) || own.has(mod12(rootOf(symOf(c)) + 2));
    // a thirteenth does not lead to a minor chord
    const dark = c.sort === "7" && !!cs[i + 1] && (cs[i + 1].q === "min" || cs[i + 1].q === "hd");
    const sym = symOf(c);
    const heard = over(t, c).map((n) => midiOf(n.p));
    const roof = Math.min(...heard);
    const near = heard.filter((m) => m <= roof + 2);
    const make = (forms: string[], floor: number) => forms.flatMap((f) => [floor, floor + 4, floor + 8, floor + 12].map((low) => pile(sym, f, low))).filter((h) => midiOf(h[h.length - 1]) < roof && midiOf(h[0]) <= 60);
    const cost = (h: SpelledPitch[]) => {
      const m = h.map(midiOf);
      const top = m[m.length - 1];
      return (m[0] < 50 ? 0.5 * (50 - m[0]) : m[0] > 57 ? 0.4 * (m[0] - 57) : 0) + (near.some((x) => x - top === 1) ? 2.5 : 0) + (last ? 0.3 * m.reduce((a, x, i) => a + Math.abs(x - (last![i] ?? last![last!.length - 1])), 0) : 0);
    };
    const best = (hs: SpelledPitch[][]) => hs.sort((x, y) => cost(x) - cost(y))[0];
    const hand = best(make(plainNinth ? FORMS[dark ? "9" : c.sort] : ["3 5 7 1", "7 1 3 5"], 48)) ?? best(make(CORE(c.sort), 45)) ?? best(make(CORE(c.sort), 40)) ?? best(make(guidesOf(c.sort), 36)) ?? [];
    last = hand.length ? hand.map(midiOf) : last;
    return hand;
  });
}

/* ---------------- a triad under the melody ---------------- */

/** The major and minor triads that have this note at their top, close together. */
function triadsUnder(p: SpelledPitch): { ps: SpelledPitch[]; root: number; minor: boolean }[] {
  const top = midiOf(p);
  return [false, true].flatMap((minor) => [0, 1, 2].map((member) => {
    const thirds = minor ? [0, 3, 7] : [0, 4, 7];
    // from the member in the melody down to the other two
    const down = [1, 2].map((k) => { const m = member - k; return { semis: thirds[(m + 3) % 3] - (m < 0 ? 12 : 0) - thirds[member], letters: 2 * ((m + 3) % 3) - (m < 0 ? 7 : 0) - 2 * member }; });
    const ps = down.map(({ semis, letters }) => {
      const n = p.letter + letters;
      const q = { letter: ((n % 7) + 7) % 7, alter: 0, octave: p.octave + Math.floor(n / 7) };
      return simple({ ...q, alter: top + semis - midiOf(q) });
    }).reverse();
    return { ps, root: mod12(top - thirds[member]), minor };
  }));
}

type Upper = { sort: string; left: SpelledPitch[]; /** what hangs from each note of the melody, by its place in the tune */ under: Map<Note, SpelledPitch[]> };


/** The colour and the triads together: what hangs from the melody decides what the chord is called. */
function upperOf(t: Tune, c: Change, next: Change | undefined): Upper {
  const notes = over(t, c);
  const heard = heardIn(t, c.start, c.dur);
  const root = rootOf(symOf(c));
  const first = notes[0];
  /** the notes that are long enough to carry a chord; the first one always is, also when it is held from before */
  const strong = notes.filter((n) => n === first || (n.dur >= 1 - EPS && Math.abs((n.at - t.upbeat) % 2) < EPS) || n.dur >= 2 - EPS);
  const toMinor = !!next && (next.q === "min" || next.q === "hd") && mod12(next.rel - c.rel) === 5;
  const inside = isOwn(t, c) ? keyPcs(t) : null;
  let best: (Upper & { score: number }) | null = null;
  for (const sort of SORTS_OF[c.q]) {
    const sym = `${c.root}${sort}`;
    const s = readSymbol(sym);
    const fit = fitOf(sort, root, heard);
    if (fit > 2.5) continue;
    const roof = Math.min(...notes.map((n) => midiOf(n.p)));
    const [a, b] = guidesOf(sort);
    for (const form of [`1 ${a} ${b}`, `1 ${b} ${a}`]) {
      for (const low of [36, 43]) {
        const left = pile(sym, form, low);
        const l = left.map(midiOf);
        if (l[2] >= roof || l[2] > 62 || l[2] - l[0] > 16 || (l[1] - l[0] < 5 && l[0] < 43)) continue;
        const under = new Map<Note, SpelledPitch[]>();
        let score = -3 * fit - Math.abs(l[0] - 43) * 0.03;
        for (const n of strong) {
          const pick = triadsUnder(n.p).map(({ ps }) => {
            const m = ps.map(midiOf);
            if (m[0] <= l[2] || misfit(s, [...l, ...m, midiOf(n.p)], true)) return null;
            const names = [...m, midiOf(n.p)].map((x) => mod12(x - root));
            const fresh = m.filter((x) => !l.some((y) => mod12(x - y) === 0)).length;
            return { ps, worth: 0.7 * fresh + (names.includes(0) && c.q !== "dim" ? -0.5 : 0) - (m[0] - l[2] === 1 ? 0.8 : 0) - (inside && m.some((x) => !inside.has(mod12(x))) ? 1.2 : 0) };
          }).filter((x) => !!x).sort((x, y) => y!.worth - x!.worth)[0];
          if (pick) { under.set(n, pick.ps); score += pick.worth + 0.6; }
        }
        // the symbol has to be true when the chord comes in
        if (misfit(s, [...l, ...(under.get(first) ?? []).map(midiOf), midiOf(first.p)])) continue;
        if (c.q === "dom") score += toMinor ? (["7b9", "7alt", "7b13", "7#9", "13b9"].includes(sort) ? 0.6 : -0.3) : ["13", "9", "13#11", "7#11", "13b9"].includes(sort) ? 0.4 : sort === "7sus" ? -0.6 : 0;
        if (!best || score > best.score) best = { sort, left, under, score };
      }
    }
  }
  if (best) {
    // a sharp eleventh or a thirteenth that rings is written
    const rings = (x: number) => [...best.under.values()].flat().some((p) => mod12(midiOf(p) - root) === x);
    return best.sort === "maj7" && rings(6) ? { ...best, sort: "maj7#11" } : best.sort === "7b9" && rings(9) ? { ...best, sort: "13b9" } : best;
  }
  // the melody is too low, or stands on no triad at all
  const left = shells(t, [c])[0];
  return { sort: c.sort, left, under: new Map() };
}

/** A passing chord is read by its keys: F and not E sharp. */
export const plain = (p: SpelledPitch): SpelledPitch => {
  const by = p.alter === 1 && (p.letter === 2 || p.letter === 6) ? 1 : p.alter === -1 && (p.letter === 0 || p.letter === 3) ? -1 : 0;
  return by ? { letter: (p.letter + by + 7) % 7, alter: 0, octave: p.octave + (p.letter === 6 && by > 0 ? 1 : p.letter === 0 && by < 0 ? -1 : 0) } : p;
};

/* ---------------- four voices behind every note ---------------- */

const FOUR: Record<Change["q"], (sort: string) => string[]> = {
  maj: () => ["1", "3", "5", "6"],
  min: (s) => (s === "m6" || s === "mM7" ? ["1", "3", "5", "6"] : ["1", "3", "5", "7"]),
  dom: (s) => (s === "7sus" ? ["9", "4", "5", "7"] : [["7b9", "13b9", "7alt"].includes(s) ? "♭9" : s === "7#9" ? "♯9" : "9", "3", s === "7alt" || s === "7b13" ? "♭13" : "5", "7"]),
  hd: () => ["1", "3", "5", "7"],
  dim: () => ["1", "3", "5", "7"],
};
/** The three notes under a melody note: the chord itself when the note belongs to it,
 *  a diminished chord when it only passes. `belongs` tells which. */
export function blockUnder(p: SpelledPitch, c: Change, strong: boolean): { ps: SpelledPitch[]; belongs: boolean } {
  const sym = symOf(c);
  const s = readSymbol(sym);
  const top = midiOf(p);
  const root = rootOf(sym);
  const four = FOUR[c.q](c.sort);
  const pcs = four.map((x) => mod12(midiOf(toneOf(sym, x, 60))));
  const x = mod12(top - root);
  let own = four;
  if (!pcs.includes(mod12(top))) {
    if (!strong && misfit(s, [root + 48, top], true)) own = [];
    else if (!misfit(s, [root + 48, top], true)) {
      // a colour in the melody takes the place of the chord note next to it
      const away = x === 11 ? (c.q === "maj" ? "6" : "1") : x <= 3 ? four[0] : x === 5 ? (c.q === "min" ? "5" : four[1]) : x === 6 || x === 8 || x === 9 ? four[2] : x === 0 ? four[0] : four[0];
      own = four.filter((f) => f !== away);
      if (own.length === 4) own = four.slice(1);
    }
  }
  if (!own.length || (!pcs.includes(mod12(top)) && own === four)) {
    const ps = [3, 6, 9].map((d, i) => {
      const n = p.letter - 2 * (i + 1);
      const q = { letter: ((n % 7) + 7) % 7, alter: 0, octave: p.octave + Math.floor(n / 7) };
      return plain(simple({ ...q, alter: top - d - midiOf(q) }));
    }).reverse();
    return { ps, belongs: false };
  }
  const ps = own.map((f) => toneOf(sym, f, top - 12)).filter((q) => midiOf(q) !== top - 12).sort((a, b) => midiOf(a) - midiOf(b));
  return { ps, belongs: true };
}

/* ---------------- the page ---------------- */

export function layJazz(t: Tune, changes: Change[], way: Way): Sheet {
  const bars = barsOf(t.total, t.meter, t.upbeat);
  const cut = (at: number, dur: number, ps: SpelledPitch[]): PNote[] => {
    const ds = pieces(at, dur, t.meter, t.upbeat);
    return ds.map((d, k) => ({ p: ps[ps.length - 1] ?? null, ...(ps.length > 1 && { more: ps.slice(0, -1) }), dur: d, tie: ps.length > 0 && k < ds.length - 1 }));
  };
  const lead = changes[0].start;
  const hand = (hands: SpelledPitch[][], stem?: 1 | -1): PVoice => ({ staff: 1, ...(stem && { stem }), notes: [...(lead > EPS ? cut(0, lead, []) : []), ...changes.flatMap((c, i) => cut(c.start, c.dur, hands[i]))] });
  const struck = (hands: SpelledPitch[][]): Struck[] => changes.flatMap((c, i) => (hands[i].length ? [{ at: c.start, dur: c.dur, ps: hands[i], part: "chords" as const }] : []));
  const sounds: Struck[] = t.notes.map((n) => ({ at: n.at, dur: n.dur, ps: [n.p], part: "line" }));

  const basses = (over?: SpelledPitch[][]) => { let last: number | null = null; return changes.map((c, i) => { const b = bassAt(symOf(c), last, over?.[i][0] ? midiOf(over[i][0]) : lowest(t, c)); last = midiOf(b); return [b]; }); };
  let symbols = changes.map(symOf);
  /** the melody, cut where a new chord comes in under a held note */
  const melody = (under: (n: Note, c: Change | undefined, i: number) => SpelledPitch[]): PNote[] => t.notes.flatMap((n) => {
    const at = changes.map((c, i) => ({ c, i })).filter(({ c }) => c.start < n.at + n.dur - EPS && c.start + c.dur > n.at + EPS);
    if (!at.length) return cut(n.at, n.dur, [n.p]);
    // a note may begin in the upbeat and go on under the first chord
    const parts = at.map(({ c, i }, k) => ({ from: k ? c.start : n.at, to: k < at.length - 1 ? c.start + c.dur : n.at + n.dur, ps: under(n, c, i) }));
    // nothing hangs under it: one long note, as it was written
    if (parts.every((x) => !x.ps.length)) return cut(n.at, n.dur, [n.p]);
    parts.forEach((x) => x.ps.length && sounds.push({ at: x.from, dur: x.to - x.from, ps: x.ps, part: "chords" }));
    const notes = parts.map((x) => cut(x.from, x.to - x.from, [...x.ps, n.p]));
    notes.slice(0, -1).forEach((x) => (x[x.length - 1].tie = true));
    return notes.flat();
  });

  let voices: PVoice[];
  if (way === "shell") {
    const left = shells(t, changes);
    voices = [{ staff: 0, notes: melody(() => []) }, hand(left)];
    sounds.push(...struck(left));
  } else if (way === "rootless") {
    const left = rootless(t, changes);
    const low = basses(left);
    voices = [{ staff: 0, notes: melody(() => []) }, hand(left, 1), hand(low, -1)];
    sounds.push(...struck(left), ...struck(low));
  } else if (way === "upper") {
    const all = changes.map((c, i) => upperOf(t, c, changes[i + 1]));
    symbols = changes.map((c, i) => c.root + all[i].sort);
    const left = all.map((x) => x.left);
    voices = [{ staff: 0, notes: melody((n, _, i) => all[i].under.get(n) ?? []) }, hand(left)];
    sounds.push(...struck(left));
  } else {
    const low = basses();
    voices = [{ staff: 0, notes: melody((n, c) => {
      const long = Math.min(n.at + n.dur, c!.start + c!.dur) - Math.max(n.at, c!.start);
      return n.dur < 0.5 - EPS ? [] : blockUnder(n.p, c!, long >= 1.5 - EPS || (n.at <= c!.start + EPS && long >= 1 - EPS) || n.at + n.dur >= t.total - EPS).ps;
    }) }, hand(low)];
    sounds.push(...struck(low));
  }
  const { onsets } = gridOf(voices, bars);
  return {
    voices, bars, onsets, line: 0, symbols, sounds,
    slotOf: onsets.map((x) => changes.reduce((at, c, i) => (c.start <= x + EPS ? i : at), 0)),
    colOf: changes.map((c) => onsets.findIndex((x) => Math.abs(x - c.start) < EPS)),
  };
}

/** The sound: the melody in front, the hands behind it, and every column of the page lighting up in its time. */
export function soundOf(sheet: Sheet, heard: { line: boolean; chords: boolean }): SeqEvent[] {
  const out: SeqEvent[] = sheet.onsets.map((time, idx) => ({ midi: [], time, dur: 0.1, idx }));
  for (const s of sheet.sounds) {
    if (!heard[s.part]) continue;
    const vel = s.part === "line" ? 0.72 : 0.62 / Math.sqrt(s.ps.length + 0.6);
    for (const p of s.ps) out.push({ midi: midiOf(p), time: s.at, dur: s.dur, vel });
  }
  return out;
}
