/** Goes through the motif workshop in a real browser: writes a motif by hand, composes,
 *  listens, changes places, takes files, and comes back to find everything as it was.
 *
 *    node scripts/try-motif.cjs [--phone] [--dark] [--out DIR] [--url http://localhost:5176] */
const fs = require("fs");
const { chromium } = require("playwright");

const argv = process.argv.slice(2);
const has = (n) => argv.includes(`--${n}`);
const value = (n, d) => (has(n) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const phone = has("phone");
const out = value("out", null);
const url = `${value("url", "http://localhost:5176")}/#/tool/motif`;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ acceptDownloads: true, ...(phone ? { viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true } : { viewport: { width: 1000, height: 900 } }) });
  if (has("dark")) await ctx.addInitScript(() => localStorage.setItem("hl-theme", "dark"));
  const p = await ctx.newPage();
  p.setDefaultTimeout(15000);
  const errors = [];
  let [good, bad] = [0, 0];
  const check = (ok, name, text = "") => { ok ? good++ : bad++; console.log(ok ? "ok  " : "BAD ", name, String(text).replace(/\s+/g, " ").slice(0, 200)); };
  p.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
  p.on("pageerror", (e) => errors.push("PAGE " + e.message.slice(0, 300)));
  const shot = async (name) => { if (out) { fs.mkdirSync(out, { recursive: true }); await p.screenshot({ path: `${out}/${name}${phone ? "-m" : ""}${has("dark") ? "-d" : ""}.png`, fullPage: true }); } };
  const wide = async (name) => { const by = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); check(by <= 1, `${name}: nothing sticks out`, by); };
  const chip = (box, text) => p.locator(`${box} .wb-chip`, { hasText: new RegExp(`^${text}$`) }).first();
  const compose = async () => { await p.locator(".hz-go").click(); await p.waitForSelector(".mt-map"); };
  const map = () => p.locator(".mt-cell").evaluateAll((xs) => xs.map((x) => x.getAttribute("aria-label") + [...x.children].map((c) => c.style.bottom).join()).join("|"));

  await p.goto(url);
  await p.waitForSelector(".mt-card");
  check((await p.locator(".mt-card").count()) === 11, "the family has eleven places");

  // by hand: an empty page, too few notes, then enough of them
  await chip(".hz-panel", "מוטיב חדש").click();
  check(await p.locator(".hz-go").isDisabled(), "nothing to compose from yet", await p.locator(".hz-settings .wb-actions").innerText());
  await p.locator(".hz-panel svg").first().click({ position: { x: 150, y: 50 } });
  for (const k of ["e", "g", "f", "b"]) { await p.keyboard.press(k); await p.waitForTimeout(80); }
  await p.waitForTimeout(300);
  const wrote = await p.evaluate(() => JSON.parse(localStorage.getItem("hl-motif-tool")).entry.cells.filter(([n]) => n).map(([n]) => n).join(" "));
  check(wrote.split(" ").length >= 4, "notes from the keyboard", wrote);
  check(!(await p.locator(".hz-go").isDisabled()), "now there is something to compose from");
  await p.locator(".mt-play").nth(1).click();
  await p.waitForTimeout(700);
  await p.locator(".mt-use").first().click();
  check((await p.locator(".mt-card.off").count()) === 1, "a form can be left out");
  await compose();
  check(!(await p.locator(".mt-cell").evaluateAll((xs) => xs.map((x) => x.title))).includes("היפוך"), "and it is not used");
  await p.locator(".mt-use").first().click();
  check((await p.locator(".mt-map").count()) === 0, "a change of taste clears the old pieces");

  for (const [id, length] of phone ? [["fifth", 13], ["bach", 21]] : [["fifth", 13], ["bach", 21], ["boat", 8], ["forty", 34], ["irae", 13]]) {
    await p.locator(".hz-examples").selectOption(id);
    await chip(".hz-settings", `${length} תיבות`).click();
    await compose();
    await p.waitForTimeout(400);
    const brackets = await p.locator(".hz-stage").innerText();
    check((await p.locator(".hz-idea").count()) === 4 && brackets.includes("חתך הזהב"), `${id}: three pieces`, await p.locator(".hz-idea b").allInnerTexts());
    for (const under of ["אקורדים", "אקורדים שבורים", "בלי", "קול שעונה"]) { await chip(".hz-stage", under).click(); await p.waitForTimeout(120); await wide(`${id} ${under}`); }
    await shot(id);
  }

  // a blues: the length comes with the example, the trio comes with the blues
  for (const id of phone ? ["riff"] : ["riff", "five", "night", "stairs"]) {
    await p.locator(".hz-examples").selectOption(id);
    check((await chip(".hz-settings", "בלוז, 12").getAttribute("aria-pressed")) === "true", `${id}: twelve bars are chosen`);
    await compose();
    await p.waitForTimeout(400);
    const stage = await p.locator(".hz-stage").innerText();
    check(stage.includes("שלוש שורות") && (await chip(".hz-stage", "טריו ג׳אז").getAttribute("aria-pressed")) === "true", `${id}: a blues with a trio`, await p.locator(".hz-idea").allInnerTexts());
    await wide(`${id} trio`);
    await shot(id);
    await p.locator(".mt-cell").nth(4).click();
    check((await p.locator(".hz-chord a[href*='#/jazz/']").count()) === 1, `${id}: a place in the second line`, await p.locator(".hz-chord").innerText());
  }
  await p.locator(".hz-examples").selectOption("riff");
  await chip(".hz-settings", "נשאר במקום").click();
  await compose();
  check(await p.locator(".hz-stage svg:not(.icon)").count() > 0, "the motif may stay where it is");
  await chip(".hz-stage", "סווינג").click();
  await p.locator(".hz-examples").selectOption("irae");
  check((await chip(".hz-settings", "13 תיבות").getAttribute("aria-pressed")) === "true", "and back to the golden section");
  await compose();

  // listening lights the map and the page
  await p.locator(".hz-stage .play-btn").click();
  await p.waitForFunction(() => document.querySelector(".mt-cell.on"), null, { timeout: 20000 });
  check(true, "the map follows the music");
  await p.locator(".hz-stage .play-btn").click();

  // changes in one place
  const before = await map();
  await p.locator(".mt-cell").nth(2).click();
  await p.waitForSelector(".hz-chord");
  await p.locator(".hz-chord .pe-key").first().click();
  await p.waitForTimeout(200);
  check((await map()) !== before, "a step up");
  await chip(".hz-stage", "ביטול").click();
  check((await map()) === before, "and back");
  let swapped = 0;
  for (let i = 1; i < (await p.locator(".mt-cell").count()) && swapped < 3; i++) {
    await p.locator(".mt-cell").nth(i).click();
    const swaps = p.locator('[aria-label="צורות אחרות במקום הזה"] .wb-chip');
    if (!(await swaps.count())) continue;
    const [name, was] = [await swaps.first().innerText(), await map()];
    await swaps.first().click();
    await p.waitForTimeout(150);
    check((await map()) !== was, `place ${i + 1}: ${name}`, await p.locator(".hz-chord").innerText());
    swapped++;
  }
  check(swapped > 0, "forms can be exchanged");
  const was = await map();
  await p.locator(".hz-chord .wb-chip", { hasText: "להלחין שוב" }).click();
  await p.waitForTimeout(800);
  check((await map()) !== was || (await p.locator('.hz-stage [role="status"]').count()) > 0, "a phrase composed again");
  await p.locator(".hz-stage svg:not(.icon)").first().click({ position: { x: 160, y: 60 } });
  await p.waitForSelector(".hz-chord");
  check(true, "a tap on the page opens the place", await p.locator(".hz-chord-head").innerText());
  await wide("the place");
  await shot("place");

  for (const [name, first] of [["MusicXML", "<?xml"], ["MIDI", "MThd"]]) {
    const [d] = await Promise.all([p.waitForEvent("download"), chip(".ct-files", name).click()]);
    check(fs.readFileSync(await d.path()).toString("latin1").startsWith(first), name, d.suggestedFilename());
  }
  await p.locator(".hz-idea-more").click();
  await p.waitForFunction(() => document.querySelectorAll(".hz-idea").length === 7);
  check(true, "more ideas", await p.locator(".hz-idea b").allInnerTexts());

  const kept = await p.evaluate(() => localStorage.getItem("hl-motif-tool"));
  await p.reload();
  await p.waitForSelector(".mt-card");
  check((await p.evaluate(() => localStorage.getItem("hl-motif-tool"))) === kept, "the motif waits for the next visit");
  await p.locator(".hz-link, .hz-details summary").first().click();
  await browser.close();
  check(!errors.length, "no errors", errors.join(" / "));
  console.log(`${good} good, ${bad} bad`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error("STOPPED", e.message.slice(0, 600)); process.exit(1); });
