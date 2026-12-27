import { existsSync, readFileSync, readdirSync } from "fs";
import path from "path";
import { capital } from "./src/lang.ts";
import ts from "typescript";

/** The English app is the Hebrew one with its words exchanged while it is built. The lessons are written once,
 *  in Hebrew; beside them stand the catalogs of english/, one for every folder of src, from each Hebrew message
 *  to its English. A message is a string, a template, or everything inside one JSX element, so a sentence with
 *  a <Deg/> in its middle is translated whole. What a message holds that is not words is written #1, #2…
 *  A message without English stays Hebrew, and english.test.ts names it. */

export type Catalog = Record<string, string>;
export type Lookup = (key: string) => string | undefined;

const HEB = /[\u0590-\u05FF]/;
/** strings with no letter in them still point: in Hebrew onward is to the left. "→3", close to its note, stands in a line that always runs to the right, and so does everything in dir="ltr". */
const POINTS = /[←→⇐⇒]/;
const flip = (s: string) => s.replace(/[←→⇐⇒](?![^\s"'`<])/g, (c) => ({ "←": "→", "→": "←", "⇐": "⇒", "⇒": "⇐" })[c]!);

const isHeb = (s: string) => HEB.test(s);
const squeeze = (s: string) => s.replace(/\s+/g, " ").trim();

/** JSX text as React reads it: broken lines are joined, and the indentation is nothing. */
function jsxText(raw: string): string {
  const lines = raw.split(/\r?\n/);
  return lines
    .map((l, i) => l.replace(i ? /^[ \t]+/ : /^$/, "").replace(i < lines.length - 1 ? /[ \t]+$/ : /$^/, ""))
    .filter((l, i, a) => l || (a.length === 1 && i === 0))
    .join(" ");
}

type Edit = { from: number; to: number; text: string };

export type Message = { key: string; kind: "text" | "jsx" | "string" | "attr" | "template" | "regex" | "name"; at: number; parts?: string[] };

/** Walks one file, asks for the English of every message, and writes the file anew. */
export function translate(code: string, file: string, look: Lookup, seen?: (m: Message) => void): string {
  if (!isHeb(code) && !POINTS.test(code) && !/rtl/.test(code)) return code;
  const src = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const raw = (n: ts.Node) => code.slice(n.getStart(src), n.end);
  const heb = (n: ts.Node) => isHeb(stripComments(raw(n)));

  const pointsRight = (n: ts.Node): boolean => {
    for (let p = n.parent; p; p = p.parent) if (ts.isJsxElement(p) && /\sdir="ltr"/.test(raw(p.openingElement))) return true;
    return false;
  };

  const ask = (key: string, kind: Message["kind"], at: number, parts?: string[]) => {
    seen?.({ key, kind, at, parts });
    return look(key);
  };

  /** the source of a node with everything inside it already in English */
  const render = (n: ts.Node): string => {
    const edits: Edit[] = [];
    visit(n, edits);
    return apply(code, edits, n.getStart(src), n.end);
  };

  /** what stands inside the tag of a term, in English */
  const termParts = (n: ts.JsxOpeningElement | ts.JsxSelfClosingElement): string => {
    const edits: Edit[] = [];
    term(n, edits);
    return apply(code, edits, n.attributes.getStart(src), n.attributes.end);
  };

  const fill = (en: string, parts: string[], key: string) => {
    const used = new Set<number>();
    const out = en.replace(/#(\d+)/g, (all, d) => {
      const i = Number(d) - 1;
      if (i < 0 || i >= parts.length) return all;
      used.add(i);
      return parts[i];
    });
    if (used.size !== parts.length) throw new Error(`english: a part (#n) is missing in the English of "${key}" (${file})`);
    return out;
  };

  /** everything inside one element, as a message with its parts */
  const message = (children: readonly ts.JsxChild[]): { key: string; parts: string[] } => {
    const parts: string[] = [];
    const part = (s: string) => `#${parts.push(s)}`;
    const write = (c: ts.JsxChild): string => {
      if (ts.isJsxText(c)) return jsxText(c.text);
      if (ts.isJsxExpression(c)) {
        if (!c.expression) return "";
        if (ts.isStringLiteral(c.expression) && /^ +$/.test(c.expression.text)) return " ";
        const body = squeeze(raw(c.expression));
        return !heb(c.expression) && !POINTS.test(body) && body.length <= 32 ? `{${body}}` : `{${part(render(c.expression))}}`;
      }
      if (ts.isJsxFragment(c)) return `<>${c.children.map(write).join("")}</>`;
      const open = ts.isJsxElement(c) ? c.openingElement : c;
      const tag = raw(open.tagName);
      const whole = squeeze(raw(c));
      if (!heb(c) && whole.length > 48) return `<${part(ts.isJsxElement(c) ? `\u0001${render(c).slice(1, -1)}` : render(c).slice(1, -2))}/>`;
      const attrs = squeeze(raw(open.attributes));
      const a = !attrs ? "" : !heb(open.attributes) && attrs.length <= 24 ? ` ${attrs}` : ` ${part(tag === "Term" ? termParts(open) : render(open.attributes))}`;
      return ts.isJsxElement(c) ? `<${tag}${a}>${c.children.map(write).join("")}</${tag}>` : `<${tag}${a}/>`;
    };
    return { key: children.map(write).join(""), parts };
  };

  const visit = (n: ts.Node, edits: Edit[]): void => {
    if (ts.isJsxElement(n) || ts.isJsxFragment(n)) {
      if (n.children.some((c) => ts.isJsxText(c) && isHeb(c.text))) {
        if (ts.isJsxElement(n)) visit(n.openingElement, edits);
        const from = n.children[0].pos, to = n.children[n.children.length - 1].end;
        const { key, parts } = message(n.children);
        const en = ask(key, /[<{]/.test(key) ? "jsx" : "text", from, parts);
        const body = (en ?? key).replace(/<Term #(\d+) he="([^"]*)"/g, (_, d, word) => {
          // the English of a sentence may need the term in another form: <Term #1 he="passing tones"/>
          parts[Number(d) - 1] = parts[Number(d) - 1].replace(/(^|\s)he="[^"]*"/, `$1he="${word}"`);
          return `<Term #${d}`;
        });
        // a term that opens a sentence opens with a capital
        for (const m of body.matchAll(/(?:^|[.!?]”?\s+)(?:<\w+>)*<Term #(\d+)/g)) if (en) parts[Number(m[1]) - 1] = parts[Number(m[1]) - 1].replace(/(^|\s)he="([a-z])/, (_, a, c) => `${a}he="${c.toUpperCase()}`);
        // a whole element that was put aside comes back as it was
        const text = fill(body.replace(/<#(\d+)\/>/g, "\u0002#$1\u0002"), parts, key)
          .replace(/\u0002\u0001([^\u0002]*)\u0002/g, "<$1>")
          .replace(/\u0002([^\u0002]*)\u0002/g, "<$1/>");
        edits.push({ from, to, text });
        return;
      }
    }
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
      if (raw(n.tagName) === "Term") return term(n, edits);
    }
    if (ts.isJsxAttribute(n) && raw(n.name) === "dir" && n.initializer && raw(n.initializer) === '"rtl"') {
      edits.push({ from: n.initializer.getStart(src), to: n.initializer.end, text: '"ltr"' });
      return;
    }
    if (ts.isJsxText(n) && POINTS.test(n.text)) {
      if (pointsRight(n)) return;
      edits.push({ from: n.pos, to: n.end, text: flip(n.text) });
      return;
    }
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      const attr = ts.isStringLiteral(n) && ts.isJsxAttribute(n.parent);
      // Hebrew that is written in escapes stays Hebrew: the name of the language itself
      if (isHeb(raw(n))) {
        const said = ask(n.text, attr ? "attr" : "string", n.getStart(src));
        // the same words may be a choice in one place and a title, or the key word of an exercise, in another
        const title = (ts.isPropertyAssignment(n.parent) || ts.isJsxAttribute(n.parent)) && /^(title|key)$/.test(raw(n.parent.name));
        const en = said && title ? capital(said) : said;
        if (en !== undefined) edits.push({ from: n.getStart(src), to: n.end, text: attr ? (/["\\&{]/.test(en) ? `{${JSON.stringify(en)}}` : `"${en}"`) : JSON.stringify(en) });
      } else if (n.text === "rtl" && ts.isPropertyAssignment(n.parent) && n.parent.name.getText(src) === "direction") edits.push({ from: n.getStart(src), to: n.end, text: '"ltr"' });
      else if (POINTS.test(n.text) && ts.isStringLiteral(n)) edits.push({ from: n.getStart(src), to: n.end, text: attr ? `"${flip(n.text)}"` : JSON.stringify(flip(n.text)) });
      return;
    }
    if (ts.isTemplateExpression(n) && [n.head, ...n.templateSpans.map((s) => s.literal)].some((p) => isHeb(p.text) || POINTS.test(p.text))) {
      const parts: string[] = [];
      const quasi = (p: ts.TemplateLiteralLikeNode) => p.rawText ?? p.text;
      let key = quasi(n.head);
      for (const s of n.templateSpans) {
        const body = squeeze(raw(s.expression));
        key += !heb(s.expression) && !POINTS.test(body) && body.length <= 40 ? `\${${body}}` : `\${#${parts.push(render(s.expression))}}`;
        key += quasi(s.literal);
      }
      const en = isHeb(key) ? ask(key, "template", n.getStart(src), parts) : flip(key);
      edits.push({ from: n.getStart(src), to: n.end, text: `\`${fill(en ?? key, parts, key)}\`` });
      return;
    }
    if (ts.isRegularExpressionLiteral(n) && isHeb(n.text)) {
      const en = ask(n.text, "regex", n.getStart(src));
      if (en !== undefined) edits.push({ from: n.getStart(src), to: n.end, text: en });
      return;
    }
    if (ts.isIdentifier(n) && isHeb(n.text)) {
      const en = ask(n.text, "name", n.getStart(src));
      if (en !== undefined) {
        if (ts.isPropertyAccessExpression(n.parent)) edits.push({ from: n.parent.expression.end, to: n.end, text: `[${JSON.stringify(en)}]` });
        else edits.push({ from: n.getStart(src), to: n.end, text: JSON.stringify(en) });
      }
      return;
    }
    ts.forEachChild(n, (c) => visit(c, edits));
  };

  /** a term is shown by its English name, which the lesson already holds */
  const term = (n: ts.JsxOpeningElement | ts.JsxSelfClosingElement, edits: Edit[]) => {
    const en = n.attributes.properties.find((p) => ts.isJsxAttribute(p) && raw(p.name) === "en") as ts.JsxAttribute | undefined;
    for (const p of n.attributes.properties) {
      if (ts.isJsxAttribute(p) && raw(p.name) === "he" && p.initializer && en?.initializer) edits.push({ from: p.initializer.getStart(src), to: p.initializer.end, text: `"${termWord(raw(en.initializer).slice(1, -1))}"` });
      else visit(p, edits);
    }
  };

  const edits: Edit[] = [];
  visit(src, edits);
  return apply(code, edits, 0, code.length);
}

/** the word that a sentence uses, of all that stand in a term's English: "Passing tone (P)" is a passing tone */
const NAMES = /^(Picardy|Phrygian|Roman|Fibonacci|SATB|Neapolitan|German|French|Italian)/;
export const termWord = (en: string) => {
  const w = en.replace(/\s*\([^)]*\)$/, "").split(/ \/ |, /)[0].replace("ighbour", "ighbor").replace("metre", "meter").replace("centre", "center").replace(/^Measure$/, "bar").replace(/^Anacrusis$/, "upbeat");
  return NAMES.test(w) ? w : w[0].toLowerCase() + w.slice(1);
};

const stripComments = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1");

function apply(code: string, edits: Edit[], from: number, to: number): string {
  let out = "", at = from;
  for (const e of [...edits].sort((a, b) => a.from - b.from)) {
    out += code.slice(at, e.from) + e.text;
    at = e.to;
  }
  return out + code.slice(at, to);
}

/* ---------------- the catalogs ---------------- */

/** the catalog of a file: english/units/unit05.json for everything in src/units/unit05 */
export const catalogOf = (src: string, file: string) => {
  const dir = path.relative(src, path.dirname(file)).split(path.sep).join("/");
  return dir || "app";
};

export function readCatalogs(dir: string): Record<string, Catalog> {
  const out: Record<string, Catalog> = {};
  const walk = (d: string) => {
    if (!existsSync(d)) return;
    for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".json")) out[path.relative(dir, p).split(path.sep).join("/").slice(0, -5)] = JSON.parse(readFileSync(p, "utf8"));
    }
  };
  walk(dir);
  return out;
}

/** What is written in the catalog of the folder comes first; what another folder already said serves here too. */
export function lookupIn(catalogs: Record<string, Catalog>): (name: string) => Lookup {
  const all = new Map<string, string>();
  for (const c of Object.values(catalogs)) for (const [k, v] of Object.entries(c)) if (!all.has(k)) all.set(k, v);
  return (name) => (key) => catalogs[name]?.[key] ?? all.get(key);
}

export function sourceFiles(src: string): string[] {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.tsx?$/.test(e.name)) out.push(p);
    }
  };
  walk(src);
  return out;
}
