/** The harmonizer: one given line in, several different four-part settings out.
 *
 *  It works in two layers, the way a musician does. First the frame - for every
 *  note a chord, an inversion and the other outer voice, planned from cadence
 *  to cadence over the whole line. Then the inner voices, inside that frame.
 *  Both layers are dynamic programming over everything the rules allow, so
 *  nothing is guessed, and the finished setting is read once more by the very
 *  checker the workbooks use.
 *
 *  Different ideas are different wishes: each one weighs the same legal moves
 *  its own way, and each new proposal is pushed away from those already made. */

import { ChordSpec, chroma, leaving, mod12, sameChord } from "../../engine/chords";
import { successionVerdict } from "../../engine/syntax";
import { checkContent, checkNeapolitanDoubling, moveViolations, respell } from "../../engine/tonal";
import {
  RANGES,
  SatbChord,
  VOICES,
  Violation,
  VoiceName,
  checkSpacingOrder,
  melodicFault,
} from "../../engine/voiceLeading";
import { Key, SpelledPitch, diaOf, midiOf } from "../../workbook/pitch";
import { endingsFor, moveShare, surprise } from "./bach";
import { Family, LEVEL_FAMILIES, Level, LocalKey, Opt, keysAround, vocabulary } from "./vocab";

export type { Family, Level, LocalKey, Opt };

export type CadenceKind = "perfect" | "imperfect" | "soft" | "half" | "plagal" | "deceptive" | "none";
export type Character = "free" | "simple" | "chorale" | "classical" | "romantic" | "chromatic";

export type Lock = { id: string; key: number };

export type Request = {
  key: Key;
  given: VoiceName;
  line: SpelledPitch[];
  /** indexes of notes that end a phrase; the last note always does */
  ends?: number[];
  level: Level;
  character?: Character;
  /** families taken off the table */
  without?: Family[];
  /** how the whole line should close */
  finish?: "auto" | "authentic" | "half" | "plagal" | "deceptive";
  /** "book" keeps to the textbook; "bach" also allows what he often does */
  strictness?: "book" | "bach";
  /** chords that must stay, by index */
  locks?: (Lock | null)[];
  /** how the line sits in the bar; without it every note counts alike */
  time?: {
    /** 3 downbeat, 2 middle of the bar, 1 another beat, 0 between beats */
    weights: number[];
    /** the note is held over from the one before */
    held: boolean[];
    /** quick notes of the line that come before the next chord */
    inside: SpelledPitch[][];
  };
};

export type Cadence = { at: number; kind: CadenceKind; key: number };

export type Setting = {
  chords: SatbChord[];
  /** as the page shows them: "vi=ii" where a chord changes keys */
  labels: string[];
  /** one plain label per chord, in the key it is heard in */
  opts: Opt[];
  specs: ChordSpec[];
  keys: LocalKey[];
  /** the key each chord is left in, chord by chord */
  inKey: Key[];
  /** key of every chord on its way out (differs from opts[i].key at a pivot) */
  leaves: Opt[];
  cadences: Cadence[];
  remarks: Violation[];
  cost: number;
};

/* ================= wishes ================= */

export type Weights = {
  /** trust in Bach's habits */
  bach: number;
  bachEnd: number;
  /** likes a stepwise bass */
  step: number;
  /** how much the shape of the free outer line matters */
  line: number;
  /** likes roots falling by fifth */
  fifth: number;
  contrary: number;
  /** likes half steps in the bass that change a letter's accidental */
  chrom: number;
  third: number;
  /** price of an inversion */
  inv: number;
  cad64: number;
  deceptive: number;
  /** price of leaving the home key */
  away: number;
  fam: Partial<Record<Family, number>>;
};

export const BASE: Weights = {
  bach: 0.4, bachEnd: 0.45, step: 0.28, line: 1, fifth: 0.2, contrary: 0.3, chrom: 0, third: 0,
  inv: 0.1, cad64: 0, deceptive: 0, away: 0.3,
  fam: { primary: 0, diatonic: 0, seventh: 0.1, sixfour: 0.35, applied: 0.7, mixture: 1.6, chromatic: 1.6, mediant: 2.4 },
};

const CHARACTER: Record<Character, Partial<Weights>> = {
  free: {},
  simple: { step: 0, inv: 0.45, fifth: 0.4, fam: { seventh: 0.7, sixfour: 1.2, applied: 2.2, mixture: 3, chromatic: 3, mediant: 4 } },
  chorale: { bach: 1, bachEnd: 1, step: 0.35, fam: { sixfour: 0.9, mixture: 2.4, chromatic: 2.6, mediant: 3.5 } },
  classical: { bach: 0.3, fifth: 0.35, cad64: 1.1, fam: { sixfour: 0.1, seventh: 0, applied: 0.5, chromatic: 1.1 } },
  romantic: { bach: 0.2, third: 0.5, chrom: 0.4, fam: { seventh: -0.1, applied: 0.3, mixture: 0.5, chromatic: 0.8, mediant: 1.2 } },
  chromatic: { bach: 0.12, chrom: 1, step: 0.2, fam: { seventh: -0.1, applied: -0.1, mixture: 0.4, chromatic: 0.5, mediant: 0.8 } },
};

export type IdeaId =
  | "steady" | "singing" | "chorale" | "mirror" | "fifths" | "journey" | "deceptive" | "chromatic" | "colour" | "thirds";

type Idea = {
  id: IdeaId;
  min: Level;
  w: Partial<Weights>;
  /** what must actually happen for the idea to be worth showing */
  event?: { at: (s: Skeleton, i: number) => boolean; bit?: number; opt?: (o: Opt) => boolean; least: number | ((n: number) => number) };
};

type Skeleton = { arrive: Opt[]; leave: Opt[] };

const STEP = 1, FIFTH = 2, CONTRARY = 4, CHROMATIC = 8, THIRD = 16, DECEPTIVE = 32, BOUNDARY = 64;

const isDominant = (o: Opt) => o.spec.secondaryOf == null && o.spec.family.startsWith("D");
const isTonic = (o: Opt) => o.spec.secondaryOf == null && o.spec.degree === 1 && o.spec.kind === "triad";
export const leapsByThird = (o: Opt) => (o.family === "mediant" && o.spec.kind !== "ct") || o.id === "♭VI";
const colourful = (o: Opt) => (o.family === "mixture" && !o.picardy) || o.family === "chromatic" || o.family === "mediant";

const IDEAS: Idea[] = [
  { id: "steady", min: 1, w: { step: -0.05, line: 0.5, inv: 0.6, fifth: 0.45, fam: { diatonic: 0.3, seventh: 0.5, sixfour: 0.8, applied: 2, mixture: 3, chromatic: 3, mediant: 4 } } },
  { id: "singing", min: 1, w: { step: 1.1, line: 2, inv: -0.2, contrary: 0.4, fam: { applied: 1 } } },
  { id: "chorale", min: 2, w: { bach: 1.3, bachEnd: 1.1, step: 0.3, fam: { sixfour: 0.9 } } },
  { id: "journey", min: 3, w: { away: -0.1 }, event: { at: (s, i) => s.arrive[i].key !== 0, opt: (o) => o.key !== 0, least: 2 } },
  { id: "deceptive", min: 2, w: { bach: 0.3 }, event: { at: (s, i) => i > 0 && deceives(s.leave[i - 1], s.arrive[i]), bit: DECEPTIVE, least: 1 } },
  { id: "chromatic", min: 3, w: { chrom: 0.9, bach: 0.25, fam: { applied: 0.5 } }, event: { at: (s, i) => s.arrive[i].family === "applied" || colourful(s.arrive[i]), opt: (o) => o.family === "applied" || colourful(o), least: (n) => (n <= 6 ? 1 : 2) } },
  { id: "colour", min: 4, w: { bach: 0.2, fam: { mixture: 0.6, chromatic: 0.8 } }, event: { at: (s, i) => colourful(s.arrive[i]), opt: colourful, least: 1 } },
  { id: "thirds", min: 5, w: { bach: 0.1, third: 1.1, fam: { mediant: 0.4, mixture: 0.6 } }, event: { at: (s, i) => leapsByThird(s.arrive[i]), opt: leapsByThird, least: 1 } },
  { id: "fifths", min: 2, w: { fifth: 0.8, line: 0.5, bach: 0.25, fam: { seventh: -0.2, applied: 0.4 } }, event: { at: (s, i) => i > 0 && mod12(s.arrive[i].spec.rootPc - s.leave[i - 1].spec.rootPc) === 5, bit: FIFTH, least: (n) => Math.max(3, Math.round(n * 0.4)) } },
  { id: "mirror", min: 1, w: { contrary: 1.6, step: 0.5, inv: -0.1 } },
];

/** Which directions fit which character, best first. */
const ORDER: Record<Character, IdeaId[]> = {
free: ["steady", "chorale", "singing", "journey", "chromatic", "deceptive", "fifths", "mirror", "colour", "thirds"],
  simple: ["steady", "singing", "mirror", "fifths", "chorale", "deceptive"],
  chorale: ["chorale", "singing", "journey", "mirror", "deceptive", "chromatic", "fifths"],
  classical: ["steady", "fifths", "singing", "deceptive", "journey", "chromatic", "colour"],
  romantic: ["colour", "singing", "chromatic", "thirds", "deceptive", "journey", "fifths"],
  chromatic: ["chromatic", "thirds", "colour", "journey", "fifths", "deceptive"],
};

/** With richer chords on the table, the free choice puts them forward. */
const orderFor = (character: Character, level: Level): IdeaId[] => {
  if (character !== "free" || level < 4) return ORDER[character];
  const rich: IdeaId[] = level === 5 ? ["thirds", "colour", "singing", "chromatic", "journey"] : ["colour", "singing", "chromatic", "journey"];
  return [ "steady", ...rich, ...ORDER.free.filter((x) => x !== "steady" && !rich.includes(x))];
};

const mix = (...parts: Partial<Weights>[]): Weights =>
  parts.reduce<Weights>((w, p) => ({ ...w, ...p, fam: { ...w.fam, ...p.fam } }), BASE);

/* ================= the net: every legal frame ================= */

type St = {
  o: Opt;
  sp: SpelledPitch; bp: SpelledPitch;
  s: number; sd: number; b: number; bd: number;
  /** price of the state itself, the same for every idea */
  own: number;
};

type Links = { from: Int32Array; to: Int32Array; base: Float32Array; wonder: Float32Array; bits: Uint8Array; way: Uint8Array };

type Net = {
  req: Request;
  keys: LocalKey[];
  n: number;
  /** last note of the phrase each note belongs to */
  endOf: number[];
  isEnd: boolean[];
  isStart: boolean[];
  given: ReadonlySet<VoiceName>;
  states: St[][];
  links: Links[];
  /** pivots[i]: pairs of states that sound alike in two keys */
  pivots: { from: number; to: number; cost: number }[][];
  strict: boolean;
  /** what filling has taught about moves between states, for every later search */
  toll: Map<number, Map<number, number>>;
};

const BIG = 1e9;

const inRange = (tone: SpelledPitch, [lo, hi]: [number, number]): SpelledPitch[] => {
  const out: SpelledPitch[] = [];
  for (let octave = 1; octave <= 6; octave++) {
    const p = { ...tone, octave };
    const m = midiOf(p);
    if (m >= lo && m <= hi) out.push(p);
  }
  return out;
};

const near = (a: ChordSpec, b: ChordSpec) =>
  [0, 1, 6].includes((b.tones[b.bassIdx].letter - a.tones[a.bassIdx].letter + 7) % 7);

/** V to VI, in either mode: the resolution that swerves. */
function deceives(a: Opt, b: Opt): boolean {
  return a.key === b.key && isDominant(a) && a.spec.degree === 5 && a.spec.bassIdx === 0 && b.spec.secondaryOf == null && b.spec.degree === 6 && b.spec.bassIdx === 0 && b.spec.kind === "triad";
}

const verdicts = new Map<string, { cost: number; error: string | null; remark: string | null }>();

/** Price of one succession: grammar first, then whether Bach is on its side. */
function grammar(a: Opt, b: Opt, strict: boolean) {
  const id = `${a.mode}|${a.id}|${a.passing ? 1 : 0}|${b.id}|${b.passing ? 1 : 0}|${strict ? 1 : 0}`;
  const hit = verdicts.get(id);
  if (hit) return hit;
  let cost = 0;
  let error: string | null = null;
  let remark: string | null = null;
  const v = successionVerdict(a.spec, b.spec);
  if (b.passing) {
    if (!isDominant(a) || a.spec.degree !== 5) error = "לכאן הוא שייך רק כאקורד עובר בתוך הדומיננטה";
    else cost += 0.4;
  } else if (a.passing) {
    if (!(isDominant(b) && b.spec.bassIdx !== 0)) error = "אקורד עובר בתוך הדומיננטה חוזר אליה";
  } else if (v?.severity === "error") {
    const share = strict ? null : moveShare(a.mode, a.id, b.id);
    if (share != null && share >= 0.02) {
      cost += 1.6;
      remark = `${v.message}. אצל באך זה קורה ב־${Math.max(1, Math.round(share * 100))}% מהמקרים`;
    } else error = v.message;
  } else if (v) {
    cost += 1.6;
    remark = v.message;
  }
  // stricter than the workbooks: a proposal should not lean on the odd exception
  const toward = b.spec.kind === "cad64" || (isDominant(b) && b.spec.ltPc != null);
  if (a.spec.kind === "aug6" && b.spec.kind !== "aug6" && !toward) error ??= "הסקסטה המוגדלת נפתחת אל הדומיננטה";
  if (/^♭II/.test(a.id) && !toward && b.spec.secondaryOf == null && b.spec.rootPc !== a.spec.rootPc) error ??= "הנפוליטני מכין את הדומיננטה, זו שיש בה צליל מוביל";
  if (a.spec.secondaryOf != null && b.spec.rootPc !== a.spec.resolvePc && v?.severity === "warning" && isDominant(b)) error ??= "דומיננטה משנית נפתרת אל האקורד שלשמו הובאה";
  // six-fours other than the cadential one live between neighbours
  const loose = (o: Opt) => o.spec.kind === "triad" && o.spec.bassIdx === 2;
  const same = sameChord(a.spec, b.spec);
  if (loose(b) && !(same || near(a.spec, b.spec))) error ??= "‏6/4 נכנסים אליו בצעד או מתוך אותו אקורד";
  if (loose(a) && !(same || near(a.spec, b.spec))) error ??= "‏6/4 יוצאים ממנו בצעד או אל אותו אקורד";
  if (loose(a) && loose(b)) error ??= "שני אקורדי 6/4 ברצף";
  if (a.picardy) error ??= "טרצת פיקרדי באה רק בסוף";
  if (b.family === "mediant" && isDominant(a)) cost += 3;
  if (same) cost += a.id === b.id ? 0.9 : 0.35;
  if (a.family === "applied" && b.family === "applied" && a.spec.family !== b.spec.family && b.spec.rootPc !== a.spec.resolvePc) cost += 1.4;
  const out = { cost, error, remark };
  verdicts.set(id, out);
  return out;
}

/** Chords that are right only now and then. */
const RARE: Record<string, number> = {
  iii: 0.3, iii6: 0.7, vi6: 0.6, III6: 0.3, VI6: 0.4, v: 0.4, v6: 0.3, VII6: 0.2, "ii42": 0.4, iiø42: 0.4, "♭VII": 0.7, i: 0, I42: 0.3, "i42": 0.3, "i7": 0.4,
  viiø7: 0.6, viiø65: 0.5, viiø43: 0.5, iii7: 0.6, vi65: 0.3, "vii°42": 0.4,
};

const holds = (pc: number, m: number) => mod12(m) === pc;

/** Sound of the last quick note the given line plays over chord i, if any. */
const tailOf = (net: Net, i: number): number | null => {
  const run = net.req.time?.inside[i];
  return run?.length ? midiOf(run[run.length - 1]) : null;
};

/** What the outer voices owe each other and the next chord. null = forbidden. */
function frame(net: Net, x: St, y: St, boundary: boolean, i: number): number | null {
  const [sa, sb] = [leaving(x.o.spec), y.o.spec];
  const ds = y.s - x.s;
  const db = y.b - x.b;
  let c = 0;
  // a quick note of the line is the last thing heard before the next chord
  const tail = tailOf(net, i - 1);
  if (tail != null && (net.given.has("s") || net.given.has("b"))) {
    const [p, q] = net.given.has("s") ? [tail, x.b] : [x.s, tail];
    const v = mod12(p - q);
    if ((v === 0 || v === 7) && mod12(y.s - y.b) === v && p !== y.s && q !== y.b) return null;
  }
  const v1 = mod12(x.s - x.b);
  const v2 = mod12(y.s - y.b);
  if (ds !== 0 && db !== 0) {
    if (v1 === v2 && (v1 === 0 || v1 === 7)) return null;
    const similar = ds > 0 === db > 0;
    if (similar && (v2 === 0 || v2 === 7)) c += Math.abs(ds) > 2 ? 2.4 : 0.35;
    // a diminished fifth sliding into a perfect one
    if (similar && v1 === 6 && v2 === 7 && (x.sd - x.bd) % 7 === 4 && !(sa.resolvePc != null && sb.bassIdx === 1 && sb.rootPc === sa.resolvePc)) return null;
    if (similar && (v2 === 3 || v2 === 4)) c -= 0.12;
  }
  if (!net.given.has("b")) {
    if (melodicFault(x.bp, y.bp)) return null;
    const d = Math.abs(db);
    if (d === 0) c += sameChord(sa, sb) ? 0.5 : 0.15;
    else if (d <= 2) c += 0;
    else if (d <= 4) c += 0.22;
    else if (d === 6) c += 0.6;
    else if (d <= 7) c += 0.25;
    else if (d < 12) c += 0.9;
    else c += 0.55;
  }
  if (!net.given.has("s")) {
    if (melodicFault(x.sp, y.sp)) return null;
    const d = Math.abs(ds);
    if (d === 0) c += 0.45;
    else if (d <= 2) c -= 0.3;
    else if (d <= 4) c += 0.2;
    else if (d <= 7) c += 0.7;
    else c += 1.4;
  }
  if (boundary) return c;

  const outer: ["s" | "b", number, number, number, number][] = [
    ["s", x.s, y.s, x.sd, y.sd],
    ["b", x.b, y.b, x.bd, y.bd],
  ];
  const has = (spec: ChordSpec, pc: number) => spec.tones.some((t) => chroma(t) === pc);
  const cadential = sb.kind === "cad64" && sa.secondaryOf == null && sa.kind !== "aug6";
  if (sa.ltPc != null && sa.resolvePc != null && sa.family !== sb.family && has(sb, sa.resolvePc) && !cadential)
    for (const [v, p, q, pd, qd] of outer) {
      if (!holds(sa.ltPc, p)) continue;
      if (q - p === 1 || (q - p === -1 && pd === qd)) continue;
      if (v === "b" && pd - qd === 1 && sb.secondaryOf == null && (sb.degree === 6 || sb.degree === 4)) continue;
      return null;
    }
  if (sa.kind !== "cad64") {
    const same = sa.family === sb.family || sameChord(sa, sb);
    const falls = [...(sa.seventhPc != null ? [sa.seventhPc] : []), ...sa.downPcs];
    for (const [, p, q, pd, qd] of outer) {
      const pc = mod12(p);
      if (falls.includes(pc)) {
        if (same && has(sb, pc)) continue;
        const down = pd - qd === 1 && (p - q === 1 || p - q === 2);
        const wait = p === q;
        const tenths = pc === sa.seventhPc && sa.bassIdx === 2 && sb.bassIdx === 1 && sb.rootPc === sa.resolvePc && db > 0 && q - p === 2;
        if (!down && !wait && !tenths) return null;
      }
      if (sa.upPcs.includes(pc) && !(same && has(sb, pc)) && !(qd - pd === 1 && q - p === 1)) return null;
    }
  } else {
    if (holds(chroma(sa.tones[0]), x.s) && !(x.sd - y.sd === 1)) return null;
    if (holds(chroma(sa.tones[1]), x.s) && !(x.sd - y.sd === 1)) c += 1;
  }
  if (sb.seventhPc != null && sb.resolvePc == null && sb.kind === "seventh" && !sameChord(sa, sb))
    for (const [, p, q, pd, qd] of outer) {
      if (!holds(sb.seventhPc, q) || p === q || (pd - qd === 1 && p - q <= 2)) continue;
      if (Math.abs(pd - qd) > 1) return null;
      c += 0.9;
    }
  // a letter that changes its accidental between the two outer voices
  if (sb.kind !== "aug6" && !/^♭II/.test(sa.id)) {
    const cross = (p: SpelledPitch, q: SpelledPitch, own: SpelledPitch) => p.letter === q.letter && p.alter !== q.alter && own.letter !== q.letter;
    if (cross(x.sp, y.bp, x.bp) || cross(x.bp, y.sp, x.sp)) return null;
  }
  return c;
}

export function cadenceKind(a: Opt | null, b: Opt, soprano: number): CadenceKind {
  const root = b.spec.bassIdx === 0;
  if (!a) return "none";
  if (isTonic(b) && root) {
    if (a.key !== b.key) return "none";
    if (isDominant(a)) {
      if (a.spec.degree !== 5 || a.spec.bassIdx !== 0) return "soft";
      return mod12(soprano) === b.spec.rootPc ? "perfect" : "imperfect";
    }
    if (a.spec.secondaryOf == null && (a.spec.degree === 4 || (a.spec.degree === 2 && a.spec.bassIdx === 1)) && a.spec.kind !== "aug6") return "plagal";
    return "none";
  }
  if (isDominant(b) && b.spec.degree === 5 && root && !b.spec.isSeventh && !isDominant(a)) return "half";
  if (deceives(a, b)) return "deceptive";
  return "none";
}

const FINAL_PRICE: Record<CadenceKind, number> = { perfect: 0, imperfect: 0.2, soft: 3.4, plagal: 1.9, half: 2.8, deceptive: 40, none: 12 };
const INNER_PRICE: Record<CadenceKind, number> = { perfect: 0.5, imperfect: 0.2, soft: 1.2, plagal: 1.6, half: 0.1, deceptive: 1.8, none: 7 };
const FINISH: Record<NonNullable<Request["finish"]>, CadenceKind[]> = {
  auto: [], authentic: ["perfect", "imperfect"], half: ["half"], plagal: ["plagal"], deceptive: ["deceptive"],
};

function closing(net: Net, x: St, y: St, i: number): number {
  const kind = cadenceKind(x.o, y.o, y.s);
  const last = i === net.n - 1;
  if (last) {
    const want = FINISH[net.req.finish ?? "auto"];
    const wish = want.length && !want.includes(kind) ? 14 : 0;
    const price = want.includes(kind) ? 0 : FINAL_PRICE[kind];
    // soprano free: an ending on the tonic is worth more
    return (y.o.key !== 0 ? 25 : 0) + wish + price + (net.given.has("s") || mod12(y.s) === y.o.spec.rootPc ? 0 : 0.7);
  }
  // a half cadence in a key that has not been heard yet says little
  return INNER_PRICE[kind] + (y.o.key !== 0 && kind === "half" ? 1.8 : 0);
}

/** Bach's vote for ending this phrase in this key, in the same small coins. */
function bachEnding(net: Net, x: St, y: St): number {
  const home = net.keys[0].key;
  const ton = chroma({ ...home.tonic, octave: 4 });
  const row = endingsFor(home.mode, mod12(x.s - ton), mod12(y.s - ton));
  if (!row.length) return 0;
  const kind = cadenceKind(x.o, y.o, y.s);
  const sign = kind === "perfect" || kind === "imperfect" ? "A" : kind === "half" ? "H" : kind === "plagal" ? "P" : "a";
  const k = net.keys[y.o.key];
  const hit = row.find((r) => r.shift === k.shift && r.mode === k.key.mode && r.cadence === sign);
  return Math.min(3, -Math.log((hit?.share ?? 0) + 0.04));
}

/* ---- inner voices of one frame ---- */

type Voicing = { chord: SatbChord; a: number; t: number; cost: number };
const shelves = new Map<string, Voicing[]>();

function voicings(o: Opt, s: SpelledPitch, b: SpelledPitch, last: boolean): Voicing[] {
  const id = `${o.sound}|${o.id}|${o.spec.tones[0].letter}|${midiOf(s)}|${midiOf(b)}|${last && isTonic(o) ? 1 : 0}`;
  const hit = shelves.get(id);
  if (hit) return hit;
  const spec = o.spec;
  const [sm, bm] = [midiOf(s), midiOf(b)];
  const out: Voicing[] = [];
  for (const ta of spec.tones)
    for (const a of inRange(ta, RANGES.a)) {
      const am = midiOf(a);
      if (am > sm || sm - am > 12) continue;
      for (const tt of spec.tones)
        for (const t of inRange(tt, RANGES.t)) {
          const tm = midiOf(t);
          if (tm > am || am - tm > 12 || tm < bm) continue;
          const chord: SatbChord = { s, a, t, b };
          const pcs = [sm, am, tm, bm].map(mod12);
          let cost = 0;
          if (checkContent(chord, spec).some((v) => v.severity === "error")) continue;
          if (checkNeapolitanDoubling(chord, spec, 0).length) cost += 0.6;
          const count = spec.tones.map((x) => pcs.filter((p) => p === chroma(x)).length);
          if (!spec.isSeventh && spec.kind === "triad") {
            // three roots and a third are for endings
            if (count[2] === 0 && !(last && isTonic(o))) continue;
            const minorish = mod12(chroma(spec.tones[1]) - spec.rootPc) === 3;
            if (count[1] > 1 && spec.bassIdx !== 1 && mod12(sm) !== chroma(spec.tones[1])) cost += minorish ? 0.25 : 0.6;
            if (count[2] > 1 && spec.bassIdx === 0) cost += 0.3;
          } else if (count[2] === 0) cost += 0.25;
          const gap = tm - bm;
          if (gap > 19) cost += 0.7;
          else if (gap > 14) cost += 0.2;
          else if (gap > 0 && gap < 5 && bm < 48) cost += 0.6;
          if (sm === am) cost += 0.45;
          if (am === tm) cost += 0.35;
          if (tm === bm) cost += 0.35;
          out.push({ chord, a: am, t: tm, cost });
        }
    }
  out.sort((x, y) => x.cost - y.cost);
  shelves.set(id, out);
  return out;
}

/* ---- building the net ---- */

const stepwise = (p: SpelledPitch, q: SpelledPitch) => Math.abs(diaOf(p) - diaOf(q)) === 1;

/** What the quick notes of the line ask of the chord beneath them: a step on
 *  both sides excuses anything, a leap wants a chord tone. null = impossible. */
function bears(o: Opt, line: SpelledPitch[], inside: SpelledPitch[], i: number): number | null {
  if (!inside.length) return 0;
  let cost = 0;
  const run = [line[i], ...inside, ...(line[i + 1] ? [line[i + 1]] : [])];
  for (let k = 1; k <= inside.length; k++) {
    const [a, x, b] = [run[k - 1], run[k], run[k + 1]];
    if (o.pcs & (1 << chroma(x))) continue;
    if (o.spec.tones.some((t) => t.letter === x.letter && t.alter !== x.alter)) return null;
    const [into, out] = [stepwise(a, x), !!b && (stepwise(x, b) || midiOf(x) === midiOf(b))];
    if (!into && !out) return null;
    if (!into || !out) cost += 1.4;
  }
  return cost;
}

const pure = (o: Opt) => !o.passing && !o.picardy && o.spec.kind !== "cad64" && !(o.spec.kind === "triad" && o.spec.bassIdx === 2) && ["primary", "diatonic", "seventh"].includes(o.family);

export function buildNet(req: Request): { net: Net | null; stuck: number[] } {
  const n = req.line.length;
  const ends = new Set([...(req.ends ?? []).filter((i) => i >= 0 && i < n - 1), n - 1]);
  const families = new Set(LEVEL_FAMILIES[req.level].filter((f) => !req.without?.includes(f)));
  const roams = req.level >= 3 && families.has("applied") && n >= 6 && (req.given === "s" || req.given === "b");
  const keys = roams ? keysAround(req.key) : [{ key: req.key, shift: 0 }];
  const opts = keys.map((k, i) => vocabulary(k.key, i, req.level, families)).flat();
  const endOf: number[] = [];
  for (let i = n - 1, e = n - 1; i >= 0; i--) {
    if (ends.has(i)) e = i;
    endOf[i] = e;
  }
  const net: Net = {
    req, keys, n, endOf,
    isEnd: endOf.map((e, i) => e === i),
    isStart: endOf.map((_, i) => i === 0 || endOf[i - 1] === i - 1),
    given: new Set([req.given]),
    states: [], links: [], pivots: [],
    strict: req.strictness !== "bach",
    toll: new Map(),
  };
  const stuck: number[] = [];
  for (let i = 0; i < n; i++) {
    const g = req.line[i];
    const gm = midiOf(g);
    const lock = req.locks?.[i];
    let col: St[] = [];
    const last = i === n - 1;
    const fromEnd = endOf[i] - i;
    const weights = req.time?.weights;
    for (const o of opts) {
      if (!(o.pcs & (1 << mod12(gm)))) continue;
      if (req.given === "b" && o.bassPc !== mod12(gm)) continue;
      if (lock && (lock.id !== o.id || lock.key !== o.key)) continue;
      if (o.picardy && !net.isEnd[i]) continue;
      if (net.isEnd[i] && (o.spec.isSeventh || o.spec.bassIdx !== 0)) continue;
      if (last && o.mode === "major" && o.id === "i") continue;
      if (net.isStart[i] && o.spec.kind === "triad" && o.spec.bassIdx === 2) continue;
      if (i === 0 && (o.passing || o.spec.kind === "cad64" || o.spec.kind === "ct")) continue;
      // the cadential six-four leans on a beat stronger than its resolution
      if (weights && o.spec.kind === "cad64" && !(weights[i] > (weights[i + 1] ?? 9) || (weights[i] === weights[i + 1] && weights[i] === 1))) continue;
      const load = bears(o, req.line, req.time?.inside[i] ?? [], i);
      if (load == null) continue;
      const tone = o.spec.tones.find((t) => chroma(t) === mod12(gm))!;
      const written = respell(g, o.spec);
      let own = o.mode === "major" && o.id === "i" ? 0.4 : (RARE[o.id] ?? 0);
      own += load;
      if (tone.letter !== g.letter) own += 1.6;
      if (o.spec.kind === "cad64" && !weights) own += fromEnd % 2 === 0 && fromEnd > 0 ? 0 : 2;
      if (o.spec.bassIdx !== 0 && i === 0) own += 1.5;
      if (net.isStart[i]) {
        if (isTonic(o)) own += 0;
        else if (i > 0) own += o.spec.isSeventh || o.spec.secondaryOf != null ? 1 : 0.3;
        else own += isDominant(o) && o.spec.bassIdx === 0 && !o.spec.isSeventh ? 1.8 : o.spec.secondaryOf != null ? 12 : 6;
      }
      if (req.level >= 3 && o.family === "chromatic" && fromEnd > 3) own += 0.4;
      const ss = req.given === "s" ? [written] : o.spec.tones.flatMap((t) => inRange(t, RANGES.s));
      const bs = req.given === "b" ? [written] : inRange(o.spec.tones[o.spec.bassIdx], RANGES.b);
      for (const sp of ss)
        for (const bp of bs) {
          const [s, b] = [midiOf(sp), midiOf(bp)];
          if (s - b < 7) continue;
          let price = own + (req.given === "b" ? 0 : b < 43 ? 0.2 : b > 54 ? 0.3 : 0) + (req.given === "s" ? 0 : s < 62 ? 0.4 : s > 76 ? 0.4 : 0);
          if (net.isEnd[i] && req.given !== "b" && b > 52) price += 0.35;
          const v = mod12(s - b);
          if (!net.isEnd[i] && !net.isStart[i]) price += v === 0 ? 0.45 : v === 7 ? 0.12 : 0;
          let room = voicings(o, sp, bp, net.isEnd[i]);
          if (req.given === "a" || req.given === "t") room = room.filter((x) => x[req.given as "a" | "t"] === gm);
          if (!room.length) continue;
          col.push({ o, sp, bp, s, b, sd: diaOf(sp), bd: diaOf(bp), own: price });
        }
    }
    // the piece comes home, whatever happens on the way
    if (last && col.some((x) => x.o.key === 0)) col = col.filter((x) => x.o.key === 0);
    if (!col.length) stuck.push(i);
    net.states.push(col);
  }
  if (stuck.length) return { net: null, stuck };

  for (let i = 1; i < n; i++) {
    const [xs, ys] = [net.states[i - 1], net.states[i]];
    const boundary = net.isStart[i];
    const from: number[] = [], to: number[] = [], base: number[] = [], wonder: number[] = [], bits: number[] = [], way: number[] = [];
    const byKey = keys.map(() => [] as number[]);
    ys.forEach((y, j) => byKey[y.o.key].push(j));
    xs.forEach((x, xi) => {
      for (const j of byKey[x.o.key]) {
        const y = ys[j];
        const g = grammar(x.o, y.o, net.strict);
        if (g.error && !boundary) continue;
        const f = frame(net, x, y, boundary, i);
        if (f == null) continue;
        let c = f + y.own + (boundary ? (sameChord(x.o.spec, y.o.spec) ? 0.2 : 0) : g.cost);
        // the same chord sitting still into the stronger beat
        const w = req.time?.weights;
        const still = !boundary && x.o.id === y.o.id && x.b === y.b;
        if (still && !w && (endOf[i] - i) % 2 === 0) c += 0.7;
        if (w && !boundary && sameChord(x.o.spec, y.o.spec) && w[i] > w[i - 1]) c += (w[i] === 3 ? 1.1 : 0.4) + (still ? 0.6 : 0);
        // under a held note the harmony may simply go on
        if (req.time?.held[i] && still) c -= w && w[i] > w[i - 1] ? 0.5 : 1.3;
        let b = 0;
        const db = y.b - x.b;
        const ds = y.s - x.s;
        if (Math.abs(db) === 1 || Math.abs(db) === 2) b |= STEP;
        if (Math.abs(db) === 1 && x.bd === y.bd) b |= CHROMATIC;
        const root = mod12(y.o.spec.rootPc - x.o.spec.rootPc);
        if (root === 5) b |= FIFTH;
        if ([3, 4, 8, 9].includes(root)) b |= THIRD;
        if (ds * db < 0) b |= CONTRARY;
        if (deceives(x.o, y.o)) b |= DECEPTIVE;
        if (boundary) b |= BOUNDARY;
        if (net.isEnd[i]) {
          const kind = cadenceKind(x.o, y.o, y.s);
          if (y.o.key !== 0 && !["perfect", "imperfect", "half", "soft"].includes(kind)) continue;
          c += closing(net, x, y, i);
        } else if (!boundary && cadenceKind(x.o, y.o, y.s) === "perfect") c += 0.7;
        from.push(xi);
        to.push(j);
        base.push(c);
        wonder.push(net.isEnd[i] ? -1 - bachEnding(net, x, y) : boundary ? 0.8 : Math.min(5, surprise(x.o.mode, x.o.id, y.o.id)));
        bits.push(b);
        way.push(wayOf(req.given === "b" ? ds : db));
      }
    });
    net.links.push({ from: Int32Array.from(from), to: Int32Array.from(to), base: Float32Array.from(base), wonder: Float32Array.from(wonder), bits: Uint8Array.from(bits), way: Uint8Array.from(way) });
  }

  // one sound, two names: where the line may cross into another key
  net.pivots = net.states.map((col, i) => {
    if (keys.length === 1 || i === n - 1) return [];
    const groups = new Map<string, number[]>();
    col.forEach((x, j) => {
      const id = `${x.o.sound}|${x.s}|${x.b}`;
      groups.set(id, [...(groups.get(id) ?? []), j]);
    });
    const out: { from: number; to: number; cost: number }[] = [];
    for (const g of groups.values())
      for (const p of g)
        for (const q of g) {
          const [a, b] = [col[p].o, col[q].o];
          if (a.key === b.key) continue;
          const spell = a.spec.tones.every((t) => b.spec.tones.some((u) => u.letter === t.letter && u.alter === t.alter));
          if (!spell) continue;
          if (net.isEnd[i]) {
            // after a cadence the next phrase hears the chord afresh
            if (!b.passing && b.spec.kind !== "cad64") out.push({ from: p, to: q, cost: 0.2 });
          } else if (a.key === 0 && pure(a) && pure(b) && endOf[i] - i >= 2)
            // home has to be heard before it is left
            out.push({ from: p, to: q, cost: 0.5 + (i === 0 ? 4 : i === 1 ? 1.5 : 0) });
        }
    return out;
  });
  return { net, stuck };
}

/* ================= searching the frame ================= */

type Path = { arrive: number[]; leave: number[]; cost: number };

type Extra = {
  /** added to a state on arrival */
  state?: (i: number, s: St) => number;
  bit?: { mask: number; bonus: number };
  /** dearer moves into note i, by state pair (from * 4096 + to) */
  toll?: Map<number, Map<number, number>>;
};

/** How the free outer line arrived: 0 repeated, 1 step up, 2 step down, 3 leap
 *  up, 4 leap down. */
const WAYS = 5;
const wayOf = (d: number) => (d === 0 ? 0 : d > 0 ? (d <= 2 ? 1 : 3) : d >= -2 ? 2 : 4);

/** What makes a line out of two moves in a row. TURN[before][now] */
const TURN = [
  [0.7, 0, 0, 0.05, 0.05],
  [0.1, -0.15, 0.4, 0.1, 0],
  [0.1, 0.4, -0.15, 0, 0.1],
  [0.05, 0.1, -0.2, 0.6, 0.3],
  [0.05, -0.2, 0.1, 0.3, 0.6],
];

/** The cheapest frame for one set of wishes. */
export function search(net: Net, w: Weights, x: Extra = {}): Path | null {
  const { n, states } = net;
  const price = (s: St) =>
    (w.fam[s.o.family] ?? 0) * (s.o.picardy ? 0.4 : 1) +
    (s.o.spec.bassIdx !== 0 && s.o.spec.kind !== "cad64" ? w.inv : 0) +
    (s.o.spec.kind === "cad64" ? -w.cad64 : 0) +
    (s.o.key !== 0 ? w.away : 0);
  const turn = Float64Array.from(TURN.flat(), (t) => t * w.line);
  // cells: state * WAYS + way
  let arrive = new Float64Array(states[0].length * WAYS).fill(BIG);
  states[0].forEach((s, j) => (arrive[j * WAYS] = s.own + price(s) + (x.state?.(0, s) ?? 0) + (s.o.key !== 0 ? 8 : 0)));
  const backs: Int32Array[] = [];
  const crossed: (Int32Array | null)[] = [];
  const cross = (cost: Float64Array, i: number) => {
    if (!net.pivots[i].length) {
      crossed.push(null);
      return cost;
    }
    const from = new Int32Array(cost.length);
    for (let j = 0; j < from.length; j++) from[j] = j;
    const out = cost.slice();
    // a foreign key is left only at the end of a phrase
    for (const p of net.pivots[i])
      for (let m = 0; m < WAYS; m++) {
        const c = cost[p.from * WAYS + m] + p.cost;
        if (c < out[p.to * WAYS + m]) {
          out[p.to * WAYS + m] = c;
          from[p.to * WAYS + m] = p.from * WAYS + m;
        }
      }
    crossed.push(from);
    return out;
  };
  let leave = cross(arrive, 0);
  for (let i = 1; i < n; i++) {
    const L = net.links[i - 1];
    const own = Float64Array.from(states[i], (s) => price(s) + (x.state?.(i, s) ?? 0));
    const next = new Float64Array(states[i].length * WAYS).fill(BIG);
    const back = new Int32Array(states[i].length * WAYS).fill(-1);
    const tolls = x.toll?.get(i);
    for (let k = 0; k < L.from.length; k++) {
      const f = L.from[k] * WAYS;
      const b = L.bits[k];
      const won = L.wonder[k];
      let c = L.base[k] + (won <= -1 ? (-won - 1) * w.bachEnd : won * w.bach);
      if (b & STEP) c -= w.step;
      if (b & FIFTH) c -= w.fifth;
      if (b & CONTRARY) c -= w.contrary;
      if (b & CHROMATIC) c -= w.chrom;
      if (b & THIRD) c -= w.third;
      if (b & DECEPTIVE) c -= w.deceptive;
      if (x.bit && b & x.bit.mask) c -= x.bit.bonus;
      if (tolls) c += tolls.get(L.from[k] * 4096 + L.to[k]) ?? 0;
      const way = L.way[k];
      const t = L.to[k] * WAYS + way;
      for (let m = 0; m < WAYS; m++) {
        const total = leave[f + m] + c + (b & BOUNDARY ? 0 : turn[m * WAYS + way]);
        if (total < next[t]) {
          next[t] = total;
          back[t] = f + m;
        }
      }
    }
    for (let j = 0; j < next.length; j++) next[j] = back[j] < 0 ? BIG : next[j] + own[(j / WAYS) | 0];
    backs.push(back);
    arrive = next;
    leave = cross(arrive, i);
  }
  let best = -1;
  arrive.forEach((c, j) => {
    if (c < BIG && (best < 0 || c < arrive[best])) best = j;
  });
  if (best < 0) return null;
  const path: Path = { arrive: Array(n), leave: Array(n), cost: arrive[best] };
  path.arrive[n - 1] = path.leave[n - 1] = (best / WAYS) | 0;
  for (let i = n - 1, cell = best; i > 0; i--) {
    const out = backs[i - 1][cell];
    cell = crossed[i - 1]?.[out] ?? out;
    path.leave[i - 1] = (out / WAYS) | 0;
    path.arrive[i - 1] = (cell / WAYS) | 0;
  }
  return path;
}

/* ================= filling the frame ================= */

/** Remarks that do not count: about the given line itself, or across the
 *  breath between two phrases. */
function excused(net: Net, v: Violation, i: number): boolean {
  if ((v.rule === "melodic" || v.rule === "range") && v.voices.every((x) => net.given.has(x))) return true;
  return net.isStart[i] && ["leading-tone", "cross-relation", "borrowed", "seventh-resolution", "chromatic-tone", "six-four"].includes(v.rule);
}

const PRICE: Partial<Record<Violation["rule"], number>> = { overlap: 1.1, "melodic-leap": 0.8, "hidden-fifths": 0, "hidden-octaves": 0.5, "unequal-fifths": 0.8 };

function fill(net: Net, path: Path): { chords: SatbChord[]; cost: number } | { fails: number[] } {
  const st = path.arrive.map((j, i) => net.states[i][j]);
  const outs = path.leave.map((j, i) => net.states[i][j]);
  const cols = st.map((x, i) => {
    let v = voicings(x.o, x.sp, x.bp, net.isEnd[i]);
    const g = net.req.given;
    if (g === "a" || g === "t") v = v.filter((c) => c[g] === midiOf(net.req.line[i]));
    return v.slice(0, 40);
  });
  let cost = cols[0].map((v) => v.cost);
  const backs: number[][] = [];
  const fails: number[] = [];
  for (let i = 1; i < net.n; i++) {
    const spec: ChordSpec = outs[i - 1] === st[i - 1] ? st[i - 1].o.spec : { ...st[i - 1].o.spec, as: outs[i - 1].o.spec };
    const next = cols[i].map(() => BIG);
    const back = cols[i].map(() => -1);
    const [sx, bx, sy, by] = [st[i - 1].s, st[i - 1].b, st[i].s, st[i].b];
    const tail = tailOf(net, i - 1);
    const mine = net.req.given;
    cols[i].forEach((y, j) => {
      // the cheapest predecessors first: usually one check is enough
      const order = cols[i - 1]
        .map((x, k) => {
          if (cost[k] >= BIG) return null;
          const [da, dt] = [Math.abs(y.a - x.a), Math.abs(y.t - x.t)];
          if (da > 9 || dt > 9) return null;
          let c = cost[k] + (da + dt) * 0.11 - (da === 0 ? 0.25 : 0) - (dt === 0 ? 0.25 : 0);
          if (da > 4) c += 0.35;
          if (dt > 4) c += 0.35;
          for (const [p, q, p2, q2] of [[sx, x.a, sy, y.a], [sx, x.t, sy, y.t], [x.a, x.t, y.a, y.t], [x.a, bx, y.a, by], [x.t, bx, y.t, by]]) {
            if (p === p2 || q === q2) continue;
            const v = mod12(p - q);
            if ((v === 0 || v === 7) && mod12(p2 - q2) === v) return null;
          }
          if (tail != null) {
            const [now, then] = [{ s: sx, a: x.a, t: x.t, b: bx }, { s: sy, a: y.a, t: y.t, b: by }];
            for (const o of VOICES) {
              if (o === mine || now[o] === then[o] || tail === then[mine]) continue;
              const v = mod12(tail - now[o]);
              if ((v === 0 || v === 7) && mod12(then[mine] - then[o]) === v) return null;
            }
          }
          return { k, c };
        })
        .filter((e): e is { k: number; c: number } => !!e)
        .sort((p, q) => p.c - q.c);
      for (const { k, c } of order) {
        if (c >= next[j]) break;
        const found = moveViolations(cols[i - 1][k].chord, y.chord, spec, st[i].o.spec, i, i === net.n - 1).filter((v) => !excused(net, v, i));
        if (found.some((v) => v.severity === "error")) continue;
        const total = c + found.reduce((s, v) => s + (PRICE[v.rule] ?? 0.7), 0);
        if (total < next[j]) {
          next[j] = total;
          back[j] = k;
        }
      }
      if (next[j] < BIG) next[j] += y.cost;
    });
    if (next.every((c) => c >= BIG)) {
      // note the place and read on, so one pass finds every obstacle
      fails.push(i);
      cost = cols[i].map((v) => v.cost);
    } else cost = next;
    backs.push(back);
  }
  if (fails.length) return { fails };
  let j = cost.indexOf(Math.min(...cost));
  const total = cost[j];
  const chords: SatbChord[] = Array(net.n);
  for (let i = net.n - 1; i >= 0; i--) {
    chords[i] = cols[i][j].chord;
    if (i > 0) j = backs[i - 1][j];
  }
  return { chords, cost: total };
}

function toSetting(net: Net, path: Path, chords: SatbChord[], cost: number): Setting {
  const opts = path.arrive.map((j, i) => net.states[i][j].o);
  const leaves = path.leave.map((j, i) => net.states[i][j].o);
  // the keys in the order the ear meets them, as the page names them
  const keys: LocalKey[] = [net.keys[opts[0].key]];
  const labels = opts.map((o, i) => {
    if (leaves[i] === o || leaves[i].key === o.key) return o.id;
    keys.push(net.keys[leaves[i].key]);
    return `${o.id}=${leaves[i].id}`;
  });
  const specs = opts.map((o, i) => (leaves[i] === o ? o.spec : { ...o.spec, as: leaves[i].spec }));
  const cadences = net.endOf
    .map((e, i) => (e === i && i > 0 ? { at: i, kind: cadenceKind(leaves[i - 1], opts[i], midiOf(chords[i].s)), key: opts[i].key } : null))
    .filter((c): c is Cadence => !!c);
  const inKey = leaves.map((o) => net.keys[o.key].key);
  return { chords, labels, opts, leaves, specs, keys, inKey, cadences, remarks: review(net, chords, opts, leaves), cost };
}

/** The finished page, read by the workbooks' own checker. */
function review(net: Net, chords: SatbChord[], opts: Opt[], leaves: Opt[]): Violation[] {
  const out: Violation[] = [];
  chords.forEach((c, i) => {
    const spec = opts[i].spec;
    out.push(...checkSpacingOrder(c, i), ...checkContent(c, spec, i), ...checkNeapolitanDoubling(c, spec, i));
    for (const v of VOICES) {
      const m = midiOf(c[v]);
      if (net.given.has(v) || (m >= RANGES[v][0] && m <= RANGES[v][1])) continue;
      out.push({ rule: "range", severity: "error", chordIndex: i, voices: [v], message: "חריגה מן הטווח" });
    }
    if (i === 0) return;
    const before = leaves[i - 1] === opts[i - 1] ? opts[i - 1].spec : { ...opts[i - 1].spec, as: leaves[i - 1].spec };
    out.push(...moveViolations(chords[i - 1], c, before, spec, i, i === chords.length - 1).filter((v) => !excused(net, v, i)));
    if (net.isStart[i]) return;
    const g = grammar(leaves[i - 1], opts[i], net.strict);
    if (g.error || g.remark) out.push({ rule: "syntax", severity: g.error ? "error" : "warning", chordIndex: i, voices: [], message: (g.error ?? g.remark)! });
  });
  return out;
}

/** Search and fill; when a frame cannot be filled, make the moves that blocked
 *  it dearer - for every later search too - and look again. */
function solve(net: Net, w: Weights, x: Extra = {}, tries = 12): { path: Path; setting: Setting } | null {
  for (let k = 0; k < tries; k++) {
    const path = search(net, w, { ...x, toll: net.toll });
    if (!path || path.cost > BIG / 200) return null;
    const done = fill(net, path);
    let blocked: number[];
    if ("chords" in done) {
      const setting = toSetting(net, path, done.chords, path.cost + done.cost);
      blocked = setting.remarks.filter((v) => v.severity === "error").map((v) => v.chordIndex);
      if (!blocked.length) return { path, setting };
    } else blocked = done.fails;
    for (const i of new Set(blocked)) {
      if (i < 1) return null;
      const id = path.leave[i - 1] * 4096 + path.arrive[i];
      const row = net.toll.get(i) ?? new Map<number, number>();
      row.set(id, (row.get(id) ?? 0) + 6);
      net.toll.set(i, row);
    }
  }
  return null;
}

/* ================= proposals ================= */

export type Proposal = { idea: IdeaId; setting: Setting; path: Path };

const alike = (a: Opt, b: Opt) => (a.spec.rootPc === b.spec.rootPc && a.spec.kind === b.spec.kind ? (a.bassPc === b.bassPc ? 1 : 0.5) : 0);

/** 0 = the same harmony throughout, 1 = nothing in common. */
export function distance(a: Setting, b: Setting): number {
  return 1 - a.opts.reduce((s, o, i) => s + alike(o, b.opts[i]), 0) / a.opts.length;
}

export type Answer = {
  proposals: Proposal[];
  /** notes no allowed chord can carry */
  stuck: number[];
  /** first note where every way on is blocked */
  blocked: number | null;
  net: Net | null;
};

/** Up to `want` settings that really differ; `after` holds those already shown. */
export function propose(req: Request, want = 5, after: Proposal[] = []): Answer {
  const { net, stuck } = buildNet(req);
  if (!net) return { proposals: [], stuck, blocked: null, net: null };
  const character = req.character ?? "free";
  const found: Proposal[] = [];
  const all = () => [...after, ...found];
  const farEnough = net.n <= 4 ? 0.12 : net.n <= 7 ? 0.2 : 0.24;

  const attempt = (idea: Idea, push: number): "found" | "close" | "never" => {
    const w = mix(CHARACTER[character], idea.w, character === "simple" ? { fam: CHARACTER.simple.fam } : {});
    const shown = all();
    const away = (i: number, s: St) => {
      const ease = net.endOf[i] - i <= 1 ? 0.4 : 1;
      return shown.reduce((c, p) => c + alike(s.o, p.setting.opts[i]), 0) * push * ease;
    };
    const { event } = idea;
    const happens = (opts: Opt[], leaves: Opt[]) => {
      if (!event) return true;
      const least = typeof event.least === "number" ? event.least : event.least(net.n);
      return opts.filter((_, i) => event.at({ arrive: opts, leave: leaves }, i)).length >= least;
    };
    // raise the prize until the event takes place, and no further
    for (const bonus of event ? [0, 1, 2, 3.2, 4.6, 6.5] : [0]) {
      const wish: Extra = {
        state: (i, s) => away(i, s) - (event?.opt?.(s.o) ? bonus : 0),
        bit: event?.bit ? { mask: event.bit, bonus } : undefined,
      };
      if (event) {
        const path = search(net, w, { ...wish, toll: net.toll });
        const at = (row: number[]) => row.map((j, i) => net.states[i][j].o);
        if (!path || !happens(at(path.arrive), at(path.leave))) continue;
      }
      const hit = solve(net, w, wish);
      if (!hit || !happens(hit.setting.opts, hit.setting.leaves)) continue;
      if (shown.some((p) => distance(p.setting, hit.setting) < farEnough)) return "close";
      found.push({ idea: idea.id, ...hit });
      return "found";
    }
    return "never";
  };

  const round = Math.floor(after.length / Math.max(1, want));
  const hopeless = new Set<IdeaId>();
  for (const push of [0.35, 0.8, 1.6].slice(Math.min(2, round))) {
    for (const id of orderFor(character, req.level)) {
      if (found.length >= want) break;
      const idea = IDEAS.find((x) => x.id === id)!;
      if (idea.min > req.level || hopeless.has(id) || all().filter((p) => p.idea === id).length > round) continue;
      if (attempt(idea, push) === "never") hopeless.add(id);
    }
  }
  let blocked: number | null = null;
  if (!all().length) {
    // where does the road end?
    blocked = net.n - 1;
    let open = new Set(net.states[0].keys());
    for (let i = 1; i < net.n; i++) {
      net.pivots[i - 1].forEach((p) => open.has(p.from) && open.add(p.to));
      const next = new Set<number>();
      const L = net.links[i - 1];
      L.from.forEach((f, k) => open.has(f) && next.add(L.to[k]));
      if (!next.size) {
        blocked = i;
        break;
      }
      open = next;
    }
  }
  return { proposals: found, stuck, blocked, net };
}

/* ================= working on one setting ================= */

export type Alternative = { opt: Opt; setting: Setting; path: Path; changes: number[] };
export type Refusal = { opt: Opt; why: string };

/** What else could stand at one place, keeping everything else as close as
 *  possible to the setting in hand; and what could not, and why. */
export function alternatives(net: Net, current: Setting, at: number, locks: (Lock | null)[] = [], most = 8): { options: Alternative[]; refused: Refusal[] } {
  const w = mix(CHARACTER[net.req.character ?? "free"], { fam: { applied: 0.4, mixture: 0.8, chromatic: 0.8, mediant: 1 } });
  const held = (i: number) => locks[i] && i !== at;
  const options: Alternative[] = [];
  const refused: Refusal[] = [];
  const seen = new Set<string>([current.opts[at].sound]);
  const wishes: Opt[] = [];
  for (const s of net.states[at]) {
    // elsewhere a chord is judged in the key of the moment; a phrase may also end in another
    const abroad = s.o.key !== current.opts[at].key;
    if (s.o.passing || (abroad && (!net.isEnd[at] || at === net.n - 1 || !isTonic(s.o)))) continue;
    const id = abroad ? `${s.o.key}|${s.o.sound}` : s.o.sound;
    if (seen.has(id)) continue;
    seen.add(id);
    wishes.push(s.o);
  }
  const rough = wishes
    .map((o) => {
      const extra: Extra = {
        state: (i, s) => {
          if (i === at) return s.o.sound === o.sound && s.o.key === o.key ? 0 : BIG / 100;
          const now = current.opts[i];
          if (held(i)) return s.o.sound === now.sound ? 0 : BIG / 100;
          return s.o.id === now.id && s.o.key === now.key ? (s.b === midiOf(current.chords[i].b) && s.s === midiOf(current.chords[i].s) ? -3 : -2.4) : 0;
        },
      };
      const path = search(net, w, extra);
      return { o, extra, path };
    })
    .sort((x, y) => (x.path?.cost ?? BIG) - (y.path?.cost ?? BIG));
  for (const { o, extra, path } of rough) {
    const possible = path && path.cost < BIG / 200;
    const hit = possible && options.length < most ? solve(net, w, extra, 6) : null;
    if (hit && hit.setting.opts[at].sound === o.sound && hit.path.cost < BIG / 200) {
      const changes = hit.setting.opts.flatMap((x, i) => (x.sound !== current.opts[i].sound ? [i] : []));
      options.push({ opt: hit.setting.opts[at], ...hit, changes });
    } else if (!possible || !hit) {
      if (possible && options.length >= most) continue;
      refused.push({ opt: o, why: whyNot(net, current, at, o) });
    }
  }
  return { options, refused };
}

/** The first obstacle a chord would meet between its present neighbours. */
export function whyNot(net: Net, current: Setting, at: number, o: Opt): string {
  if (at > 0 && !net.isStart[at]) {
    const g = grammar(current.leaves[at - 1], o, net.strict);
    if (g.error) return g.error;
  }
  if (at < net.n - 1 && !net.isStart[at + 1]) {
    const g = grammar(o, current.opts[at + 1], net.strict);
    if (g.error) return g.error;
  }
  if (net.isEnd[at] && at > 0 && cadenceKind(current.leaves[at - 1], o, midiOf(current.chords[at].s)) === "none") return "הוא לא יוצר כאן קדנצה";
  return "אין לו כאן דרך נקייה: הקולות החיצוניים או הפנימיים נתקעים במקבילות או בפתרון חסר";
}
