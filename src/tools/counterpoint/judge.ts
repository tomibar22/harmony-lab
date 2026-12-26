/** Reads a finished score and says what every note does and what is wrong.
 *
 *  It knows nothing of how the music was made: it serves the notes a person has
 *  changed by hand just as well, and it is the second pair of eyes over every
 *  proposal of the workshop. Exercises in the manner of the book are also held to
 *  the very checker that marks the workbooks. */

import { melodicFault } from "../../engine/voiceLeading";
import { intervalBetween, ivNameHe, midiOf, nameHeOf, diaOf, SpelledPitch, degreePitch } from "../../workbook/pitch";
import { Part, Piece } from "../../counterpoint/engine/piece";
import { Remark as BookRemark, checkPiece } from "../../counterpoint/engine/species";
import { MANNERS } from "./manner";
import { readModern } from "./modern";
import { Role, excuses } from "./search";
import { Line, Q, Score, agrees, alike, barOf, beatOf, clashIn, consonant, degreeOf, leadingTone, momentsOf, onUnit, perfect, soundingAt, weightAt } from "./score";

export type Spot = { voice: number; note: number };
export type Remark = { severity: "error" | "warning"; rule: string; at: Spot[]; text: string; /** the unit that teaches it */ unit?: string };
export type Reading = { roles: (Role | null)[][]; remarks: Remark[] };

/** What a note may be, now that everything around it is known. */
function licences(s: Score, line: Line, i: number, t: number, mine: boolean): { role: Role; price: number }[] {
  const m = MANNERS[s.style];
  if (!mine) return excuses(line, i, t, s, m);
  const n = line[i];
  const at = (k: number) => line[i + k]?.p ?? null;
  const move = (k: number) => (at(k) && at(k - 1) ? diaOf(at(k)!) - diaOf(at(k - 1)!) : null);
  const semis = (k: number) => Math.abs(midiOf(at(k)!) - midiOf(at(k - 1)!));
  if (!n.p) return [];
  if (n.at < t) {
    if (weightAt(t, s) <= weightAt(n.at, s) || !at(1)) return [];
    if (move(1) === -1 && semis(1) <= 2) return [{ role: "suspension", price: 0 }];
    // the resolution comes in the middle of the unit, with something small before it
    const goal = line.findIndex((x) => x.at <= t + s.unit / 2 && x.at + x.dur > t + s.unit / 2);
    return goal > i && line[goal].p && diaOf(line[goal].p!) - diaOf(n.p) === -1 && Math.abs(midiOf(line[goal].p!) - midiOf(n.p)) <= 2 ? [{ role: "suspension", price: 0 }] : [];
  }
  const [x, y] = [move(0), move(1)];
  const out: { role: Role; price: number }[] = [];
  if (x === null) return m.seventh !== null && y === -1 ? [{ role: "seventh", price: 1 }] : [];
  const unit = onUnit(t, s);
  const weak = !unit || (m.slowPassing && !s.cantus && weightAt(t, s) <= 2 && n.dur <= beatOf(s.meter));
  if (y !== null && x === 0 && semis(0) === 1 && semis(1) === 1 && Math.abs(y) === 1) out.push({ role: "chromatic", price: 0 });
  if (weak && Math.abs(x) === 1 && semis(0) <= 2 && y !== null) {
    if (Math.abs(y) === 1 && semis(1) <= 2) out.push({ role: x === y ? "passing" : "neighbour", price: 0 });
    if (y === 2 * x && move(2) === -x && move(3) === -x) out.push({ role: "cambiata", price: 0.1 });
    if (y === -2 * x && move(2) === x) out.push({ role: "double", price: 0.1 });
  }
  // the second neighbour of the pair
  if (weak && Math.abs(x) === 2 && move(-1) === -x / 2 && y === -x / 2) out.push({ role: "double", price: 0.1 });
  if (y === -1 && semis(1) <= 2) {
    if (m.seventh !== null) out.push({ role: "seventh", price: 1 });
    if (m.appoggiatura !== null && unit) out.push({ role: "appoggiatura", price: 1.2 });
  }
  return out;
}

const nameOf = (a: SpelledPitch, b: SpelledPitch): string => {
  const [low, high] = midiOf(a) <= midiOf(b) ? [a, b] : [b, a];
  const iv = intervalBetween(low, high);
  if (!iv) return "דיסוננס";
  return ivNameHe(iv.size, iv.quality);
};
const HOME: Partial<Record<Role, string>> = { passing: "04", neighbour: "06", double: "06", cambiata: "06", suspension: "08", appoggiatura: "15", chromatic: "15", seventh: "15" };
export const unitOf = (r: Role) => HOME[r];

export function read(s: Score): Reading {
  if (s.bond) return readModern(s);
  const { lines, key } = s;
  const m = MANNERS[s.style];
  const n = lines.length;
  const roles: (Role | null)[][] = lines.map((l) => l.map((x) => (x.p ? "free" : null)));
  const remarks: Remark[] = [];
  const say = (severity: Remark["severity"], rule: string, at: Spot[], text: string, unit?: string) => remarks.push({ severity, rule, at, text, unit });
  const times = momentsOf(lines);
  const [first, last] = [times[0], times[times.length - 1]];
  const now = times.map((t) => lines.map((l) => { const i = soundingAt(l, t); return i >= 0 && l[i].p ? i : null; }));

  /* ---- dissonance ---- */
  times.forEach((t, k) => {
    const here = now[k].flatMap((i, v) => (i === null ? [] : [{ v, i, p: lines[v][i].p! }]));
    if (here.length < 2) return;
    const low = here.reduce((a, x) => (midiOf(x.p) < midiOf(a.p) ? x : a));
    const gone = here.filter((x) => lines[x.v][x.i].at < t && roles[x.v][x.i] !== "free");
    const rest = here.filter((x) => !gone.includes(x));
    const clash = (l: typeof here) => clashIn(l.map((x) => x.p), !l.includes(low));
    const hit = clash(rest);
    if (!hit) return;
    const ways = rest.flatMap((x) => licences(s, lines[x.v], x.i, t, x.v !== s.given).slice(0, 1).map((w) => ({ ...x, ...w })));
    const sets = [
      ...ways.map((x) => [x]),
      ...ways.flatMap((x, i) => ways.slice(i + 1).map((y) => [x, y])),
      ...(ways.length > 2 ? ways.map((_, i) => ways.filter((_, j) => j !== i)).filter((l) => l.length === 3) : []),
    ].filter((l) => l.length < rest.length && !clash(rest.filter((x) => !l.some((w) => w.v === x.v))));
    const price = (l: typeof ways) => l.length * 3 + l.reduce((a, w) => a + w.price, 0);
    const best = sets.sort((a, b) => price(a) - price(b))[0];
    if (best) {
      for (const w of best) roles[w.v][w.i] = w.role;
      return;
    }
    const pair = hit.map((x) => rest[x]);
    // the last to arrive, among the added voices, has to explain itself
    const [x, y] = pair.sort((a, b) => Number(a.v === s.given) - Number(b.v === s.given) || lines[b.v][b.i].at - lines[a.v][a.i].at);
    const held = lines[x.v][x.i].at < t;
    say(
      "error",
      "dissonance",
      [{ voice: x.v, note: x.i }, { voice: y.v, note: y.i }],
      held ? `${nameHeOf(x.p)} נשאר ויוצר ${nameOf(x.p, y.p)} עם ${nameHeOf(y.p)}. הוא צריך לרדת בצעד` : `${nameOf(x.p, y.p)} בין ${nameHeOf(x.p)} ל${nameHeOf(y.p)}. נכנסים אליה ויוצאים ממנה בצעד, על חלק חלש`,
      held ? "08" : "04"
    );
  });

  /* ---- pairs of voices ---- */
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      const outer = i === 0 && j === n - 1;
      const seen: { k: number; a: number; b: number; ia: number; ib: number; late: boolean }[] = [];
      let crossed = false;
      times.forEach((t, k) => {
        const [ia, ib] = [now[k][i], now[k][j]];
        if (ia === null || ib === null) return;
        const [a, b] = [lines[i][ia], lines[j][ib]];
        const spots: Spot[] = [{ voice: i, note: ia }, { voice: j, note: ib }];
        if (midiOf(a.p!) < midiOf(b.p!)) {
          if (!crossed) say("error", "crossing", spots, "הקולות מצטלבים: הגבוה ירד מתחת לנמוך", "02");
          crossed = true;
          return;
        }
        crossed = false;
        if (a.at !== t && b.at !== t) return;
        const kind = perfect(a.p!, b.p!);
        const [oa, ob] = k ? [now[k - 1][i], now[k - 1][j]] : [null, null];
        const word = kind === 5 ? "קווינטות" : "אוקטבות";
        if (kind && a.at === t && b.at === t && oa !== null && ob !== null) {
          const [x, y] = [lines[i][oa].p!, lines[j][ob].p!];
          const [da, db] = [Math.sign(midiOf(a.p!) - midiOf(x)), Math.sign(midiOf(b.p!) - midiOf(y))];
          if (da && db && perfect(x, y) === kind) say("error", kind === 5 ? "parallel-fifths" : "parallel-octaves", [...spots, { voice: i, note: oa }, { voice: j, note: ob }], `שתי ${word} רצופות`, "02");
          else if (da && da === db && outer && Math.abs(diaOf(a.p!) - diaOf(x)) > 1 && t < last) say("warning", "direct", spots, `שני הקולות קופצים יחד אל ${kind === 5 ? "קווינטה" : "אוקטבה"}`, "02");
        }
        const two = seen[seen.length - 2];
        const mid = seen[seen.length - 1];
        if (kind && two && two.k === kind && two.a !== midiOf(a.p!) && two.b !== midiOf(b.p!) && (mid.late || (onUnit(t, s) && kind === 1)))
          say("error", kind === 5 ? "parallel-fifths" : "parallel-octaves", [...spots, { voice: i, note: two.ia }, { voice: j, note: two.ib }], mid.late ? `${word} משני צדי ההשהיה` : `${word} שביניהן צליל אחד בלבד`, "04");
        seen.push({ k: kind, a: midiOf(a.p!), b: midiOf(b.p!), ia, ib, late: (roles[i][ia] === "suspension" && a.at < t) || (roles[j][ib] === "suspension" && b.at < t) });
        // the same letter, bent, in another voice a moment before
        if (oa !== null && ob !== null && m.chromatic === null) {
          const [x, y] = [lines[i][oa].p!, lines[j][ob].p!];
          if ((a.at === t && a.p!.letter === y.letter && a.p!.alter !== y.alter && x.letter !== a.p!.letter) || (b.at === t && b.p!.letter === x.letter && b.p!.alter !== x.alter && y.letter !== b.p!.letter))
            say("error", "cross-relation", spots, "שני גבהים של אותו צליל, זה אחרי זה, בשני קולות", "15");
        }
      });
    }

  /* ---- each line by itself ---- */
  lines.forEach((l, v) => {
    if (v === s.given) return;
    const notes = l.flatMap((x, i) => (x.p ? [{ ...x, i }] : []));
    notes.slice(1).forEach((x, k) => {
      const q = notes[k];
      const iv = intervalBetween(q.p!, x.p!);
      const half = diaOf(q.p!) === diaOf(x.p!) && Math.abs(midiOf(q.p!) - midiOf(x.p!)) === 1;
      if (midiOf(q.p!) === midiOf(x.p!)) return;
      if (half ? m.chromatic === null : melodicFault(q.p!, x.p!) || !iv || iv.quality === "aug" || iv.quality === "dim")
        say("error", "melodic", [{ voice: v, note: q.i }, { voice: v, note: x.i }], `קפיצה שקשה לשיר, מ${nameHeOf(q.p!)} ל${nameHeOf(x.p!)}`, "01");
    });
    const d = notes.map((x) => diaOf(x.p!));
    if (Math.max(...d) - Math.min(...d) > 11) say("warning", "range", [], "הקו רחב מאוד: יותר מאוקטבה וקווינטה", "01");
  });

  /* ---- the leading tone ---- */
  const lead = leadingTone(key);
  times.forEach((t, k) => {
    const two = now[k].flatMap((i, v) => (i !== null && alike(lines[v][i].p!, lead) && roles[v][i] === "free" ? [{ voice: v, note: i }] : []));
    if (two.length > 1 && t > first && two.some((x) => lines[x.voice][x.note].at === t)) say(two.some((x) => x.voice === s.given) || onUnit(t, s) ? "error" : "warning", "doubled-leading-tone", two, `${nameHeOf(lead)} מוכפל, ושני הקולות רוצים לעלות`, "03");
  });

  return { roles, remarks: remarks.sort((a, b) => Number(a.severity === "warning") - Number(b.severity === "warning")) };
}

/* =========================================================================
 * In the manner of the book: the same page as an exercise
 * ========================================================================= */

/** An exercise over a cantus, as the workbooks write it; `null` if it is not one.
 *  `back[voice][note]` leads from the notes of the page to those of the score. */
export function asExercise(s: Score, voices = s.lines.map((_, v) => v)): { piece: Piece; back: number[][] } | null {
  if (!s.cantus) return null;
  const bar = 16;
  const back: number[][] = [];
  const parts = voices.map((v): Part => {
    const kind = s.kinds[v];
    const part: Part = { sp: v === s.given ? "cf" : kind === 1 ? "1" : (String(kind) as Part["sp"]), notes: [], durs: [], rests: [] };
    const from: number[] = [];
    s.lines[v].forEach((x, i) => {
      let t = x.at;
      while (t < x.at + x.dur) {
        const to = Math.min(x.at + x.dur, (Math.floor(t / bar) + 1) * bar);
        part.notes.push(x.p);
        part.durs.push((to - t) / Q);
        part.rests.push(!x.p);
        from.push(i);
        t = to;
      }
    });
    back.push(from);
    return part;
  });
  const bars = s.total / bar;
  const [top] = [s.lines[s.given]];
  const [pre, end] = top.slice(-2).map((x) => x.p!);
  const [a, b] = [degreeOf(s.key, pre), degreeOf(s.key, end)];
  const formal = b === 1 && ((a === 2 && diaOf(end) - diaOf(pre) === -1) || (a === 7 && alike(pre, leadingTone(s.key)) && diaOf(end) - diaOf(pre) === 1));
  const home = [1, 3, 5].includes(degreeOf(s.key, top[0].p!));
  // a melody from outside the scale is taken as it is
  const own = new Map([1, 2, 3, 4, 5, 6, 7].map((d) => degreePitch(s.key, d, 4, "natural")).map((p) => [p.letter, p.alter]));
  const bent = top.some((x) => x.p && x.p.alter !== own.get(x.p.letter) && !(s.key.mode === "minor" && [6, 7].includes(degreeOf(s.key, x.p)) && x.p.alter === own.get(x.p.letter)! + 1));
  return { piece: { key: s.key, parts, bar: 4, bars, starts: home, ends: formal, ...(bent ? { chromatic: true } : {}) }, back };
}

/** The remarks of the workbooks' own checker, on the notes of the score. */
export function byTheBook(s: Score): BookRemark[] {
  const n = s.lines.length;
  const sets = n <= 3 ? [s.lines.map((_, v) => v)] : [];
  // four voices are read three at a time, always with the bass
  if (n === 4) for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) sets.push([a, b, 3]);
  return sets.flatMap((set) => {
    const x = asExercise(s, set);
    if (!x) return [];
    return checkPiece(n === 4 ? { ...x.piece, light: true, starts: false, ends: false } : x.piece).map((r) => ({ ...r, at: r.at.map((z) => ({ voice: set[z.voice], note: x.back[z.voice][z.note] })) }));
  }).filter((r) => !r.at.length || r.at.some((x) => x.voice !== s.given));
}

export const agreesAt = (s: Score, a: SpelledPitch, b: SpelledPitch) => consonant(a, b) || (s.lines.length > 2 && agrees(a, b));
export const barNumber = (s: Score, t: number) => Math.floor((t - s.upbeat) / barOf(s.meter)) + 1;
