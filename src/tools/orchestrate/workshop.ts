/** The orchestration workshop without its face: pieces, ensembles, recipes from the book, and what is checked.
 *  No UI here. */

import { Art, inst, reach } from "../../orchestra/engine/instruments";
import { Piece, Recipe, Take, VoiceId, arrange } from "../../orchestra/engine/arrange";
import { midiOf } from "../../workbook/pitch";
import { dynIndex, loudness, standsOut } from "../../orchestra/engine/balance";
import { OrchScore, hitsOf, readScore } from "../../orchestra/engine/score";
import { GRACE, GRACE_HE, ODE, ODE_HE } from "../../orchestra/tunes";

export const VOICES: VoiceId[] = ["s", "a", "t", "b"];
export const VOICE_HE: Record<VoiceId, string> = { s: "מנגינה", a: "קול שני", t: "קול שלישי", b: "בס" };

export type Source = { id: string; he: string; credit: string; piece: Piece };
export const SOURCES: Source[] = [
  { id: "ode", he: "ההימנון לשמחה", credit: ODE_HE, piece: ODE },
  { id: "grace", he: "Amazing Grace", credit: GRACE_HE, piece: GRACE },
];

export type Ensemble = { id: string; he: string; insts: string[] };
const STRINGS = ["vn", "va", "vc", "cb"];
export const ENSEMBLES: Ensemble[] = [
  { id: "strings", he: "כלי קשת", insts: STRINGS },
  { id: "winds", he: "חמישיית כלי נשיפה", insts: ["fl", "ob", "cl", "hn", "bn"] },
  { id: "brass", he: "חמישיית כלי מתכת", insts: ["tpt", "hn", "tbn", "tba"] },
  { id: "chamber", he: "תזמורת קאמרית", insts: ["fl", "ob", "cl", "bn", "hn", "tpt", "timp", ...STRINGS] },
  { id: "full", he: "תזמורת מלאה", insts: ["picc", "fl", "ob", "eh", "cl", "bcl", "bn", "cbn", "hn", "tpt", "tbn", "tba", "timp", "hp", "glk", ...STRINGS] },
];

/** A recipe from the book, for whatever an ensemble has: each line is tried in order, and what is missing is left out. */
export type Plan = { id: string; he: string; says: string; voices: Partial<Record<VoiceId, Take[]>>; dyn?: string };
const t = (id: string, oct = 0, art?: Art, dyn?: string): Take => ({ inst: id, ...(oct && { oct }), ...(art && { art }), ...(dyn && { dyn }) });

export const PLANS: Plan[] = [
  { id: "choir", he: "כל קול לכלי אחד", says: "ארבעה קולות, ארבעה כלים. הכי פשוט, והכי שקוף.",
    voices: { s: [t("vn"), t("fl"), t("tpt")], a: [t("vn"), t("ob"), t("hn")], t: [t("va"), t("cl"), t("tbn")], b: [t("vc"), t("bn"), t("tba")] } },
  { id: "octaves", he: "טוטי באוקטבות", says: "כולם מנגנים את המנגינה, כל אחד באוקטבה שנוחה לו. הדבר הכי חזק שתזמורת יכולה לעשות, בלי אף אקורד.",
    voices: { s: [t("picc", 1), t("fl"), t("ob"), t("cl"), t("tpt"), t("vn"), t("vn", -1), t("hn", -1), t("va", -1), t("bn", -1), t("tbn", -2), t("vc", -2), t("bcl", -2), t("tba", -3), t("cbn", -3), t("cb", -2)] }, dyn: "f" },
  { id: "melody", he: "מנגינה וליווי", says: "המנגינה באוקטבה בחליל ובכינור, ההרמוניה בכלי נשיפה מוחזקים, והבס בפיציקטו.",
    voices: { s: [t("vn"), t("fl", 1)], a: [t("cl"), t("hn"), t("va")], t: [t("bn"), t("hn"), t("va")], b: [t("vc", 0, "pizz"), t("cb", -1, "pizz"), t("tba")] } },
  { id: "strings-pad", he: "ריפוד של כלי קשת", says: "כלי הקשת מחזיקים את ההרמוניה בשקט, וכלי נשיפה אחד שר מעליהם.",
    voices: { s: [t("ob"), t("cl"), t("fl"), t("tpt")], a: [t("vn", 0, "sord", "p")], t: [t("va", 0, "sord", "p")], b: [t("vc", 0, "sord", "p"), t("cb", -1, "sord", "p")] } },
  { id: "brass-choir", he: "כורל של כלי מתכת", says: "ארבעה קולות בכלי מתכת, והבס מוכפל. חגיגי וחזק.",
    voices: { s: [t("tpt")], a: [t("hn")], t: [t("tbn")], b: [t("tba"), t("cb", -1)] }, dyn: "f" },
  { id: "tutti", he: "טוטי מלא", says: "כל משפחה מכפילה את האחרות, והמנגינה והבס מוכפלים באוקטבות.",
    voices: { s: [t("picc", 1), t("fl"), t("ob"), t("tpt"), t("vn"), t("vn", -1)], a: [t("cl"), t("hn"), t("va")], t: [t("bn"), t("tbn"), t("hn"), t("va")], b: [t("bn"), t("tba"), t("vc"), t("cb", -1), t("cbn", -1)] }, dyn: "f" },
];

/** A plan for an ensemble: the takes whose instrument is there, each instrument used once per line. */
export function planFor(plan: Plan, ens: Ensemble): Recipe {
  const out: Recipe = {};
  const used = new Map<string, number>();
  const count = (id: string) => ens.insts.filter((x) => x === id).length + (["vn"].includes(id) && ens.insts.includes("vn") ? 1 : 0);
  for (const v of VOICES) {
    for (const take of plan.voices[v] ?? []) {
      if (!ens.insts.includes(take.inst)) continue;
      const n = used.get(take.inst) ?? 0;
      // a section of strings may be divided between two lines; a wind player plays one, unless there are several
      const room = inst(take.inst).family === "strings" ? (take.inst === "vn" ? 2 : 2) : take.inst === "hn" ? 4 : take.inst === "tbn" ? 3 : 2;
      if (n >= Math.max(room, count(take.inst))) continue;
      used.set(take.inst, n + 1);
      (out[v] ??= []).push({ ...take, ...(plan.dyn && !take.dyn && { dyn: plan.dyn }) });
    }
  }
  return out;
}

/** The score of a recipe, with one dynamic for every take that has none. */
export function scoreOf(src: Source, recipe: Recipe, dyn: string): OrchScore {
  const r: Recipe = {};
  for (const v of VOICES) r[v] = (recipe[v] ?? []).map((x) => ({ ...x, dyn: x.dyn ?? dyn }));
  return arrange(src.piece, r);
}

export type Remark = { level: "bad" | "warn" | "ok"; says: string; /** what it is about, for whoever reads the remarks */ about?: "range" | "melody" };

/** What a listener and a player would say about the result. */
export function remarks(src: Source, recipe: Recipe, dyn: string): Remark[] {
  const out: Remark[] = [];
  const score = scoreOf(src, recipe, dyn);
  const parts = readScore(score);
  if (!parts.length) return [{ level: "warn", says: "עוד אין אף כלי. בחרו מתכון, או הוסיפו כלים לכל קול." }];
  // range
  for (const p of parts) {
    const ms = p.notes.flatMap((n) => (n.p ? n.p.map(midiOf) : []));
    const out_ = ms.filter((m) => reach(p.i, m) === "out").length;
    const edge = ms.filter((m) => reach(p.i, m) === "edge").length;
    const name = p.name ?? p.i.he;
    if (out_) out.push({ level: "bad", about: "range", says: `${name}: ${out_} צלילים מחוץ למנעד. נסו אוקטבה אחרת.` });
    else if (edge) out.push({ level: "warn", about: "range", says: `${name}: ${edge} צלילים בקצה, רק לנגן מעולה.` });
  }
  // the voices that have nobody
  for (const v of VOICES) if (src.piece[v] && !(recipe[v] ?? []).length && v !== "s") out.push({ level: "warn", says: `${VOICE_HE[v]}: אין כלי, וההרמוניה חסרה.` });
  if (!(recipe.s ?? []).length) out.push({ level: "bad", says: "אין מי שינגן את המנגינה." });
  // balance: is the melody heard, moment by moment?
  const hits = hitsOf(score);
  const isMelody = (pi: number) => score.parts[pi].from === "s";
  const times = [...new Set(hits.map((h) => h.time))];
  const scores = times.map((tm) => {
    const now = hits.filter((h) => h.time <= tm + 1e-6 && h.time + h.dur > tm + 1e-6);
    const mel = now.filter((h) => isMelody(h.part)).flatMap((h) => h.midi.map((m) => ({ inst: h.inst, midi: m, dyn: h.dyn, solo: h.solo })));
    const rest = now.filter((h) => !isMelody(h.part)).flatMap((h) => h.midi.map((m) => ({ inst: h.inst, midi: m, dyn: h.dyn, solo: h.solo })));
    return mel.length ? standsOut(mel, rest) : 0;
  });
  const heard = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  if ((recipe.s ?? []).length) {
    if (heard < -2) out.push({ level: "bad", about: "melody", says: "המנגינה נבלעת: מה שסביבה חזק ממנה באותו אזור. הוסיפו לה כלי, העבירו אותה לאזור אחר, או הנמיכו את הליווי." });
    else if (heard < 3) out.push({ level: "warn", about: "melody", says: "המנגינה נשמעת, אבל בקושי. כלי שונה בצבע או אוקטבה נוספת יעזרו." });
    else out.push({ level: "ok", about: "melody", says: "המנגינה נשמעת היטב מעל כל השאר." });
  }
  // a weak register under something loud
  for (const p of parts) {
    const quiet = p.notes.filter((n) => n.p && n.p.some((q) => loudness(p.i, midiOf(q), n.dyn) < -12)).length;
    if (quiet > p.notes.length / 2 && parts.some((o) => o.i.family === "brass" && o !== p) && dynIndex(dyn) >= 5)
      out.push({ level: "warn", says: `${p.name ?? p.i.he} באזור חלש, ליד כלי מתכת בפורטה. הוא כמעט לא יישמע.` });
  }
  return out;
}

/** How well the melody is heard, from -10 (lost) to 10 (clear), for the meter. */
export function melodyMeter(src: Source, recipe: Recipe, dyn: string): number | null {
  const r = remarks(src, recipe, dyn).find((x) => x.about === "melody");
  return r ? (r.level === "ok" ? 8 : r.level === "warn" ? 2 : -6) : null;
}

/** Tasks with a goal that the workshop checks. */
export type Challenge = { id: string; he: string; source: string; ensemble: string; check: (r: Recipe, dyn: string, src: Source) => string | null };
const bad = (src: Source, r: Recipe, dyn: string) => remarks(src, r, dyn).filter((x) => x.level === "bad");
export const CHALLENGES: Challenge[] = [
  { id: "loud-no-brass", he: "שהמנגינה תישמע היטב בטוטי בפורטה, בלי אף כלי מתכת במנגינה.", source: "ode", ensemble: "full",
    check: (r, dyn, src) => (dynIndex(dyn) < 5 ? "הדינמיקה צריכה להיות פורטה לפחות." : (r.s ?? []).some((x) => inst(x.inst).family === "brass") ? "יש כלי מתכת במנגינה." : VOICES.filter((v) => (r[v] ?? []).length).length < 4 ? "צריך את כל ארבעת הקולות." : remarks(src, r, dyn).some((x) => x.level === "ok" && x.about === "melody") ? null : "המנגינה עוד לא נשמעת היטב.") },
  { id: "winds-only", he: "חמישיית כלי נשיפה: כל קול בכלי אחר, ואף צליל מחוץ למנעד הבטוח.", source: "grace", ensemble: "winds",
    check: (r, dyn, src) => (VOICES.some((v) => (r[v] ?? []).length !== 1) ? "כל קול צריך כלי אחד בדיוק." : remarks(src, r, dyn).some((x) => x.about === "range") ? "יש צלילים מחוץ למנעד, או בקצה שלו." : null) },
  { id: "soft-strings", he: "פיאנו, כלי קשת בסורדינה מלווים, ואבוב שר את המנגינה.", source: "ode", ensemble: "chamber",
    check: (r, dyn, src) => (dynIndex(dyn) > 3 ? "הדינמיקה צריכה להיות פיאנו או מצו־פיאנו." : !(r.s ?? []).some((x) => x.inst === "ob") ? "האבוב לא במנגינה." : (["a", "t", "b"] as VoiceId[]).some((v) => !(r[v] ?? []).some((x) => inst(x.inst).family === "strings" && x.art === "sord")) ? "כל קולות הליווי צריכים כלי קשת עם סורדינה." : bad(src, r, dyn).length ? bad(src, r, dyn)[0].says : null) },
  { id: "brass-safe", he: "כורל של כלי מתכת ל״Amazing Grace״, בלי אף צליל בקצה המנעד.", source: "grace", ensemble: "brass",
    check: (r, dyn, src) => (!VOICES.every((v) => (r[v] ?? []).length && (r[v] ?? []).every((x) => inst(x.inst).family === "brass")) ? "כל קול צריך כלי מתכת, ורק כלי מתכת." : remarks(src, r, dyn).some((x) => x.about === "range") ? "יש צלילים בקצה המנעד או מחוצה לו. נסו אוקטבה אחרת." : null) },
];
