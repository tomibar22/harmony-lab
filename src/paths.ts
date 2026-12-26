import { keyOfUnit, unitHref, unitOfKey } from "./books";
import { TOOLS } from "./tools/registry";

/** Ways through the books for people who come with something in mind. A stop is the key of a unit ("jz07") or "tool:solo". */
export type Path = { id: string; title: string; line: string; stops: string[] };

export const PATHS: Path[] = [
  {
    id: "first", title: "מתחילים", line: "מהסולם הראשון ועד מנגינה שהרמנתם לבד.",
    stops: ["01", "02", "rh01", "03", "04", "rh02", "06", "07", "08", "10", "11", "tool:harmonizer"],
  },
  {
    id: "jazz", title: "פסנתרני ג׳אז", line: "שתי ידיים, מהלכים, קו וליווי.",
    stops: ["jz01", "jz02", "jz04", "tool:solo", "jz05", "rh07", "jz06", "jz07", "jz11", "jz12", "jz16", "jz17", "jz18", "jz15", "jz20"],
  },
  {
    id: "composer", title: "מלחינים", line: "קו, מוטיב, צבע וצורה.",
    stops: ["cp01", "cp02", "18", "st02", "tool:motif", "tc08", "tc11", "bb05", "bb08", "rh11", "tc14", "cp19", "tool:counterpoint", "tc20"],
  },
];

export type Stop = { key: string; title: string; of: string; href: string };
export function stopOf(key: string): Stop {
  if (key.startsWith("tool:")) {
    const tool = TOOLS.find((t) => t.id === key.slice(5))!;
    return { key, title: tool.title, of: "כלי", href: `#/tool/${tool.id}` };
  }
  const { book, unit } = unitOfKey(key)!;
  return { key: keyOfUnit(book, unit), title: unit.title, of: `${book.title}, יחידה ${unit.num}`, href: unitHref(book, unit) };
}
