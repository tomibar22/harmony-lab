/** What is said of the motif's family, of a whole piece, and of one place in it. */

import { EN } from "../../lang";
import { nameHeOf, nameOf } from "../../workbook/pitch";
import { barOf } from "../counterpoint/score";
import { Climb, Lean, Piece, summit } from "./compose";
import { Extra, Kind, KIND_HE, Missing, octaveOf } from "./motif";
import { BLUES, Role } from "./plan";

export const saysOf = (k: Kind, chromatic: boolean): string =>
  ({
    O: "הרעיון כמו שכתבתם.",
    I: "כל עלייה הופכת לירידה, באותו גודל.",
    R: "הצליל האחרון בא ראשון.",
    RI: "גם הכיוונים וגם הסדר מתהפכים.",
    wide: chromatic ? "כל מרווח גדל בחצי טון." : "כל מרווח גדל בצעד אחד.",
    narrow: chromatic ? "כל קפיצה קטנה בחצי טון." : "כל קפיצה קטנה בצעד אחד.",
    aug: "כל צליל נמשך פי שניים.",
    dim: "כל צליל קצר פי שניים.",
    head: "רק הצלילים הראשונים.",
    tail: "רק הצלילים האחרונים.",
    orn: "צלילים קטנים ממלאים את הדרך.",
  })[k];
export const missingText = (k: Kind, m: Missing): string =>
  m.none === "short" ? "המוטיב קצר מדי לחיתוך." : m.none === "values" ? (k === "aug" ? "ייצא ארוך משתי תיבות." : "הצלילים כבר קצרים מאוד.") : "במוטיב הזה יוצאת צורה שכבר יש כאן.";

export const CLIMBS: { id: Climb; label: string; hint: string }[] = [
  { id: "steady", label: "הדרגתית", hint: "המנגינה מטפסת לאט ובלי הפסקה עד הצליל הגבוה." },
  { id: "waves", label: "בגלים", hint: "כל משפט מטפס קצת מעל הקודם, וביניהם המנגינה יורדת לנשום." },
  { id: "sudden", label: "פתאומית", hint: "המנגינה נשארת נמוכה הרבה זמן, ואז מזנקת לשיא." },
];

export const ROLE_HE: Record<Role, string> = { open: "פתיחה", answer: "מענה", grow: "פיתוח", fall: "ירידה", close: "סיום" };
const ROLE_SAYS: Record<Role, string> = {
  open: "בפתיחה המוטיב נשאר קרוב למקור, כדי שהאוזן תזכור אותו.",
  answer: "המענה מתחיל כמו הפתיחה וממשיך אחרת.",
  grow: "בפיתוח המוטיב מתקצר, מתרחב ומטפס.",
  fall: "אחרי השיא המתח יורד, ולכן הכיוונים מתהפכים.",
  close: "בסיום המוטיב חוזר, כדי לסגור את המעגל.",
};

const TITLES: Record<Lean, string> = { chain: "סקוונצות", mirror: "מראות", widen: "התרחבות", bits: "שברים", song: "קישוטים" };
/** The three lines of a blues have names of their own. */
const LINE_HE: Partial<Record<Role, string>> = { open: "שורה ראשונה", answer: "שורה שנייה", close: "שורה שלישית" };
const LINE_SAYS: Partial<Record<Role, string>> = {
  open: "השורה הראשונה אומרת את הרעיון.",
  answer: "השורה השנייה אומרת אותו שוב, מעל האקורד הרביעי.",
  close: "השורה השלישית עונה לשתי הראשונות.",
};
export const isBlues = (p: Piece) => p.ask.length === BLUES;
export const roleHe = (p: Piece, r: Role): string => (isBlues(p) ? LINE_HE[r] ?? ROLE_HE[r] : ROLE_HE[r]);
export const againHe = (p: Piece, r: Role): string => `להלחין שוב את ה${isBlues(p) ? (LINE_HE[r] ?? "").replace(" ", " ה") : ROLE_HE[r]}`;

/** Places where the same form comes at once from another step. */
export const links = (p: Piece): number[] =>
  p.cells.flatMap((c, i) => {
    const b = p.cells[i - 1];
    const d = b ? Math.abs(c.shift - b.shift) : 0;
    return b && b.shape.kind === c.shape.kind && b.len === c.len && d > 0 && d <= (octaveOf(p.ask.home) === 12 ? 4 : 2) ? [i] : [];
  });
/** What a piece really does, the most typical first; what it was asked to like comes first when it is really there. */
function leansOf(p: Piece): Lean[] {
  const count = (ks: (Kind | Extra)[]) => p.cells.filter((c) => ks.includes(c.shape.kind)).length;
  const all: [Lean, number][] = [["mirror", count(["I", "R", "RI"]) * 1.3], ["widen", count(["wide", "aug"]) * 1.6], ["bits", count(["head", "tail", "dim"])], ["song", count(["orn"]) * 1.1], ["chain", links(p).length * 0.9]];
  const own = all.find(([l]) => l === p.lean)!;
  const most = [...all].sort((a, b) => b[1] - a[1])[0];
  const first = own[1] >= 2 || (own[1] > 0 && own[1] * 2 >= most[1]) ? own : most;
  return [first, ...all.filter((x) => x !== first).sort((a, b) => b[1] - a[1])].filter((x) => x[1] > 0).map(([l]) => l);
}
/** Every piece is called after something it really does, and as far as possible no two alike. */
export function titlesOf(pieces: Piece[]): string[] {
  const used = new Map<string, number>();
  return pieces.map((p) => {
    const leans = leansOf(p);
    const title = TITLES[leans.find((l) => !used.has(TITLES[l])) ?? leans[0] ?? "chain"];
    const n = (used.get(title) ?? 0) + 1;
    used.set(title, n);
    return n > 1 ? `${title} ${n}` : title;
  });
}
export function barAt(p: Piece, t: number): number {
  return Math.floor(t / barOf(p.ask.meter)) + 1;
}
export function textOf(p: Piece): string {
  const top = summit(p);
  const counts = new Map<string, number>();
  p.cells.forEach((c) => { if (!["O", "peak", "hold", "home"].includes(c.shape.kind)) counts.set(KIND_HE[c.shape.kind], (counts.get(KIND_HE[c.shape.kind]) ?? 0) + 1); });
  const most = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k]) => (EN ? k.toLowerCase() : k));
  return `השיא על ${nameHeOf(top.p)}, בתיבה ${barAt(p, top.at)}.${most.length ? ` בעיקר ${most.join(" ו")}.` : ""}`;
}

const NUM = ["", "", "שני", "שלושה", "ארבעה", "חמישה", "שישה"];
/** How far a form starts from where the motif started. */
export function levelText(p: Piece, i: number): string {
  const { shift } = p.cells[i];
  const own = octaveOf(p.ask.home);
  if (!shift) return "מאותו צליל שבו נפתח המוטיב";
  const d = Math.abs(shift);
  const to = shift > 0 ? "למעלה" : "למטה";
  if (d % own === 0) return `${d === own ? "אוקטבה" : "שתי אוקטבות"} ${to}`;
  if (own === 12) return d === 1 ? `חצי טון ${to}` : d === 2 ? `טון ${to}` : `${d} חצאי טונים ${to}`;
  return d === 1 ? `צעד אחד ${to}` : d <= 6 ? `${NUM[d]} צעדים ${to}` : `${d} צעדים ${to}`;
}

export type Story = { name: string; where: string; lines: string[]; link: { book: string; id: string } };
export function storyOf(p: Piece, i: number): Story {
  const c = p.cells[i];
  const { kind } = c.shape;
  const bar = barAt(p, c.at);
  const f = p.phrases.find((x) => bar - 1 < x.from + x.bars)!;
  const chromatic = octaveOf(p.ask.home) === 12;
  const blues = isBlues(p);
  const chord = p.chords[bar - 1];
  const sixteen = { book: "twentieth", id: "16" };
  if (kind === "home") return { name: KIND_HE.home, where: `תיבה ${bar}`, lines: ["צליל הבית, ארוך ושקט. כאן הקטע נח."], link: blues ? { book: "jazz", id: "18" } : { book: "bartok", id: "06" } };
  if (kind === "hold") return { name: KIND_HE.hold, where: `תיבה ${bar}`, lines: ["נשימה: צליל אחד במקום המוטיב."], link: sixteen };
  if (kind === "peak") {
    const from = { O: "המוטיב", I: "ההיפוך", R: "המוטיב מהסוף", RI: "ההיפוך מהסוף" }[c.shape.from ?? "O"];
    const top = summit(p);
    return {
      name: KIND_HE.peak, where: `תיבה ${bar}`,
      lines: [
        `${from}, מהצליל הגבוה שלו והלאה${c.shape.slow ? ", איטי פי שניים" : ""}.`,
        blues ? (top.inPlace && top.alone ? "זה הצליל הגבוה ביותר בקטע. הוא פותח את השורה השלישית." : "השורה השלישית נפתחת כאן, אבל הצליל הגבוה ביותר כבר לא רק כאן.") : top.inPlace && top.alone ? `זה הצליל הגבוה ביותר בקטע. הוא מגיע אחרי ${p.climax} תיבות מתוך ${p.chords.length}, בחתך הזהב.` : "חתך הזהב נמצא כאן, אבל הצליל הגבוה ביותר כבר לא רק כאן.",
      ],
      link: blues ? { book: "jazz", id: "18" } : { book: "bartok", id: "05" },
    };
  }
  const moved = chord.frame && kind === "O" && c.shift % octaveOf(p.ask.home) === 0;
  const chain = !moved && links(p).includes(i);
  return {
    name: KIND_HE[kind], where: `תיבה ${bar} · ${chord.frame ? `מהסולם של ${nameOf(chord.frame.tonic)}` : levelText(p, i)}`,
    lines: [moved ? `אותו מוטיב, מהשורש של האקורד: הוא זז יחד עם ההרמוניה אל ${nameOf(chord.frame!.tonic)}.` : saysOf(kind, chromatic), ...(chain ? ["אותה צורה כמו קודם, מצליל אחר: סקוונצה."] : []), (blues ? LINE_SAYS[f.role] : null) ?? ROLE_SAYS[f.role]],
    link: blues ? { book: "jazz", id: "18" } : sixteen,
  };
}
