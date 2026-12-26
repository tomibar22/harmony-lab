/** Goes through a unit of the twentieth-century book, of the Bartók book, of the jazz book, of the rhythm book, or of the structure book, in a real browser:
 *  every tab and lab of the lesson, then the workbook, a wrong answer first and then the right one.
 *
 *    node scripts/try-twentieth.cjs 01 [--book bartok|jazz|rhythm|structure] [--phone] [--dark] [--out DIR] [--only EXERCISE] [--still] [--lesson | --workbook] [--url http://localhost:5176] */
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { chromium } = require("playwright");

const argv = process.argv.slice(2);
const unit = argv[0].padStart(2, "0");
const has = (n) => argv.includes(`--${n}`);
const value = (n, d) => (has(n) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const phone = has("phone");
// what is played needs a quiet machine: --still leaves it for a run of its own (--only drum)
const still = process.argv.includes("--still");
const rhythm = value("book", "") === "rhythm";
const structure = value("book", "") === "structure";
const out = value("out", null);
const base = value("url", "http://localhost:5176");
const only = value("only", null);
const home = value("book", "twentieth");
const short = { twentieth: "tc", bartok: "bb", jazz: "jz", rhythm: "rh", structure: "st" }[home];
const root = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tc-"));
const store = path.join(root, "node_modules/.pnpm");
const esbuild = path.join(store, fs.readdirSync(store).find((d) => /^esbuild@/.test(d)), "node_modules/esbuild/bin/esbuild");
const src = (p) => JSON.stringify(path.join(root, "src", p));
fs.writeFileSync(
  `${tmp}/e.ts`,
  `export * from ${src(`${home}/unit${unit}/wb${unit}data.ts`)};\nexport * from ${src("twentieth/workbook/tasks.ts")};\nexport { readMusic } from ${src("twentieth/engine/music.ts")};\nexport { midiOf } from ${src("workbook/pitch.ts")};\nexport { note } from ${src("workbook/notes.ts")};${rhythm ? `\nexport * as own from ${src("rhythm/workbook/tasks.ts")};\nexport * as line from ${src("rhythm/engine/line.ts")};\nexport * as ear from ${src("rhythm/engine/judge.ts")};\nexport { sessionOf } from ${src("rhythm/Drum.tsx")};` : ""}${structure ? `\nexport * as st from ${src("structure/workbook/tasks.ts")};\nexport * as grow from ${src("structure/engine/grow.ts")};` : ""}`
);
execFileSync(esbuild, [`${tmp}/e.ts`, "--bundle", "--platform=node", "--format=cjs", `--outfile=${tmp}/d.cjs`, "--jsx=automatic", "--define:import.meta.glob=Object", "--log-level=error"]);
const mod = require(`${tmp}/d.cjs`);
const book = Object.values(mod).find((x) => x && x.exercises);
const tag = `${phone ? "-m" : ""}${has("dark") ? "-d" : ""}`;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(phone ? { viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true } : { viewport: { width: 1000, height: 900 } });
  if (has("dark")) await ctx.addInitScript(() => localStorage.setItem("hl-theme", "dark"));
  if (out) fs.mkdirSync(out, { recursive: true });
  const errors = [];
  let [good, bad] = [0, 0];
  const report = (ok, name, text) => {
    ok ? good++ : bad++;
    if (!ok || has("verbose")) console.log(ok ? "ok  " : "BAD ", name, "-", text.replace(/\s+/g, " ").slice(0, 260));
  };
  const open = async (hash) => {
    const p = await ctx.newPage();
    p.setDefaultTimeout(15000);
    p.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
    p.on("pageerror", (e) => errors.push("PAGE " + e.message.slice(0, 300)));
    await p.goto(`${base}/#/${home}/${hash}`);
    return p;
  };
  const wide = async (p, name) => {
    const by = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (by > 1) report(false, name, `page scrolls sideways by ${by}px`);
  };

  const lesson = async () => {
    const p = await open(unit);
    await p.waitForSelector(".lesson-section");
    await p.addStyleTag({ content: ".reveal{opacity:1!important;transform:none!important;transition:none!important}" });
    await p.waitForTimeout(600);
    const widgets = p.locator(".lesson-section .widget:not(.drill)");
    const n = await widgets.count();
    for (let i = 0; i < n; i++) {
      const w = widgets.nth(i);
      const tabs = w.locator("[role=tab]");
      const k = Math.max(1, await tabs.count());
      for (let t = 0; t < k; t++) {
        if (await tabs.count()) await tabs.nth(t).click();
        await p.waitForTimeout(120);
        const col = w.locator("[data-col]").first();
        if (await col.count()) await col.click({ force: true }).catch(() => {});
        const cut = await w.evaluate((e) => { const b = e.querySelector(".w-body"); return b ? b.scrollWidth - b.clientWidth : 0; });
        if (cut > 2) report(false, `widget ${i + 1} tab ${t + 1}`, `cut by ${cut}px`);
        else report(true, `widget ${i + 1} tab ${t + 1}`, "drawn");
        if (out) await w.screenshot({ path: path.join(out, `${unit}-w${i + 1}-${t + 1}${tag}.png`) });
        // a groove has other shapes: the ring and the staff
        const shapes = w.locator(".rh-beatview > .cp-levels [role=radio]");
        for (let k = 1; k < (await shapes.count()); k++) {
          await shapes.nth(k).click();
          await p.waitForTimeout(80);
          const by = await w.evaluate((e) => { const b = e.querySelector(".w-body"); return b.scrollWidth - b.clientWidth; });
          if (by > 2) report(false, `widget ${i + 1} tab ${t + 1} shape ${k + 1}`, `cut by ${by}px`);
          if (out) await w.screenshot({ path: path.join(out, `${unit}-w${i + 1}-${t + 1}-${k}${tag}.png`) });
        }
      }
    }
    await wide(p, "lesson");
    if (out) {
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.screenshot({ path: path.join(out, `${unit}-page${tag}.png`), fullPage: true });
    }
    await p.close();
  };

  const run = async (ex, k, one = null) => {
    const p = await open(`${unit}/workbook`);
    await p.waitForSelector(".wb-card");
    const card = p.locator(".wb-card").nth(k);
    if (!(await card.locator(".wb-cardbody").count())) await card.locator(".wb-cardhead").click();
    for (const [i, it] of ex.items.entries()) {
      const name = `${ex.id} ${i + 1}`;
      // what is played takes its own time, so each has a page of its own
      if (one === null ? it.kind === "drum" : one !== i) continue;
      if (await card.locator(".wb-dot").count()) await card.locator(".wb-dot").nth(i).click();
      await p.waitForTimeout(150);
      const snap = async (when) => out && (await card.screenshot({ path: path.join(out, `${unit}-${ex.id}-${i + 1}-${when}${tag}.png`) }));
      const said = async () => (await card.locator(".wb-feedback, .wb-violations").allInnerTexts()).filter(Boolean).join(" | ");
      const press = (t) => card.getByRole("button", { name: t, exact: true }).first().click();
      const settle = () => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))));
      const tap = async (c) => {
        const band = card.locator(`[data-col="${c}"]`).first();
        await band.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
        const r = await band.boundingBox();
        await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
        await settle();
      };
      let a = "";
      if (it.kind === "open") {
        await snap("0");
        await press("עשיתי");
        report(true, name, "open");
        continue;
      }
      if (it.kind === "keys") {
        const { given, model } = mod.keysNotes(it);
        const key = (m) => card.locator(`[data-midi="${m}"]`).click({ position: { x: 6, y: [1, 3, 6, 8, 10].includes(m % 12) ? 10 : 120 } });
        const g = given.map(mod.midiOf);
        const want = model.map(mod.midiOf).filter((m) => !g.includes(m));
        const all = await card.locator("[data-midi]").evaluateAll((l) => l.map((e) => +e.dataset.midi));
        const wrong = all.find((m) => !g.includes(m) && !want.includes(m) && mod.checkKeys(it, [...g, m].sort((x, y) => x - y)).length);
        await key(wrong);
        await press("בדיקה");
        a = await said();
        await key(wrong);
        for (const m of want) await key(m);
        await press("בדיקה");
      } else if (it.kind === "write") {
        const r = mod.readMusic(it);
        const start = mod.startOf(it);
        const staff = card.locator(".pe-staff");
        const saved = () => p.evaluate((x) => JSON.parse(localStorage.getItem(x) ?? "null")?.notes, `hl-wb-${short}${unit}-work-${ex.id}-${i}`);
        const NAMES = { s: "עליון", a: "שני", t: "שלישי", b: "בס" };
        await press("בדיקה");
        await snap("0");
        const type = async (v, j, want) => {
          await staff.focus();
          await p.keyboard.press("CDEFGAB"[want.letter].toLowerCase());
          await settle();
          let got = (await saved())[v][j];
          for (let g = 0; g < 5 && got.octave !== want.octave; g++) {
            await p.keyboard.press(got.octave < want.octave ? "Shift+ArrowUp" : "Shift+ArrowDown");
            await settle();
            got = (await saved())[v][j];
          }
          for (let g = 0; g < 4 && got.alter !== want.alter; g++) {
            await p.keyboard.press(want.alter === 0 ? "0" : want.alter > got.alter ? "#" : "-");
            await settle();
            got = (await saved())[v][j];
          }
          if (got.octave !== want.octave || got.alter !== want.alter || got.letter !== want.letter) throw new Error(`${name}: could not enter ${JSON.stringify(want)}, got ${JSON.stringify(got)}`);
        };
        const prev = card.locator('.pe-key[aria-label="לתו הקודם"]');
        let [lastV, lastJ] = [0, 0];
        for (const vn of it.open) {
          const v = r.names.indexOf(vn);
          if (it.open.length > 1) await card.getByRole("button", { name: NAMES[vn], exact: true }).first().click();
          await staff.focus();
          while (await prev.isEnabled()) await prev.click();
          let first = true;
          for (let j = 0; j < start[v].length; j++) {
            if (start[v][j] || r.voices[v].notes[j].rest) continue;
            await staff.focus();
            if (!first) await p.keyboard.press("ArrowRight");
            first = false;
            await type(v, j, r.voices[v].notes[j].p);
            [lastV, lastJ] = [v, j];
          }
        }
        for (let g = 0; g < 6 && (!a || a.includes("נכון")); g++) {
          await staff.focus();
          await p.keyboard.press(g % 2 ? "#" : "ArrowUp");
          await settle();
          await press("בדיקה");
          a = await said();
        }
        await snap("1");
        await type(lastV, lastJ, r.voices[lastV].notes[lastJ].p);
        await press("בדיקה");
      } else if (it.kind === "label" || it.kind === "name") {
        const item = it.kind === "name" ? mod.st.asLabel(it) : it;
        const want = mod.labelAnswer(item).flatMap((x, c) => (x && !it.fixed?.includes(c) ? [[c, x]] : []));
        const choose = async (c, x) => {
          await tap(c);
          await card.locator(".pe-rn").nth(item.palette.indexOf(x)).click();
        };
        await snap("0");
        for (const [j, [c, x]] of want.entries()) await choose(c, j ? x : item.palette.find((y) => y !== x));
        await press("בדיקה");
        a = await said();
        await choose(...want[0]);
        await press("בדיקה");
      } else if (it.kind === "tap") {
        const ans = mod.tapAnswer(it);
        const n = mod.readMusic(it).onsets.length;
        const wrong = Array.from({ length: n }, (_, c) => c).find((c) => !ans.includes(c));
        await tap(wrong);
        await press("בדיקה");
        a = await said();
        await tap(wrong);
        for (const c of ans) await tap(c);
        await press("בדיקה");
      } else if (it.kind === "peel") {
        const ans = mod.st.peelAnswer(it);
        const notes = mod.st.voiceOf(it);
        const wrong = notes.find((n) => !ans.includes(n.n) && !(it.free ?? []).includes(n.n));
        await tap(wrong.col);
        await press("בדיקה");
        a = await said();
        await snap("0");
        await tap(wrong.col);
        for (const n of ans) await tap(notes[n].col);
        await press("בדיקה");
      } else if (it.kind === "grow") {
        const { moves } = mod.grow.wayTo(it.seed, it.need);
        a = await said();
        await snap("0");
        for (const { i, op } of moves) {
          const cols = JSON.parse(await card.locator(".st-grow").getAttribute("data-cols"));
          await tap(cols[i]);
          await card.locator(`[data-op="${op}"]`).click();
          await settle();
        }
      } else if (it.kind === "hunt") {
        const plants = [...new Set(ex.items.map((x) => x.plant).filter(Boolean)), "none"];
        const chip = (r) => card.locator(".wb-chip").nth(plants.indexOf(r)).click();
        await tap(0);
        await chip(it.plant ? "none" : plants[0]);
        await press("בדיקה");
        a = await said();
        await snap("0");
        if (it.plant && mod.huntAnswer(it).cols.length) await tap(mod.huntAnswer(it).cols[0]);
        await chip(it.plant ?? "none");
        await press("בדיקה");
      } else if (it.kind === "build") {
        const { own, line } = mod;
        const role = typeof it.play === "string" ? "play" : it.hand ? "left" : "right";
        const [start, model] = [line.signsOf(it.start), line.signsOf(own.modelOf(it))];
        const cell = (c) => card.locator(`button.rh-cell[data-role="${role}"][data-cell="${c}"]`).first().click();
        await snap("0");
        await press("בדיקה");
        a = await said();
        for (let c = 0; c < model.length; c++) {
          const turns = it.low ? [".", "x", "o"] : [".", "x"];
          const n = (turns.indexOf(model[c]) - turns.indexOf(start[c]) + turns.length) % turns.length;
          for (let k = 0; k < n; k++) await cell(c);
        }
        await press("בדיקה");
      } else if (it.kind === "spot") {
        const role = typeof it.play === "string" ? "play" : "right";
        const cell = (c) => card.locator(`button.rh-cell[data-role="${role}"][data-cell="${c}"]`).first().click();
        const ans = mod.own.spotAnswer(it);
        const wrong = "cells" in it.find ? [0, 1, 2, 3, 4, 5].find((c) => !ans.includes(c)) : mod.line.hits(mod.line.linesOf(it)[0]).find((c) => !ans.includes(c));
        await cell(wrong);
        await press("בדיקה");
        a = await said();
        await cell(wrong);
        for (const c of ans) await cell(c);
        await press("בדיקה");
      } else if (it.kind === "slip") {
        const role = typeof it.play === "string" ? "play" : "right";
        const cell = (c) => card.locator(`button.rh-cell[data-role="${role}"][data-cell="${c}"]`).first().click();
        const names = mod.own.slipOptions(ex.items);
        const chip = (r) => card.locator(".wb-chip").nth(names.indexOf(r)).click();
        await cell(0);
        await chip(it.plant ? "none" : names[0]);
        await press("בדיקה");
        a = await said();
        await snap("0");
        if (it.plant) await cell(mod.own.slipAnswer(it).cells[0]);
        await chip(it.plant ?? "none");
        await press("בדיקה");
      } else if (it.kind === "drum") {
        const beat = mod.own.beatOf(it);
        const session = it.session ?? mod.sessionOf(beat);
        const targets = mod.ear.targetsOf(beat, session.bars).map(({ t, hand }) => ({ t, hand }));
        const [spb, bar, second] = [60 / mod.line.bpmOf(beat), mod.line.barOf(beat), mod.line.countOf(beat)[1]];
        await snap("0");
        await press("ספירה, ומתחילים");
        const place = card.locator(".rh-play");
        await place.waitFor();
        // the second number of the count tells when the first downbeat comes
        const mid = place.evaluate((el, { targets, spb, bar, second }) => new Promise((done, fail) => {
          const text = () => (el.querySelector(".rh-phase") ?? el.querySelector(".rh-pad")).textContent.trim();
          const look = () => {
            if (text() !== "2") return requestAnimationFrame(look);
            const zero = performance.now() + (bar - second) * spb * 1000;
            const last = targets[targets.length - 1].t * spb * 1000 + zero;
            for (const { t, hand } of targets) setTimeout(() => window.dispatchEvent(new KeyboardEvent("keydown", { code: hand ? "KeyF" : "KeyJ", bubbles: true, cancelable: true })), Math.max(0, zero + t * spb * 1000 - performance.now()));
            setTimeout(done, last - performance.now());
          };
          setTimeout(() => fail(new Error("no count was seen")), 60000);
          look();
        }), { targets, spb, bar, second });
        await p.waitForTimeout(((bar + bar / 2) * spb) * 1000 + 400);
        await snap("1");
        await mid;
        await card.locator(".rh-verdict").waitFor({ timeout: 20000 });
        a = "(played)";
      } else {
        const choice = (j) => card.locator(".wb-option").nth(j).click();
        await snap("0");
        await choice(it.answer ? 0 : 1);
        a = await said();
        await choice(it.answer);
      }
      const b = (await said()) + (it.kind === "drum" ? ` ${await card.locator(".rh-verdict").innerText()}` : "");
      await p.waitForTimeout(200);
      await snap("2");
      report(a !== "" && !a.includes("נכון!") && !a.includes("נכון,") && /נכון[!,]/.test(b), name, `${a} // ${b}`);
      await wide(p, name);
    }
    await p.close();
  };
  const jobs = [];
  if (!has("workbook") && !only) jobs.push(lesson().catch((e) => report(false, "lesson", e.message)));
  if (!has("lesson")) book.exercises.forEach((ex, k) => (!only || ex.id === only) && [null, ...ex.items.flatMap((it, i) => (it.kind === "drum" && !still ? [i] : []))].forEach((one) => jobs.push(run(ex, k, one).catch((e) => report(false, ex.id, e.message)))));
  await Promise.all(jobs);
  console.log(`${home} ${unit}${tag}: ${good} good, ${bad} bad`);
  if (errors.length) console.log("page errors:", [...new Set(errors)].slice(0, 5));
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  process.exitCode = bad || errors.length ? 1 : 0;
})().catch((e) => {
  console.error("FAILED", e.message.slice(0, 1500));
  process.exit(1);
});
