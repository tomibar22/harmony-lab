/** Goes through a workbook in a real browser the way a student would, and
 *  reports what the page answered. Needs Playwright and a running dev server.
 *
 *    node scripts/try-workbook.cjs 07 [--phone] [--dark] [--out DIR] [--url http://localhost:5176] [--only EX] [--part 1/2]
 *
 *  Writing items are entered note by note with the model solution, first with
 *  one spoiled note (the page must object), then corrected (it must accept).
 *  --part 1/2 takes every other exercise, so that two runs can share the work.
 *  With --out it saves a picture of every item, before and after. */
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { chromium } = require("playwright");

const argv = process.argv.slice(2);
const unit = argv[0].padStart(2, "0");
const flag = (n) => argv.includes(`--${n}`);
const value = (n, d) => (flag(n) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const phone = flag("phone");
const out = value("out", null);
const only = value("only", null);
const [part, parts] = value("part", "1/1").split("/").map(Number);
const base = value("url", "http://localhost:5176");
const root = path.join(__dirname, "..");

// the workbook's own data, bundled for node
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "wb-"));
const esbuild = fs
  .readdirSync(path.join(root, "node_modules/.pnpm"))
  .filter((d) => /^esbuild@/.test(d))
  .map((d) => path.join(root, "node_modules/.pnpm", d, "node_modules/esbuild/bin/esbuild"))[0];
const dir = path.join(root, `src/units/unit${unit}`);
const file = fs.readdirSync(dir).find((f) => /^wb.*data\.ts$/.test(f));
const entry = path.join(tmp, "e.ts");
fs.writeFileSync(
  entry,
  `export * from ${JSON.stringify(path.join(dir, file))};\nexport { lockedCells, huntAnswer } from ${JSON.stringify(path.join(root, "src/workbook/tasks.ts"))};\nexport { duoAnswer, duoIntervals } from ${JSON.stringify(path.join(root, "src/workbook/duoLogic.ts"))};\nexport { figAnswer, figAnswers, figPalette, printedNotes, readFig } from ${JSON.stringify(path.join(root, "src/workbook/figLogic.ts"))};`
);
execFileSync(esbuild, [entry, "--bundle", "--platform=node", "--format=cjs", `--outfile=${tmp}/d.cjs`, "--jsx=automatic", "--define:import.meta.glob=Object", "--log-level=error"]);
const mod = require(`${tmp}/d.cjs`);
const book = Object.values(mod).find((x) => x && x.exercises);

const V = ["s", "a", "t", "b"];
const HE = { s: "סופרן", a: "אלט", t: "טנור", b: "בס" };
const L = "CDEFGAB";
const parse = (t) => {
  const m = /^([A-G])(##|#|bb|b|)(\d)$/.exec(t);
  return { letter: L.indexOf(m[1]), alter: { "": 0, "#": 1, "##": 2, b: -1, bb: -2 }[m[2]], octave: +m[3] };
};

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(
    phone
      ? { viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }
      : { viewport: { width: 1000, height: 900 } }
  );
  if (flag("dark")) await ctx.addInitScript(() => localStorage.setItem("hl-theme", "dark"));
  const errors = [];
  if (out) fs.mkdirSync(out, { recursive: true });

  let good = 0;
  let bad = 0;
  const report = (ok, name, text) => {
    ok ? good++ : bad++;
    if (!ok || flag("verbose")) console.log(ok ? "ok  " : "BAD ", name, "-", text.replace(/\s+/g, " ").slice(0, 400));
  };

  // every exercise gets a page of its own; a few run side by side
  const run = async ([k, ex]) => {
    const p = await ctx.newPage();
    p.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
    p.on("pageerror", (e) => errors.push("PAGE " + e.message.slice(0, 500)));
    p.setDefaultTimeout(5000);
    await p.goto(`${base}/#/unit/${unit}/workbook`);
    await p.waitForSelector(".wb-card");
    const card = p.locator(".wb-card").nth(k);
    if (!(await card.locator(".wb-cardbody").count())) await card.locator(".wb-cardhead").click();
    for (const [i, it] of ex.items.entries()) {
      await card.locator(".wb-dot").nth(i).click();
      await p.waitForTimeout(120);
      const name = `${ex.id} ${i + 1}`;
      const snap = async (tag) => {
        if (!out) return;
        await card.evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
        await p.waitForTimeout(80);
        await card.screenshot({ path: path.join(out, `${unit}-${ex.id}-${i + 1}-${tag}${phone ? "-m" : ""}.png`) });
      };
      const said = async () =>
        (await card.locator(".wb-feedback, .wb-violations").allInnerTexts()).filter(Boolean).join(" | ");
      const press = (t) => card.getByRole("button", { name: t, exact: true }).first().click();
      await snap("0");
      const duo = it.kind.startsWith("duo-");
      const fig = it.kind.startsWith("fig-");
      const kind = it.kind.replace(/^(duo|fig)-/, "");
      if (kind === "open") {
        await press("עשיתי");
        report(true, name, "open");
      } else if (kind === "ear" || kind === "quiz") {
        const wrong = it.options.findIndex((_, j) => j !== it.answer);
        await card.locator(".wb-option").nth(wrong).click();
        const a = await said();
        await card.locator(".wb-option").nth(it.answer).click();
        const b = await said();
        await p.waitForTimeout(100);
        await snap("1");
        report(!a.includes("נכון!") && b.includes("נכון!"), name, `${a} // ${b}`);
      } else if (kind === "hunt") {
        const plants = [...new Set(ex.items.map((x) => x.plant).filter(Boolean)), "none"];
        const ans = duo ? mod.duoAnswer(it) : fig ? mod.figAnswer(it, book.unit) : mod.huntAnswer(it, book.unit);
        const chip = (r) => card.locator(".wb-chip").nth(plants.indexOf(r)).click();
        const tapCol = async (c) => {
          const band = card.locator(`[data-col="${c}"]`).first();
          await band.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
          const r = await band.boundingBox();
          await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
        };
        const other = plants.find((r) => r !== (it.plant ?? "none") && r !== "none");
        await tapCol(0);
        await chip(other);
        await press("בדיקה");
        const a = await said();
        if (it.plant) await tapCol(ans.chordIndex);
        await chip(it.plant ?? "none");
        await press("בדיקה");
        const b = await said();
        await p.waitForTimeout(150);
        await snap("1");
        report(!a.includes("נכון!") && b.includes("נכון!"), name, `${a} // ${b}`);
      } else if (kind === "label") {
        // in figuration only some of the columns are asked, and the arrows skip the rest
        const answers = fig ? mod.figAnswers(it) : null;
        const spans = fig && it.chords ? mod.readFig(it).span : null;
        const labels = duo ? mod.duoIntervals(it) : fig ? answers.filter((x, j) => x && !(spans && it.fixed?.includes(spans[j]))) : it.rn.trim().split(/\s+/);
        const fixed = fig ? [] : (it.fixed ?? []);
        const pal = fig && !it.chords ? mod.figPalette(answers) : (it.chords ?? it.palette).trim().split(/\s+/);
        const next = () => card.locator('.pe-key[aria-label="לתו הבא"]').click();
        const prev = card.locator('.pe-key[aria-label="לתו הקודם"]');
        const fill = async (spoil) => {
          while (await prev.isEnabled()) await prev.click();
          for (let j = 0; j < labels.length; j++) {
            if (!fixed.includes(j)) {
              const want = spoil === j ? pal.find((x) => x !== labels[j]) : labels[j];
              const b = card.locator(".pe-rn").nth(pal.indexOf(want));
              if ((await b.getAttribute("aria-checked")) !== "true") await b.click();
            }
            if (j < labels.length - 1) await next();
          }
          await press("בדיקה");
        };
        const at = labels.findIndex((_, j) => !fixed.includes(j));
        await fill(at);
        const a = await said();
        await fill(-1);
        const b = await said();
        await snap("1");
        report(!a.includes("נכון, כל") && b.includes("נכון, כל"), name, `${a} // ${b}`);
      } else if (kind === "write") {
        const staff = card.locator(".pe-staff");
        const saved = () =>
          p.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), `hl-wb-${unit}-work-${ex.id}-${i}`);
        const prev = card.locator('.pe-key[aria-label="לתו הקודם"]');
        const enter = async (vi, j, t) => {
          const want = parse(t);
          await p.keyboard.press(L[want.letter].toLowerCase());
          let got = (await saved())?.notes[vi][j];
          if (!got) throw new Error(`${name}: nothing was written for ${t} in ${V[vi]}${j + 1}: ${await card.locator(".pe-name").innerText()}`);
          for (let g = 0; g < 4 && got.octave !== want.octave; g++) {
            await p.keyboard.press(got.octave < want.octave ? "Shift+ArrowUp" : "Shift+ArrowDown");
            got = (await saved()).notes[vi][j];
          }
          if (got.alter !== want.alter) {
            if (want.alter === 0) await p.keyboard.press("0");
            else
              for (let g = 0; g < 4 && got.alter !== want.alter; g++) {
                await p.keyboard.press(got.alter < want.alter ? "#" : "-");
                got = (await saved()).notes[vi][j];
              }
          }
          got = (await saved()).notes[vi][j];
          if (got.letter !== want.letter || got.octave !== want.octave || got.alter !== want.alter)
            throw new Error(`${name}: could not enter ${t}, got ${JSON.stringify(got)}`);
        };
        // spoil the last note entered, check, repair, check
        const verify = async (vi, j, t) => {
          let a = "נכון";
          // in figuration the next note up may be just as good: go on until it is not
          for (let g = 0; g < (fig ? 9 : 1) && a.includes("נכון"); g++) {
            await staff.focus();
            await p.keyboard.press("ArrowUp");
            await press("בדיקה");
            a = await said();
          }
          await snap("1");
          await staff.focus();
          await enter(vi, j, t);
          await press("בדיקה");
          const b = await said();
          const modelBtn = card.getByRole("button", { name: "פתרון לדוגמה" });
          if (await modelBtn.count()) await modelBtn.click();
          await p.waitForTimeout(150);
          await snap("2");
          report(!a.includes("נכון") && b.includes("נכון, כל הכבוד"), name, `${a} // ${b}`);
        };
        if (duo || fig) {
          const vi = fig ? V.indexOf(it.voice) : it.above ? 0 : 1;
          const line = it.line.trim().split(/\s+/);
          const printed = fig ? mod.printedNotes(it, mod.readFig(it)) : (it.hints ?? []);
          const cells = line.map((_, j) => j).filter((j) => line[j] !== "r" && !printed.includes(j));
          await staff.focus();
          while (await prev.isEnabled()) await prev.click();
          await staff.focus();
          for (const [q, j] of cells.entries()) {
            await enter(vi, j, line[j]);
            if (q < cells.length - 1) await p.keyboard.press("ArrowRight");
          }
          const j = cells[cells.length - 1];
          await verify(vi, j, line[j]);
        } else {
          const labels = it.rn.trim().split(/\s+/);
          const n = labels.length;
          const locked = mod.lockedCells(it, n);
          const open = V.filter((_, vi) => locked[vi].some((x) => !x));
          if (it.harmony === "choose") {
            const pal = it.palette.trim().split(/\s+/);
            while (await prev.isEnabled()) await prev.click();
            for (let j = 0; j < n; j++) {
              if (!it.fixed?.includes(j)) await card.locator(".pe-rn").nth(pal.indexOf(labels[j])).click();
              if (j < n - 1) await card.locator('.pe-key[aria-label="לתו הבא"]').click();
            }
          }
          for (const v of [...open].reverse()) {
            const vi = V.indexOf(v);
            if (open.length > 1) await card.locator(".si-voice", { hasText: HE[v] }).click();
            while (await prev.isEnabled()) await prev.click();
            await staff.focus();
            const line = it.lines[v].trim().split(/\s+/);
            const cells = line.map((_, j) => j).filter((j) => it.harmony === "choose" || !locked[vi][j]);
            for (const [q, j] of cells.entries()) {
              if (!locked[vi][j]) await enter(vi, j, line[j]);
              if (q < cells.length - 1) await p.keyboard.press("ArrowRight");
            }
          }
          const v = open[0];
          const vi = V.indexOf(v);
          const j = locked[vi].lastIndexOf(false);
          await verify(vi, j, it.lines[v].trim().split(/\s+/)[j]);
        }
      }
      const wide = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (wide > 1) report(false, name, `page scrolls sideways by ${wide}px`);
    }
    await p.close();
  };
  const queue = [...book.exercises.entries()].filter(([i, ex]) => (!only || ex.id === only) && i % parts === part - 1);
  await Promise.all(
    Array.from({ length: Math.min(5, os.cpus().length + 1) }, async () => {
      while (queue.length) {
        const job = queue.shift();
        await run(job).catch((e) => report(false, job[1].id, e.message));
      }
    })
  );
  console.log(`unit ${unit}${phone ? " phone" : ""}: ${good} good, ${bad} bad`);
  if (errors.length) console.log("page errors:", [...new Set(errors)].slice(0, 5));
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  process.exitCode = bad || errors.length ? 1 : 0;
})().catch((e) => {
  console.error("FAILED", e.message.slice(0, 1500));
  process.exit(1);
});
