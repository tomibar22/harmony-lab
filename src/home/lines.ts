import type { Music } from "../twentieth/engine/music";

/** The lines that open the home page. The first voice is drawn, and all of them sound.
 *  Every one is taken from a lesson, where the source is given and checked. */
export type Line = Music & { by: string; from: string; href: string };

export const LINES: Line[] = [
  {
    by: "רוברט שומאן, סצנות ילדים, מס׳ 1", from: "שמיעה מבנית, יחידה 11", href: "#/structure/11",
    sig: 1, meter: [2, 4], bpm: 60, excerpt: true,
    s: "q B4 G5 | e. F#5 s E5 q D5 | q B4 G5 | e. F#5 s E5 q D5",
    b: "q G3 C#3 | D3 F#3 | G3 C#3 | D3 F#3",
  },
  {
    by: "כריסטיאן פצולד, מנואט בסול מז׳ור", from: "קונטרפונקט, יחידה 12", href: "#/counterpoint/12",
    sig: 1, meter: [3, 4], bpm: 112, excerpt: true,
    s: "q D5 e G4 A4 B4 C5 | q D5 G4 G4 | E5 e C5 D5 E5 F#5 | q G5 G4 G4",
    b: "h G3+B3+D4 q A3 | h. B3 | C4 | B3",
  },
  {
    by: "אריק סאטי, ז׳ימנופדי מס׳ 1", from: "המאה העשרים, יחידה 6", href: "#/twentieth/06",
    sig: 2, meter: [3, 4], bpm: 72, excerpt: true,
    s: "q - F#5 A5 | G5 F#5 C#5 | B4 C#5 D5 | h. A4",
    t: "q - h B3+D4+F#4 | q - h A3+C#4+F#4 | q - h B3+D4+F#4 | q - h A3+C#4+F#4",
    b: "h. G2 | D2 | G2 | D2",
  },
  {
    by: "לודוויג ואן בטהובן, האודה לשמחה", from: "שמיעה מבנית, יחידה 10", href: "#/structure/10",
    sig: 2, meter: [4, 4], bpm: 104, excerpt: true,
    s: "q F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | q. F#4 e E4 h E4",
    t: "h A3 A3 | A3 q A3 C#4 | h F#3 q A3 A3 | q. D4 e C#4 h C#4",
    b: "h D3 D3 | C#3 q D3 A2 | h B2 q C#3 D3 | h A2 A2",
  },
  {
    by: "אנטונין דבוז׳אק, הסימפוניה ״מהעולם החדש״", from: "המאה העשרים, יחידה 4", href: "#/twentieth/04",
    sig: -5, meter: [4, 4], bpm: 52, excerpt: true,
    s: "e. F4 s Ab4 q Ab4 e. F4 s Eb4 q Db4 | e. Eb4 s F4 e. Ab4 s F4 h Eb4",
  },
  {
    by: "Greensleeves, אנגליה, המאה ה־16", from: "המאה העשרים, יחידה 2", href: "#/twentieth/02",
    sig: 1, meter: [3, 4], bpm: 120, excerpt: true,
    s: "q A4 | h C5 q D5 | q. E5 e F#5 q E5 | h D5 q B4 | q. G4 e A4 q B4",
  },
  {
    by: "קלוד דביסי, הנערה בעלת שיער הפשתן", from: "המאה העשרים, יחידה 4", href: "#/twentieth/04",
    sig: -6, meter: [3, 4], bpm: 60, excerpt: true,
    s: "q. Db5 s Bb4 Gb4 e Eb4 s Gb4 Bb4 | q. Db5 s Bb4 Gb4 e Eb4 s Gb4 Bb4",
  },
];

/** The first bars of a line, for a narrow screen. An upbeat does not count. */
export function firstBars(m: Line, n: number): Line {
  const up = m.by.startsWith("Greensleeves") ? 1 : 0;
  const cut = (t?: string) => t && t.split("|").slice(0, n + up).join("|");
  return { ...m, s: cut(m.s)!, ...(m.t && { t: cut(m.t) }), ...(m.b && { b: cut(m.b) }) };
}
export const barsOf = (m: Line) => m.s!.split("|").length - (m.by.startsWith("Greensleeves") ? 1 : 0);
