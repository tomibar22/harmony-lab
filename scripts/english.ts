/** The working table of the English app (see english.ts).
 *
 *    node scripts/english.ts missing [folder…]        what has no English yet, folder by folder
 *    node scripts/english.ts sheets <dir> <size> [folder…]   the same, cut into sheets of about that many letters
 *    node scripts/english.ts add <sheet> <answers>    lines of "number|English" go into the catalogs
 *    node scripts/english.ts say <folder> <lines>     lines of "Hebrew=>English" that this folder says in its own way
 *    node scripts/english.ts tree                     writes the whole English app into .english, for npx tsc -p .english
 *    node scripts/english.ts tidy                     drops what the lessons no longer say
 *
 *  Names of notes and keys (דו♯, סי♭ מינור) are filled in without asking. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "fs";
import path from "path";
import { type Catalog, catalogOf, lookupIn, readCatalogs, sourceFiles, termWord, translate } from "../english.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");
const DIR = path.join(ROOT, "english");

const NOTES: Record<string, string> = { דו: "C", רה: "D", מי: "E", פה: "F", סול: "G", לה: "A", סי: "B" };
/** a string of nothing but notes, keys, numbers and signs */
export function names(key: string): string | null {
  if (/[<{]|\$/.test(key)) return null;
  const out = key
    .replace(/(?<![\u05d0-\u05ea׳])(דו|רה|מי|פה|סול|לה|סי)(?![\u05d0-\u05ea׳])/g, (n) => NOTES[n])
    .replace(/(?<=[A-G][♭♯♮𝄪𝄫#b]* )מז׳ור(?![\u05d0-\u05ea])/g, "major")
    .replace(/(?<=[A-G][♭♯♮𝄪𝄫#b]* )מינור(?![\u05d0-\u05ea])/g, "minor");
  return /[\u0590-\u05FF]/.test(out) || /[←→]/.test(out) ? null : out;
}

type Item = { name: string; file: string; key: string; kind: string; parts: string };

/** what a translator needs to know of the parts: the English of a term, and words that hide in a piece of code */
const noted = (parts: string[] = []) => {
  const out = parts.map((p, i) => {
    const en = p.match(/\sen="([^"]*)"/)?.[1];
    return en ? `${i + 1}=${termWord(en)}` : `${i + 1}: ${p.replace(/\s+/g, " ").slice(0, 70)}`;
  });
  return out.length ? `   «${out.join(" ¦ ")}»` : "";
};

function gather(): { items: Item[]; catalogs: Record<string, Catalog>; used: Map<string, Set<string>> } {
  const catalogs = readCatalogs(DIR);
  const of = lookupIn(catalogs);
  const items = new Map<string, Item>();
  const used = new Map<string, Set<string>>();
  // what all the books share comes before the books
  const first = ["app", "components", "engine", "workbook", "ear", "home", "pages", "tools", "units"];
  const place = (f: string) => (first.indexOf(catalogOf(SRC, f).split("/")[0]) + 1 || 99);
  const files = sourceFiles(SRC).filter((f) => !/\.test\.tsx?$/.test(f)).sort((a, b) => place(a) - place(b));
  for (const file of files) {
    const name = catalogOf(SRC, file);
    const look = of(name);
    translate(readFileSync(file, "utf8"), file, look, ({ key, kind, parts }) => {
      used.set(name, (used.get(name) ?? new Set()).add(key));
      if (look(key) === undefined && !items.has(key)) items.set(key, { name, file: path.relative(SRC, file), key, kind, parts: noted(parts) });
    });
  }
  return { items: [...items.values()], catalogs, used };
}

function save(name: string, c: Catalog) {
  const p = path.join(DIR, `${name}.json`);
  mkdirSync(path.dirname(p), { recursive: true });
  writeFileSync(p, JSON.stringify(c, null, 1) + "\n");
}

const show = (s: string) => s.replace(/\n/g, "⏎");
const [cmd, ...args] = process.argv.slice(2);

if (cmd === "missing" || cmd === "sheets") {
  const { items, catalogs } = gather();
  const auto = new Set<string>();
  const left = items.filter((m) => {
    const en = names(m.key);
    if (en === null) return true;
    (catalogs[m.name] ??= {})[m.key] = en;
    auto.add(m.name);
    return false;
  });
  auto.forEach((n) => save(n, catalogs[n]));
  if (cmd === "missing") {
    const some = left.filter((m) => !args.length || args.some((a) => m.name.startsWith(a)));
    let file = "";
    some.forEach((m) => {
      if (m.file !== file) console.log(`== ${(file = m.file)}`);
      console.log(`${m.kind}| ${show(m.key)}`);
    });
    console.log(`${some.length} without English`);
  } else {
    const [dir, size] = [args[0], Number(args[1])];
    mkdirSync(dir, { recursive: true });
    let n = 0, sum = 0, sheet: Item[] = [];
    const flush = () => {
      if (!sheet.length) return;
      const id = String(++n).padStart(3, "0");
      // the number of a message is the number of its line; the line of a file's name holds none
      const lines: (Item | null)[] = [], text: string[] = [];
      let file = "";
      for (const m of sheet) {
        if (m.file !== file) lines.push(null), text.push(`== ${(file = m.file)}`);
        lines.push(m), text.push(show(m.key) + m.parts);
      }
      writeFileSync(path.join(dir, `${id}.json`), JSON.stringify(lines));
      writeFileSync(path.join(dir, `${id}.txt`), text.join("\n") + "\n");
      sheet = [], sum = 0;
    };
    for (const m of left.filter((m) => args.length < 3 || args.slice(2).some((a) => m.name.startsWith(a)))) {
      if (sum + m.key.length > size && sheet.length) flush();
      sheet.push(m), (sum += m.key.length);
    }
    flush();
    console.log(`${left.length} messages, ${n} sheets`);
  }
} else if (cmd === "add") {
  const sheet = JSON.parse(readFileSync(args[0], "utf8")) as (Item | null)[];
  const catalogs = readCatalogs(DIR);
  const got = new Set<number>(), touched = new Set<string>();
  let bad = 0;
  const parts = (s: string) => (s.match(/#\d+(?!\d)/g) ?? []).filter((p) => Number(p.slice(1)) < 20).sort().join();
  const holes = (s: string) => (s.match(/\$?\{[^{}]*\}/g) ?? []).sort().join();
  const tags = (s: string) => (s.match(/<\/?[A-Za-z]+/g) ?? []).sort().join();
  for (const line of readFileSync(args[1], "utf8").split("\n")) {
    const m = line.match(/^(\d+)\|(.*)$/);
    if (!m) { if (line.trim()) console.log("not a line:", line.slice(0, 80)), bad++; continue; }
    const it = sheet[Number(m[1]) - 1];
    if (!it) { console.log("no such number:", line.slice(0, 80)); bad++; continue; }
    const en = m[2].replace(/⏎/g, "\n");
    const why = /[\u05d0-\u05ea]/.test(en) ? "Hebrew left" : /[<{$]/.test(it.key) && parts(it.key) !== parts(en) ? "parts" : holes(it.key) !== holes(en) ? "holes" : it.kind === "jsx" && tags(it.key) !== tags(en) ? "tags" : it.key.trim() && !en.trim() && it.key.length > 2 ? "empty" : "";
    if (why) console.log(`? ${why} ${m[1]}\n   ${show(it.key)}\n   ${m[2]}`), bad++;
    if (why === "parts" || why === "Hebrew left") continue;
    (catalogs[it.name] ??= {})[it.key] = en;
    touched.add(it.name), got.add(Number(m[1]));
  }
  touched.forEach((n) => save(n, catalogs[n]));
  const none = sheet.map((m, i) => (m ? i + 1 : 0)).filter((i) => i && !got.has(i));
  console.log(`${got.size}/${sheet.filter(Boolean).length} added${none.length ? `; without: ${none.join(" ")}` : ""}; ${bad} to look at`);
} else if (cmd === "say") {
  const c = readCatalogs(DIR)[args[0]] ?? {};
  const lines = readFileSync(args[1], "utf8").split("\n").filter((l) => l.includes("=>"));
  for (const l of lines) c[l.slice(0, l.indexOf("=>")).replace(/⏎/g, "\n")] = l.slice(l.indexOf("=>") + 2).replace(/⏎/g, "\n");
  save(args[0], c);
  console.log(`${lines.length} said in ${args[0]}`);
} else if (cmd === "tree") {
  const of = lookupIn(readCatalogs(DIR));
  const out = path.join(ROOT, ".english");
  rmSync(out, { recursive: true, force: true });
  for (const file of sourceFiles(SRC)) {
    const to = path.join(out, "src", path.relative(SRC, file));
    mkdirSync(path.dirname(to), { recursive: true });
    writeFileSync(to, translate(readFileSync(file, "utf8"), file, of(catalogOf(SRC, file))).replace("EN: boolean = false", "EN: boolean = true"));
  }
  writeFileSync(path.join(out, "tsconfig.json"), JSON.stringify({ extends: "../tsconfig.json", include: ["src"] }));
} else if (cmd === "tidy") {
  const { catalogs, used } = gather();
  const all = new Set([...used.values()].flatMap((s) => [...s]));
  let n = 0;
  for (const [name, c] of Object.entries(catalogs)) {
    if (name === "index") continue; // the words of index.html, which is not in src
    const kept = Object.fromEntries(Object.entries(c).filter(([k]) => all.has(k) || (n++, false)));
    save(name, kept);
  }
  console.log(`${n} dropped`);
} else console.log("missing [folder…] | sheets <dir> <size> | add <sheet> <answers> | say <folder> <lines> | tidy");
