import { BOOKS, Book, Unit } from "./books";
import { PAGES, PageMeta } from "./pages/registry";
import { TOOLS, ToolMeta } from "./tools/registry";

/** Where an address leads. After "?" may come a section (s) or an exercise (x), and what a page needs. */
export type Place = { q: URLSearchParams } & (
  | { at: "home" }
  | { at: "book"; book: Book }
  | { at: "unit"; book: Book; unit: Unit; workbook: boolean }
  | { at: "tool"; tool: ToolMeta }
  | { at: "page"; page: PageMeta }
  | { at: "nowhere"; book?: Book }
);

export function placeOf(hash: string): Place {
  const [path, query = ""] = hash.replace(/^#?\/?/, "").split("?");
  const q = new URLSearchParams(query);
  const [head, id, tail, ...more] = path.replace(/\/+$/, "").split("/");
  if (!head) return { q, at: "home" };
  if (head === "tool") {
    const tool = TOOLS.find((t) => t.id === id && t.ready);
    return tool && !tail ? { q, at: "tool", tool } : { q, at: "nowhere" };
  }
  const page = PAGES.find((p) => p.id === head);
  if (page) return id ? { q, at: "nowhere" } : { q, at: "page", page };
  const book = BOOKS.find((b) => b.href === `#/${head}` || b.unitHref === `#/${head}/`);
  if (!book) return { q, at: "nowhere" };
  if (!id) return { q, at: "book", book };
  // compared as numbers, so that a typed "#/unit/8" finds "08"
  const unit = /^\d+$/.test(id) ? book.units.find((u) => Number(u.id) === Number(id) && u.ready) : undefined;
  const workbook = tail === "workbook";
  if (!unit || (tail && !workbook) || (workbook && !unit.workbook) || more.length) return { q, at: "nowhere", book };
  return { q, at: "unit", book, unit, workbook };
}

export const APP = "מעבדת הרמוניה";
/** Isolates keep a Latin chord name in its place inside a Hebrew title. */
export function titleOf(p: Place): string {
  switch (p.at) {
    case "home": return `${APP} · הרמוניה, קונטרפונקט, קצב וג׳אז בעברית`;
    case "book": return `${p.book.title} · ${APP}`;
    case "unit": return `${p.workbook ? "תרגול: " : ""}${p.unit.title} · ${p.book.title}`;
    case "tool": return `${p.tool.title} · ${APP}`;
    case "page": return `${p.page.title} · ${APP}`;
    case "nowhere": return `הדף לא נמצא · ${APP}`;
  }
}
