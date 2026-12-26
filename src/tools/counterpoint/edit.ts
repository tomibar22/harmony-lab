/** Working on a finished idea: other notes in one place, a stretch or a voice
 *  composed again around everything that stays. */

import { SpelledPitch, degreePitch, diaOf, midiOf } from "../../workbook/pitch";
import { Wish, apart, compose, errors, frameOf, plan, rangesOf } from "./compose";
import { VOICES_HE } from "./explain";
import { byTheBook, read } from "./judge";
import { WAYS, WAY_HE, again as againModern, otherNotes } from "./modern";
import type { Beat } from "./rhythm";
import { chance } from "./rhythm";
import { Kind, Score, Style, leadingTone } from "./score";
import { Voice, search } from "./search";

export const withNote = (s: Score, voice: number, note: number, p: SpelledPitch): Score => ({
  ...s,
  lines: s.lines.map((l, v) => (v === voice ? l.map((x, i) => (i === note ? { ...x, p } : x)) : l)),
});

/** All that can be said of a score: the workshop's own reading, and the book's where it applies. */
export function readAll(s: Score) {
  const mine = read(s);
  if (!s.cantus || s.style !== "book") return mine;
  const seen = new Set(mine.remarks.flatMap((r) => r.at.map((x) => `${r.severity}${x.voice}-${x.note}`)));
  const more = byTheBook(s)
    .filter((r) => r.at.length && !r.at.every((x) => seen.has(`error${x.voice}-${x.note}`) || seen.has(`${r.severity}${x.voice}-${x.note}`)))
    .map((r) => ({ severity: r.severity, rule: r.rule as string, at: r.at, text: r.message }));
  const all = [...mine.remarks, ...more];
  return { ...mine, remarks: all.sort((a, b) => Number(a.severity === "warning") - Number(b.severity === "warning")) };
}

/** Notes that could stand here without breaking anything, the nearest first. */
export function alternatives(s: Score, voice: number, note: number, many = 7): SpelledPitch[] {
  const now = s.lines[voice][note].p;
  if (!now || voice === s.given) return [];
  if (s.bond) return otherNotes(s, voice, note, many);
  const before = errors(s);
  const out: { p: SpelledPitch; cost: number }[] = [];
  const lead = leadingTone(s.key);
  for (let step = -7; step <= 7; step++) {
    const d = diaOf(now) + step;
    const letter = ((d % 7) + 7) % 7;
    const plain = [1, 2, 3, 4, 5, 6, 7].map((x) => degreePitch(s.key, x, 4, "natural")).find((x) => x.letter === letter)!;
    const alters = [plain.alter, ...(letter === lead.letter && lead.alter !== plain.alter ? [lead.alter] : [])];
    for (const alter of alters) {
      const p = { letter, alter, octave: Math.floor(d / 7) };
      if (midiOf(p) === midiOf(now)) continue;
      const t = withNote(s, voice, note, p);
      if (errors(t) > before || (before && errors(t) === before && read(t).remarks.some((r) => r.severity === "error" && r.at.some((x) => x.voice === voice && x.note === note)))) continue;
      out.push({ p, cost: read(t).remarks.length + Math.abs(step) * 0.2 });
    }
  }
  return out.sort((a, b) => a.cost - b.cost).slice(0, many).map((x) => x.p).sort((a, b) => midiOf(b) - midiOf(a));
}

export type Again = { /** voices that may change */ voices: number[]; from: number; to: number; seed: number };

/** Compose a stretch again. Whatever is not named stays as it is. */
export function recompose(w: Wish, s: Score, { voices, from, to, seed }: Again): Score | null {
  if (s.bond) return againModern(w, s, { voices, from, to, seed });
  const f = frameOf(w);
  const ranges = rangesOf(s.lines[s.given], s.given, s.lines.length);
  const before = errors(s);
  let best: { s: Score; cost: number } | null = null;
  for (let k = 0; k < 10; k++) {
    const fresh = plan({ ...w, place: s.given, kinds: s.kinds }, f, ranges, seed * 31 + k, k > 5 ? 1 : 0);
    const next = s.lines.map((line, v): Voice => {
      if (v === s.given) return { given: true, line };
      const sung = line.filter((x) => x.p).map((x) => diaOf(x.p!));
      const range: [number, number] = [Math.min(ranges[v][0], ...sung), Math.max(ranges[v][1], ...sung)];
      const kind = s.kinds[v] as Kind;
      const old = line.map((x) => ({ at: x.at, dur: x.dur, rest: !x.p }) as Beat);
      if (!voices.includes(v)) return { given: false, beats: old, fixed: line.map((x) => x.p), range, kind };
      const inside = (t: number) => t >= from && t < to;
      const mine = (fresh[v] as Extract<Voice, { given: false }>).beats;
      const whole = from <= 0 && to >= s.total;
      const begin = whole ? mine.find((b) => !b.rest)!.at : line.find((x) => x.p)!.at;
      const stays = line.filter((x) => x.p && !inside(x.at));
      // even rhythms are kept: only the notes are looked for again
      const keep = !whole && k % 2 === 1;
      const onsets = [...stays.map((x) => x.at), ...(keep ? line.filter((x) => x.p) : mine.filter((b) => !b.rest)).map((x) => x.at).filter((t) => inside(t) && t >= begin)];
      const at = [...new Set(onsets)].sort((a, b) => a - b);
      const beats: Beat[] = at.map((t, i) => ({ at: t, dur: (at[i + 1] ?? s.total) - t }));
      const fixed = at.map((t) => stays.find((x) => x.at === t)?.p ?? null);
      if (at[0] > 0) {
        beats.unshift({ at: 0, dur: at[0], rest: true });
        fixed.unshift(null);
      }
      return { given: false, beats, fixed, range, kind };
    });
    const { found } = search({ ...f, voices: next, turn: w.turn }, chance(seed * 977 + k), s.lines.length === 2 ? 110 : 80, 1.2);
    for (const x of found.slice(0, 25)) {
      const t: Score = { ...s, lines: x.lines };
      if (errors(t) > before || apart(s, t) < 0.01) continue;
      if (!best || x.cost < best.cost) best = { s: t, cost: x.cost };
      break;
    }
    if (best && k >= 3) break;
  }
  return best?.s ?? null;
}

/* ---- when nothing comes out ---- */

export type Rescue = { text: string; patch: Partial<Pick<Wish, "kinds" | "place" | "style" | "echo" | "turn" | "way">> };
const KIND_WORD: Record<Kind, string> = { 1: "סוג ראשון", 2: "סוג שני", 3: "סוג שלישי", 4: "סוג רביעי", 5: "סוג חמישי" };

/** Small changes of the wish that do give a result. */
export function rescues(w: Wish, many = 2): Rescue[] {
  const n = w.kinds.length;
  const tries: Rescue[] = w.style === "modern" ? WAYS.filter((x) => x !== (w.way ?? "free")).map((way) => ({ text: WAY_HE[way], patch: { way } })) : [];
  if (w.turn) tries.push({ text: "בלי היפוך הקולות", patch: { turn: false } });
  if (w.echo) tries.push({ text: "בלי חיקוי", patch: { echo: false } });
  const added = w.kinds.flatMap((k) => (k === null ? [] : [k]));
  if (w.style !== "modern") for (const k of [5, 1, 2] as Kind[]) if (!added.includes(k) && !(k === 5 && !w.cantus)) tries.push({ text: KIND_WORD[k], patch: { kinds: w.kinds.map((x) => (x === null || x === 1 ? x : k)) } });
  for (let place = 0; place < n; place++) {
    if (place === w.place) continue;
    const kinds: (Kind | null)[] = [...added];
    kinds.splice(place, 0, null);
    tries.push({ text: n === 4 ? `המנגינה ב${VOICES_HE[4][place]}` : place === 0 ? "המנגינה למעלה" : place === n - 1 ? "המנגינה למטה" : "המנגינה באמצע", patch: { place, kinds } });
  }
  if (w.style !== "romantic") for (const [style, text] of [["renaissance", "סגנון רנסנס"], ["classical", "סגנון קלאסי"], ["romantic", "סגנון רומנטי"]] as [Style, string][]) if (style !== w.style) tries.push({ text, patch: { style } });
  const out: Rescue[] = [];
  const began = Date.now();
  for (const t of tries) {
    if (out.length >= many || Date.now() - began > 5000) break;
    if (compose({ ...w, ...t.patch }, 1, [], 1, 1500).ideas.length) out.push(t);
  }
  return out;
}
