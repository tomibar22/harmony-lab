import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmdirSync } from "fs";
import path from "path";
import type { Plugin } from "vite";
import { catalogOf, lookupIn, readCatalogs, translate } from "./english.ts";

/** The app is built twice: in Hebrew into dist, and with --mode english into dist/en. Both share dist/assets,
 *  so the sounds, the fonts and the libraries are there once. */

const SITE = "https://harmony-lab-kappa.vercel.app";
const BOTH = `<link rel="alternate" hreflang="he" href="${SITE}/" />\n    <link rel="alternate" hreflang="en" href="${SITE}/en/" />`;
/** whoever chose English once comes in through the same door and finds it */
const DOOR = `<script>try { if (localStorage.getItem("hl-lang") === "en" && location.pathname === "/") location.replace("/en/" + location.hash); } catch {}</script>`;

/** the change that every source file goes through on its way to the English app */
export function toEnglish(root: string) {
  const src = path.join(root, "src");
  const look = lookupIn(readCatalogs(path.join(root, "english")));
  return (code: string, file: string) => (file === path.join(src, "lang.ts") ? code.replace("EN: boolean = false", "EN: boolean = true") : translate(code, file, look(catalogOf(src, file))));
}

/** The Hebrew page tells where the English one is. */
export const doorPlugin = (): Plugin => ({
  name: "door",
  apply: "build",
  transformIndexHtml: (html) => html.replace("</head>", `  ${BOTH}\n    ${DOOR}\n  </head>`),
});

/** index.html in English */
export const englishPage = (html: string, page: (he: string) => string | undefined) =>
  html
    .replace('lang="he" dir="rtl"', 'lang="en" dir="ltr"')
    .replace("he_IL", "en_US")
    .replace(`${SITE}/"`, `${SITE}/en/"`)
    .replace("/share.png", "/share-en.png")
    .replace("/manifest.webmanifest", "/manifest-en.webmanifest")
    .replace("frank-hebrew", "frank-latin")
    .replace(/(content="|<title>)([^"<]*[א-ת][^"<]*)/g, (_, a: string, he: string) => a + (page(he) ?? he));

export function englishPlugin(root: string): Plugin {
  const change = toEnglish(root);
  const page = lookupIn(readCatalogs(path.join(root, "english")))("index");
  let out = "";
  return {
    name: "english",
    enforce: "pre",
    configResolved(c) {
      out = path.resolve(c.root, c.build.outDir);
    },
    transform(code, id) {
      const file = id.split("?")[0];
      if (!/\.tsx?$/.test(file) || !file.startsWith(path.join(root, "src"))) return;
      const text = change(code, file);
      return text === code ? undefined : { code: text, map: null };
    },
    transformIndexHtml: {
      order: "pre",
      handler: (html) => englishPage(html, page).replace("</head>", `  ${BOTH}\n  </head>`),
    },
    // the files go to the assets of the whole site; what both languages have carries the same name
    closeBundle: {
      order: "post",
      handler() {
        const from = path.join(out, "assets"), to = path.join(out, "../assets");
        if (!existsSync(from)) return;
        mkdirSync(to, { recursive: true });
        for (const f of readdirSync(from)) renameSync(path.join(from, f), path.join(to, f));
        rmdirSync(from);
      },
    },
  };
}
