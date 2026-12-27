import { SECTIONS, WORDS } from "virtual:words";
import { EN } from "./lang";
import { BOOKS, keyOfUnit, unitHref, unitOfKey } from "./books";
import { TOOLS } from "./tools/registry";

/** One form for looking: without vowel points, without the marks between letters, small Latin letters. */
export const plain = (s: string) =>
  s.normalize("NFKD").replace(/[\u0591-\u05C7\u0300-\u036f\u200e\u200f\u2066-\u2069]/g, "").replace(/[׳״'"’`]/g, "").replace(/[־–—\-/·:,.()]/g, " ").replace(/♭/g, "b").replace(/♯/g, "#").toLowerCase().replace(/\s+/g, " ").trim();

export type Place = { key: string; href: string; of: string };
export type Word = { he: string; en: string; def: string; at: Place[] };
const placeOf = (key: string, sec: string | null): Place => {
  const { book, unit } = unitOfKey(key)!;
  return { key, href: unitHref(book, unit) + (sec ? `?s=${sec}` : ""), of: `${book.title}, יחידה ${unit.num}` };
};

/** one word in its several spellings */
const sameEn = (en: string) => plain(en.replace(/\(.*\)/, "").split(/[,/]/)[0].trim() || en).replace(/neighbou?r(ing)?( tone)?/, "neighbor tone").replace(/cent(re|er)/, "center").replace(/met(re|er)/, "meter").replace(/s$/, "") + (/^\d/.test(en) ? en : "");
/** "הסולם הפנטטוני" stands under ס */
export const letterForm = (he: string) => plain(he).replace(/^ה(\S+ ה)/, "$1");
/** The glossary: a word that several books explain stands once, and leads to all of them. */
export const GLOSSARY: Word[] = (() => {
  const by = new Map<string, Word>();
  for (const w of WORDS) {
    if (w.en === "listen") continue; // a word of one lesson, no term
    const id = sameEn(w.en);
    const at = placeOf(w.key, w.sec);
    const old = by.get(id);
    if (!old) by.set(id, { he: w.he, en: w.en, def: w.def, at: [at] });
    else if (!old.at.some((p) => p.key === w.key)) old.at.push(at);
  }
  return [...by.values()].sort((a, b) => letterForm(a.he).localeCompare(letterForm(b.he), EN ? "en" : "he"));
})();

export type Hit = { title: string; of: string; href: string };
export type Found = { words: Word[]; units: Hit[]; sections: Hit[]; tools: Hit[] };

const UNITS = BOOKS.flatMap((b) => b.units.filter((u) => u.ready).map((u) => ({ title: u.title, of: `${b.title}, יחידה ${u.num}`, href: unitHref(b, u), key: keyOfUnit(b, u), text: plain(u.title), more: plain(`${u.blurb} ${b.title}`) })));
const HEADS = SECTIONS.map((s) => ({ ...placeOf(s.key, s.id), title: s.title, text: plain(s.title), more: "" }));
const BENCH = TOOLS.filter((t) => t.ready).map((t) => ({ title: t.title, of: "כלי", href: `#/tool/${t.id}`, text: plain(t.title), more: plain(`${t.line} ${t.blurb}`) }));

/** how well a text answers: 0 is not at all. Every word must be in it; Hebrew letters that stick to the front of a word are let through. */
export function fit(asked: string[], text: string, more = ""): number {
  let sum = 0;
  for (const a of asked) {
    const at = (s: string) => (s === a ? 6 : s.startsWith(a) ? 4 : new RegExp(`(^| )[והבלמשכ]{0,2}${a.replace(/[.*+?^${}()|[\]\\#]/g, "\\$&")}`).test(s) ? 3 : a.length > 2 && s.includes(a) ? 1 : 0);
    const k = Math.max(at(text), at(more) ? 0.5 : 0);
    if (!k) return 0;
    sum += k;
  }
  return sum;
}
export function search(q: string): Found | null {
  const asked = plain(q).split(" ").filter(Boolean);
  if (!asked.length) return null;
  const best = <T extends { text: string; more: string }>(xs: T[], n: number) =>
    xs.map((x) => ({ x, k: fit(asked, x.text, x.more) })).filter(({ k }) => k > 0).sort((a, b) => b.k - a.k).slice(0, n).map(({ x }) => x);
  return {
    words: best(GLOSSARY.map((w) => ({ w, text: `${plain(w.he)} ${plain(w.en)}`, more: plain(w.def) })), 12).map(({ w }) => w),
    units: best(UNITS, 8),
    sections: best(HEADS, 10),
    tools: best(BENCH, 4),
  };
}
