/** Chorale texture: four voices moving mostly together, or just the outer two.
 *
 *  The harmony book already knows what four voices owe each other once the
 *  chords have names. Here nobody names them: the names are read off the notes,
 *  the reading that makes the best sense of the whole phrase, and the same rules
 *  are then applied. With only soprano and bass on the page the pair is judged
 *  as two lines. */

import { ChordSpec, bassTone, chroma, parseChord } from "../../engine/chords";
import { successionVerdict, checkSyntax } from "../../engine/syntax";
import { checkContent, checkWriting, moveViolations, rulesFor } from "../../engine/tonal";
import { vertical } from "../../engine/counterpoint";
import { RANGES, RuleId, SatbChord, VOICES, Violation, melodicFault } from "../../engine/voiceLeading";
import { IV_NUMBER_HE, Key, SpelledPitch, degreePitch, diaOf, intervalBetween, ivNameHe, midiOf, nameHeOf } from "../../workbook/pitch";
import type { Piece } from "./piece";
import type { Remark, Spot } from "./species";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;

const PLAIN: Record<Key["mode"], string[]> = {
  major: ["I", "I6", "V", "V6", "V7", "V65", "V43", "V42", "IV", "IV6", "ii", "ii6", "ii7", "ii65", "ii42", "vi", "vi6", "iii", "iii6", "vii°6", "viiø7", "IV7", "vi7", "I7", "Cad64", "I64", "V64", "IV64"],
  minor: ["i", "i6", "V", "V6", "V7", "V65", "V43", "V42", "iv", "iv6", "ii°6", "iiø7", "iiø65", "iiø42", "VI", "VI6", "III", "III6", "VII", "VII6", "vii°6", "vii°7", "vii°65", "vii°43", "iv7", "VI7", "v", "v6", "IV6", "I", "Cad64", "i64", "V64", "iv64"],
};
const GOALS: Record<Key["mode"], string[]> = { major: ["V", "ii", "IV", "vi", "iii"], minor: ["V", "iv", "III", "VI", "VII"] };
const TOWARD = ["V", "V6", "V7", "V65", "V43", "V42", "vii°6", "vii°7", "vii°65"];

/** applied triads that are plain chords of the key under another name */
const SAME: Record<Key["mode"], RegExp> = { major: /^V6?\/IV$/, minor: /^V6?\/(III|VI)$/ };

const known = new Map<string, ChordSpec[]>();
function candidates(key: Key): ChordSpec[] {
  const id = `${key.tonic.letter}${key.tonic.alter}${key.mode}`;
  if (!known.has(id))
    known.set(id, [...PLAIN[key.mode], ...GOALS[key.mode].flatMap((g) => TOWARD.map((t) => `${t}/${g}`)).filter((l) => !SAME[key.mode].test(l))].map((l) => parseChord(l, key)));
  return known.get(id)!;
}

/** Every moment at which something begins, and the note of each voice then. */
export function columnsOf({ parts }: Piece): { t: number; at: (number | null)[] }[] {
  const from = parts.map((p) => p.durs.reduce<number[]>((l, d) => [...l, l[l.length - 1] + d], [0]));
  const times = [...new Set(from.flatMap((l) => l.slice(0, -1)).map((x) => Math.round(x * 1e4) / 1e4))].sort((a, b) => a - b);
  return times.map((t) => ({
    t,
    at: from.map((l, v) => {
      const i = l.findIndex((x, k) => x <= t + 1e-6 && l[k + 1] > t + 1e-6);
      return i >= 0 && parts[v].notes[i] ? i : null;
    }),
  }));
}

const weightOf = (piece: Piece, t: number): number => {
  const pos = (((t - (piece.pickup ?? 0)) % piece.bar) + piece.bar) % piece.bar;
  return near(pos, 0) ? 4 : near(pos * 2, piece.bar) ? 3 : 1;
};

const satb = (piece: Piece, at: (number | null)[]): SatbChord | null =>
  at.length === 4 && at.every((i) => i !== null) ? (Object.fromEntries(VOICES.map((v, k) => [v, piece.parts[k].notes[at[k]!]!])) as SatbChord) : null;

/** Between a fermata and the next phrase the harmony may start afresh. */
const rested = (piece: Piece, cols: { t: number }[], i: number) => i > 0 && !!piece.halts?.some((h) => near(h, cols[i - 1].t));
const AFRESH: RuleId[] = ["leading-tone", "seventh-resolution", "seventh-preparation", "six-four", "cross-relation", "melodic", "melodic-leap", "overlap", "syntax", "borrowed", "hidden-fifths", "hidden-octaves", "direct"];

/** The chords of the phrase, null where the notes make none. */
export function chordsIn(piece: Piece): (ChordSpec | null)[] {
  const cols = columnsOf(piece);
  const chords = cols.map((c) => satb(piece, c.at));
  const all = candidates(piece.key);
  const cost = (v: Violation[]) => v.reduce((s, x) => s + (x.severity === "error" ? 10 : 2), 0);
  type Path = { cost: number; specs: (ChordSpec | null)[] };
  let paths: Path[] = [{ cost: 0, specs: [] }];
  chords.forEach((c, i) => {
    const fits = !c ? [] : all.filter((s) => {
      if (chroma(c.b) !== chroma(bassTone(s))) return false;
      const own = VOICES.every((v) => s.tones.some((t) => t.letter === c[v].letter && t.alter === c[v].alter));
      return own && s.tones.every((t, k) => s.optional.includes(k) || VOICES.some((v) => chroma(c[v]) === chroma(t)));
    });
    const next: Path[] = [];
    for (const s of fits.length ? fits : [null]) {
      let best: Path | null = null;
      for (const p of paths) {
        const before = p.specs[i - 1] ?? null;
        let own = s && c ? cost(checkContent(c, s, i)) + (s.secondaryOf ? 1 : 0) + (/^(I|i|V|IV|iv)64$/.test(s.id) ? 3 : 0) : 0;
        if (s?.kind === "cad64" && weightOf(piece, cols[i].t) < 3) own += 4;
        if (i && c && chords[i - 1]) own += cost(moveViolations(chords[i - 1]!, c, before, s, i).filter((v) => !rested(piece, cols, i) || !AFRESH.includes(v.rule)));
        if (before && s && !rested(piece, cols, i)) {
          const v = successionVerdict(before, s);
          own += v ? (v.severity === "error" ? 8 : 1) : 0;
        }
        if (!best || p.cost + own < best.cost) best = { cost: p.cost + own, specs: [...p.specs, s] };
      }
      next.push(best!);
    }
    paths = next;
  });
  return paths.sort((a, b) => a.cost - b.cost)[0].specs;
}

const RULES = rulesFor(28);
/** in two voices nobody can say whether a chord is complete */
const nameOf = (low: SpelledPitch, high: SpelledPitch) => {
  let below = low;
  while (diaOf(high) - diaOf(below) > 8) below = { ...below, octave: below.octave + 1 };
  const iv = intervalBetween(below, high);
  return iv ? ivNameHe(iv.size, iv.quality) : IV_NUMBER_HE[vertical(low, high).simple - 1];
};

export function choraleRemarks(piece: Piece): Remark[] {
  const cols = columnsOf(piece);
  return piece.parts.length === 4 ? four(piece, cols) : outer(piece, cols);
}

type Cols = ReturnType<typeof columnsOf>;

function four(piece: Piece, cols: Cols): Remark[] {
  const chords = cols.map((c) => satb(piece, c.at));
  const whole = cols.flatMap((_, i) => (chords[i] ? [i] : []));
  const specs = chordsIn(piece);
  const out: Remark[] = [];
  const spot = (v: number, c: number): Spot => ({ voice: v, note: cols[c].at[v]! });
  const own = (v: Violation, at: Spot[]) => out.push({ ...v, voices: [], chordIndex: whole[v.chordIndex] ?? -1, at });
  whole.forEach((c, i) => {
    if (specs[c]) return;
    const ch = chords[c]!;
    // the voice whose removal leaves a chord is the one to look at
    const all = candidates(piece.key);
    const odd = VOICES.findIndex((v) => all.some((s) => VOICES.every((u) => u === v || s.tones.some((t) => t.letter === ch[u].letter && t.alter === ch[u].alter)) && (v === "b" || chroma(ch.b) === chroma(bassTone(s)))));
    own(
      { rule: "dissonance", severity: "error", chordIndex: i, voices: [], message: odd < 0 ? "הצלילים כאן לא מתחברים לאקורד" : `${nameHeOf(ch[VOICES[odd]])} לא מתחבר לאקורד עם שאר הקולות` },
      odd < 0 ? VOICES.map((_, v) => spot(v, c)) : [spot(odd, c)]
    );
  });
  const names = whole.map((c) => specs[c]);
  const found = [
    ...checkWriting(whole.map((c) => chords[c]!), names, { rules: RULES, closes: piece.ends }),
    ...checkSyntax(names, whole.map((c) => weightOf(piece, cols[c].t))).filter((v) => v.severity === "error"),
  ];
  const lame = new Set(whole.flatMap((c, i) => (specs[c] ? [] : [i])));
  for (const v of found) {
    // a chord that makes no sense has already been spoken of
    if (lame.has(v.chordIndex) || (lame.has(v.chordIndex - 1) && !["range", "spacing", "crossing", "parallel-fifths", "parallel-octaves"].includes(v.rule))) continue;
    const c = whole[v.chordIndex];
    if (rested(piece, cols, c) && AFRESH.includes(v.rule)) continue;
    const voices = v.voices.length ? v.voices.map((x) => VOICES.indexOf(x)) : [3];
    const pair = ["parallel-fifths", "parallel-octaves", "hidden-fifths", "hidden-octaves", "unequal-fifths", "melodic", "melodic-leap", "leading-tone", "seventh-resolution", "seventh-preparation", "cross-relation", "overlap", "borrowed"].includes(v.rule);
    const at = [...(pair && v.chordIndex ? voices.map((x) => spot(x, whole[v.chordIndex - 1])) : []), ...voices.map((x) => spot(x, c))];
    const seen = new Set<string>();
    own(v, at.filter((s) => !seen.has(`${s.voice}:${s.note}`) && !!seen.add(`${s.voice}:${s.note}`)));
  }
  return tidy(out);
}

const tidy = (l: Remark[]) => l.sort((a, b) => (a.severity === b.severity ? a.chordIndex - b.chordIndex : a.severity === "error" ? -1 : 1));

/** Soprano and bass alone. */
function outer(piece: Piece, cols: Cols): Remark[] {
  const out: Remark[] = [];
  const last = piece.parts.length - 1;
  const [S, B] = [piece.parts[0].notes, piece.parts[last].notes];
  const say = (rule: RuleId, severity: Violation["severity"], c: number, at: Spot[], message: string) => out.push({ rule, severity, chordIndex: c, voices: [], at, message });
  const lt = degreePitch(piece.key, 7, 4, "harmonic");
  const tonic = degreePitch(piece.key, 1, 4, "natural");
  const five = degreePitch(piece.key, 5, 4, "natural");
  const third = degreePitch(piece.key, 3, 4, "natural");
  const scale = [1, 2, 3, 4, 5, 6, 7].map((d) => degreePitch(piece.key, d, 4, "natural"));
  const is = (p: SpelledPitch, q: SpelledPitch) => p.letter === q.letter && p.alter === q.alter;
  const full = cols.filter((c) => c.at[0] !== null && c.at[last] !== null);
  const s = (c: (typeof full)[number]): Spot => ({ voice: 0, note: c.at[0]! });
  const b = (c: (typeof full)[number]): Spot => ({ voice: last, note: c.at[last]! });
  full.forEach((c, k) => {
    const idx = cols.indexOf(c);
    const [p, q] = [S[c.at[0]!]!, B[c.at[last]!]!];
    const n = full[k + 1];
    const [p2, q2] = n ? [S[n.at[0]!]!, B[n.at[last]!]!] : [null, null];
    if (midiOf(q) > midiOf(p)) say("crossing", "error", idx, [b(c), s(c)], "הבס עבר מעל הסופרן");
    if (midiOf(q) < RANGES.b[0] || midiOf(q) > RANGES.b[1]) say("range", "error", idx, [b(c)], `${nameHeOf(q)} חורג מטווח הבס`);
    const v = vertical(q, p);
    if (midiOf(q) <= midiOf(p) && !v.consonant) {
      const semis = ((v.semis % 12) + 12) % 12;
      const inward = !!p2 && !!q2 && diaOf(p2) - diaOf(p) === -1 && diaOf(q2) - diaOf(q) === 1;
      const outward = !!p2 && !!q2 && diaOf(p2) - diaOf(p) === 1 && diaOf(q2) - diaOf(q) === -1;
      const fine =
        !p2 ? !piece.ends
        : semis === 6 ? (v.simple === 5 ? inward : v.simple === 4 && outward)
        : v.simple === 4 && semis === 5 ? is(q, five) && !!q2 && is(q2, q) && diaOf(p2) - diaOf(p) === -1 && weightOf(piece, c.t) >= 3
        : v.simple === 7 && semis === 10 ? is(q, five) && diaOf(p2) - diaOf(p) === -1 && !!q2 && is(q2, tonic)
        : false;
      if (!fine)
        say("dissonance", "error", idx, [b(c), s(c)], semis === 6 ? `${nameOf(q, p)} צריכה להיפתר: ${v.simple === 5 ? "שני הקולות צעד פנימה" : "שני הקולות צעד החוצה"}` : `${nameOf(q, p)} בין הסופרן לבס. הבס צריך קונסוננס`);
    }
    for (const x of [q])
      if (!scale.some((z) => is(z, x)) && !is(x, lt) && !(q2 && Math.abs(midiOf(q2) - midiOf(x)) === 1))
        say("chromatic-tone", "error", idx, [b(c)], `${nameHeOf(x)} לא שייך לסולם, ולכן צריך להמשיך ממנו בחצי טון`);
    if (n && is(q, five) && is(p, third) && !(q2 && is(q2, q)) && !(k && q2 && [B[full[k - 1].at[last]!]!, q2].every((x) => Math.abs(diaOf(x) - diaOf(q)) === 1)))
      say("six-four", "warning", idx, [b(c), s(c)], `סקסטה מעל ${nameHeOf(q)} נשמעת כאן כמו קוורטסקסט, אקורד חלש למקום הזה`);
    if (is(p, lt) && is(q, lt)) say("doubled-leading-tone", "error", idx, [b(c), s(c)], `${nameHeOf(lt)} גם בסופרן וגם בבס. לא מכפילים צליל מוביל`);
    if (!n || !p2 || !q2) return;
    const col = cols.indexOf(n);
    const [m1, m2] = [Math.sign(midiOf(p2) - midiOf(p)), Math.sign(midiOf(q2) - midiOf(q))];
    const w = vertical(q2, p2);
    if (m1 && m2 && w.perfect) {
      const name = w.simple === 5 ? "קווינטות" : "אוקטבות";
      if (v.perfect && v.simple === w.simple) say(w.simple === 5 ? "parallel-fifths" : "parallel-octaves", "error", col, [b(c), s(c), b(n), s(n)], `${name} ${m1 === m2 ? "מקבילות" : "בתנועה נגדית"} בין הסופרן לבס`);
      else if (m1 === m2 && Math.abs(diaOf(p2) - diaOf(p)) > 1) say("direct", "error", col, [b(n), s(n)], `שני הקולות זזים יחד אל ${w.simple === 5 ? "קווינטה" : "אוקטבה"}, והסופרן קופץ`);
    }
    // the bass as a line
    const iv = intervalBetween(q, q2);
    const after = full[k + 2] ? B[full[k + 2].at[last]!] : null;
    if (m2) {
      const back = !after || (Math.sign(midiOf(after) - midiOf(q2)) === -m2 && Math.abs(diaOf(after) - diaOf(q2)) === 1);
      if (iv?.quality === "dim" && iv.size > 1) {
        if (!back) say("melodic", "error", col, [b(c), b(n)], `אחרי ${ivNameHe(iv.size, iv.quality)} חוזרים בצעד בכיוון ההפוך`);
      } else if (melodicFault(q, q2) === "seventh" || melodicFault(q, q2) === "wide") say("melodic", "error", col, [b(c), b(n)], `קפיצה גדולה מדי בבס: ${nameHeOf(q)}–${nameHeOf(q2)}`);
      else if (melodicFault(q, q2) || iv?.quality === "aug") {
        if (iv?.size !== 1) say("melodic", "error", col, [b(c), b(n)], `מרווח מוגדל בבס: ${nameHeOf(q)}–${nameHeOf(q2)}`);
      }
    }
    if (is(q, lt) && !(diaOf(q2) - diaOf(q) === 1 && is(q2, tonic)) && !(Math.abs(diaOf(q2) - diaOf(q)) <= 1 && !(piece.key.mode === "minor" && diaOf(q2) < diaOf(q))) && !is(q2, five))
      say("leading-tone", "error", col, [b(c), b(n)], `${nameHeOf(q)} בבס הוא צליל מוביל, ורוצה לעלות אל ${nameHeOf(tonic)}`);
  });
  return tidy(out.filter((r) => !(rested(piece, cols, r.chordIndex) && r.at.length > 1 && AFRESH.includes(r.rule))));
}
