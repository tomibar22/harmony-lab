/** What is said of a chord, of a note of the left hand, and of a chord that was played. */

import { SORTS, memberOf, readSymbol, rootPc, showSymbol, sortOf } from "../../twentieth/engine/symbols";
import { SpelledPitch, midiOf, nameHeOf, nameOf } from "../../workbook/pitch";
import { Home, mod12 } from "./chart";
import { Cell, Hands, Place, Voiced, fieldOf } from "./hands";

/** Text that keeps its own direction inside Hebrew. */
export const ltr = (t: string) => `\u2066${t}\u2069`;
const list = (ps: Pick<SpelledPitch, "letter" | "alter">[]) => ltr(ps.map((p) => nameOf(p)).join(" "));

export const FORM_HE = (v: Voiced): string => `המצב שבו ${ltr(v.names[0])} למטה`;
/** Who stayed and who moved, from one hand to the next. */
export function tellMove(a: Voiced, b: Voiced): string {
  const [x, y] = [a.ps.map(midiOf), b.ps.map(midiOf)];
  const stay = b.ps.filter((p) => x.includes(midiOf(p)));
  if (stay.length === b.ps.length && x.length === y.length) return "היד לא זזה בכלל. רק השורש התחלף.";
  if (x.length !== y.length) return stay.length ? `${list(stay)} ${stay.length > 1 ? "נשארים" : "נשאר"} במקום.` : "כל היד זזה.";
  const moves = b.ps.map((p, k) => ({ from: a.ps[k], to: p, d: Math.abs(y[k] - x[k]) })).filter((m) => m.d);
  const far = Math.max(...moves.map((m) => m.d));
  const say = moves.map((m) => ltr(`${nameOf(m.from)}→${nameOf(m.to)}`)).join(", ");
  if (far <= 2) return `${stay.length ? `${list(stay)} ${stay.length > 1 ? "נשארים" : "נשאר"}, ו` : ""}${moves.length === 1 ? "רק אצבע אחת זזה" : "השאר זזים בצעד"}: ${say}.`;
  return far <= 5 ? `תזוזה קטנה של כל היד: ${say}.` : "כאן היד מחליפה מצב, ולכן היא קופצת.";
}
export type Story = { title: string; kind: string; hold: string; move: string | null; scale: string; notes: string; rootless: boolean };
export function storyOf(h: Hands, i: number, home: Home): Story {
  const { s, sym } = h.places[i];
  const v = h.voiced[i];
  const rootless = !v.ps.some((p) => mod12(midiOf(p)) === rootPc(s));
  const field = fieldOf(h.places[i], home);
  const pairs = v.ps.map((p, k) => `${nameOf(p)}=${v.names[k]}`).join("  ");
  return {
    title: showSymbol(sym),
    kind: SORTS[s.sort].he,
    hold: `בבס ${nameHeOf(s.bass ?? s.root)}${s.bass ? `, ולא השורש ${nameHeOf(s.root)}` : ""}. מעליו ${ltr(pairs)}, ${rootless ? "בלי השורש" : "עם השורש"}. זה ${FORM_HE(v)}.`,
    move: i ? (h.places[i - 1].sym === sym ? "אותו אקורד ממשיך, והיד עברה למצב השני שלו." : tellMove(h.voiced[i - 1], v)) : null,
    scale: field.he,
    notes: ltr(field.tones.map((p) => nameOf(p)).join(" ")),
    rootless,
  };
}
/** One note of the bass, and why it is there. */
export function tellCell(h: Hands, k: number): string | null {
  const c: Cell = h.cells[k];
  if (!c.ps.length) return null;
  const { s, sym } = h.places[c.place];
  const p = c.ps[0];
  const next = h.cells.slice(k + 1).find((x) => x.ps.length && x.what !== "again");
  const to = next && next.ps[0];
  const name = nameHeOf(p);
  const step = to ? Math.abs(midiOf(to) - midiOf(p)) : 0;
  switch (c.what) {
    case "root": return s.bass ? `${name} הוא הבס שכתוב אחרי הלוכסן.` : `${name} הוא השורש.`;
    case "fifth": return `${name} הוא ${ltr(memberOf(s, midiOf(p)))} של ${ltr(showSymbol(sym))}, והוא מחליף את השורש בפעמה השלישית.`;
    case "low": return `${name} הוא ${ltr(memberOf(s, midiOf(p)))} של ${ltr(showSymbol(sym))}${to && step && step <= 2 ? `, והוא כבר בדרך אל ${nameHeOf(h.low[c.place + 1] ?? p)}` : ""}.`;
    case "approach": return to ? `${name} הוא צליל גישה: חצי טון ליד ${nameHeOf(to)}.` : `${name} הוא צליל גישה.`;
    case "again": return `${name} נוגן שוב, קצר ושקט. זו הדחיפה אל התיבה הבאה.`;
    case "tone": return `${name} הוא ${ltr(memberOf(s, midiOf(p)))} של ${ltr(showSymbol(sym))}.`;
    case "scale": return `${name} הוא צליל עובר מהסולם${to && step && step <= 2 ? `, בצעד אל ${nameHeOf(to)}` : ""}.`;
    case "harp": return `${name} הוא ${ltr(memberOf(s, midiOf(p)))} של ${ltr(showSymbol(sym))}. הדוושה מחברת אותו לשאר.`;
    default: return null;
  }
}

/* ---------------- what was played ---------------- */

export type Heard = { ok: boolean; say: string; ps?: SpelledPitch[] };
/** Listens to the root and to the notes above it. Either form is right, and so is any other order that a hand can hold. */
export function judge(place: Place, wanted: Voiced, midis: number[], before: number[] | null): Heard {
  const pcs = new Set(wanted.ps.map((p) => mod12(midiOf(p))));
  const root = rootPc(place.s);
  const ms = [...new Set(midis)].sort((a, b) => a - b);
  const got = new Set(ms.map(mod12));
  const nameOfPc = (pc: number) => nameHeOf(wanted.ps.find((p) => mod12(midiOf(p)) === pc)!);
  const roleOfPc = (pc: number) => ltr(memberOf(place.s, pc + 60));
  const strange = [...got].filter((x) => !pcs.has(x) && x !== root);
  const missing = [...pcs].filter((x) => !got.has(x));
  const { must, may } = sortOf(place.s);
  if (strange.length) {
    const colour = strange.every((x) => may.includes(mod12(x - root)) || must.includes(mod12(x - root)));
    if (!colour) return { ok: false, say: `יש כאן צליל שלא שייך ל־${ltr(showSymbol(place.sym))}.` };
    if (missing.some((x) => must.includes(mod12(x - root)))) return { ok: false, say: `חסר ${nameOfPc(missing.find((x) => must.includes(mod12(x - root)))!)}, והוא מה שמסביר איזה אקורד זה.` };
    // another colour of the same chord is a choice, not a slip
    return { ok: true, say: "גם זה נכון, בצבע אחר." };
  }
  if (missing.length) return { ok: false, say: missing.length === 1 ? `כמעט. חסר ${nameOfPc(missing[0])}, ה־${roleOfPc(missing[0])}.` : `חסרים עוד ${missing.length} צלילים.` };
  const ps = ms.map((m) => { const p = wanted.ps.find((x) => mod12(midiOf(x)) === mod12(m)) ?? place.s.root; return { ...p, octave: p.octave + Math.round((m - midiOf(p)) / 12) }; });
  if (ms[ms.length - 1] - ms[0] > 14) return { ok: false, say: "אלה הצלילים, אבל הם רחוקים מדי ליד אחת. קרבו אותם." };
  const low = memberOf(place.s, ms[0]);
  const usual = wanted.names[0] === low || ["3", "7", "4", "6"].includes(low);
  let say = usual ? "נכון." : `נכון. ברוב המקרים נוח יותר להתחיל מ־3 או מ־7, ולא מ־${ltr(low)}.`;
  if (before) {
    const walk = (to: number[]) => to.reduce((a, m, k) => a + Math.abs(m - (before[k] ?? before[before.length - 1])), 0);
    const near = [-12, 0, 12].map((o) => walk(wanted.ps.map((p) => midiOf(p) + o)));
    if (walk(ms) > Math.min(...near) + 7) say = "נכון, אבל היד קפצה. המצב השני היה קרוב יותר.";
    else if (usual && before.length === ms.length && ms.filter((m) => before.includes(m)).length >= 2) say = "נכון, והיד כמעט לא זזה.";
  }
  return { ok: true, say, ps };
}
export const symOf = (sym: string) => readSymbol(sym);
