import type { ComponentType } from "react";
import { PARTS, UNITS } from "./units/registry";
import { CP_PARTS, CP_UNITS } from "./counterpoint/registry";
import { TC_PARTS, TC_UNITS } from "./twentieth/registry";
import { BB_PARTS, BB_UNITS } from "./bartok/registry";
import { JZ_PARTS, JZ_UNITS } from "./jazz/registry";
import { RH_PARTS, RH_UNITS } from "./rhythm/registry";
import { ST_PARTS, ST_UNITS } from "./structure/registry";
import { OR_PARTS, OR_UNITS } from "./orchestra/registry";

export type Unit = {
  id: string;
  num: number;
  part: number;
  title: string;
  blurb: string;
  ready: boolean;
  component?: ComponentType;
  workbook?: ComponentType;
};
export type BookId = "harmony" | "counterpoint" | "structure" | "twentieth" | "bartok" | "jazz" | "rhythm" | "orchestra";
export type Book = {
  id: BookId;
  href: string;
  /** what comes before the number of a unit in its address */
  unitHref: string;
  /** what comes before that number in the saved progress */
  store: string;
  title: string;
  /** how the book is called in a link */
  link: string;
  /** what is in it, in one line */
  line: string;
  parts: { num: number; title: string; desc: string }[];
  units: Unit[];
  source: string;
  edition: string;
  subject: string;
};

/** The books, each with its own units and addresses. The order is that of the shelf. */
export const BOOKS: Book[] = [
  {
    id: "harmony", href: "#/harmony", unitHref: "#/unit/", store: "",
    title: "הרמוניה והולכת קולות", link: "ספר ההרמוניה",
    line: "מסולמות ומשולשים ועד מודולציה וכרומטיקה, בארבעה קולות.",
    parts: PARTS, units: UNITS,
    source: "Harmony & Voice Leading", edition: " (מהד׳ 5)", subject: "בהרמוניה",
  },
  {
    id: "counterpoint", href: "#/counterpoint", unitHref: "#/counterpoint/", store: "cp",
    title: "קונטרפונקט", link: "ספר הקונטרפונקט",
    line: "חמשת הסוגים, בשניים ובשלושה קולות, ומשם אל כורל ואל חיקוי.",
    parts: CP_PARTS, units: CP_UNITS,
    source: "Counterpoint in Composition", edition: "", subject: "בקונטרפונקט",
  },
  {
    id: "structure", href: "#/structure", unitHref: "#/structure/", store: "st",
    title: "שמיעה מבנית", link: "ספר השמיעה המבנית",
    line: "לקלף יצירה שכבה אחרי שכבה, ולשמוע את השלד שמחזיק אותה.",
    parts: ST_PARTS, units: ST_UNITS,
    source: "Structural Hearing", edition: " (Felix Salzer)", subject: "של שמיעה מבנית",
  },
  {
    id: "twentieth", href: "#/twentieth", unitHref: "#/twentieth/", store: "tc",
    title: "הרמוניה של המאה העשרים", link: "ספר המאה העשרים",
    line: "קוורטות, קלאסטרים, פוליאקורדים, וכל מה שבא אחרי הטונליות.",
    parts: TC_PARTS, units: TC_UNITS,
    source: "Twentieth-Century Harmony", edition: "", subject: "בהרמוניה של המאה העשרים",
  },
  {
    id: "bartok", href: "#/bartok", unitHref: "#/bartok/", store: "bb",
    title: "השפה של ברטוק", link: "ספר ברטוק",
    line: "צירים, חתך הזהב ומרחקים שווים: איך עובדת המוזיקה שלו.",
    parts: BB_PARTS, units: BB_UNITS,
    source: "Béla Bartók: An Analysis of His Music", edition: " (Ernő Lendvai)", subject: "בשפה ההרמונית של ברטוק",
  },
  {
    id: "jazz", href: "#/jazz", unitHref: "#/jazz/", store: "jz",
    title: "ג׳אז בפסנתר", link: "ספר הג׳אז",
    line: "מ־ii–V–I בשלושה צלילים ועד לבד ליד הפסנתר.",
    parts: JZ_PARTS, units: JZ_UNITS,
    source: "The Jazz Piano Book", edition: " (Mark Levine) ובשיטה של בארי האריס", subject: "בהרמוניה של הג׳אז",
  },
  {
    id: "rhythm", href: "#/rhythm", unitHref: "#/rhythm/", store: "rh",
    title: "מקצב ומשקל", link: "ספר הקצב",
    line: "פעמה, קלאבה ופוליריתמיקה, בהקשה ובהקשבה.",
    parts: RH_PARTS, units: RH_UNITS,
    source: "A Rhythmic Vocabulary", edition: " (Dworsky, Sansby), וגם ב־Hearing Rhythm and Meter (Matthew Santa) וב־Polyrhythms (Peter Magadini)", subject: "של מקצב ומשקל",
  },
  {
    id: "orchestra", href: "#/orchestra", unitHref: "#/orchestra/", store: "or",
    title: "תזמור", link: "ספר התזמור",
    line: "כל כלי לבד, כל משפחה כמקהלה, ואז התזמורת כולה.",
    parts: OR_PARTS, units: OR_UNITS,
    source: "The Study of Orchestration", edition: " (Samuel Adler, מהד׳ 3)", subject: "בתזמור",
  },
];

export const SHELVES: { title: string; books: BookId[] }[] = [
  { title: "קלאסי", books: ["harmony", "counterpoint", "structure", "orchestra"] },
  { title: "המאה ה־20", books: ["twentieth", "bartok"] },
  { title: "ג׳אז וקצב", books: ["jazz", "rhythm"] },
];

export const bookOf = (id: BookId) => BOOKS.find((b) => b.id === id)!;
/** the name a unit goes by in saved progress: "07" in harmony, "jz07" in jazz */
export const keyOfUnit = (b: Book, u: Pick<Unit, "id">) => `${b.store}${u.id}`;
export const unitHref = (b: Book, u: Pick<Unit, "id">) => `${b.unitHref}${u.id}`;
/** "jz07" back to its book and unit */
export function unitOfKey(key: string): { book: Book; unit: Unit } | null {
  const m = key.match(/^([a-z]*)(\d+)$/);
  const book = m && BOOKS.find((b) => b.store === m[1]);
  const unit = book && book.units.find((u) => u.id === m[2]);
  return book && unit ? { book, unit } : null;
}
