/** Small SVG text helpers for engraving chord labels next to the notes. */

import { ChordLabel, displayLabel, parseLabel } from "../engine/chords";
import { isolateMusic } from "./musicText";

const NS = "http://www.w3.org/2000/svg";
export const LABEL_FONT = "IBM Plex Sans Hebrew, sans-serif";

export function svgEl<K extends keyof SVGElementTagNameMap>(
  parent: SVGElement,
  tag: K,
  attrs: Record<string, string | number>
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  parent.appendChild(el);
  return el;
}

function text(
  parent: SVGElement,
  content: string,
  x: number,
  y: number,
  size: number,
  color: string,
  extra: Record<string, string | number> = {}
): SVGTextElement {
  const el = svgEl(parent, "text", {
    x,
    y,
    "font-size": size,
    "font-family": LABEL_FONT,
    "font-weight": 600,
    fill: color,
    stroke: "none",
    direction: "ltr",
    ...extra,
  });
  el.textContent = content;
  return el;
}

const width = (el: SVGTextElement) => {
  try {
    return el.getComputedTextLength();
  } catch {
    return (el.textContent?.length ?? 1) * 7;
  }
};

/** Draw roman numeral + stacked figures + applied target, centred so the
 *  numeral itself sits under the note. Returns the drawn group. */
export function drawNumeral(parent: SVGElement, label: string, x: number, y: number, color: string, size = 14): SVGGElement {
  const g = svgEl(parent, "g", {});
  const put = (l: ChordLabel, x0: number): number => {
    let cx = x0;
    const head = `${l.acc}${l.roman}${l.quality === "⁺" ? "+" : l.quality}`;
    const h = text(g, head, cx, y, size, color, { "font-style": "italic" });
    cx += width(h) + 1.5;
    const figs = l.roman === "It" || l.figs.length < 2 ? [l.figs.join("")] : l.figs;
    const small = size * 0.72;
    let fw = 0;
    if (figs[0]) {
      const col = figs.length === 2 ? [y - size * 0.42, y + size * 0.24] : [y - size * 0.34];
      figs.forEach((f, i) => {
        const t = text(g, f, cx, col[i], small, color);
        fw = Math.max(fw, width(t));
      });
    }
    if (l.alt) {
      const t = text(g, l.alt, cx + (fw ? fw + 0.5 : 0), y - size * 0.34, small, color);
      fw += width(t) + 0.5;
    }
    cx += fw + (fw ? 1 : 0);
    if (l.target) {
      const slash = text(g, "/", cx, y, size, color);
      cx += width(slash) + 0.5;
      const t = parseLabel(l.target);
      cx = t ? put(t, cx) : cx;
    }
    return cx;
  };
  // two names of one chord: "vi = ii"
  const names = label.split(/\s*=\s*/);
  const read = (n: string): ChordLabel | null => {
    const bare = /^°(\d+)$/.exec(n); // a passing "°7" or "°43" with no root of its own
    return bare ? { acc: "", roman: "", quality: "°", figs: bare[1].split(""), alt: "" } : parseLabel(displayLabel(n));
  };
  if (names.length === 2) {
    const [a, b] = names.map(read);
    if (a && b) {
      const mid = put(a, 0) + 3.5;
      const eq = text(g, "=", mid, y, size * 0.85, color);
      const end = put(b, mid + width(eq) + 3.5);
      g.setAttribute("transform", `translate(${x - end / 2} 0)`);
      return g;
    }
  }
  const l = read(label);
  if (!l) {
    text(g, label, x, y, size, color, { "text-anchor": "middle" });
    return g;
  }
  const end = put(l, 0);
  // centre short labels on the note; long ones lean right, never off the page
  g.setAttribute("transform", `translate(${x - Math.min(end / 2, 14)} 0)`);
  return g;
}

/** Stacked figured-bass figures, top figure first. */
export function drawFigures(parent: SVGElement, figs: string[], x: number, y: number, color: string, size = 12) {
  figs.forEach((f, i) => text(parent, f, x, y + i * size * 0.98, size, color, { "text-anchor": "middle" }));
}

/** Scale degree with its caret drawn above, never a combining character. */
export function drawDegree(parent: SVGElement, n: string, x: number, y: number, color: string, size = 12.5) {
  text(parent, n, x, y, size, color, { "text-anchor": "middle" });
  svgEl(parent, "path", {
    d: `M ${x - 3.2} ${y - size * 0.82} L ${x} ${y - size * 1.05} L ${x + 3.2} ${y - size * 0.82}`,
    fill: "none",
    stroke: color,
    "stroke-width": 1.2,
  });
}

/** A few Hebrew words, centred. */
export function drawWord(parent: SVGElement, word: string, x: number, y: number, color: string, size = 10.5): SVGTextElement {
  const hebrew = /[\u0590-\u05ff]/.test(word);
  return text(parent, hebrew ? isolateMusic(word) : word, x, y, size, color, {
    "text-anchor": "middle",
    direction: hebrew ? "rtl" : "ltr",
  });
}

/** Horizontal bracket with a centred Hebrew caption. */
export function drawBracket(parent: SVGElement, x1: number, x2: number, y: number, caption: string, color: string) {
  svgEl(parent, "path", {
    d: `M ${x1} ${y + 5} L ${x1} ${y} L ${x2} ${y} L ${x2} ${y + 5}`,
    fill: "none",
    stroke: color,
    "stroke-width": 1.2,
  });
  text(parent, isolateMusic(caption), (x1 + x2) / 2, y - 4, 11.5, color, { "text-anchor": "middle", direction: "rtl" });
}
