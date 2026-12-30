import { readFileSync, readdirSync } from "fs";
import path from "path";
import type { Plugin } from "vite";

/** The words and the headings of all the lessons, read from the lessons themselves: a new unit enters
 *  the glossary and the search without a line written anywhere else. */

const DIRS: Record<string, string> = { units: "", counterpoint: "cp", structure: "st", twentieth: "tc", bartok: "bb", jazz: "jz", rhythm: "rh", orchestra: "or" };
const ID = "virtual:words";

const attr = (tag: string, name: string) => {
  const m = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|\\{"((?:[^"\\\\]|\\\\.)*)"\\}|\\{\`([^\`]*)\`\\})`));
  return m ? (m[1] ?? m[2] ?? m[3]).replace(/\\"/g, '"') : null;
};

/** `change` is what the files go through first: in the English app, their translation. */
export function gather(src: string, change: (code: string, file: string) => string = (code) => code) {
  const words: { he: string; en: string; def: string; key: string; sec: string | null }[] = [];
  const sections: { key: string; id: string; num: string; title: string }[] = [];
  const files: string[] = [];
  for (const [dir, store] of Object.entries(DIRS))
    for (const unit of readdirSync(path.join(src, dir)).filter((d) => /^unit\d\d$/.test(d)).sort()) {
      const file = path.join(src, dir, unit, `Unit${unit.slice(4)}.tsx`);
      files.push(file);
      const key = store + unit.slice(4);
      let sec: string | null = null;
      for (const [tag, kind] of change(readFileSync(file, "utf8"), file).matchAll(/<(Section|Term)\s(?:"[^"]*"|\{(?:"(?:[^"\\]|\\.)*"|`[^`]*`)\}|[^>"{])*>/g)) {
        if (kind === "Section") {
          const [id, num, title] = ["id", "num", "title"].map((n) => attr(tag, n));
          if (!id || !num || !title) continue;
          sec = id;
          sections.push({ key, id, num, title });
        } else {
          const [he, en, def] = ["he", "en", "def"].map((n) => attr(tag, n));
          if (he && en && def) words.push({ he, en, def, key, sec });
        }
      }
    }
  return { words, sections, files };
}

export function wordsPlugin(src: string, change?: (code: string, file: string) => string): Plugin {
  return {
    name: "words",
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    load(id) {
      if (id !== `\0${ID}`) return;
      const { words, sections, files } = gather(src, change);
      files.forEach((f) => this.addWatchFile(f));
      return `export const WORDS = ${JSON.stringify(words)};\nexport const SECTIONS = ${JSON.stringify(sections)};`;
    },
  };
}
