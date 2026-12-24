/** Runs scripts/fill.ts on the data file of one unit: node scripts/fill.cjs 08 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const root = path.join(__dirname, "..");
const dir = path.join(root, `src/units/unit${process.argv[2].padStart(2, "0")}`);
const file = path.join(dir, fs.readdirSync(dir).find((f) => /^wb.*data\.ts$/.test(f)));
const store = path.join(root, "node_modules/.pnpm");
const esbuild = path.join(store, fs.readdirSync(store).find((d) => /^esbuild@/.test(d)), "node_modules/esbuild/bin/esbuild");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "fill-"));
const j = JSON.stringify;
fs.writeFileSync(
  path.join(tmp, "e.ts"),
  `import * as d from ${j(file)};\nimport { fill } from ${j(path.join(root, "scripts/fill.ts"))};
fill(${j(file)}, Object.values(d).find((x: any) => x?.exercises) as any);`
);
execFileSync(esbuild, [path.join(tmp, "e.ts"), "--bundle", "--platform=node", "--format=cjs", `--outfile=${tmp}/e.cjs`, "--log-level=error"]);
execFileSync("node", [path.join(tmp, "e.cjs")], { stdio: "inherit" });
fs.rmSync(tmp, { recursive: true, force: true });
