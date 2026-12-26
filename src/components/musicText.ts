/** Finding the music inside Hebrew text.
 *
 *  Hebrew runs right to left, but chord symbols, figures and chains of them
 *  ("♭II6", "V7/IV", "7–6", "I–V(6/4)–V7–I") are read from left to right. Left
 *  alone, the browser turns them round: "7–6" becomes "6–7". Everything that
 *  shows text looks here for the runs that must be kept in one piece. */

const SIGN = "[♭♯♮]";
const ROMAN = "(?:It|Ger|Fr|CT|[IVX]+|[ivx]+)";
const CHORD = `${SIGN}?${ROMAN}[°ø⁺]?(?:\\d\\/?\\d|\\d)?(?:[♭♯]\\d?)?`;
/** a chord symbol: "Dm7", "B♭7♭9", "G7sus", "D♭/C". A letter alone is only a letter. */
const TAIL = `(?:m\\(maj7\\)|m(?!a)\\d{0,2}|maj\\d{1,2}|°7?|6\\/9|\\d{1,2})`;
const ALTERED = `(?:alt|sus|[♭♯]\\d{1,2})`;
const OVER = "\\/[A-G][♭♯]?";
const SYMBOL = `[A-G][♭♯]?(?:${TAIL}${ALTERED}*(?:${OVER})?|${ALTERED}+(?:${OVER})?|${OVER})`;
const FIGURE = "\\d(?:\\/\\d)?";
const LABEL = `(?:${SYMBOL}|${CHORD}(?:\\/${CHORD})?(?:\\(${FIGURE}(?:–${FIGURE})*\\))?|A6|°\\d(?:\\/?\\d)?)`;
const NUMBER = `(?:${SIGN}?\\d{1,2}(?:\\/\\d{1,2})?)`;
const LINK = `(?:${LABEL}|${NUMBER}|[TSD])`;

/** a chain of labels, figures or degrees; a single label; a figure; the tail
 *  of a chord symbol by itself ("13♯11"); an altered degree
 *  (but not the sign of a note's own name, as in רה♭7) */
const RUN = new RegExp(
  `(?<![A-Za-z\\d/])(?:${LINK}(?:[–—-]${LINK})+|${LABEL}|\\d{1,2}\\/\\d{1,2}|\\d{1,2}(?:[♭♯]\\d{1,2})+|(?<![\u05d0-\u05ea])${SIGN}\\d{1,2})(?![A-Za-z\\d])`,
  "g"
);

/** Split text into plain pieces (even places) and musical runs (odd places). */
export function splitMusic(text: string): string[] {
  const out: string[] = [];
  let last = 0;
  for (const m of text.matchAll(RUN)) {
    out.push(text.slice(last, m.index), m[0]);
    last = m.index! + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

export type MusicPiece = { text: string } | { figures: string[] };

const PIECE = new RegExp(`(${SIGN}?${ROMAN}[°ø⁺]?|°)(\\d)\\/?(\\d)|(?<![\\d/])(\\d{1,2})\\/(\\d{1,2})(?![\\d/])`, "g");

/** The parts of one run: letters as they are, double figures to be stacked. */
export function piecesOf(run: string): MusicPiece[] {
  const out: MusicPiece[] = [];
  let last = 0;
  for (const m of run.matchAll(PIECE)) {
    const plain = run.slice(last, m.index) + (m[1] ?? "");
    if (plain) out.push({ text: plain });
    out.push({ figures: m[1] ? [m[2], m[3]] : [m[4], m[5]] });
    last = m.index! + m[0].length;
  }
  if (last < run.length) out.push({ text: run.slice(last) });
  return out;
}

/** The same for places with no markup, such as text inside an SVG: every run is
 *  wrapped in Unicode's own left-to-right isolate. */
export const isolateMusic = (text: string) =>
  splitMusic(text)
    .map((t, i) => (i % 2 ? `\u2066${t}\u2069` : t))
    .join("");
