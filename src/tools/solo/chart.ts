/** A progression as a pianist writes it: read from text, moved to another key, and carried on. No UI here. */

import { SortId, SORTS, readSymbol, sortOf, rootPc } from "../../twentieth/engine/symbols";
import { simple } from "../../jazz/engine/voicings";
import { Key, Mode, SpelledPitch, keyOf, midiOf, spellScale } from "../../workbook/pitch";
import { TOUR } from "../piano/drills";

export const mod12 = (n: number) => ((n % 12) + 12) % 12;
/** A chord and how many of the four beats of its bar it fills. */
export type Slot = { sym: string; beats: number };
export type Bar = Slot[];
export type Home = { sharps: number; mode: Mode };
export const MOST_BARS = 48;

/* ---------------- one symbol ---------------- */

/** The many ways to write the same chord. */
const SAME: Partial<Record<SortId, string>> = {
  "": "add9 2 5 triad",
  maj7: "maj maj7",
  maj9: "maj9 maj79",
  "6": "6 maj6",
  "69": "69 6/9 maj69 6add9",
  "maj7#11": "maj#11 maj9#11 maj13#11 maj7b5 maj7#4",
  "maj7#5": "maj#5 maj+ maj7+ +maj7 maj9#5 augmaj7",
  m: "madd9 m5",
  m6: "m69 m6/9 m6add9",
  m9: "m13 m79",
  mM7: "mmaj mmaj7 mmaj9 m#7",
  m7b5: "h h7 ø ø7 m7-5 m9b5 m11b5 m7o5 halfdim halfdim7 mb5",
  dim7: "dim o o7 ° °7 dim9",
  "7": "dom dom7",
  "9": "79 7add9",
  "13": "713 7add13 913",
  "7#11": "9#11 7b5 9b5 7#4 #11",
  "7b9": "b9 7-9 7b9#11",
  "7#9": "#9 7+9 13#9",
  "13b9": "7b913",
  "13b9#11": "7b9#1113 7b913#11 13#11b9",
  "7#5": "+ aug +7 7+ aug7 7aug 9#5 +9 9+ 7+5",
  "7b13": "9b13 b13",
  "7alt": "alt 7b9b13 7b13b9 7b9#5 7#5b9 7#9#5 7#5#9 7#9b13 7b13#9 7b5b9 7b9b5 7b5#9 7#9b5 7#9#11 7b9#9",
  "7sus": "sus sus4 7sus4 9sus 9sus4 13sus 13sus4 11 7sus2 sus2",
  susb9: "7susb9 7b9sus 7b9sus4 b9sus sus4b9 7sus4b9 phryg",
};
const READ: Record<string, SortId> = {};
for (const id of Object.keys(SORTS) as SortId[]) READ[id] = id;
for (const [id, names] of Object.entries(SAME)) for (const n of names!.split(" ")) READ[n] = id as SortId;

function readSort(text: string): SortId | null {
  const t = text
    .replace(/♭/g, "b").replace(/♯/g, "#").replace(/[(),]/g, "")
    .replace(/[Δ△∆^]/g, "maj")
    .replace(/^(?:minor|min|mi|-|−|–)/, "m")
    .replace(/major|Major|MAJOR|maj|Maj|MAJ|Ma|ma|M|j/g, "maj")
    .replace(/ALT/, "alt").replace(/SUS/, "sus").replace(/DIM/, "dim");
  return READ[t] ?? null;
}

const LETTERS = "CDEFGAB";
export const rootText = (p: Pick<SpelledPitch, "letter" | "alter">) => `${LETTERS[p.letter]}${p.alter > 0 ? "#".repeat(p.alter) : "b".repeat(-p.alter)}`;
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

/** A chord written as a degree, "ii7" or "bVImaj7", in this key. A small numeral is minor. */
function readDegree(text: string, home: Home): string | null {
  const m = /^([b#♭♯]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(.*)$/.exec(text);
  if (!m) return null;
  const small = m[2] === m[2].toLowerCase();
  const d = ROMAN.indexOf(m[2].toUpperCase());
  const key = keyOf(home.sharps, home.mode);
  const minor = home.mode === "minor";
  const at = { ...key.tonic, octave: 4 };
  const plain = !m[1];
  // a sign counts from the major scale; without one the numeral is a degree of the key itself
  const p = spellScale(at, minor && plain ? "minor" : "major")[d];
  const root = simple({ ...p, alter: p.alter + (m[1] === "b" || m[1] === "♭" ? -1 : plain ? 0 : 1) });
  const rest = m[3];
  let sort: SortId | null;
  if (!rest || rest === "7") {
    if (small) sort = d === 6 ? "m7b5" : d === 1 && minor ? "m7b5" : d === 0 && minor && !rest ? "m6" : "m7";
    else if (rest) sort = "7";
    else sort = d === 4 && plain ? (minor ? "7b9" : "7") : plain && !minor && [1, 2, 5, 6].includes(d) ? "7" : "maj7";
  } else sort = readSort(small && !/^(?:m|-|−|–|dim|°|o|ø|h|Δ|△|∆|\^)/.test(rest) ? `m${rest}` : small && /^[Δ△∆^]|^maj/.test(rest) ? `m${rest}` : rest);
  return sort === null ? null : `${rootText(root)}${sort}`;
}

/** One written chord in the words of the engine, or null when it cannot be read. */
export function readChord(text: string, home: Home): string | null {
  const over = /^(.+)\/([A-Ga-g][#b♯♭]?)$/.exec(text);
  const body = over ? over[1] : text;
  const signs = (t: string) => t.replace(/♭/g, "b").replace(/♯/g, "#");
  const up = (t: string) => signs(t[0].toUpperCase() + t.slice(1));
  const m = /^([A-Ga-g][#b♯♭]?)(.*)$/.exec(body);
  const sort = m ? readSort(m[2]) : null;
  const chord = m && sort !== null ? `${up(m[1])}${sort}` : readDegree(body, home);
  if (chord === null) return null;
  return over ? `${chord}/${up(over[2])}` : chord;
}

/* ---------------- a whole progression ---------------- */

export type Slip = { bar: number; word: string; say: string };
export type Told = { bars: Bar[]; slips: Slip[] };

/** "Dm7 G7 | Cmaj7": bars between lines, "." holds a beat, "%" repeats a bar.
 *  Without any line every chord gets a bar of its own. */
export function readChart(text: string, home: Home): Told {
  const slips: Slip[] = [];
  const clean = text.replace(/\r/g, "").replace(/[[\]{}]/g, " ").replace(/\|?:\|?|\|\|+/g, "|").replace(/\n+/g, "|").trim();
  const words = (t: string) => t.trim().split(/\s+/).filter(Boolean);
  let rows = clean.split("|").map(words).filter((r) => r.length);
  if (rows.length === 1 && rows[0].length > 1 && !text.includes("|") && !rows[0].includes(".")) rows = rows[0].map((w) => [w]);
  const bars: Bar[] = [];
  for (const row of rows) {
    const n = bars.length + 1;
    if (n > MOST_BARS) {
      slips.push({ bar: n, word: "", say: `אפשר עד ${MOST_BARS} תיבות. השאר לא נכנס.` });
      break;
    }
    if (row.length === 1 && (row[0] === "%" || row[0] === "." || row[0] === "/")) {
      if (bars.length) bars.push(bars[bars.length - 1].map((s) => ({ ...s })));
      else slips.push({ bar: n, word: row[0], say: "אין עוד תיבה לחזור עליה." });
      continue;
    }
    const known = row.flatMap((w): (string | null)[] => {
      if (w === "." || w === "/") return [null];
      const sym = readChord(w, home);
      if (sym === null) slips.push({ bar: n, word: w, say: "לא הצלחתי לקרוא את האקורד הזה." });
      return sym === null ? [] : [sym];
    });
    if (known.length > 4) slips.push({ bar: n, word: known.slice(4).filter(Boolean).join(" "), say: "בתיבה יש מקום לארבעה אקורדים." });
    const four = known.slice(0, 4);
    const lens = [[4], [2, 2], [2, 1, 1], [1, 1, 1, 1]][four.length - 1] ?? [];
    const bar: Bar = [];
    four.forEach((sym, i) => {
      if (sym !== null) bar.push({ sym, beats: lens[i] });
      else if (bar.length) bar[bar.length - 1].beats += lens[i];
      else if (bars.length) bar.push({ sym: bars[bars.length - 1].slice(-1)[0].sym, beats: lens[i] });
      else slips.push({ bar: n, word: ".", say: "אין עוד אקורד להחזיק." });
    });
    // a hold with nothing before it leaves the bar short: its first chord takes the room
    const full = bar.reduce((a, s) => a + s.beats, 0);
    if (bar.length) {
      bar[0].beats += 4 - full;
      bars.push(bar);
    }
  }
  return { bars, slips };
}

/** The same progression as text that `readChart` reads back. */
export const barText = (bar: Bar): string => {
  const lens = bar.map((s) => s.beats).join();
  if (lens === "4" || lens === "2,2") return bar.map((s) => s.sym).join(" ");
  return bar.flatMap((s) => [s.sym, ...Array.from({ length: s.beats - 1 }, () => ".")]).join(" ");
};
export const chartText = (bars: Bar[]) => bars.map(barText).join(" | ");

/* ---------------- keys ---------------- */

export const homeKey = (h: Home): Key => keyOf(h.sharps, h.mode);
export const sameHome = (a: Home, b: Home) => a.sharps === b.sharps && a.mode === b.mode;
const tonicPc = (h: Home) => mod12(midiOf({ ...homeKey(h).tonic, octave: 4 }));
/** The twelve keys of a mode, each a fourth above the one before it, from here on. */
export function round(from: Home): Home[] {
  const all = TOUR.filter((k) => k.mode === from.mode);
  const out: Home[] = [];
  let pc = tonicPc(from);
  for (let i = 0; i < 12; i++, pc = mod12(pc + 5)) out.push(all.find((k) => tonicPc(k) === pc)!);
  return out;
}

/** A name that everybody reads at once: no E sharp and no F flat, and C flat only in a key that has it. */
function readable(p: SpelledPitch, to: Home): SpelledPitch {
  const q = simple(p);
  const own = spellScale({ ...homeKey(to).tonic, octave: 4 }, to.mode).some((x) => x.letter === q.letter && x.alter === q.alter);
  if (own) return q;
  const other: Record<string, [number, number, number]> = { "2,1": [3, 0, 0], "3,-1": [2, 0, 0], "6,1": [0, 0, 1], "0,-1": [6, 0, -1] };
  const x = other[`${q.letter},${q.alter}`];
  return x ? { letter: x[0], alter: x[1], octave: q.octave + x[2] } : q;
}
/** A note carried from key to key, letter for letter. */
export function carry(p: SpelledPitch, from: Home, to: Home): SpelledPitch {
  const [a, b] = [homeKey(from).tonic, homeKey(to).tonic];
  const letters = p.letter + b.letter - a.letter;
  const semis = midiOf({ ...b, octave: 4 }) - midiOf({ ...a, octave: 4 });
  const q = { letter: ((letters % 7) + 7) % 7, alter: 0, octave: p.octave + Math.floor(letters / 7) };
  return readable({ ...q, alter: midiOf(p) + semis - midiOf(q) }, to);
}
export function carryChord(sym: string, from: Home, to: Home): string {
  if (sameHome(from, to)) return sym;
  const s = readSymbol(sym);
  return `${rootText(carry(s.root, from, to))}${s.sort}${s.bass ? `/${rootText(carry(s.bass, from, to))}` : ""}`;
}
export const carryChart = (bars: Bar[], from: Home, to: Home): Bar[] => bars.map((b) => b.map((s) => ({ ...s, sym: carryChord(s.sym, from, to) })));

/** The notes of the chord that the symbol itself names. */
const ownTones = (sym: string): number[] => {
  const s = readSymbol(sym);
  const { must, may } = sortOf(s);
  return [0, ...must, ...(may.includes(7) ? [7] : [])].map((x) => mod12(x + rootPc(s)));
};
export const scaleSet = (h: Home) => new Set(spellScale({ ...homeKey(h).tonic, octave: 4 }, h.mode).map((p) => mod12(midiOf(p))));
/** A chord that needs no sign in this key. */
export const belongs = (sym: string, h: Home) => { const own = scaleSet(h); return ownTones(sym).every((x) => own.has(x)); };

/** The key that this progression most likely lives in. */
export function guessHome(bars: Bar[]): Home {
  const all = bars.flat();
  const first: Home = { sharps: 0, mode: "major" };
  if (!all.length) return first;
  let best = { h: first, v: -Infinity };
  for (const h of TOUR) {
    const t = tonicPc(h);
    const minor = h.mode === "minor";
    let v = 0;
    const rest = (sym: string) => {
      const s = readSymbol(sym);
      const small = sortOf(s).must.includes(3) && !["m7b5", "dim7"].includes(s.sort);
      return rootPc(s) === t && (minor ? small : !small && !["m7b5", "dim7", "7sus", "susb9"].includes(s.sort));
    };
    all.forEach((x, i) => {
      if (belongs(x.sym, h)) v += 0.5 * x.beats;
      const s = readSymbol(x.sym);
      const strong = mod12(rootPc(s) - t) === 7 && sortOf(s).must.includes(4) && sortOf(s).must.includes(10);
      if (strong) {
        v += 1.5;
        if (all[i + 1] && rest(all[i + 1].sym)) v += 4;
      }
      if (rest(x.sym)) v += (i === 0 ? 3 : 0) + (i === all.length - 1 ? 5 : 0) + 0.4 * x.beats;
    });
    // a blues has a seventh even at home, and on the fourth above it
    const dom = (up: number, x: Slot) => { const s = readSymbol(x.sym); return mod12(rootPc(s) - t) === up && sortOf(s).must.includes(4) && sortOf(s).must.includes(10); };
    if (!minor && dom(0, all[0]) && all.some((x) => dom(5, x)) && all.some((x) => dom(7, x))) v += 12;
    // a turnaround ends on the dominant and starts again at home
    const last = readSymbol(all[all.length - 1].sym);
    if (rest(all[0].sym) && mod12(rootPc(last) - t) === 7) v += 3;
    if (v > best.v + 1e-9) best = { h: { sharps: h.sharps, mode: h.mode }, v };
  }
  return best.h;
}

/* ---------------- what may come next ---------------- */

export type Idea = { syms: string[]; he: string };
/** A root this many semitones above another, with the letter that a player expects. */
function above(root: SpelledPitch, semis: number, letters: number, h: Home): string {
  const l = root.letter + letters;
  const q = { letter: ((l % 7) + 7) % 7, alter: 0, octave: root.octave + Math.floor(l / 7) };
  const p = readable({ ...q, alter: midiOf(root) + semis - midiOf(q) }, h);
  return rootText(p);
}
export function ideasAfter(sym: string | null, home: Home): Idea[] {
  const t = { ...homeKey(home).tonic, octave: 4 };
  const minor = home.mode === "minor";
  const I = `${rootText(t)}${minor ? "m6" : "maj7"}`;
  const ii = `${above(t, 2, 1, home)}${minor ? "m7b5" : "m7"}`;
  const V = `${above(t, 7, 4, home)}${minor ? "7b9" : "7"}`;
  if (sym === null) return [{ syms: [I], he: "מתחילים בבית" }, { syms: [ii, V], he: "ii–V אל הבית" }, { syms: [`${above(t, minor ? 5 : 9, minor ? 3 : 5, home)}m7`], he: "מתחילים מרחוק" }];
  const s = readSymbol(sym);
  const r = s.root;
  const { must } = sortOf(s);
  const small = (root: string) => (belongs(`${root}m7`, home) ? "m7" : "maj7");
  const out: Idea[] = [];
  const add = (he: string, ...syms: string[]) => { if (!syms.every((x) => x === sym) && !out.some((o) => o.syms.join() === syms.join())) out.push({ syms, he }); };
  const fourth = above(r, 5, 3, home);
  const down = above(r, -1, -1, home);
  if (s.sort === "m7b5") {
    add("ה־V שלו", `${fourth}7b9`);
    add("דומיננטה משונה", `${fourth}7alt`);
  } else if (s.sort === "dim7") {
    add("חצי טון למעלה", `${above(r, 1, 1, home)}m7`);
    add("אל הבית", I);
  } else if (must.includes(10) && must.includes(4) || s.sort === "7sus") {
    if (s.sort === "7sus") add("הקוורטה יורדת", `${rootText(r)}7`);
    add("נפתר קוורטה למעלה", `${fourth}${mod12(midiOf(r) + 5 - midiOf(t)) === 0 ? (minor ? "m6" : "maj7") : small(fourth)}`);
    add("עוד דומיננטה בשרשרת", `${fourth}7`);
    add("יורד חצי טון", `${down}${small(down)}`);
    add("פתרון מדומה", `${above(r, minor ? 1 : 2, 1, home)}${minor ? "maj7" : "m7"}`);
  } else if (must.includes(3)) {
    add("ה־V שלו", `${fourth}7`);
    add("תחליף הטריטון", `${down}7`);
    add("ii–V חצי טון למטה", `${down}m7`, `${above(r, 4, 2, home)}7`);
    add("יורד טון", `${above(r, -2, -1, home)}${small(above(r, -2, -1, home))}`);
  } else {
    add("ii–V אל הבית", ii, V);
    add("לרביעית שלו, דרך ii–V", `${above(r, 7, 4, home)}m7`, `${rootText(r)}7`);
    add("מוקטן מחבר", `${above(r, 1, 0, home)}dim7`);
    add("טרצה למטה", `${above(r, -3, -2, home)}${belongs(`${above(r, -3, -2, home)}m7`, home) ? "m7" : "7"}`);
  }
  add("הביתה", I);
  add("ii–V אל הבית", ii, V);
  return out.slice(0, 6);
}
/** The colours that this chord may take without changing its place in the progression. */
export function coloursOf(sym: string): string[] {
  const s = readSymbol(sym);
  const FAMILIES: SortId[][] = [
    ["maj7", "6", "69", "maj9", "maj7#11", "maj7#5", ""],
    ["m7", "m9", "m11", "m6", "mM7", "m"],
    ["7", "9", "13", "7b9", "7#9", "13b9", "7#11", "7b13", "7alt", "7#5", "7sus"],
    ["m7b5", "dim7"],
    ["7sus", "susb9", "7"],
  ];
  const f = FAMILIES.find((x) => x.includes(s.sort)) ?? [];
  return f.filter((x) => x !== s.sort).map((x) => `${rootText(s.root)}${x}${s.bass ? `/${rootText(s.bass)}` : ""}`);
}
