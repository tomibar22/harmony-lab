/** The chords of a tune over its music, and the rules that listen to them. */

import type { VoiceName } from "../../engine/voiceLeading";
import { SpelledPitch, midiOf, nameHeOf } from "../../workbook/pitch";
import { Music, readMusic } from "./music";
import { ScaleId, scalePcs } from "./scales";
import { mod12, triadOf } from "./sonority";
import { Sym, memberOf, misfit, readSymbol, rootPc, showSymbol, sortOf } from "./symbols";

export type Change = { text: string; at: number; end: number };

const TOLD = new WeakMap<Music, Change[]>();
/** The chord symbols of a passage with their places in time. A bar is shared equally
 *  by what is written in it: one symbol, two halves or four quarters; "." holds the last one. */
export function changesOf(m: Music): Change[] {
  const old = TOLD.get(m);
  if (old) return old;
  if (!m.changes) return [];
  const r = readMusic(m);
  const total = Math.max(...r.voices.map((v) => v.notes.reduce((a, n) => a + n.dur, 0)));
  const out: Change[] = [];
  const put = (text: string, at: number) => {
    if (text === ".") return;
    if (out.length) out[out.length - 1].end = at;
    out.push({ text, at, end: total });
  };
  if (r.bars) {
    let t = 0;
    const bars = m.changes.split("|").map((b) => b.trim().split(/\s+/).filter(Boolean));
    if (bars.length !== r.bars.length) throw new Error(`${bars.length} bars of symbols over ${r.bars.length} bars of music: "${m.changes}"`);
    bars.forEach((b, i) => {
      b.forEach((x, k) => put(x, t + (k * r.bars![i]) / b.length));
      t += r.bars![i];
    });
  } else m.changes.split(/\s+/).forEach((x, c) => put(x, r.onsets[c]));
  TOLD.set(m, out);
  return out;
}

const EPS = 1e-6;
/** The symbols as they are printed: one over the first column at or after its place. */
export function shownSymbols(m: Music): (string | null)[] | undefined {
  if (!m.changes) return undefined;
  const r = readMusic(m);
  const out: (string | null)[] = r.onsets.map(() => null);
  for (const x of changesOf(m)) {
    const c = r.onsets.findIndex((o) => o >= x.at - EPS && o < x.end - EPS);
    if (c >= 0) out[c] = showSymbol(x.text);
  }
  return out;
}

/** The symbol in force at a column. */
export function symbolAt(m: Music, c: number): string | null {
  const t = readMusic(m).onsets[c];
  return changesOf(m).find((x) => t >= x.at - EPS && t < x.end - EPS)?.text ?? null;
}
/** The symbols a chord may belong to: one that comes an eighth early already belongs to the next. */
const readings = (m: Music, c: number): Sym[] => {
  const t = readMusic(m).onsets[c];
  const all = changesOf(m);
  const i = all.findIndex((x) => t >= x.at - EPS && t < x.end - EPS);
  if (i < 0) return [];
  const next = all[i + 1];
  return [all[i], ...(next && next.at - t <= 0.5 + EPS && next.at - t > EPS ? [next] : [])].map((x) => readSymbol(x.text));
};

export type JazzWant =
  /** every chord is what its symbol says; `to` gives symbols of its own, one for each column */
  | { rule: "fits"; to?: string; loose?: true }
  /** the seventh falls to the third, wherever the roots go down a fifth or a semitone */
  | { rule: "guide" }
  /** the line stays in the scale of each chord; `pass` lets semitone steps through between the beats */
  | { rule: "inside"; pass?: true }
  /** these members of the chord stand on these beats */
  | { rule: "lands"; tones?: string; beats?: number[] }
  /** every voice goes one step along a scale */
  | { rule: "slide"; tonic: string; scale: ScaleId; by?: number }
  /** no voice of a chord moves further than this, in semitones */
  | { rule: "smooth"; max: number }
  /** four voices close together, or with the second from the top an octave lower */
  | { rule: "drop"; how: "close" | "drop2" }
  /** which member of the chord is at the bottom, or on top */
  | { rule: "member"; at: "low" | "high"; are: (string | null)[] }
  /** where in every bar the chords are struck, counted in beats from 1 */
  | { rule: "strikes"; at: number[][] }
  /** the accompaniment stays this far under the melody */
  | { rule: "clear"; min: number }
  /** how the last note before a new chord leads to the first one in it, in semitones */
  | { rule: "leads"; by: number[] }
  /** the triad of the right hand, counted from the root of the symbol */
  | { rule: "upper"; are: string[] };
export type JazzRule = JazzWant["rule"];

export const JAZZ_RULE_HE: Record<JazzRule, string> = {
  fits: "אקורד שלא מתאים לסימן",
  guide: "ספטימה שלא נפתרה",
  inside: "צליל מחוץ לסולם של האקורד",
  lands: "צליל לא נכון על הפעמה",
  slide: "קול שלא זז מדרגה אחת",
  smooth: "קפיצה בין שני אקורדים",
  drop: "הקולות לא מסודרים נכון",
  member: "צליל אחר במקום הזה",
  strikes: "אקורד במקום אחר בתיבה",
  clear: "הליווי נכנס למנגינה",
  leads: "אין הובלה אל האקורד הבא",
  upper: "משולש עליון אחר",
};
export const isJazz = (w: { rule: string }): w is JazzWant => w.rule in JAZZ_RULE_HE;

const UPPER = ["I", "♭II", "II", "♭III", "III", "IV", "♯IV", "V", "♭VI", "VI", "♭VII", "VII"];
/** "II", "♭VI", "♯iv": a triad named by how far its root is from the root of the chord. */
export function upperName(s: Sym, triad: number[]): string | null {
  const t = triadOf(triad);
  if (!t || (t.q !== "M" && t.q !== "m")) return null;
  const n = UPPER[mod12(t.root - rootPc(s))];
  return t.q === "m" ? n.toLowerCase() : n;
}

type Seen = { cols: number[]; chord: (c: number) => SpelledPitch[]; fresh: (c: number) => SpelledPitch[]; lines: { name: VoiceName; notes: { p: SpelledPitch; col: number }[] }[] };
type Found = { cols: number[]; message: string };
const he = nameHeOf;

/** Where a column stands: its bar, and its beat in it, counted from 1. */
export function placeIn(m: Music, c: number): { bar: number; beat: number } {
  const r = readMusic(m);
  let [t, bar] = [r.onsets[c], 0];
  while (r.bars && bar + 1 < r.bars.length && t >= r.bars[bar] - EPS) t -= r.bars[bar++];
  return { bar, beat: Math.round((t + 1) * 1000) / 1000 };
}
/** Where the voices of `s` are really struck in a bar. */
export function strikesOf(m: Music, voices?: VoiceName[]): number[][] {
  const r = readMusic(m);
  const out: number[][] = (r.bars ?? [0]).map(() => []);
  r.voices.forEach((v, vi) => {
    if (voices && !voices.includes(r.names[vi])) return;
    v.notes.forEach((n, i) => {
      if (!n.p || (i && v.notes[i - 1].tie)) return;
      const { bar, beat } = placeIn(m, r.cols[vi][i]);
      if (!out[bar].includes(beat)) out[bar].push(beat);
    });
  });
  return out.map((x) => x.sort((a, b) => a - b));
}
const BEAT_HE = (b: number) => (Number.isInteger(b) ? `על ${b}` : b % 1 === 0.5 ? `אחרי ${Math.floor(b)}` : "בין הפעמות");

export function checkJazz(m: Music, w: JazzWant, s: Seen): Found[] {
  const midis = (c: number) => s.chord(c).map(midiOf);
  switch (w.rule) {
    case "fits": {
      const own = w.to?.split(/\s+/);
      return s.cols.flatMap((c, i) => {
        const x = midis(c);
        const syms = own ? [readSymbol(own[own.length === 1 ? 0 : i])] : readings(m, c);
        if (!syms.length) return [];
        const bad = syms.map((y) => misfit(y, x, w.loose));
        if (bad.includes(null)) return [];
        const y = syms[0];
        const all = [...sortOf(y).must, ...sortOf(y).may];
        const alien = s.chord(c).find((p) => !all.includes(mod12(midiOf(p) - rootPc(y))) && !(y.bass && mod12(midiOf(y.bass)) === mod12(midiOf(p))));
        const name = own?.[own.length === 1 ? 0 : i] ?? symbolAt(m, c)!;
        return [{ cols: [c], message: alien ? `${he(alien)} לא שייך ל־${showSymbol(name)}` : `${showSymbol(name)}: ${bad[0]}` }];
      });
    }
    case "guide": {
      const all = changesOf(m);
      const r = readMusic(m);
      return all.slice(1).flatMap((b, i) => {
        const [x, y] = [readSymbol(all[i].text), readSymbol(b.text)];
        const down = mod12(rootPc(x) - rootPc(y));
        if (down !== 7 && down !== 1) return [];
        const seventh = sortOf(x).must.find((k) => k === 10 || k === 11);
        const thirds = sortOf(y).must.filter((k) => k === 3 || k === 4).map((k) => mod12(rootPc(y) + k));
        const c = r.onsets.findIndex((o) => o >= b.at - EPS);
        if (seventh === undefined || !thirds.length || !s.cols.includes(c) || !c) return [];
        const now = midis(c);
        const from = s.chord(c - 1).filter((p) => mod12(midiOf(p) - rootPc(x)) === seventh);
        // by fifths it falls a step; with a root a semitone above, it is the fifth that is under the third
        const lost = down === 7 ? from.find((p) => !now.some((n) => midiOf(p) - n <= 2 && midiOf(p) - n >= 0 && thirds.includes(mod12(n)))) : undefined;
        return lost ? [{ cols: [c], message: `הספטימה ${he(lost)} צריכה לרדת אל הטרצה של ${showSymbol(b.text)}` }] : [];
      });
    }
    case "inside":
      return s.lines.flatMap((l) =>
        l.notes.flatMap(({ p, col }, i) => {
          const syms = readings(m, col);
          const at = (y: Sym) => scalePcs(y.root, sortOf(y).scale);
          if (!syms.length || syms.some((y) => at(y).includes(mod12(midiOf(p))))) return [];
          const next = l.notes[i + 1];
          const between = !Number.isInteger(placeIn(m, col).beat);
          if (w.pass && between && next && Math.abs(midiOf(next.p) - midiOf(p)) === 1) return [];
          return [{ cols: [col], message: `${he(p)} לא שייך לסולם של ${showSymbol(symbolAt(m, col)!)}` }];
        })
      );
    case "lands": {
      const want = (w.tones ?? "1 3 5 7 6").split(/\s+/);
      return s.lines.flatMap((l) =>
        l.notes.flatMap(({ p, col }) => {
          const { beat } = placeIn(m, col);
          if (!(w.beats ?? [1, 2, 3, 4]).includes(beat)) return [];
          const text = symbolAt(m, col);
          if (!text || want.includes(memberOf(readSymbol(text), midiOf(p)))) return [];
          return [{ cols: [col], message: `${he(p)} על הפעמה הוא ${memberOf(readSymbol(text), midiOf(p))} של ${showSymbol(text)}` }];
        })
      );
    }
    case "slide": {
      const pcs = scalePcs(`${w.tonic}4`, w.scale);
      const step = (x: number) => {
        const k = pcs.indexOf(mod12(x));
        return k < 0 ? null : Math.floor((x - midiOf({ letter: 0, alter: 0, octave: 0 }) - pcs[0]) / 12) * pcs.length + k;
      };
      return s.cols.slice(1).flatMap((c, i) => {
        const [a, b] = [midis(s.cols[i]).map(step), midis(c).map(step)];
        const ok = a.length === b.length && a.every((x, k) => x !== null && b[k] !== null && (w.by === undefined ? Math.abs(b[k]! - x) === 1 && b[k]! - x === b[0]! - a[0]! : b[k]! - x === w.by));
        return ok ? [] : [{ cols: [c], message: "לא כל הקולות זזו מדרגה אחת בסולם" }];
      });
    }
    case "smooth":
      return s.cols.slice(1).flatMap((c, i) => {
        const [a, b] = [midis(s.cols[i]), midis(c)];
        const far = a.length === b.length ? b.findIndex((x, k) => Math.abs(x - a[k]) > w.max) : 0;
        return far < 0 ? [] : [{ cols: [c], message: `${he(s.chord(c)[far])} רחוק מדי מהאקורד הקודם` }];
      });
    case "drop":
      return s.cols.flatMap((c) => {
        const x = midis(c);
        const near = (l: number[]) => l.length === 4 && l[3] - l[0] < 12;
        const up = [x[1], x[2], x[0] + 12, x[3]];
        const ok = w.how === "close" ? near(x) : x.length === 4 && up[2] > up[1] && up[2] < up[3] && near(up);
        return ok ? [] : [{ cols: [c], message: w.how === "close" ? "ארבעת הקולות צריכים להיות צמודים" : "הקול השני מלמעלה צריך לרדת אוקטבה" }];
      });
    case "member":
      return s.cols.flatMap((c, i) => {
        const want = w.are[w.are.length === 1 ? 0 : i];
        if (!want) return [];
        const p = w.at === "low" ? s.chord(c)[0] : s.chord(c)[s.chord(c).length - 1];
        const syms = readings(m, c);
        if (syms.some((y) => memberOf(y, midiOf(p)) === want)) return [];
        return [{ cols: [c], message: `${w.at === "low" ? "למטה" : "למעלה"} צריך להיות ${want} של ${showSymbol(symbolAt(m, c)!)}` }];
      });
    case "strikes": {
      const got = strikesOf(m, s.lines.map((l) => l.name));
      const r = readMusic(m);
      return got.flatMap((x, bar) => {
        const want = w.at[bar % w.at.length];
        const extra = x.find((b) => !want.includes(b));
        const lost = want.find((b) => !x.includes(b));
        if (extra === undefined && lost === undefined) return [];
        const c = r.onsets.findIndex((_, k) => { const p = placeIn(m, k); return p.bar === bar && p.beat === (extra ?? lost); });
        const first = r.onsets.findIndex((_, k) => placeIn(m, k).bar === bar);
        return [{ cols: [c < 0 ? first : c], message: extra !== undefined ? `נגינה ${BEAT_HE(extra)} לא בתוכנית` : `חסרה נגינה ${BEAT_HE(lost!)}` }];
      });
    }
    case "clear": {
      const r = readMusic(m);
      const top = r.names.indexOf("s");
      return s.cols.flatMap((c) => {
        const tune = r.lines[top]?.[c];
        const under = r.voices.flatMap((v, vi) => {
          if (vi === top) return [];
          let k = 0;
          while (k + 1 < r.cols[vi].length && r.cols[vi][k + 1] <= c) k += 1;
          const n = v.notes[k];
          return n.p ? [n.p, ...(n.more ?? [])].map(midiOf) : [];
        });
        return tune && under.length && midiOf(tune) - Math.max(...under) < w.min ? [{ cols: [c], message: "הליווי צריך להישאר מתחת למנגינה" }] : [];
      });
    }
    case "leads":
      return s.lines.flatMap((l) =>
        l.notes.slice(1).flatMap((n, i) => {
          const from = l.notes[i];
          if (symbolAt(m, n.col) === symbolAt(m, from.col)) return [];
          return w.by.includes(Math.abs(midiOf(n.p) - midiOf(from.p))) ? [] : [{ cols: [from.col], message: `${he(from.p)} לא מוביל אל ${he(n.p)}` }];
        })
      );
    case "upper":
      return s.cols.flatMap((c, i) => {
        const text = symbolAt(m, c);
        const want = w.are[w.are.length === 1 ? 0 : i];
        return !text || upperName(readSymbol(text), midis(c)) === want ? [] : [{ cols: [c], message: `כאן צריך משולש ${want} מעל ${showSymbol(text)}` }];
      });
  }
}
