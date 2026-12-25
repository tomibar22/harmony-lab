/** A species exercise as data: two or three voices, each in its own species.
 *
 *  A voice is written as one string whose first word is its species:
 *    "cf C4 D4 E4"            the cantus, whole notes
 *    "1 G4 A4 ..."            whole notes
 *    "2 r G4 | A4 B4 | C5"    halves; the last note fills its bar
 *    "3 ..."                  quarters        "3t ..."  three quarters to a bar of 3/4
 *    "4 r G4 | G4 F4 | F4 E4" halves, tied over the barline when the note stays
 *    "5 rh C5h | C5q B4 A4 G4e F4 | ..."  any values; a value holds until the next one
 *  A letter after a note (w h q e) changes its length in any species.
 *
 *  Music that is no exercise is written "x": any values down to sixteenths (s),
 *  dots, rests anywhere, and "~" after a note tied to the next:
 *    "x D5q G4e A4e B4e C5e | D5q. E5e D5q~ | ..." */

import { note } from "../../workbook/notes";
import type { EchoAsk } from "./imitation";
import { Key, Mode, SpelledPitch, findKey, midiOf } from "../../workbook/pitch";

export type Species = "cf" | "1" | "2" | "3" | "3t" | "4" | "5" | "x";

export type PieceText = {
  key: [string, Mode];
  /** from the top voice down */
  voices: string[];
  /** a passage that does not begin, or end, a whole exercise */
  starts?: false;
  ends?: false;
  /** the skeleton of real music: only the laws of consonance and of parallels hold,
   *  not the habits of an exercise */
  light?: true;
  /** semitones on one letter and notes from outside the key are welcome, and held to rules of their own */
  chromatic?: true;
  /** free music in chorale texture, to be judged: four voices, or soprano and bass */
  chorale?: true;
  /** where the phrases come to rest, in quarters from the start: a fermata stands there */
  halts?: number[];
  /** the second voice comes in later and has to imitate the first */
  echo?: EchoAsk;
  /** free music only: its meter, the length of an upbeat in quarters, its tempo */
  meter?: [number, number];
  pickup?: number;
  bpm?: number;
};

export type Part = {
  sp: Species;
  notes: (SpelledPitch | null)[];
  durs: number[];
  rests: boolean[];
  /** written ties, in free music */
  ties?: boolean[];
};

export type Piece = { key: Key; parts: Part[]; bar: number; bars: number; starts: boolean; ends: boolean; light?: true; chromatic?: true; chorale?: true; halts?: number[]; echo?: EchoAsk; meter?: [number, number]; pickup?: number; bpm?: number };

const LEN: Record<string, number> = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };
const NAME: Record<number, string> = { 4: "w", 3: "h.", 2: "h", 1.5: "q.", 1: "q", 0.75: "e.", 0.5: "e", 0.25: "s" };
const TOKEN = /^(r|[A-G](?:##|#|bb|b)?\d)(?:([whqes])(\.)?)?(~)?$/;
const perBar: Record<Species, number> = { cf: 1, "1": 1, "2": 2, "3": 4, "3t": 3, "4": 2, "5": 0, x: 0 };

export const splitVoice = (text: string): { sp: Species; tokens: string[] } => {
  const [sp, ...tokens] = text.split(/\s+/).filter((t) => t && t !== "|");
  if (!(sp in perBar)) throw new Error(`unknown species "${sp}" (${text})`);
  return { sp: sp as Species, tokens };
};

function freePart(tokens: string[], text: string): Part {
  let held = 1;
  const part: Part = { sp: "x", notes: [], durs: [], rests: [], ties: [] };
  for (const raw of tokens) {
    const m = TOKEN.exec(raw);
    if (!m) throw new Error(`unreadable note "${raw}" (${text})`);
    if (m[2]) held = LEN[m[2]] * (m[3] ? 1.5 : 1);
    part.notes.push(m[1] === "r" ? null : note(m[1]));
    part.rests.push(m[1] === "r");
    part.durs.push(held);
    part.ties!.push(!!m[4]);
  }
  return part;
}

/** Music that is no exercise: nothing here is judged, only read. */
function readFree(p: PieceText): Piece {
  const [n, d] = p.meter ?? [4, 4];
  const bar = (n * 4) / d;
  const parts = p.voices.map((v) => readPart(v, bar, 0));
  const long = parts.map((x) => x.durs.reduce((a, b) => a + b, 0));
  if (long.some((x) => Math.abs(x - long[0]) > 1e-6)) throw new Error(`voices of different lengths: ${long.join()} (${p.voices.join(" / ")})`);
  // barlines are written out, so a slip of the pen shows up at once
  p.voices.forEach((v) => {
    const cells = v.replace(/^x\s+/, "").split("|");
    let held = 1;
    cells.forEach((c, i) => {
      const words = c.split(/\s+/).filter(Boolean);
      const len = words.reduce((sum, w) => {
        const m = TOKEN.exec(w)!;
        if (m[2]) held = LEN[m[2]] * (m[3] ? 1.5 : 1);
        return sum + held;
      }, 0);
      const full = i === 0 && p.pickup ? p.pickup : bar;
      if (Math.abs(len - full) > 1e-6 && !(i === cells.length - 1 && len < full)) throw new Error(`bar ${i + 1} is ${len} quarters long, not ${full} (${v})`);
    });
  });
  return { key: findKey(...p.key), parts, bar, bars: Math.ceil((long[0] - (p.pickup ?? 0)) / bar - 1e-6), starts: p.starts !== false, ends: p.ends !== false, light: p.light, chromatic: p.chromatic, chorale: p.chorale, halts: p.halts, meter: [n, d], pickup: p.pickup, bpm: p.bpm };
}

function readPart(text: string, bar: number, bars: number): Part {
  const { sp, tokens } = splitVoice(text);
  if (sp === "x") return freePart(tokens, text);
  const unit = sp === "5" ? 2 : bar / perBar[sp];
  let held = unit;
  const part: Part = { sp, notes: [], durs: [], rests: [] };
  let t = 0;
  tokens.forEach((raw, i) => {
    const m = TOKEN.exec(raw);
    if (!m) throw new Error(`unreadable note "${raw}" (${text})`);
    let dur = m[2] ? (m[2] === "w" ? bar : LEN[m[2]] * (m[3] ? 1.5 : 1)) : held;
    if (sp === "5") held = dur;
    // the last bar of an exercise is one long note
    else if (!m[2] && i === tokens.length - 1 && Math.abs(t - bar * (bars - 1)) < 1e-6) dur = bar;
    part.notes.push(m[1] === "r" ? null : note(m[1]));
    part.rests.push(m[1] === "r");
    part.durs.push(dur);
    t += dur;
  });
  if (Math.abs(t - bar * bars) > 1e-6) throw new Error(`the voice is ${t} quarters long, not ${bar * bars} (${text})`);
  if (part.rests.some((r, i) => r && i > 0 && !part.rests[i - 1])) throw new Error(`a rest may only open a voice (${text})`);
  return part;
}

/** Part of a passage, cut at two moments (in quarters). */
export function excerpt(p: PieceText, from: number, to: number): PieceText {
  const pick = Math.max(0, (p.pickup ?? 0) - from);
  const [n, d] = p.meter ?? [4, 4];
  const bar = (n * 4) / d;
  const lead = pick || (bar - ((((from - (p.pickup ?? 0)) % bar) + bar) % bar)) % bar;
  const cut = (text: string) => {
    let [t, held] = [0, 1];
    const out: string[] = [];
    for (const raw of text.replace(/^x\s+/, "").split(/\s+/)) {
      if (raw === "|") {
        if (t > from + 1e-6 && t < to - 1e-6) out.push("|");
        continue;
      }
      const m = TOKEN.exec(raw)!;
      if (m[2]) held = LEN[m[2]] * (m[3] ? 1.5 : 1);
      if (t >= from - 1e-6 && t < to - 1e-6) out.push(m[1] + (m[2] ?? NAME[held]) + (m[3] ?? "") + (m[4] && t + held < to - 1e-6 ? "~" : ""));
      t += held;
    }
    return `x ${out.join(" ")}`;
  };
  return { ...p, voices: p.voices.map(cut), pickup: lead || undefined, halts: p.halts?.filter((t) => t >= from && t < to).map((t) => t - from) };
}

export function readPiece(p: PieceText): Piece {
  const split = p.voices.map(splitVoice);
  if (split.some((s) => s.sp === "x")) return readFree(p);
  const bar = split.some((s) => s.sp === "3t") ? 3 : 4;
  const whole = split.find((s) => perBar[s.sp] === 1);
  const bars = whole
    ? whole.tokens.length
    : Math.round(
        split[0].tokens.reduce(
          ({ sum, held }, t) => {
            const m = TOKEN.exec(t);
            const d = m?.[2] ? LEN[m[2]] * (m[3] ? 1.5 : 1) : split[0].sp === "5" ? held : bar / perBar[split[0].sp];
            return { sum: sum + d, held: d };
          },
          { sum: 0, held: 2 }
        ).sum / bar
      );
  return {
    key: findKey(...p.key),
    parts: p.voices.map((v) => readPart(v, bar, bars)),
    bar,
    bars,
    starts: p.starts !== false,
    ends: p.ends !== false, light: p.light, chromatic: p.chromatic, echo: p.echo,
  };
}

/** Is this note held into the next one? Only syncopated voices tie, only over a barline. */
export function tieAfter(part: Part, bar: number): boolean[] {
  if (part.ties) return part.ties;
  let t = 0;
  return part.notes.map((p, i) => {
    t += part.durs[i];
    const q = part.notes[i + 1];
    if (!p || !q || (part.sp !== "4" && part.sp !== "5")) return false;
    return Math.abs(t / bar - Math.round(t / bar)) < 1e-6 && midiOf(p) === midiOf(q);
  });
}

export const withNotes = (piece: Piece, notes: (SpelledPitch | null)[][]): Piece => ({
  ...piece,
  parts: piece.parts.map((part, v) => ({ ...part, notes: notes[v] })),
});
