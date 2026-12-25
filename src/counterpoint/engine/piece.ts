/** A species exercise as data: two or three voices, each in its own species.
 *
 *  A voice is written as one string whose first word is its species:
 *    "cf C4 D4 E4"            the cantus, whole notes
 *    "1 G4 A4 ..."            whole notes
 *    "2 r G4 | A4 B4 | C5"    halves; the last note fills its bar
 *    "3 ..."                  quarters        "3t ..."  three quarters to a bar of 3/4
 *    "4 r G4 | G4 F4 | F4 E4" halves, tied over the barline when the note stays
 *    "5 rh C5h | C5q B4 A4 G4e F4 | ..."  any values; a value holds until the next one
 *  A letter after a note (w h q e) changes its length in any species. */

import { note } from "../../workbook/notes";
import { Key, Mode, SpelledPitch, findKey, midiOf } from "../../workbook/pitch";

export type Species = "cf" | "1" | "2" | "3" | "3t" | "4" | "5";

export type PieceText = {
  key: [string, Mode];
  /** from the top voice down */
  voices: string[];
  /** a passage that does not begin, or end, a whole exercise */
  starts?: false;
  ends?: false;
};

export type Part = {
  sp: Species;
  notes: (SpelledPitch | null)[];
  durs: number[];
  rests: boolean[];
};

export type Piece = { key: Key; parts: Part[]; bar: 3 | 4; bars: number; starts: boolean; ends: boolean };

const LEN: Record<string, number> = { w: 4, h: 2, q: 1, e: 0.5 };
const TOKEN = /^(r|[A-G](?:##|#|bb|b)?\d)([whqe])?$/;
const perBar: Record<Species, number> = { cf: 1, "1": 1, "2": 2, "3": 4, "3t": 3, "4": 2, "5": 0 };

export const splitVoice = (text: string): { sp: Species; tokens: string[] } => {
  const [sp, ...tokens] = text.split(/\s+/).filter((t) => t && t !== "|");
  if (!(sp in perBar)) throw new Error(`unknown species "${sp}" (${text})`);
  return { sp: sp as Species, tokens };
};

function readPart(text: string, bar: number, bars: number): Part {
  const { sp, tokens } = splitVoice(text);
  const unit = sp === "5" ? 2 : bar / perBar[sp];
  let held = unit;
  const part: Part = { sp, notes: [], durs: [], rests: [] };
  let t = 0;
  tokens.forEach((raw, i) => {
    const m = TOKEN.exec(raw);
    if (!m) throw new Error(`unreadable note "${raw}" (${text})`);
    let dur = m[2] ? (m[2] === "w" ? bar : LEN[m[2]]) : held;
    if (sp === "5") held = dur;
    // the last bar of an exercise is one long note
    else if (!m[2] && i === tokens.length - 1 && Math.abs(t - bar * (bars - 1)) < 1e-6) dur = bar;
    part.notes.push(m[1] === "r" ? null : note(m[1]));
    part.rests.push(m[1] === "r");
    part.durs.push(dur);
    t += dur;
  });
  if (Math.abs(t - bar * bars) > 1e-6) throw new Error(`the voice is ${t} quarters long, not ${bar * bars} (${text})`);
  if (part.rests.lastIndexOf(true) > 0) throw new Error(`a rest may only open a voice (${text})`);
  return part;
}

export function readPiece(p: PieceText): Piece {
  const split = p.voices.map(splitVoice);
  const bar = split.some((s) => s.sp === "3t") ? 3 : 4;
  const whole = split.find((s) => perBar[s.sp] === 1);
  const bars = whole
    ? whole.tokens.length
    : Math.round(
        split[0].tokens.reduce(
          ({ sum, held }, t) => {
            const l = TOKEN.exec(t)?.[2];
            const d = l ? LEN[l] : split[0].sp === "5" ? held : bar / perBar[split[0].sp];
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
    ends: p.ends !== false,
  };
}

/** Is this note held into the next one? Only syncopated voices tie, only over a barline. */
export function tieAfter(part: Part, bar: number): boolean[] {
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
