/** Goes through a workbook of the counterpoint book in a real browser, wrong
 *  answer first and then the right one, and reports what the page said.
 *
 *    node scripts/try-counterpoint.cjs 01 [--phone] [--out DIR] [--url http://localhost:5176] */
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { chromium } = require("playwright");

const argv = process.argv.slice(2);
const unit = argv[0].padStart(2, "0");
const value = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const phone = argv.includes("--phone");
const out = value("out", null);
const base = value("url", "http://localhost:5176");
const root = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cp-"));
const store = path.join(root, "node_modules/.pnpm");
const esbuild = path.join(store, fs.readdirSync(store).find((d) => /^esbuild@/.test(d)), "node_modules/esbuild/bin/esbuild");
fs.writeFileSync(
  `${tmp}/e.ts`,
  `export * from ${JSON.stringify(path.join(root, `src/counterpoint/unit${unit}/wb${unit}data.ts`))};\nexport * from ${JSON.stringify(path.join(root, "src/counterpoint/workbook/lineLogic.ts"))};`
);
execFileSync(esbuild, [`${tmp}/e.ts`, "--bundle", "--platform=node", "--format=cjs", `--outfile=${tmp}/d.cjs`, "--log-level=error"]);
const mod = require(`${tmp}/d.cjs`);
const book = Object.values(mod).find((x) => x && x.exercises);

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(phone ? { viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true } : { viewport: { width: 1000, height: 900 } });
  if (out) fs.mkdirSync(out, { recursive: true });
  const errors = [];
  let [good, bad] = [0, 0];
  const report = (ok, name, text) => {
    ok ? good++ : bad++;
    console.log(ok ? "ok  " : "BAD ", name, "-", text.replace(/\s+/g, " ").slice(0, 260));
  };
  const run = async (ex, k) => {
    const p = await ctx.newPage();
    p.setDefaultTimeout(6000);
    p.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
    p.on("pageerror", (e) => errors.push("PAGE " + e.message.slice(0, 300)));
    await p.goto(`${base}/#/counterpoint/${unit}/workbook`);
    await p.waitForSelector(".wb-card");
    const card = p.locator(".wb-card").nth(k);
    if (!(await card.locator(".wb-cardbody").count())) await card.locator(".wb-cardhead").click();
    for (const [i, it] of ex.items.entries()) {
      const name = `${ex.id} ${i + 1}`;
      await card.locator(".wb-dot").nth(i).click();
      await p.waitForTimeout(150);
      const snap = async (tag) => out && (await card.screenshot({ path: path.join(out, `${ex.id}-${i + 1}-${tag}${phone ? "-m" : ""}.png`) }));
      const said = async () => (await card.locator(".wb-feedback, .wb-violations").allInnerTexts()).filter(Boolean).join(" | ");
      const press = (t) => card.getByRole("button", { name: t, exact: true }).first().click();
      const tap = async (c) => {
        const band = card.locator(`[data-col="${c}"]`).first();
        await band.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
        const r = await band.boundingBox();
        await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
      };
      if (it.kind === "open") {
        await press("עשיתי");
        report(true, name, "open");
        continue;
      }
      let a = "";
      if (it.kind === "line-ear") {
        const choice = (n) => card.locator(".wb-option").nth(n).click();
        await choice(it.options.findIndex((_, j) => j !== it.answer));
        a = await said();
        await snap("0");
        await choice(it.answer);
      } else if (it.kind === "line-mark") {
        const ans = mod.markAnswer(it);
        await tap(0);
        await press("בדיקה");
        a = await said();
        await tap(0);
        for (const c of ans) await tap(c);
        await press("בדיקה");
      } else if (it.kind === "line-hunt") {
        const plants = [...new Set(ex.items.map((x) => x.plant).filter(Boolean)), "none"];
        const chip = (r) => card.locator(".wb-chip").nth(plants.indexOf(r)).click();
        await tap(0);
        await chip(plants.find((r) => r !== (it.plant ?? "none") && r !== "none"));
        await press("בדיקה");
        a = await said();
        if (it.plant) await tap(mod.checkLine(it)[0].notes[0]);
        await chip(it.plant ?? "none");
        await press("בדיקה");
      } else {
        const notes = it.line.split(" ");
        const saved = () => p.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), `hl-wb-cp${unit}-work-${ex.id}-${i}`);
        const staff = card.locator(".pe-staff");
        const prev = card.locator('.pe-key[aria-label="לתו הקודם"]');
        const enter = async (j) => {
          const m = /^([A-G])(#|b|)(\d)$/.exec(notes[j]);
          const alter = { "": 0, "#": 1, b: -1 }[m[2]];
          await p.keyboard.press(m[1].toLowerCase());
          let got = (await saved())[j];
          for (let g = 0; g < 4 && got.octave !== +m[3]; g++) {
            await p.keyboard.press(got.octave < +m[3] ? "Shift+ArrowUp" : "Shift+ArrowDown");
            got = (await saved())[j];
          }
          if (got.alter !== alter) await p.keyboard.press(alter === 0 ? "0" : alter > got.alter ? "#" : "-");
          got = (await saved())[j];
          if (got.octave !== +m[3] || got.alter !== alter) throw new Error(`${name}: could not enter ${notes[j]}, got ${JSON.stringify(got)}`);
        };
        const cells = notes.map((_, j) => j).filter((j) => !it.hints?.includes(j));
        if (!it.start) await press("בדיקה"); // unfinished: the page asks for the rest
        await staff.focus();
        while (await prev.isEnabled()) await prev.click();
        await staff.focus();
        for (const [q, j] of cells.entries()) {
          await enter(j);
          if (q < cells.length - 1) await p.keyboard.press("ArrowRight");
        }
        for (let g = 0; g < 8 && (!a || a.includes("נכון")); g++) {
          await staff.focus();
          await p.keyboard.press("ArrowUp");
          await press("בדיקה");
          a = await said();
        }
        await snap("0");
        await staff.focus();
        await enter(cells[cells.length - 1]);
        await press("בדיקה");
      }
      const b = await said();
      await p.waitForTimeout(200);
      await snap("1");
      report(a !== "" && !a.includes("נכון!") && !a.includes("נכון,") && /נכון[!,]/.test(b), name, `${a} // ${b}`);
      const wide = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (wide > 1) report(false, name, `page scrolls sideways by ${wide}px`);
    }
    await p.close();
  };
  await Promise.all(book.exercises.map((ex, k) => run(ex, k).catch((e) => report(false, ex.id, e.message))));
  console.log(`counterpoint ${unit}${phone ? " phone" : ""}: ${good} good, ${bad} bad`);
  if (errors.length) console.log("page errors:", [...new Set(errors)].slice(0, 5));
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  process.exitCode = bad || errors.length ? 1 : 0;
})().catch((e) => {
  console.error("FAILED", e.message.slice(0, 1500));
  process.exit(1);
});
