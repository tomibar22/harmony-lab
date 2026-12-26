/** Words with music in them: degrees, figures, numerals and chord symbols inside Hebrew. */

import { ReactNode, cloneElement, isValidElement } from "react";
import { piecesOf, splitMusic } from "./musicText";

/* ---------- inline scale degree with a proper caret ---------- */
export function Deg({ n, kind }: { n: string | number; kind?: "stable" | "active" }) {
  const cls = kind === "stable" ? "deg stable-c" : kind === "active" ? "deg active-c" : "deg";
  return (
    <span className={cls} aria-label={`דרגה ${n}`}>
      <span className="caret" aria-hidden>
        ⌃
      </span>
      <span className="num">{n}</span>
    </span>
  );
}

/* ---------- figured-bass numbers, stacked in the traditional layout ---------- */
export function Fig({ n }: { n: string }) {
  const digits = n.split("/");
  return (
    <span className="fig" aria-label={`ספרור ${n}`} dir="ltr">
      {digits.map((d, i) => (
        <span key={i}>{d}</span>
      ))}
    </span>
  );
}

/* ---------- roman numeral with a stacked figure: <Rn n="V65"/> → V + 6-over-5 ---------- */
export function Rn({ n }: { n: string }) {
  const m = /^([IVXivx]+)(\d)(\d)$/.exec(n);
  if (!m) return <span dir="ltr">{n}</span>;
  return (
    <span className="rn" dir="ltr">
      {m[1]}
      <Fig n={`${m[2]}/${m[3]}`} />
    </span>
  );
}

/* an arrow ("goes to") connector: a bare ← → ↔ with only spaces/bidi marks
   around it. Isolated LTR music tokens on either side of such an arrow scramble
   in RTL flow (each token is its own LTR run and the neutral arrow reorders
   them). A chord/degree progression is LTR material - like the dash chains -
   so a run of "token → arrow → token" is laid out as one LTR island: the
   symbols read left-to-right (II V I ends on I at the right) and the arrows are
   normalized to point rightward, matching the reading direction. The source may
   author them as leftward ← (the "goes to" glyph used inside Hebrew prose); the
   token order is unchanged, only the layout and glyph direction flip. */
const ARROW_ONLY = /^[\s‎‏]*[←→↔⇐⇒⇔][\s‎‏]*$/;
const isArrowStr = (n: ReactNode) => typeof n === "string" && ARROW_ONLY.test(n);
const rightward = (s: string) => s.replace(/←/g, "→").replace(/⇐/g, "⇒");

function groupArrows(parts: ReactNode[]): ReactNode[] {
  const out: ReactNode[] = [];
  for (let i = 0; i < parts.length; i++) {
    if (isValidElement(parts[i]) && isArrowStr(parts[i + 1]) && isValidElement(parts[i + 2])) {
      const run: ReactNode[] = [parts[i]];
      let j = i + 1;
      while (isArrowStr(parts[j]) && isValidElement(parts[j + 1])) {
        run.push(rightward(parts[j] as string), parts[j + 1]);
        j += 2;
      }
      out.push(
        <span key={`flow-${i}`} className={run.length <= 3 ? "rn-flow rn-pair" : "rn-flow"} dir="ltr">
          {run.map((r, ri) => (isValidElement(r) ? cloneElement(r, { key: r.key ?? `f-${ri}` }) : r))}
        </span>
      );
      i = j - 1;
    } else {
      out.push(parts[i]);
    }
  }
  return out;
}

/** Text with its chord symbols, figures and chains kept left to right, and its
 *  double figures stacked (see musicText.ts). Used by titles, blurbs, quiz
 *  options and, through bidi(), by all lesson prose. */
export function FigText({ text }: { text: string }) {
  const parts: ReactNode[] = splitMusic(text).map((t, i) => {
    if (i % 2 === 0) return t;
    return (
      <span key={i} className={t.length > 14 ? "rn rn-long" : "rn"} dir="ltr">
        {piecesOf(t).map((p, k) => ("figures" in p ? <Fig key={k} n={p.figures.join("/")} /> : p.text))}
      </span>
    );
  });
  return <>{groupArrows(parts.filter((p) => p !== ""))}</>;
}

/* ---------- recursive bidi fixer for lesson prose ----------
   walks a JSX tree and routes every text node through FigText, so chord
   symbols inside paragraphs, callouts, review chips and widget captions are
   LTR-isolated without marking them up by hand. Elements that declare their
   own dir are left untouched. */
export function bidi(node: ReactNode): ReactNode {
  if (node == null || typeof node === "boolean" || typeof node === "number") return node;
  if (typeof node === "string") {
    return /[A-Za-z♭♯♮°]|\d[/–—-]\d/.test(node) ? <FigText text={node} /> : node;
  }
  if (Array.isArray(node)) {
    // element chains: <Deg/>–<Deg/> (or <Fig/>–<Fig/>) sequences read
    // right-to-left in RTL flow - group each run into one LTR isolate
    const isDegFig = (n: ReactNode) =>
      isValidElement(n) && (n.type === Deg || n.type === Fig || n.type === Rn);
    const isDash = (n: ReactNode) => typeof n === "string" && /^[–—-]+$/.test(n);
    const grouped: ReactNode[] = [];
    for (let i = 0; i < node.length; i++) {
      if (isDegFig(node[i]) && isDash(node[i + 1]) && isDegFig(node[i + 2])) {
        const run: ReactNode[] = [node[i]];
        let j = i + 1;
        while (isDash(node[j]) && isDegFig(node[j + 1])) {
          run.push(node[j], node[j + 1]);
          j += 2;
        }
        grouped.push(
          <span key={`chain-${i}`} className="rn" dir="ltr">
            {run.map((r, ri) =>
              isValidElement(r) ? cloneElement(r, { key: r.key ?? `cr-${ri}` }) : r
            )}
          </span>
        );
        i = j - 1;
      } else {
        grouped.push(node[i]);
      }
    }
    return grouped.map((n, i) => {
      const r = bidi(n);
      return isValidElement(r) ? cloneElement(r, { key: r.key ?? `bidi-${i}` }) : r;
    });
  }
  if (isValidElement(node)) {
    const props = node.props as { dir?: string; children?: ReactNode; foot?: ReactNode };
    if (props.dir) return node; // explicit direction: leave alone
    const patch: { children?: ReactNode; foot?: ReactNode } = {};
    if (props.children !== undefined) patch.children = bidi(props.children);
    if (props.foot !== undefined) patch.foot = bidi(props.foot);
    if (patch.children === undefined && patch.foot === undefined) return node;
    return cloneElement(node, patch);
  }
  return node;
}
