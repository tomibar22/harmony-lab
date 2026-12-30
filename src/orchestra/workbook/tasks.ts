/** The exercises of the orchestration book as data, and how their answers are found. No UI here.
 *  Questions and notebooks come from the tasks of the third book; what is here is for instruments. */

import type { QuizItem, TcItem } from "../../twentieth/workbook/tasks";
import { stopsOf } from "../engine/strings";
import { midiOf } from "../../workbook/pitch";
import { note, noteText } from "../../workbook/notes";
import { inst, reach } from "../engine/instruments";
import { OrchScore, shift, sounding, written } from "../engine/score";

/** Heard: which instrument, register, way of playing or spacing. The score stays hidden unless `shown`. */
export type HearItem = { kind: "hear"; prompt: string; score: OrchScore; options: string[]; answer: number; shown?: true; why: string };
/** Touch the notes that this instrument cannot play (or only a fine player can, with `edge`). */
export type ReachItem = { kind: "reach"; prompt: string; inst: string; notes: string; edge?: true; why: string };
/** Written and sounding: one is given, the other is chosen. */
export type TransposeItem = { kind: "transpose"; prompt: string; inst: string; given: string; /** what is asked for */ ask: "written" | "sounding"; options: string[]; why: string };
/** Give every instrument a note of a chord, so that it does what is asked. */
export type AssignWant =
  | { rule: "cover" } // every pitch class of the chord sounds
  | { rule: "range" } // every note inside what its instrument plays well
  | { rule: "way"; way: Way } // pairs of instruments placed this way
  | { rule: "top"; inst: string } // this instrument plays the highest note
  | { rule: "bottom"; inst: string }
  | { rule: "spacing" }; // no gap wider than an octave between the upper notes
export type Way = "juxta" | "inter" | "enclose" | "overlap";
export type AssignItem = { kind: "assign"; prompt: string; /** sounding pitches to choose from, low to high */ chord: string; insts: string[]; want: AssignWant[]; /** a solution, one pitch per instrument */ model: string[]; why: string };

export type OwnItem = HearItem | ReachItem | TransposeItem | AssignItem;
export type OrItem = TcItem | OwnItem;
export type OrWorkbook = { unit: number; title: string; lede: string; exercises: { id: string; title: string; instructions: string; items: OrItem[] }[] };

const OWN = new Set(["hear", "reach", "transpose", "assign"]);
export const isOwn = (x: OrItem): x is OwnItem => OWN.has(x.kind);

/* ---------------- range ---------------- */
export const reachAnswer = (it: ReachItem): number[] =>
  it.notes.split(/\s+/).map((t, k) => [k, reach(inst(it.inst), midiOf(note(t)))] as const).filter(([, r]) => r === "out" || (it.edge && r === "edge")).map(([k]) => k);

/* ---------------- transposition ---------------- */
/** The right answer, as a note. */
export function transposeAnswer(it: TransposeItem): string {
  const i = inst(it.inst);
  const p = note(it.given);
  return noteText(it.ask === "written" ? written(i, p) : sounding(i, p));
}
/** A transposition item with its options made for it: the answer, the wrong way round, and two near misses. */
export function transposeItem(id: string, given: string, ask: "written" | "sounding", prompt?: string, why = ""): TransposeItem {
  const i = inst(id);
  const p = note(given);
  const w = i.writes ?? [0, 0];
  const right = ask === "written" ? written(i, p) : sounding(i, p);
  const wrong = shift(p, ask === "written" ? [-w[0], -w[1]] : w);
  const near = [shift(right, [0, 1]), shift(right, [-1, -1]), shift(right, [1, 1]), p];
  const options = [right, wrong, ...near].map(noteText).filter((x, k, all) => all.findIndex((y) => midiOf(note(y)) === midiOf(note(x))) === k).slice(0, 4);
  // the order of the options must not give the answer away
  const seed = (midiOf(p) * 7 + id.length) % options.length;
  const shuffled = [...options.slice(seed), ...options.slice(0, seed)];
  return { kind: "transpose", prompt: prompt ?? (ask === "written" ? `ה*${i.he}* צריך להשמיע *${given}*. מה כתוב לו בתפקיד?` : `בתפקיד של ה*${i.he}* כתוב *${given}*. מה נשמע?`), inst: id, given, ask, options: shuffled, why };
}
export const transposeOk = (it: TransposeItem, picked: string) => midiOf(note(picked)) === midiOf(note(transposeAnswer(it)));

/* ---------------- placing a chord ---------------- */
/** How two pairs of instruments sit: one pair wholly above the other, crossed, one inside the other, or sharing a note. */
export function wayOf(a: [number, number], b: [number, number]): Way {
  const [a1, a2] = [Math.min(...a), Math.max(...a)];
  const [b1, b2] = [Math.min(...b), Math.max(...b)];
  if (a1 === b1 || a1 === b2 || a2 === b1 || a2 === b2) return "overlap";
  if (a2 < b1 || b2 < a1) return "juxta";
  if ((a1 < b1 && b2 < a2) || (b1 < a1 && a2 < b2)) return "enclose";
  return "inter";
}
export const WAY_HE: Record<Way, string> = { juxta: "זה מעל זה", inter: "שזור", enclose: "עטוף", overlap: "חופף" };

export type AssignRemark = { want: AssignWant; ok: boolean; says: string };
/** What a placing does and does not do. `picks` are sounding notes, one per instrument (null when not chosen). */
export function checkAssign(it: AssignItem, picks: (string | null)[]): AssignRemark[] {
  const midis = picks.map((p) => (p ? midiOf(note(p)) : null));
  return it.want.map((w): AssignRemark => {
    switch (w.rule) {
      case "cover": {
        const want = new Set(it.chord.split(/\s+/).map((t) => midiOf(note(t)) % 12));
        const have = new Set(midis.flatMap((m) => (m === null ? [] : [m % 12])));
        const missing = [...want].filter((x) => !have.has(x)).length;
        return { want: w, ok: !missing && midis.every((m) => m !== null), says: missing ? `חסר צליל של האקורד (${missing}).` : "כל צלילי האקורד נשמעים." };
      }
      case "range": {
        const bad = it.insts.filter((id, k) => midis[k] !== null && reach(inst(id), midis[k]!) !== "safe");
        return { want: w, ok: !bad.length, says: bad.length ? `מחוץ למנעד הנוח: ${bad.map((id) => inst(id).he).join(", ")}.` : "כל כלי במנעד שלו." };
      }
      case "top":
      case "bottom": {
        const k = it.insts.indexOf(w.inst);
        const others = midis.filter((m, j) => j !== k && m !== null) as number[];
        const me = midis[k];
        const ok = me !== null && (w.rule === "top" ? others.every((m) => m < me) : others.every((m) => m > me));
        return { want: w, ok, says: `ה${inst(w.inst).he} ${w.rule === "top" ? "למעלה" : "למטה"}: ${ok ? "כן" : "עוד לא"}.` };
      }
      case "spacing": {
        const sorted = (midis.filter((m) => m !== null) as number[]).sort((a, b) => b - a);
        const gaps = sorted.slice(0, -1).map((m, k) => m - sorted[k + 1]);
        const bad = gaps.slice(0, -1).some((g) => g > 12);
        return { want: w, ok: !bad, says: bad ? "רווח של יותר מאוקטבה בין שני קולות עליונים." : "הקולות העליונים קרובים מספיק." };
      }
      case "way": {
        // the instruments come in pairs, in the order given: [0,1] and [2,3]
        if (it.insts.length < 4 || midis.slice(0, 4).some((m) => m === null)) return { want: w, ok: false, says: "צריך לבחור צליל לכל כלי." };
        const got = wayOf([midis[0]!, midis[1]!], [midis[2]!, midis[3]!]);
        return { want: w, ok: got === w.way, says: got === w.way ? `${WAY_HE[w.way]}: כן.` : `כרגע הזוגות ${WAY_HE[got]}, ולא ${WAY_HE[w.way]}.` };
      }
    }
  });
}

/* ---------------- notes together on strings ---------------- */
const STOP_HE = ["נוח", "אפשרי, עם מתיחה", "אי אפשר"];
/** Can these notes sound together on this instrument? The answer comes from the hand, not from the data. */
export function stopsItem(id: string, notes: string, why?: string): QuizItem {
  const v = stopsOf(id, notes.split(/\s+/).map((t) => midiOf(note(t))));
  const shown = notes.split(/\s+/).map((t) => t.replace("#", "♯").replace(/^([A-G])b/, "$1♭")).join(" + ");
  return { kind: "quiz", prompt: `${inst(id).he}: *${shown}* יחד?`, options: STOP_HE, answer: v.ok === "easy" ? 0 : v.ok === "hard" ? 1 : 2, why: why ?? v.says };
}
