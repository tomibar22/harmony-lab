import { readFileSync } from "fs";
import path from "path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { englishPage } from "./vite.english";
import { catalogOf, lookupIn, readCatalogs, sourceFiles, translate } from "./english";

const SRC = path.join(__dirname, "src");
const of = lookupIn(readCatalogs(path.join(__dirname, "english")));
const HEBREW = /[\u05d0-\u05ea]/;
const files = sourceFiles(SRC).filter((f) => !/\.test\.tsx?$/.test(f)).map((file) => {
  const he = readFileSync(file, "utf8");
  const missing: string[] = [];
  const look = of(catalogOf(SRC, file));
  const en = translate(he, file, look, ({ key }) => void (look(key) === undefined && missing.push(key)));
  return { name: path.relative(SRC, file), he, en, missing };
});

/** the lists of strings of a file, in order: the choices of a question, a palette, the names of tabs, a table of words */
const said = (o: ts.ObjectLiteralExpression, which: (key: string) => boolean) =>
  o.properties.flatMap((p) => (ts.isPropertyAssignment(p) && ts.isStringLiteralLike(p.initializer) && which(p.name.getText()) ? [p.initializer.text] : []));
function lists(code: string, name: string): string[][] {
  const out: string[][] = [];
  const visit = (n: ts.Node) => {
    if (ts.isArrayLiteralExpression(n) && n.elements.length > 1 && n.elements.every(ts.isStringLiteralLike)) out.push(n.elements.map((e) => (e as ts.StringLiteral).text));
    if (ts.isArrayLiteralExpression(n) && n.elements.length > 1 && n.elements.every(ts.isObjectLiteralExpression))
      for (const name of ["he", "label", "name"]) out.push(n.elements.flatMap((e) => said(e as ts.ObjectLiteralExpression, (k) => k === name)));
    if (ts.isObjectLiteralExpression(n) && ts.isVariableDeclaration(n.parent)) out.push(said(n, () => true));
    ts.forEachChild(n, visit);
  };
  visit(ts.createSourceFile(name, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX));
  return out;
}
/** the words of a file without its comments */
const bare = (code: string, name: string) => ts.transpileModule(code, { fileName: name, compilerOptions: { removeComments: true, jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext } }).outputText;

describe("the English app", () => {
  it("has English for all that is said in Hebrew (node scripts/english.ts missing)", () => {
    expect(files.flatMap((f) => f.missing.map((m) => `${f.name}: ${m}`))).toEqual([]);
  });
  it("keeps no Hebrew", () => {
    // the name of the other language stays as it is
    expect(files.filter((f) => HEBREW.test(f.en) && HEBREW.test(bare(f.en, f.name).replace(/עב(רית)?/g, ""))).map((f) => f.name)).toEqual([]);
  });
  it("has a page of its own", () => {
    const html = englishPage(readFileSync(path.join(__dirname, "index.html"), "utf8"), of("index"));
    expect(html.split("\n").filter((l) => HEBREW.test(l))).toEqual([]);
    expect(html).toContain("/en/\"");
  });
  it("tells apart what Hebrew tells apart", () => {
    const same = files.flatMap((f) => {
      const en = lists(f.en, f.name);
      return lists(f.he, f.name).flatMap((he, i) => (new Set(en[i].filter((_, k) => HEBREW.test(he[k]))).size < new Set(he.filter((x) => HEBREW.test(x))).size ? [`${f.name}: ${he.join(" | ")} = ${en[i].join(" | ")}`] : []));
    });
    expect(same).toEqual([]);
  });
});
