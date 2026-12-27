import { existsSync, readFileSync, readdirSync, writeFileSync } from "fs";
import path from "path";
import { gzipSync } from "zlib";
import type { Plugin } from "vite";

/** Writes files.json beside the built page: every file, and about how much of it travels. The page for work
 *  without a network reads it, and so does the cleaning after a new version. */
export function filesPlugin(): Plugin {
  let out = "";
  return {
    name: "files",
    apply: "build",
    configResolved(c) {
      out = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      if (!existsSync(path.join(out, "assets"))) return; // the build stopped in the middle
      const files = readdirSync(path.join(out, "assets")).sort().map((name) => {
        const body = readFileSync(path.join(out, "assets", name));
        return [`/assets/${name}`, /\.(js|css)$/.test(name) ? gzipSync(body).length : body.length];
      });
      writeFileSync(path.join(out, "files.json"), JSON.stringify(files));
    },
  };
}
