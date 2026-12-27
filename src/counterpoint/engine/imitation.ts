/** Imitation: one voice says what another has just said.
 *
 *  Lines are compared step by step in the scale, so an answer that starts on
 *  another degree still counts. Tied notes are heard as one. */

import { IV_NUMBER_HE, SpelledPitch, degreePitch, diaOf, midiOf } from "../../workbook/pitch";
import { Piece, tieAfter } from "./piece";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;

/** A note as it is heard: `i` is its number on the page, `t` its moment in quarters. */
export type Heard = { p: SpelledPitch; i: number; t: number; dur: number };

export function heard(piece: Piece, voice: number): Heard[] {
  const part = piece.parts[voice];
  const ties = tieAfter(part, piece.bar);
  const out: Heard[] = [];
  let t = 0;
  part.notes.forEach((p, i) => {
    if (p) {
      if (i && ties[i - 1] && out.length) out[out.length - 1].dur += part.durs[i];
      else out.push({ p, i, t, dur: part.durs[i] });
    }
    t += part.durs[i];
  });
  return out;
}

/** Where a voice, or a phrase inside it, begins. */
export type From = { voice: number; note?: number };

export type Echo = {
  lead: Heard[];
  answer: Heard[];
  /** quarters between the two entries */
  delay: number;
  /** scale steps from the first voice to the answer; -4 is a fifth below */
  by: number;
  /** how many notes of the answer repeat the first voice */
  count: number;
  /** every step keeps its exact size */
  strict: boolean;
  /** notes of the answer (counted from its entry) where {5} is answered by {1}, or {1} by {5} */
  tonal: number[];
};

const degreeOf = (piece: Piece, p: SpelledPitch) => [1, 2, 3, 4, 5, 6, 7].find((d) => degreePitch(piece.key, d, 4, "natural").letter === p.letter) ?? 0;

/** The interval the answer keeps: the one most of its first notes agree on. */
function shiftOf(lead: Heard[], answer: Heard[], over: number): number {
  const many = new Map<number, number>();
  for (let k = 0; k < Math.min(over, lead.length, answer.length); k++) {
    const d = diaOf(answer[k].p) - diaOf(lead[k].p);
    many.set(d, (many.get(d) ?? 0) + 1);
  }
  return [...many].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0;
}

const swaps = (piece: Piece, a: SpelledPitch, b: SpelledPitch) => {
  const [x, y] = [degreeOf(piece, a), degreeOf(piece, b)];
  return (x === 5 && y === 1) || (x === 1 && y === 5);
};

export function echoOf(piece: Piece, lead: From, answer: From): Echo {
  const cut = (f: From) => heard(piece, f.voice).filter((n) => n.i >= (f.note ?? 0));
  const [a, b] = [cut(lead), cut(answer)];
  const delay = b[0].t - a[0].t;
  const by = shiftOf(a, b, Math.max(3, a.filter((n) => n.t < b[0].t - 1e-6).length));
  const tonal: number[] = [];
  let count = 0;
  for (; count < Math.min(a.length, b.length); count++) {
    const [x, y] = [a[count], b[count]];
    if (!near(x.t - a[0].t, y.t - b[0].t)) break;
    const off = diaOf(y.p) - diaOf(x.p) - by;
    if (off) {
      if (Math.abs(off) === 1 && swaps(piece, x.p, y.p)) tonal.push(count);
      else break;
    }
    // the last note may be cut short or drawn out
    if (!near(x.dur, y.dur)) {
      count += 1;
      break;
    }
  }
  while (tonal.length && tonal[tonal.length - 1] >= count) tonal.pop();
  const gaps = new Set(Array.from({ length: count }, (_, k) => midiOf(b[k].p) - midiOf(a[k].p)));
  return { lead: a, answer: b, delay, by, count, strict: gaps.size === 1, tonal };
}

/** The voice that begins alone, and the one that comes in after it. */
export function entries(piece: Piece): [number, number] | null {
  const free = piece.parts.map((p, v) => ({ v, sp: p.sp, t: heard(piece, v)[0]?.t ?? -1 })).filter((x) => x.sp !== "cf");
  if (free.length < 2 || free.some((x) => x.t < 0)) return null;
  const [x, y] = [...free].sort((a, b) => a.t - b.t);
  return x.t < y.t ? [x.v, y.v] : null;
}

/** "קווינטה למטה" */
export const shiftHe = (by: number): string => {
  if (!by) return "אותו גובה";
  const n = Math.abs(by);
  return `${IV_NUMBER_HE[n > 7 ? n - 7 : n]}${n > 7 ? " ואוקטבה" : ""} ${by > 0 ? "למעלה" : "למטה"}`;
};

/** What a task may ask of the second voice. */
export type EchoAsk = {
  /** scale steps from the first voice; left out when any interval will do */
  by?: number;
  /** how many notes it has to repeat; at least those heard before it comes in */
  notes?: number;
};

export type Slip = { note: number; lead: number; message: string };

/** Where the answer leaves the first voice before it is allowed to. */
export function slipOf(piece: Piece, ask: EchoAsk): (Slip & { voices: [number, number] }) | null {
  const pair = entries(piece);
  if (!pair) return null;
  const [lead, answer] = pair;
  const e = echoOf(piece, { voice: lead }, { voice: answer });
  const need = ask.notes ?? e.lead.filter((n) => n.t < e.answer[0].t - 1e-6).length;
  const out = (k: number, message: string) => ({ voices: pair, note: e.answer[Math.min(k, e.answer.length - 1)].i, lead: e.lead[k].i, message });
  if (ask.by !== undefined && e.by !== ask.by && !(e.tonal.includes(0) && Math.abs(e.by - ask.by) === 1)) {
    const k = e.answer.findIndex((n, j) => e.lead[j] && diaOf(n.p) - diaOf(e.lead[j].p) !== ask.by);
    return out(Math.max(0, k), `הקול השני צריך לחזור על הראשון ${shiftHe(ask.by)}`);
  }
  if (e.count >= need) return null;
  const k = e.count;
  const [a, b] = [e.lead, e.answer];
  if (!b[k]) return out(k, "החיקוי נקטע לפני הזמן");
  if (!near(a[k].t - a[0].t, b[k].t - b[0].t) || (k + 1 < need && !near(a[k].dur, b[k].dur) && diaOf(b[k].p) - diaOf(a[k].p) === e.by)) return out(k, "המקצב כאן שונה מהקול הראשון");
  const say = (x: Heard, y: Heard) => {
    const d = diaOf(y.p) - diaOf(x.p);
    return !d ? "נשאר במקום" : `${d > 0 ? "עלה" : "ירד"} ${Math.abs(d) === 1 ? "בצעד" : `בקפיצת ${IV_NUMBER_HE[Math.abs(d)]}`}`;
  };
  return k ? out(k, `כאן הקול הראשון ${say(a[k - 1], a[k])}, והחיקוי ${say(b[k - 1], b[k])}`) : out(0, "הכניסה לא חוזרת על הקול הראשון");
}
