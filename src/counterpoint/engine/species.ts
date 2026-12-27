/** Checks a species exercise in two or three voices.
 *
 *  Dissonance is judged the way the species teach it: at every moment the notes
 *  sounding together must form a consonance, or become one once the ornaments
 *  that move by the rules of their species (passing, neighbour, double
 *  neighbour, cambiata, suspension) are taken away.
 *
 *  "error" blocks a solution, "warning" is advice. `at` lists the notes a remark
 *  is about; `chordIndex` is the column of the first of them on the page. */

import { RuleId, Violation, melodicFault } from "../../engine/voiceLeading";
import { Vertical, vertical } from "../../engine/counterpoint";
import { IV_NUMBER_HE, SpelledPitch, degreePitch, diaOf, intervalBetween, ivNameHe, midiOf, nameHeOf } from "../../workbook/pitch";
import { choraleRemarks } from "./chorale";
import { slipOf } from "./imitation";
import { Part, Piece, tieAfter } from "./piece";

export type Spot = { voice: number; note: number };
export type Remark = Violation & { at: Spot[] };

/** What a note does. `free` notes are consonant and need no licence. */
export type Role = "free" | "passing" | "neighbour" | "double" | "cambiata" | "suspension";

type Ev = {
  v: number;
  i: number;
  p: SpelledPitch;
  t: number;
  end: number;
  /** position inside the bar */
  pos: number;
  bar: number;
  /** held over from the note before */
  tied: boolean;
  /** held into the next */
  ties: boolean;
  part: Part;
};

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
const steps = (p: SpelledPitch, q: SpelledPitch) => diaOf(q) - diaOf(p);
const dir = (p: SpelledPitch, q: SpelledPitch) => Math.sign(midiOf(q) - midiOf(p));
const same = (p: SpelledPitch, q: SpelledPitch) => midiOf(p) === midiOf(q);
const spelled = (p: { letter: number; alter: number }, q: { letter: number; alter: number }) => p.letter === q.letter && p.alter === q.alter;
/** one semitone on the same letter */
const inflects = (p: SpelledPitch, q: SpelledPitch) => diaOf(p) === diaOf(q) && Math.abs(midiOf(p) - midiOf(q)) === 1;
const isWhole = (e: Ev) => e.part.sp === "cf" || e.part.sp === "1";
const between = (a: SpelledPitch, b: SpelledPitch): Vertical => (midiOf(a) <= midiOf(b) ? vertical(a, b) : vertical(b, a));

export const ivHe = (a: SpelledPitch, b: SpelledPitch): string => {
  const [low, high] = midiOf(a) <= midiOf(b) ? [a, b] : [b, a];
  const iv = intervalBetween(low, high);
  return iv ? ivNameHe(iv.size, iv.quality) : IV_NUMBER_HE[vertical(low, high).simple - 1];
};

/** The upper notes of a chord may stand a fourth or a tritone apart: the bass explains them. */
const upperOk = (a: SpelledPitch, b: SpelledPitch) => {
  const v = between(a, b);
  const semis = ((v.semis % 12) + 12) % 12;
  return v.consonant || (v.simple === 4 && (semis === 5 || semis === 6)) || (v.simple === 5 && semis === 6);
};

/** Do two of the notes sounding together agree? A fourth above a third voice does no harm. */
export const agreeing = (a: SpelledPitch, b: SpelledPitch, lowest: SpelledPitch) =>
  between(a, b).consonant || (midiOf(lowest) < Math.min(midiOf(a), midiOf(b)) && upperOk(a, b));

/** The first two notes that clash, or null. */
function clash(set: Ev[], bassGone = false): [Ev, Ev] | null {
  const s = [...set].sort((a, b) => midiOf(a.p) - midiOf(b.p));
  for (let k = 1; k < s.length; k++) if (!(bassGone ? upperOk(s[0].p, s[k].p) : between(s[0].p, s[k].p).consonant)) return [s[0], s[k]];
  for (let j = 1; j < s.length; j++) for (let k = j + 1; k < s.length; k++) if (!upperOk(s[j].p, s[k].p)) return [s[j], s[k]];
  return null;
}

export type Analysis = {
  /** what every note does: roles[voice][note]; null under a rest */
  roles: (Role | null)[][];
  /** is the note dissonant when it is struck, or on the downbeat it is held into? */
  dissonant: boolean[][];
  remarks: Remark[];
};

/** "7–6", kept left to right inside a Hebrew sentence. */
export const pairOf = (a: number, b: number): string => `\u2066${a}–${b}\u2069`;

const RANK: Role[] = ["suspension", "passing", "neighbour", "double", "cambiata"];

export function analyse(piece: Piece): Analysis {
  const { key, parts, bar, bars, starts, ends } = piece;
  // free music is read, not judged
  if (parts.some((p) => p.sp === "x"))
    return { roles: parts.map((p) => p.notes.map((n) => (n ? "free" : null))), dissonant: parts.map((p) => p.notes.map(() => false)), remarks: piece.chorale ? choraleRemarks(piece) : [] };
  const out: Remark[] = [];

  /* ---- everything on one time line ---- */
  const evs: Ev[][] = parts.map((part, v) => {
    const ties = tieAfter(part, bar);
    let t = 0;
    return part.notes.flatMap((p, i): Ev[] => {
      const at = t;
      t += part.durs[i];
      const b = Math.floor(at / bar + 1e-6);
      return p ? [{ v, i, p, t: at, end: t, pos: at - b * bar, bar: b, tied: i > 0 && ties[i - 1], ties: ties[i], part }] : [];
    });
  });
  const all = evs.flat();
  const onsets = [...new Set(all.map((e) => Math.round(e.t * 1e4) / 1e4))].sort((a, b) => a - b);
  const starting = [...new Set(parts.flatMap((p) => p.durs.reduce<number[]>((l, d) => [...l, l[l.length - 1] + d], [0]).slice(0, -1)).map((x) => Math.round(x * 1e4) / 1e4))].sort((a, b) => a - b);
  const colOf = (e: Ev) => starting.findIndex((o) => near(o, e.t));
  const sounding = (v: number, t: number) => evs[v].find((e) => e.t <= t + 1e-6 && e.end > t + 1e-6) ?? null;
  const before = (v: number, t: number) => evs[v].find((e) => near(e.end, t) || (e.t < t - 1e-6 && e.end > t + 1e-6)) ?? null;
  const prevOf = (e: Ev): Ev | null => {
    const l = evs[e.v];
    let k = l.indexOf(e) - 1;
    while (k >= 0 && l[k + 1].tied) k -= 1;
    return k >= 0 ? l[k] : null;
  };
  const nextOf = (e: Ev): Ev | null => {
    const l = evs[e.v];
    let k = l.indexOf(e) + 1;
    while (k < l.length && l[k].tied) k += 1;
    return l[k] ?? null;
  };
  const say = (rule: RuleId, severity: Violation["severity"], at: Ev[], message: string) => {
    const spots = at.map((e) => ({ voice: e.v, note: e.i }));
    out.push({ rule, severity, chordIndex: at.length ? colOf(at[0]) : -1, voices: [], at: spots, message });
  };
  const lastBar = bars - 1;
  const three = parts.length > 2;
  /** the species of the busiest voice: it decides how strict the texture is */
  const plain = parts.every((p) => p.sp === "cf" || p.sp === "1");

  /** the note sounding in the middle of the bar: where a suspension comes to rest */
  const goalOf = (e: Ev) => evs[e.v].find((x) => x !== e && x.bar === e.bar && x.pos <= 2 + 1e-6 && x.end - x.bar * bar > 2 + 1e-6) ?? null;

  /* ---- which ornaments a note could be, going by its line alone ---- */
  const licence = (e: Ev): Role[] => {
    if (isWhole(e)) return [];
    const [a, c] = [prevOf(e), nextOf(e)];
    const open = !c && !ends; // the passage stops here: give it the benefit of the doubt
    const { sp } = e.part;
    if (e.tied) {
      // the note that sounds in the middle of the bar has to be the resolution
      const goal = goalOf(e);
      if (!goal) return open ? ["suspension"] : [];
      return steps(e.p, goal.p) === -1 && midiOf(e.p) - midiOf(goal.p) <= 2 ? ["suspension"] : [];
    }
    if (near(e.pos, 0) || !a) return [];
    const x = steps(a.p, e.p);
    const y = c ? steps(e.p, c.p) : 0;
    const roles: Role[] = [];
    const len = e.end - e.t;
    if (e.ties) return [];
    if (piece.chromatic) {
      const close = (p: SpelledPitch, q: SpelledPitch) => Math.abs(midiOf(p) - midiOf(q)) <= 2 && Math.abs(steps(p, q)) <= 1;
      if (close(a.p, e.p) && (open || (close(e.p, c!.p) && dir(a.p, e.p) === dir(e.p, c!.p)))) roles.push("passing");
      if (len <= 2 && close(a.p, e.p) && Math.abs(x) === 1 && (open || same(a.p, c!.p))) roles.push("neighbour");
    } else if (Math.abs(x) === 1 && !melodicFault(a.p, e.p) && (open || (y === x && !melodicFault(e.p, c!.p)))) roles.push("passing");
    if (len <= 1 && Math.abs(x) === 1 && (open || same(a.p, c!.p))) roles.push("neighbour");
    // decorating a pair of eighths: steps are enough
    if (len <= 0.5 && Math.abs(x) === 1 && (open || Math.abs(y) === 1) && !roles.length) roles.push("passing");
    if ((sp === "3" || sp === "5") && near(len, 1)) {
      const l = evs[e.v];
      const k = l.indexOf(e);
      const q = (n: number) => l[k + n];
      const quarters = (from: number, n: number) => Array.from({ length: n }, (_, j) => q(from + j)).every((z, j) => !z || near(z.end - z.t, 1) || (j === n - 1 && n === 5));
      // both neighbours in a row, framed by the note they decorate
      for (const back of [1, 2]) {
        const f = [q(-back), q(1 - back), q(2 - back), q(3 - back)];
        if (!near(e.pos, back) || !f[0] || !quarters(-back, 4)) continue;
        const [m1, m2] = [f[1] ? steps(f[0].p, f[1].p) : 0, f[1] && f[2] ? steps(f[1].p, f[2].p) : 0];
        if (Math.abs(m1) === 1 && (f[2] ? m2 === -2 * m1 : !ends) && (f[3] ? same(f[0].p, f[3].p) : !ends)) roles.push("double");
      }
      // step, a third onwards, and two steps back
      const f = [q(-1), e, q(1), q(2), q(3)];
      if ((near(e.pos, 1) || near(e.pos, 3)) && f[0] && quarters(-1, 5)) {
        const m = [1, 2, 3, 4].map((n) => (f[n] && f[n - 1] ? steps(f[n - 1]!.p, f[n]!.p) : null));
        if (Math.abs(m[0]!) === 1 && (m[1] === null ? !ends : m[1] === 2 * m[0]!) && (m[2] === null ? !ends : m[2] === -m[0]!) && (m[3] === null ? !ends : m[3] === -m[0]!))
          roles.push("cambiata");
      }
    }
    return roles;
  };
  const licences = new Map(all.map((e) => [e, licence(e)]));
  const goals = new Set<Ev>();

  /* ---- consonance and dissonance ---- */
  /** two added voices over a cantus: each keeps to its own species, and they listen to each other */
  const pairs = parts.filter((p) => p.sp !== "cf" && p.sp !== "1").length > 1;
  const lowestAt = (t: number) => parts.map((_, v) => sounding(v, t)).filter((e): e is Ev => !!e).reduce((m, e) => (midiOf(e.p) < midiOf(m.p) ? e : m));
  const agree = (a: Ev, b: Ev, t: number) => between(a.p, b.p).consonant || (lowestAt(t) !== a && lowestAt(t) !== b && upperOk(a.p, b.p));
  /** ornaments struck together have to fit each other, whatever they do to the cantus */
  const fits = (r: Ev[], t: number) => !pairs || !misfit(r, t);
  const misfit = (r: Ev[], t: number): [Ev, Ev] | null => {
    for (const e of r)
      for (const f of parts.map((_, v) => sounding(v, t)))
        if (f && f !== e && !isWhole(f) && !e.tied && !f.tied && near(e.t, t) && near(f.t, t) && (r.includes(f) || near(e.end, f.end)) && !agree(e, f, t)) return [e, f];
    return null;
  };
  const role = new Map<Ev, Role>();
  const told = new Set<string>();
  for (const t of onsets) {
    const set = parts.map((_, v) => sounding(v, t)).filter((e): e is Ev => !!e);
    const hit = clash(set);
    if (!hit) continue;
    const able = set.filter((e) => licences.get(e)!.length && !goals.has(e));
    // already explained by an ornament that is still sounding?
    const subsets = able.flatMap((e, i) => [[e], ...able.slice(i + 1).map((f) => [e, f])]).sort((a, b) => a.length - b.length || Number(b.some((e) => role.has(e))) - Number(a.some((e) => role.has(e))) || Number(b[0].tied) - Number(a[0].tied));
    const low = set.reduce((m, e) => (midiOf(e.p) < midiOf(m.p) ? e : m));
    const ways = subsets.filter((r) => r.length < set.length && !clash(set.filter((e) => !r.includes(e)), r.includes(low)));
    const gone = ways.find((r) => fits(r, t)) ?? ways[0];
    if (gone) {
      const off = pairs ? misfit(gone, t) : null;
      if (off) say("dissonance", "error", off, `שני הקולות זזים יחד, וביניהם ${ivHe(off[0].p, off[1].p)}. צלילים שנעים יחד צריכים להתאים זה לזה`);
      for (const e of gone) {
        if (!role.has(e)) role.set(e, RANK.find((r) => licences.get(e)!.includes(r))!);
        const goal = role.get(e) === "suspension" ? goalOf(e) : null;
        if (goal) goals.add(goal); // one dissonance may not answer another
      }
      continue;
    }
    const [a, b] = hit;
    const id = `${a.v}:${a.i}/${b.v}:${b.i}`;
    if (told.has(id)) continue;
    told.add(id);
    // who is to blame: the note that is held over, or the one that has just moved
    const pair = [a, b];
    const mover = pair.find((e) => e.tied) ?? pair.filter((e) => !isWhole(e)).sort((x, y) => y.t - x.t)[0] ?? pair.find((e) => e.part.sp !== "cf") ?? a;
    const name = ivHe(a.p, b.p);
    const who = [mover, ...pair.filter((e) => e !== mover)];
    if (mover.tied && near(mover.t, t)) {
      const next = nextOf(mover);
      say("resolution", "error", who.concat(next ? [next] : []), `${name} שנשארה מהתיבה הקודמת צריכה להיפתר בצעד למטה, באמצע התיבה`);
    } else if (isWhole(mover)) say("dissonance", "error", who, `${name} בין הקולות. בתווים שלמים מותרים רק קונסוננסים`);
    else if (near(mover.pos, 0)) say("dissonance", "error", who, `${name} על הפעמה החזקה. שם חייב לעמוד קונסוננס`);
    else if (mover.ties) say("dissonance", "error", who, `${name} על הפעמה החלשה. תו שנקשר הלאה חייב להתחיל בקונסוננס`);
    else if (goals.has(mover)) say("dissonance", "error", who, `ההשהיה נפתרת אל ${name}. הפתרון חייב להיות קונסוננטי מול כל הקולות`);
    else if (mover.part.sp === "4") say("dissonance", "error", who, `${name} על הפעמה החלשה. שם צריך לבוא קונסוננס`);
    else if (mover.part.sp === "2" || mover.end - mover.t >= 2) say("dissonance", "error", who, `${name} על הפעמה החלשה מותרת רק כצליל עובר: צעד פנימה, וצעד נוסף באותו כיוון`);
    else say("dissonance", "error", who, `${name} שלא מוסברת כצליל עובר, כשכן, כשכן כפול או כקמביאטה`);
  }
  // a suspension has to be prepared by a consonance
  for (const e of all)
    if (e.tied && role.get(e) === "suspension") {
      const prep = evs[e.v][evs[e.v].indexOf(e) - 1];
      if (role.has(prep)) say("preparation", "error", [prep, e], "ההשהיה מתחילה בדיסוננס. ההכנה חייבת להיות קונסוננטית");
    }
  // three dissonances in a row have nothing to hold on to
  for (const l of evs)
    l.forEach((_, k) => {
      const three = [l[k], l[k + 1], l[k + 2]];
      if (three.every((x) => x && role.has(x)) && !role.has(l[k - 1])) say("dissonance", "error", three, "שלושה דיסוננסים ברצף. הקו צריך להישען על קונסוננס ביניהם");
    });

  if (pairs) {
    const movers = all.filter((e) => !isWhole(e));
    for (const e of movers) {
      if (e.tied) continue;
      const [a, c] = [prevOf(e), nextOf(e)];
      const down = near(e.pos, 0);
      for (const f of movers) {
        // the quicker voice answers for a dissonance between the two
        if (f.v === e.v || f.t > e.t + 1e-6 || f.end < e.t + 1e-6 || f.end - f.t <= e.end - e.t || role.has(e) || agree(e, f, e.t)) continue;
        const covered = f.tied && all.some((x) => x.part.sp === "cf" && x.bar === e.bar && x.p.letter === e.p.letter);
        const into = !down && a && Math.abs(steps(a.p, e.p)) > 1;
        const away = c && Math.abs(steps(e.p, c.p)) > 1;
        if (!covered && (into || away)) say("dissonance", down ? "warning" : "error", into ? [e, f, a] : [e, f, c!], `${ivHe(e.p, f.p)} בין שני הקולות הנעים. הקול המהיר צריך להיכנס אליה ולצאת ממנה בצעד`);
      }
      // a neighbour has to be framed by the note it decorates, at rest
      if (role.get(e) === "neighbour" && e.end - e.t <= 1) {
        const loose = [a, c].find((x) => x && !near(x.pos, 0) && (role.has(x) || movers.some((f) => f.v !== x.v && !f.tied && f.t <= x.t + 1e-6 && f.end > x.t + 1e-6 && !agree(x, f, x.t))));
        if (loose) say("dissonance", "error", [e, loose], "שכן דיסוננטי ולידו עוד דיסוננס. השכן צריך קונסוננס משני צדדיו");
      }
    }
    for (let b = 0; b < bars - (ends ? 1 : 0); b++) {
      const held = movers.find((e) => e.bar === b && e.tied && e.part.sp !== "3");
      if (!held) continue;
      const half = onsets.filter((t) => t >= b * bar + 2 - 1e-6 && t < (b + 1) * bar - 1e-6);
      const sets = half.map((t) => parts.map((_, v) => sounding(v, t)).filter((x): x is Ev => !!x));
      const slow = movers.find((e) => e.bar === b && near(e.pos, 2) && e.part.sp === "2" && role.has(e));
      const goal = goalOf(held);
      if (slow) {
        const c = parts.findIndex((p) => p.sp === "cf");
        const cf = c < 0 ? null : sounding(c, slow.t);
        const mild = !!goal && !!cf && agree(slow, goal, slow.t) && (between(slow.p, cf.p).simple === 5 || between(slow.p, cf.p).simple === 4);
        if (!mild) say("dissonance", "error", [slow, ...(goal ? [goal] : [])], "כשיש סינקופה, הפעמה השנייה היא המנוחה של התיבה. גם החצי השני צריך להיות קונסוננטי");
      } else if (sets.length > 1 && role.get(held) === "suspension" && sets.every((s) => clash(s)))
        say("dissonance", "error", movers.filter((e) => e.bar === b && e.pos >= 2 - 1e-6 && role.has(e)), "אין רגע של מנוחה אחרי ההשהיה. הרבע השלישי או הרביעי חייב להיות קונסוננטי מול כל הקולות");
      if (goal && role.get(held) === "suspension") {
        const early = movers.find((e) => e.bar === b && e.v !== held.v && near(e.pos, 1) && spelled(e.p, goal.p) && e.v !== parts.length - 1);
        if (early) say("doubled-resolution", "warning", [early, goal], `${nameHeOf(goal.p)} נשמע לפני שההשהיה נפתרת אליו, והפתרון מאבד מכוחו`);
      }
    }
  }

  /* ---- suspensions: which kind, and who already sounds the resolution ---- */
  const chains: { kind: string; at: Ev[] }[] = [];
  for (const e of all) {
    if (!e.tied || role.get(e) !== "suspension") continue;
    const goal = goalOf(e);
    if (!goal) continue;
    const others = parts.map((_, v) => (v === e.v ? null : sounding(v, e.t))).filter((x): x is Ev => !!x);
    const bass = others.reduce((m, x) => (midiOf(x.p) < midiOf(m.p) ? x : m), e);
    const lowest = bass === e;
    const twins = others.filter((x) => spelled(x.p, goal.p) && !(x === bass && !lowest));
    if (twins.length) {
      const [x] = twins;
      if (three || lowest) say("doubled-resolution", "error", [x, e, goal], `${nameHeOf(goal.p)} כבר נשמע בקול אחר, וצליל הפתרון לא מחדש כלום`);
    }
    if (!three && others.length) {
      const from = vertical(...((lowest ? [e.p, others[0].p] : [others[0].p, e.p]) as [SpelledPitch, SpelledPitch]));
      const to = lowest ? vertical(goal.p, others[0].p) : vertical(others[0].p, goal.p);
      if (!twins.length || !lowest)
        if (to.perfect) say("weak-suspension", "warning", [goal, e], `${pairOf(from.size, to.size)}: ההשהיה נפתרת אל מרווח זך, והצליל דליל. עדיף ${lowest ? `${pairOf(2, 3)} או ${pairOf(9, 10)}` : `${pairOf(7, 6)} או ${pairOf(4, 3)}`}`);
    }
  }

  /* ---- pairs of voices ---- */
  const cons = (a: Ev, b: Ev) => between(a.p, b.p);
  const kindOf = (v: Vertical) => (v.perfect ? v.simple : 0);
  const crossedOk = three && parts.some((p) => p.sp === "3" || p.sp === "5");
  for (let i = 0; i < parts.length; i++)
    for (let j = i + 1; j < parts.length; j++) {
      const outer = i === 0 && j === parts.length - 1;
      const slow = [parts[i], parts[j]].every((p) => p.sp === "cf" || p.sp === "1");
      const even = slow || [parts[i], parts[j]].every((p) => p.sp === "2");
      const times = onsets.filter((t) => [i, j].some((v) => evs[v].some((e) => near(e.t, t) && !e.tied)));
      const downs = onsets.filter((t) => near(t / bar, Math.round(t / bar)));
      let overlapTold = false;

      for (const t of onsets) {
        const [up, lo] = [sounding(i, t), sounding(j, t)];
        if (!up || !lo || !(near(up.t, t) || near(lo.t, t))) continue;
        const inside = !(starts && t < bar - 1e-6 && !before(i, t) ) && !(starts && near(t, 0)) && !(ends && t >= lastBar * bar - 1e-6);
        const fast = [up, lo].filter((e) => !isWhole(e));
        const gap = diaOf(up.p) - diaOf(lo.p) + 1;
        const late = near(up.t, t) && !(near(lo.t, t) && lo.part.sp !== "cf") ? up : lo;
        const pair = late === up ? [up, lo] : [lo, up];
        if (midiOf(up.p) < midiOf(lo.p)) {
          if (crossedOk && !(three && j === parts.length - 1) && fast.length) {
            if (!overlapTold) say("crossing", "warning", pair, "הקולות מצטלבים. במשורה זה מותר כאן, אם אחרי רגע חוזרים למקום");
            overlapTold = true;
          } else say("crossing", "error", pair, "הקול הגבוה ירד מתחת לנמוך");
          continue;
        }
        const upper = three && j < parts.length - 1;
        const far = !three ? [10, 12] : upper ? [8, 10] : outer ? [15, 17] : [99, 99];
        if (gap > far[1]) say("spacing", "error", pair, `הקולות רחוקים מדי זה מזה: ${three && outer ? "יותר משתי אוקטבות" : three ? "יותר מדצימה בין שני העליונים" : "יותר מדואודצימה"}`);
        else if (gap > far[0] && near(t / bar, Math.round(t / bar))) say("spacing", "warning", pair, three && upper ? "יותר מאוקטבה בין שני הקולות העליונים. עדיף לסגור את הרווח מהר" : three ? "יותר משתי אוקטבות בין הקולות החיצוניים" : "הקולות מתרחקים יותר מדצימה, ומאבדים קשר");
        if (midiOf(up.p) === midiOf(lo.p) && inside && near(t / bar, Math.round(t / bar)) && !up.tied && !lo.tied)
          say("unison", "error", pair, plain || slow ? "פרימה מתאימה רק להתחלה או לסיום: באמצע הקולות נבלעים זה בזה" : "פרימה באמצע מותרת רק על פעמה חלשה");
      }

      /* moving together */
      let run: Ev[] = [];
      const runs = (e: Ev, on: boolean, first: Ev) => {
        run = on ? [...(run.length ? run : [first]), e] : [];
      };
      for (const t of times) {
        const [a, b, c, d] = [before(i, t), sounding(i, t), before(j, t), sounding(j, t)];
        if (!a || !b || !c || !d || !near(b.t, t) || !near(d.t, t) || same(a.p, b.p) || same(c.p, d.p)) {
          if (even && b && d) run = [];
          continue;
        }
        const [x, y] = [cons(a, c), cons(b, d)];
        const mine = b.part.sp === "cf" ? [d, b] : [b, d];
        const from = b.part.sp === "cf" ? [c, a] : [a, c];
        const together = dir(a.p, b.p) === dir(c.p, d.p);
        const name = y.simple === 5 ? "קווינטה" : y.size === 1 ? "פרימה" : "אוקטבה";
        const final = ends && near(t, lastBar * bar);
        if (y.perfect && kindOf(x) === kindOf(y))
          say(y.simple === 5 ? "parallel-fifths" : "parallel-octaves", "error", [...mine, ...from], together ? `שתי ${y.simple === 5 ? "קווינטות" : "אוקטבות"} רצופות` : `שתי ${y.simple === 5 ? "קווינטות" : "אוקטבות"} רצופות, גם אם בתנועה נגדית`);
        else if (y.perfect && together) {
          const leapHome = final && j === parts.length - 1 && Math.abs(steps(c.p, d.p)) >= 3 && Math.abs(steps(a.p, b.p)) === 1;
          if (!three || outer) {
            if (!(three && leapHome)) say("direct", "error", [...mine, ...from], `שני הקולות זזים באותו כיוון אל ${name}. אל מרווח זך נכנסים בתנועה נגדית או אלכסונית`);
          } else {
            const o = i === 0 ? parts.length - 1 : 0; // the outer voice that is not in this pair
            const [f, g] = [before(o, t), sounding(o, t)];
            const against = !!f && !!g && dir(f.p, g.p) === -dir(a.p, b.p);
            const jump = i === 0 && Math.abs(steps(a.p, b.p)) > 1;
            const eased = !!g && role.get(g) === "suspension";
              if (!leapHome && !eased && (!against || jump) && !(pairs && !near(b.t / bar, Math.round(b.t / bar))))
              say("direct", plain ? "error" : "warning", [...mine, ...from], jump && against ? `הסופרן קופץ אל ${name} באותו כיוון עם הקול האמצעי` : `תנועה ישרה אל ${name}. היא מותרת רק אם הקול החיצוני השני זז בכיוון הנגדי`);
          }
        }
        const [l1, l2] = [steps(a.p, b.p), steps(c.p, d.p)];
        if (Math.abs(l1) >= 2 && Math.abs(l2) >= 2 && !final && (outer || !three)) {
          const wide = Math.max(Math.abs(l1), Math.abs(l2));
          if (Math.sign(l1) === Math.sign(l2) ? wide >= 3 : wide >= 4) say("together", "warning", mine, "שני הקולות קופצים יחד. עדיף שאחד מהם יזוז בצעד");
        }
        if (plain && (midiOf(b.p) < midiOf(c.p) || midiOf(d.p) > midiOf(a.p)))
          say("overlap", "warning", mine, "אחד הקולות עובר את המקום שבו השני עמד רגע קודם, וקשה לעקוב מי זה מי");
        if (even) {
          runs(mine[0], !y.perfect && y.consonant && x.simple === y.simple && together, from[0]);
          if (run.length >= 4)
            say("interval-run", run.length > 4 ? "error" : "warning", run.slice(), run.length > 4 ? `חמש ${y.simple === 3 ? "טרצות" : "סקסטות"} ברצף. הקו מפסיק להיות עצמאי` : `ארבע ${y.simple === 3 ? "טרצות" : "סקסטות"} ברצף. עדיף לעצור אחרי שלוש`);
        }
      }
      // the longer the run, the fewer the remarks: keep only its last word
      for (let k = out.length - 1; k > 0; k--) if (out[k].rule === "interval-run" && out[k].severity === "error") {
        const inside = (r: Remark) => r.rule === "interval-run" && r.at.every((s) => out[k].at.some((z) => z.voice === s.voice && z.note === s.note)) && r !== out[k];
        for (let m = k - 1; m >= 0; m--) if (inside(out[m])) { out.splice(m, 1); k -= 1; }
      }

      /* from one downbeat to the next, when something moves in between */
      if (!slow) {
        const inner = three && !outer;
        let row = 1;
        let alike: Ev[] = [];
        for (const t of downs) {
          const [b, d] = [sounding(i, t), sounding(j, t)];
          const [a, c] = [sounding(i, t - bar), sounding(j, t - bar)];
          if (!a || !b || !c || !d || t < bar - 1e-6) { row = 1; alike = b && d ? [b.part.sp === "cf" ? d : b] : []; continue; }
          const y = cons(b, d);
          const fast = isWhole(b) || (!isWhole(d) && d.part.sp !== "4" && b.part.sp === "4") ? d : b;
          const still = b.tied || d.tied;
          const pair = fast === b ? [b, d] : [d, b];
          if (y.perfect && !still)
            for (const s of times.filter((s) => s >= t - bar - 1e-6 && s < t - 1e-6)) {
              const [e, f] = [sounding(i, s), sounding(j, s)];
              if (!e || !f || same(e.p, b.p) || same(f.p, d.p)) continue;
              const x = cons(e, f);
              const inBetween = times.filter((z) => z > s + 1e-6 && z < t - 1e-6).length;
              if (kindOf(x) !== kindOf(y) || !inBetween) continue;
              const five = y.simple === 5;
              const rule = five ? "parallel-fifths" : "parallel-octaves";
              const what = five ? "קווינטות" : "אוקטבות";
              const old = fast === b ? e : f;
              const downbeat = near(s, t - bar);
              const spots = [...pair, old];
              if (inBetween === 1 && !downbeat) say(rule, "error", spots, `${what} שביניהן צליל אחד בלבד. הוא לא מספיק כדי להסתיר אותן`);
              else if (inBetween === 1 && downbeat) {
                const p1 = before(fast.v, t);
                const n1 = nextOf(fast);
                const other = fast === b ? d : b;
                const was = before(other.v, t)!;
                const smooth = !!p1 && Math.abs(steps(p1.p, fast.p)) === 1 && dir(p1.p, fast.p) === -dir(was.p, other.p) && (!n1 ? !ends : steps(fast.p, n1.p) === steps(p1.p, fast.p));
                if (five ? !smooth && !inner : true) say(rule, inner ? "warning" : "error", spots, `${what} על שתי פעמות חזקות רצופות. התו שביניהן לא מסתיר אותן`);
              } else if (downbeat && bar === 3 && inBetween === 2) say(rule, "warning", spots, `${what} על שתי פעמות חזקות רצופות`);
              else if (!downbeat && inBetween === 2 && p1Leap(fast)) say(rule, "warning", spots, `${what} קרובות, והקפיצה מבליטה אותן`);
            }
          /* the same interval on one downbeat after another */
          const x = cons(a, c);
          const moved = !same(a.p, b.p) && !same(c.p, d.p);
          const equal = moved && x.simple === y.simple && x.perfect === y.perfect && y.consonant && !still;
          row = equal ? row + 1 : 1;
          alike = equal ? [...alike, fast] : [fast];
          const limit = y.perfect ? 3 : 4;
          if (row === limit) say("interval-run", y.perfect ? "error" : "warning", alike.slice(), y.perfect ? `אותו מרווח זך על ${limit} פעמות חזקות רצופות` : "ארבע תיבות ברצף נפתחות באותו מרווח. עדיף לגוון");
        }
        /* suspensions pull together the perfect intervals on both sides */
        for (const e of [...evs[i], ...evs[j]]) {
          if (!e.tied) continue;
          const o = e.v === i ? j : i;
          const goal = sounding(e.v, e.t + 2);
          const [f, g] = [sounding(o, e.t - 1e-3), sounding(o, e.t)];
          if (!goal || goal === e || !f || !g || same(f.p, g.p)) continue;
          const [x, mid, y] = [cons(e, f), cons(e, g), cons(goal, g)];
          if (mid.consonant || !y.perfect || kindOf(x) !== kindOf(y)) continue;
          if (y.simple === 5 && inner && j < parts.length - 1) continue; // the ear follows the bass here
          const prep = evs[e.v][evs[e.v].indexOf(e) - 1];
          say(y.simple === 5 ? "parallel-fifths" : "parallel-octaves", "error", [goal, prep, g], `${y.simple === 5 ? "קווינטות" : "אוקטבות"} משני צדי ההשהיה. הדיסוננס רק מדגיש אותן`);
        }
      }
    }
  function p1Leap(e: Ev) {
    const p = prevOf(e);
    return !!p && Math.abs(steps(p.p, e.p)) >= 2;
  }

  /* ---- a chain of the same syncopation ---- */
  evs.forEach((l, v) => {
    if (parts[v].sp !== "4") return;
    let chain: Ev[] = [];
    let kind = "";
    for (const e of l.filter((x) => near(x.pos, 0))) {
      const others = parts.map((_, o) => (o === v ? null : sounding(o, e.t))).filter((x): x is Ev => !!x);
      const goal = sounding(v, e.t + 2);
      const base = others.sort((x, y) => midiOf(x.p) - midiOf(y.p))[0];
      const now = e.tied && base && goal && goal !== e ? `${cons(e, base).simple}-${cons(goal, base).simple}` : "";
      chain = now && now === kind ? [...chain, e] : [e];
      kind = now;
      if (chain.length >= 4) chains.push({ kind: pairOf(cons(e, base).size, cons(goal!, base).size), at: chain.slice() });
    }
  });
  for (const c of chains.filter((c, k) => !(chains[k + 1] && chains[k + 1].at[0] === c.at[0])))
    say("interval-run", c.at.length > 4 ? "error" : "warning", c.at, c.at.length === 4 ? `ארבע פעמים ${c.kind} ברצף. אחרי שלוש כדאי לשבור את השרשרת` : `יותר מארבע פעמים ${c.kind} ברצף. אחרי שלוש כדאי לשבור את השרשרת`);

  /* ---- too many hollow intervals ---- */
  const outerPair = [0, parts.length - 1];
  if (plain && starts && ends) {
    const mid = onsets.slice(1, -1).map((t) => outerPair.map((v) => sounding(v, t))).filter((x): x is [Ev, Ev] => !!x[0] && !!x[1]);
    const hollow = mid.filter(([a, b]) => cons(a, b).perfect);
    if (mid.length >= 5 && hollow.length > mid.length / 2) say("perfects", "warning", hollow.map((x) => (x[0].part.sp === "cf" ? x[1] : x[0])), "רוב המרווחים כאן זכים, והצליל חלול. טרצות וסקסטות מזרימות את הקווים");
  }

  /* ---- three voices make chords ---- */
  const lt = degreePitch(key, 7, 4, "harmonic");
  const deg = (p: SpelledPitch) => [1, 2, 3, 4, 5, 6, 7].find((d) => degreePitch(key, d, 4, "natural").letter === p.letter)!;
  const chordAt = (t: number) => parts.map((_, v) => sounding(v, t)).filter((x): x is Ev => !!x);
  if (three) {
    let thin: Ev[][] = [];
    for (let b = 0; b < bars; b++) {
      const inside = !(starts && b === 0) && !(ends && b === lastBar);
      const moments = onsets.filter((t) => t >= b * bar - 1e-6 && t < (b + 1) * bar - 1e-6);
      const sets = moments.map((t) => chordAt(t)).filter((s) => s.length === parts.length);
      if (!sets.length) continue;
      const letters = (s: Ev[]) => new Set(s.map((e) => e.p.letter)).size;
      const down = sets[0];
      // two leading tones would both want to go to the same place
      for (const s of sets) {
        const two = s.filter((e) => spelled(e.p, lt) && !role.has(e) && !(piece.chromatic && key.mode === "minor"));
        if (two.length > 1) {
          say("doubled-leading-tone", "error", two, `${nameHeOf(lt)} מופיע בשני קולות. שניהם ירצו לעלות לטוניקה, וייווצרו אוקטבות`);
          break;
        }
      }
      if (inside) {
        const complete = sets.some((s) => letters(s) >= 3 && s.every((e) => !role.has(e) || near(e.pos, 0)));
        if (sets.every((s) => letters(s) === 1)) say("incomplete", "error", down, "שלושת הקולות על אותו צליל. זה מתאים רק להתחלה או לסיום");
        else if (!complete) {
          const [lo, ...rest] = [...down].sort((x, y) => midiOf(x.p) - midiOf(y.p));
          if (plain && rest.every((e) => cons(e, lo).perfect)) say("incomplete", "warning", down, "קווינטה בלי טרצה באמצע התרגיל. הצליל ריק, והתנועה נעצרת");
          thin.push(down);
          if (thin.length === 3) say("incomplete", "warning", thin.flat(), "שלושה אקורדים חסרים ברצף. עדיף להחזיר צליל שלישי");
          continue;
        }
      }
      thin = [];
    }
  }

  /* ---- notes from outside the key: where they go, who else has them, and what stood there before ---- */
  if (piece.chromatic) {
    const scale = [1, 2, 3, 4, 5, 6, 7].map((d) => degreePitch(key, d, 4, "natural"));
    for (const e of all) {
      const plainOne = scale.find((q) => q.letter === e.p.letter)!;
      const by = e.p.alter - plainOne.alter;
      const [a, c] = [prevOf(e), nextOf(e)];
      if (by && !e.tied) {
        const twin = parts.map((_, v) => (v === e.v ? null : sounding(v, e.t))).find((x) => x && spelled(x.p, e.p) && x.v > e.v);
        if (twin) say("doubled-leading-tone", "error", [e, twin], `${nameHeOf(e.p)} מוכפל. שני הקולות נמשכים לאותו צליל, וייווצרו אוקטבות`);
      }
      if (by && c && !same(e.p, c.p)) {
        const turned = a && inflects(a.p, e.p) && dir(a.p, e.p) !== dir(e.p, c.p);
        const slides = inflects(e.p, c.p) || Math.abs(steps(e.p, c.p)) === 0;
        const astray = !slides && (Math.abs(steps(e.p, c.p)) > 1 || dir(e.p, c.p) !== Math.sign(by));
        if (turned || astray) say("chromatic-tone", "error", [e, c], `${nameHeOf(e.p)} נמשך ${by > 0 ? "למעלה" : "למטה"}, וכאן הקו ${dir(e.p, c.p) === Math.sign(by) ? "קופץ ממנו" : "חוזר ממנו"}`);
      }
      // the same letter, one semitone away, in another voice a moment ago
      if (e.tied || (a && a.p.letter === e.p.letter)) continue;
      const other = parts.map((_, v) => (v === e.v ? null : before(v, e.t))).find((x) => x && x.p.letter === e.p.letter && x.p.alter !== e.p.alter);
      if (other && (by || other.p.alter !== plainOne.alter)) say("cross-relation", "error", [e, other], `${nameHeOf(other.p)} ומיד אחריו ${nameHeOf(e.p)} בקול אחר. שינוי כרומטי צריך להישאר באותו קול`);
    }
  }

  /* ---- a natural seventh next to the raised one ---- */
  for (const e of all)
    if (!piece.chromatic && key.mode === "minor" && spelled(e.p, lt) && e.t >= bar)
      for (const o of all)
        if (o.v !== e.v && o.p.letter === e.p.letter && o.p.alter !== e.p.alter && o.t < e.t && o.end > e.t - bar - 1e-6 && o.bar >= e.bar - 1) {
          say("cross-relation", "error", [e, o], `${nameHeOf(o.p)} ומיד אחריו ${nameHeOf(e.p)} בקול אחר. שני הגבהים מתנגשים באוזן`);
          break;
        }

  /* ---- beginning ---- */
  if (starts) {
    const set = parts.map((_, v) => evs[v][0]).filter((e) => e && e.bar === 0);
    const heads = set.filter((e): e is Ev => !!e);
    const low = heads.find((e) => e.v === parts.length - 1);
    if (!three && heads.length === 2) {
      const [up, lo] = [heads.find((e) => e.v === 0)!, low!];
      const mine = up.part.sp === "cf" ? lo : up;
      const v = cons(up, lo);
      const tonic = deg(lo.p) === 1;
      if (midiOf(up.p) >= midiOf(lo.p) && !(tonic && (v.simple === 1 || v.simple === 5) && v.perfect))
        say("frame", "error", [mine], mine === up ? "קול עליון נפתח בפרימה, בקווינטה או באוקטבה מעל הטוניקה" : "קול תחתון נפתח בפרימה או באוקטבה, כדי שהטוניקה תהיה בבס");
    } else if (!three && heads.length === 1 && ![1, 3, 5].includes(deg(heads[0].p))) {
      say("frame", "error", heads, "מי שנכנס ראשון פותח בצליל של אקורד הטוניקה");
    } else if (three) {
      const wrong = heads.filter((e) => (e === low ? deg(e.p) !== 1 : ![1, 3, 5].includes(deg(e.p))));
      if (wrong.length) say("frame", "error", wrong, wrong.includes(low!) ? "בפתיחה הטוניקה צריכה להיות בקול הנמוך" : "פותחים באקורד הטוניקה");
      else if (heads.length === parts.length && heads.filter((e) => deg(e.p) === 3).length + 0 > 1) say("frame", "error", heads.filter((e) => deg(e.p) === 3), "בפתיחה מכפילים רק את הטוניקה");
      else if (heads.filter((e) => deg(e.p) === 5).length > 1) say("frame", "error", heads.filter((e) => deg(e.p) === 5), "בפתיחה מכפילים רק את הטוניקה");
    }
  }

  /* ---- ending: 7 and 2 close in on 1 ---- */
  if (ends) {
    const fin = parts.map((_, v) => evs[v][evs[v].length - 1]);
    if (fin.every((e) => e && e.bar === lastBar)) {
      const pen = fin.map((e) => prevOf(e)!);
      const lo = fin[fin.length - 1];
      const tone2 = degreePitch(key, 2, 4, "natural");
      const cf = fin.findIndex((e) => e.part.sp === "cf");
      if (!three) {
        const m = cf < 0 ? 0 : 1 - cf;
        const [q, p] = [fin[m], pen[m]];
        if (!(deg(q.p) === 1 && deg(fin[1 - m].p) === 1)) say("frame", "error", [q], "הסיום הוא פרימה או אוקטבה על הטוניקה");
        else {
          const want = deg(pen[1 - m].p) === 7 ? tone2 : lt;
          if (!spelled(p.p, want) || Math.abs(steps(p.p, q.p)) !== 1)
            say("frame", "error", [p, q], want === lt ? `לפני הסיום בא הצליל המוביל ${nameHeOf(lt)}, שעולה חצי טון אל הטוניקה` : `לפני הסיום בא ${nameHeOf(tone2)}, שיורד בצעד אל הטוניקה`);
          else if (cf < 0 && ![lt, tone2].some((x) => spelled(pen[1].p, x))) say("frame", "error", [pen[1], fin[1]], `לפני הסיום אחד הקולות הוא ${nameHeOf(lt)} והשני ${nameHeOf(tone2)}`);
        }
      } else {
        const off = fin.filter((e) => (e === lo ? deg(e.p) !== 1 : ![1, 3, 5].includes(deg(e.p))));
        if (off.length) say("frame", "error", off, off.includes(lo) ? "בסיום הטוניקה צריכה להיות בקול הנמוך" : "מסיימים באקורד הטוניקה");
        else if ([3, 5].some((d) => fin.filter((e) => deg(e.p) === d).length > 1)) say("frame", "error", fin.filter((e) => deg(e.p) !== 1), "בסיום מכפילים רק את הטוניקה");
        const seven = pen.findIndex((e) => spelled(e.p, lt));
        const two = pen.findIndex((e) => spelled(e.p, tone2));
        if (seven < 0 || two < 0)
          say("frame", "error", pen.filter((e) => e.part.sp !== "cf"), `באקורד שלפני הסיום חייבים להישמע גם ${nameHeOf(lt)} וגם ${nameHeOf(tone2)}`);
        else {
          if (steps(pen[seven].p, fin[seven].p) !== 1) say("frame", "error", [pen[seven], fin[seven]], `${nameHeOf(lt)} עולה חצי טון אל הטוניקה`);
          if (steps(pen[two].p, fin[two].p) !== -1) say("frame", "error", [pen[two], fin[two]], `${nameHeOf(tone2)} יורד בצעד אל הטוניקה`);
          if (new Set(pen.map((e) => e.p.letter)).size < 3) say("incomplete", "error", pen.filter((e) => e.part.sp !== "cf"), "האקורד שלפני הסיום חייב להיות מלא");
        }
      }
    }
  }

  /* ---- each line by itself ---- */
  parts.forEach((part, v) => {
    if (part.sp === "cf") return;
    lineRemarks(piece, part, evs[v].filter((e) => !e.tied), v, (rule, severity, at, message) => say(rule, severity, at as Ev[], message));
  });
  const top = (v: number) => {
    const l = evs[v];
    const m = Math.max(...l.map((e) => midiOf(e.p)));
    const at = l.filter((e) => midiOf(e.p) === m && !e.tied);
    return at.length === 1 ? at[0] : null;
  };
  if (starts && ends && bars >= 6 && !three) {
    const [a, b] = [top(0), top(1)];
    if (a && b && a.bar === b.bar && a.bar > 0) say("climax", "warning", [a.part.sp === "cf" ? b : a], "שני הקולות מגיעים לשיא יחד. תנו לכל אחד רגע משלו");
  }

  /* ---- two florid voices: they share the movement between them ---- */
  const florid = parts.flatMap((p, v) => (p.sp === "5" ? [v] : []));
  if (florid.length > 1) {
    const from = Math.max(...florid.map((v) => evs[v][0]?.t ?? 0));
    const inBar = (v: number, b: number) => evs[v].filter((e) => e.bar === b);
    const shape = (v: number, b: number) => inBar(v, b).map((e) => `${e.pos}${e.tied ? "~" : ""}`).join();
    const closed = ends || florid.every((v) => inBar(v, lastBar).length === 1);
    for (let b = 0; b < bars - (closed ? 1 : 0); b++) {
      for (const half of [0, 2]) {
        const t = b * bar + half;
        if (t < from - 1e-6 || florid.some((v) => evs[v].some((e) => near(e.t, t) && !e.tied))) continue;
        const at = florid.map((v) => sounding(v, t)).filter((e): e is Ev => !!e);
        // a pair of ties over the barline still moves on within the beat
        if (half === 0 && florid.some((v) => evs[v].some((e) => near(e.t, t + 1)))) continue;
        if (at.length) say("rhythm", "error", at, "שני הקולות עומדים יחד. לפחות אחד מהם צריך לזוז בכל חצי תיבה");
      }
      for (const v of florid)
        for (const e of inBar(v, b)) {
          if (!near(e.pos, 0) || e.end - e.t < 3 - 1e-6 || (ends && b === lastBar)) continue;
          const others = parts.map((_, k) => (k === v ? null : sounding(k, e.t + 2))).filter((x): x is Ev => !!x);
          const bad = others.find((x) => near(x.t, e.t + 2) && !agree(e, x, e.t + 2));
          if (bad) say("dissonance", "error", [e, bad], `${ivHe(e.p, bad.p)} מול התו הארוך באמצע התיבה. שם הוא צריך להיות קונסוננטי`);
        }
      const [x, y] = florid;
      if (b && b * bar >= from - 1e-6 && [b - 1, b].every((k) => shape(x, k) === shape(y, k) && inBar(x, k).length > 1))
        say("rhythm", "warning", florid.flatMap((v) => inBar(v, b)), "שתי תיבות באותו מקצב בשני הקולות. כשאחד מאריך, השני יכול לזוז");
      if (florid.every((v) => evs[v].some((e) => e.bar === b && near(e.pos, 0) && e.tied)))
        say("syncopation", "warning", florid.flatMap((v) => inBar(v, b).slice(0, 1)), "שני הקולות נכנסים לתיבה בקשת, ואין מי שיסמן את הפעמה");
    }
  }

  /* ---- a voice that comes in later says what the first one said ---- */
  if (piece.echo) {
    const slip = slipOf(piece, piece.echo);
    const find = (v: number, i: number) => evs[v].find((e) => e.i === i)!;
    if (slip) say("imitation", "error", [find(slip.voices[1], slip.note), find(slip.voices[0], slip.lead)], slip.message);
  }

  /* ---- syncopation: how often the ties are given up ---- */
  parts.forEach((part, v) => {
    if (part.sp !== "4") return;
    const loose = evs[v].filter((e) => near(e.pos, 0) && !e.tied && e.bar > 0 && !(ends && e.bar === lastBar));
    if (bars >= 6 && loose.length > Math.ceil((bars - 2) / 3)) say("syncopation", "warning", loose, "הקשתות נשברות כאן לעתים קרובות. נסו להחזיק את הסינקופה לאורך יותר תיבות");
  });

  const roles = parts.map((part, v) => part.notes.map((p, i): Role | null => (p ? (role.get(evs[v].find((e) => e.i === i)!) ?? "free") : null)));
  return {
    roles,
    dissonant: roles.map((l) => l.map((r) => !!r && r !== "free")),
    remarks: out.filter((r) => !piece.light || lawful(piece, r)).sort((a, b) => (a.severity === b.severity ? a.chordIndex - b.chordIndex : a.severity === "error" ? -1 : 1)),
  };
}

/** What still counts when the piece is the skeleton of real music. */
const LAWS: ReadonlySet<RuleId> = new Set<RuleId>(["dissonance", "parallel-fifths", "parallel-octaves", "direct", "crossing", "preparation", "resolution", "doubled-resolution", "melodic", "chromatic-tone", "cross-relation", "imitation"]);
function lawful({ parts, chromatic }: Piece, r: Remark): boolean {
  if (chromatic && r.rule === "doubled-leading-tone") return true;
  if (!LAWS.has(r.rule) || r.severity !== "error") return false;
  if (r.rule !== "direct") return true;
  // a top voice that comes in by step makes the open interval harmless
  const top = Math.min(...r.at.map((s) => s.voice));
  const [a, b] = r.at.filter((s) => s.voice === top).map((s) => parts[top].notes[s.note]!);
  return !b || Math.abs(diaOf(a) - diaOf(b)) !== 1;
}

export const checkPiece = (piece: Piece): Remark[] => analyse(piece).remarks;

/* =========================================================================
 * The line of an added voice
 * ========================================================================= */

type LineEv = { p: SpelledPitch; i: number; pos: number; bar: number; t: number; end: number; ties: boolean };

function lineRemarks(piece: Piece, part: Part, l: LineEv[], v: number, say: (rule: RuleId, s: Violation["severity"], at: LineEv[], m: string) => void) {
  const { key, bars, starts, ends, parts } = piece;
  const { sp } = part;
  const quick = sp === "3" || sp === "3t" || sp === "5";
  const n = l.length;
  if (!n) return;
  const move = (k: number) => (k >= 1 && k < n ? steps(l[k - 1].p, l[k].p) : 0);

  /* the scale: 6 and 7 are raised at the cadence alone */
  const natural = [1, 2, 3, 4, 5, 6, 7].map((d) => degreePitch(key, d, 4, "natural"));
  const [lt, six] = [degreePitch(key, 7, 4, "melodic"), degreePitch(key, 6, 4, "melodic")];
  l.forEach((e, k) => {
    if (natural.some((q) => spelled(q, e.p))) return;
    if (key.mode === "minor" && spelled(e.p, lt)) {
      if (!(ends && e.bar === bars - 2)) say("scale", "error", [e], `${nameHeOf(e.p)} שמור לקדנצה. באמצע התרגיל המינור נשאר טבעי`);
    } else if (key.mode === "minor" && spelled(e.p, six)) {
      const by = [l[k - 1], l[k + 1], l[k + 2]].some((x) => x && spelled(x.p, lt));
      if (!(ends && e.bar >= bars - 3 && by)) say("scale", "error", [e], `${nameHeOf(e.p)} מופיע רק בדרך אל ${nameHeOf(lt)} שבקדנצה`);
    } else say("scale", "error", [e], `${nameHeOf(e.p)} לא שייך לסולם`);
  });

  /* from note to note */
  const bad = new Set<number>();
  for (let k = 1; k < n; k++) {
    const [a, b] = [l[k - 1], l[k]];
    if (same(a.p, b.p)) {
      if (sp === "1") {
        if (k > 1 && same(l[k - 2].p, b.p)) say("repeat", "error", [b, a, l[k - 2]], "אותו צליל שלוש פעמים ברצף. הקו עומד במקום");
      } else if (sp === "5" && near(b.pos, 2) && near(a.pos, 1)) continue; // the resolution, heard a little early
      else say("repeat", "error", [b, a], `${nameHeOf(b.p)} חוזר מיד, והקו נעצר`);
      continue;
    }
    const iv = intervalBetween(a.p, b.p);
    if (piece.chromatic && inflects(a.p, b.p)) continue;
    if (melodicFault(a.p, b.p) || !iv || iv.quality === "dim" || iv.quality === "aug") {
      bad.add(k);
      const name = diaOf(a.p) === diaOf(b.p) ? "חצי טון כרומטי" : iv ? ivNameHe(iv.size, iv.quality) : "קפיצה של יותר מאוקטבה";
      say("melodic", "error", [b, a], `${name} בקו, בין ${nameHeOf(a.p)} ל${nameHeOf(b.p)}`);
    }
  }
  if (sp === "1") {
    const held = l.filter((e, k) => k && same(l[k - 1].p, e.p));
    if (held.length > 2) say("repeat", "warning", held, "יותר משתי חזרות על צליל. זה מוצא של חירום, לא דרך קבע");
  }

  /* leaps */
  for (let k = 1; k < n; k++) {
    const m = move(k);
    if (Math.abs(m) < 2 || bad.has(k)) continue;
    const next = move(k + 1);
    const onward = Math.sign(next) === Math.sign(m) && next !== 0;
    if (onward && Math.abs(next) >= 2 && !bad.has(k + 1)) {
      const trio = [l[k], l[k + 1], l[k - 1]];
      const sum = between(l[k - 1].p, l[k + 1].p);
      const third = move(k + 2);
      if (sp === "2" || sp === "4") {
        if (!sum.consonant && sum.simple !== 4) say("leaps", "error", trio, "שתי קפיצות באותו כיוון שיוצרות יחד דיסוננס");
        else if (sum.size > 8) say("leaps", "error", trio, "שתי קפיצות באותו כיוון שעוברות אוקטבה");
        else if (Math.sign(third) === Math.sign(m) && third) say("leaps", "warning", trio, "אחרי שתי קפיצות באותו כיוון כדאי לפנות");
      } else say("leaps", "error", trio, "שתי קפיצות רצופות באותו כיוון");
    } else if (onward && Math.abs(m) >= 4) say("leap", "warning", [l[k], l[k + 1], l[k - 1]], "אחרי קפיצה גדולה חוזרים בכיוון ההפוך, רצוי בצעד");
    const back = move(k - 1);
    if (quick && Math.sign(back) === Math.sign(m) && Math.abs(back) === 1) {
      let run = 0;
      for (let z = k - 1; z >= 1 && move(z) === back; z--) run += 1;
      if (run > 2) say("leap", "warning", [l[k], l[k - 1]], "קפיצה שממשיכה את הכיוון אחרי תנועה ארוכה בצעדים. עדיף לפנות");
    }
    if (sp === "2" && near(l[k].pos, 0) && Math.abs(m) >= 4) say("leap", "warning", [l[k], l[k - 1]], "קפיצה גדולה מעל קו התיבה. עדיף לקפוץ בתוך התיבה");
    if (sp === "5" && Math.abs(m) >= 4 && l[k - 1].end - l[k - 1].t < 2 && !l[k - 1].ties) say("leap", "warning", [l[k], l[k - 1]], "לפני קפיצה גדולה עדיף ערך ארוך, חצי ולא רבע");
  }

  /* the shape of the whole */
  if (starts && ends && bars >= 6) {
    const lowVoice = v === parts.length - 1 && parts.length > 1;
    const middle = parts.length > 2 && v === 1;
    const extremes = (sign: 1 | -1) => {
      const m = Math.max(...l.map((e) => sign * midiOf(e.p)));
      const at = l.map((e, k) => ({ e, k })).filter((x) => sign * midiOf(x.e.p) === m);
      // a neighbour in between only prolongs the same note
      return at.filter((x, j) => !j || !(x.k - at[j - 1].k === 1 || (quick && x.k - at[j - 1].k === 2 && Math.abs(move(x.k)) === 1))).map((x) => x.e);
    };
    const [hi, lo] = [extremes(1), extremes(-1)];
    if (hi.length > 1 && !((lowVoice || middle) && lo.length === 1)) say("climax", "warning", hi, "הצליל הגבוה ביותר מופיע יותר מפעם אחת. קו טוב מגיע אליו פעם אחת");
    const width = diaOf(hi[0].p) - diaOf(lo[0].p);
    if (width > 11) say("range", "error", [hi[0], lo[0]], "הקו רחב מדי: יותר מדואודצימה בין הנמוך לגבוה");
    else if (width > 9) say("range", "warning", [hi[0], lo[0]], "הקו רחב: יותר מדצימה בין הנמוך לגבוה");
    if (!l.some((_, k) => Math.abs(move(k)) >= 2) && sp !== "1") say("variety", "warning", [], "כל התנועה בצעדים. קפיצה אחת או שתיים ירעננו את הקו");
    if (sp === "1") {
      const leaps = l.filter((_, k) => Math.abs(move(k)) >= 2).length;
      if (leaps > (n - 1) / 2 && !lowVoice) say("variety", "warning", [], "יש יותר קפיצות מצעדים, והקו מאבד רצף");
      for (const e of new Set(l.map((x) => midiOf(x.p)))) {
        const at = l.filter((x) => midiOf(x.p) === e);
        if (at.length > Math.max(3, n * 0.4)) say("static", "warning", at, `${nameHeOf(at[0].p)} מופיע ${at.length} פעמים ומשתלט על הקו`);
      }
    }
  }

  /* a figure that repeats from bar to bar */
  if (sp === "3" || sp === "3t" || sp === "2") {
    const need = sp === "2" ? 3 : 2;
    const moves = Array.from({ length: bars }, (_, b) => l.map((e, k) => ({ e, k })).filter((x) => x.e.bar === b && x.k > 0 && !near(x.e.pos, 0)).map((x) => move(x.k)).join());
    const into = Array.from({ length: bars }, (_, b) => { const k = l.findIndex((e) => e.bar === b); return k > 0 ? move(k) : 0; });
    let run = 1;
    for (let b = 1; b < bars; b++) {
      const full = moves[b] && moves[b].split(",").length === (sp === "2" ? 1 : sp === "3t" ? 2 : 3);
      const plain = new Set(moves[b].split(",")).size === 1 && sp !== "2";
      const again = full && !plain && moves[b] === moves[b - 1] && (sp !== "2" || (b >= 2 && into[b] === into[b - 1]));
      run = again ? run + 1 : 1;
      if (run === need) say("pattern", "warning", l.filter((e) => e.bar <= b && e.bar > b - need), "אותה תבנית חוזרת מתיבה לתיבה, והקו נשמע כמו סקוונצה");
    }
  }

  if (sp === "5") rhythmRemarks(piece, part, l, say);
}

/* ---- rhythm of the fifth species ---- */

function rhythmRemarks(piece: Piece, part: Part, l: LineEv[], say: (rule: RuleId, s: Violation["severity"], at: LineEv[], m: string) => void) {
  const { bar, bars, ends } = piece;
  const shape: string[] = [];
  let t = 0;
  const all = part.notes.map((_, i) => {
    const x = { i, pos: t % bar, bar: Math.floor(t / bar + 1e-6), dur: part.durs[i] };
    t += part.durs[i];
    return x;
  });
  const ties = tieAfter(part, bar);
  const evOf = (i: number) => l.filter((e) => e.i === i);
  /** does another florid voice move at this moment? */
  const helped = (at: number) => piece.parts.some((p) => {
    if (p === part || p.sp !== "5") return false;
    let s = 0;
    return p.durs.some((d, i) => {
      const hit = !!p.notes[i] && near(s, at);
      s += d;
      return hit;
    });
  });
  for (let b = 0; b < bars; b++) {
    const here = all.filter((x) => x.bar === b);
    shape.push(here.map((x) => x.dur).join());
    const final = b === bars - 1 && (ends || here.length === 1);
    if (!final && here.some((x) => x.dur === 3 && !part.rests[x.i]) && piece.parts.filter((p) => p.sp === "5").length === 1) say("rhythm", "error", evOf(here[0].i), "חצי מנוקד עוצר את התנועה. הוא אפשרי כשקול אחר ממשיך לזוז");
    if (!final && here.some((x) => x.dur >= 4 && !part.rests[x.i]) && !helped(b * bar + 2)) say("rhythm", "error", evOf(here[0].i), "תו שלם באמצע עוצר את התנועה. הוא שמור לתיבה האחרונה");
    const eighths = here.filter((x) => x.dur === 0.5);
    if (eighths.length > 2) say("rhythm", "error", eighths.flatMap((x) => evOf(x.i)), "יותר מזוג שמיניות אחד בתיבה");
    else if (eighths.length && ![1, 3].includes(eighths[0].pos)) say("rhythm", "error", eighths.flatMap((x) => evOf(x.i)), "שמיניות מקומן ברבע השני או הרביעי, לא על חלק חזק");
    for (const x of here) if (x.dur === 2 && x.pos === 1) say("rhythm", "error", evOf(x.i), "חצי שמתחיל ברבע השני שובר את הפעימה");
    const [last] = here.slice(-1);
    const early = here.length > 1 && here[0].dur < 2 && last.dur === 2 && last.pos === 2;
    if (early && !ties[last.i] && !helped((b + 1) * bar - 1) && !(ends && b === bars - 2)) say("rhythm", "error", evOf(last.i), "ערכים קצרים ואחריהם חצי: התנועה נעצרת. קשרו את החצי לתיבה הבאה, או המשיכו ברבעים");
  }
  /* eighths go by step */
  l.forEach((e, k) => {
    if (e.end - e.t > 0.5 + 1e-6) return;
    const [a, c] = [l[k - 1], l[k + 1]];
    if (c && Math.abs(steps(e.p, c.p)) !== 1) say("eighths", "error", [e, c], "משמינית ממשיכים רק בצעד");
    else if (a && Math.abs(steps(a.p, e.p)) > 2) say("eighths", "error", [e, a], "אל שמינית לא קופצים. נכנסים אליה בצעד");
  });
  /* one value for too long, or one rhythm again and again */
  let run = 1;
  for (let b = 1; b < bars - (ends ? 1 : 0); b++) {
    const flat = new Set(shape[b].split(",")).size === 1;
    if (all.some((x) => x.bar === b && part.rests[x.i])) continue;
    if (b === bars - 1 && all.filter((x) => x.bar === b).length === 1) break;
    run = shape[b] === shape[b - 1] ? run + 1 : 1;
    if (flat ? run === 3 : run === 2) say("rhythm", "warning", l.filter((e) => e.bar === b), flat ? "שלוש תיבות באותו ערך. הגיע הזמן לשנות" : "אותו מקצב בשתי תיבות רצופות נשמע כמו מוטיב");
  }
}

/* =========================================================================
 * Reading help: what the exercises ask about
 * ========================================================================= */

export type Motion = "similar" | "parallel" | "contrary" | "oblique";
export function motionOf(a: SpelledPitch, b: SpelledPitch, c: SpelledPitch, d: SpelledPitch): Motion {
  const [x, y] = [dir(a, b), dir(c, d)];
  if (!x || !y) return "oblique";
  if (x !== y) return "contrary";
  return steps(a, b) === steps(c, d) ? "parallel" : "similar";
}


