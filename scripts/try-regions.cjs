/* Walks through the map of regions in a browser.
   node scripts/try-regions.cjs [--base URL] [--phone] [--dark] [--out DIR] */
const { chromium } = require("playwright");
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const flag = (n) => process.argv.includes(`--${n}`);
const base = arg("base", "http://localhost:5176");
const out = arg("out", "");
let [good, bad] = [0, 0];
const check = (ok, what, more = "") => { ok ? good++ : bad++; console.log(`${ok ? "ok  " : "BAD "} ${what}${ok ? "" : ` ${more}`}`); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: flag("phone") ? { width: 375, height: 1800 } : { width: 1000, height: 1700 }, colorScheme: flag("dark") ? "dark" : "light" });
  p.on("pageerror", (e) => check(false, "page error", e.message));
  await p.goto(`${base}/#/tool/regions`);
  await p.waitForSelector(".rg-score svg");
  const shot = (name) => out && p.screenshot({ path: `${out}/${name}.png` });
  const at = (id) => p.locator(`[data-region="${id}"]`);
  const texts = () => p.locator(".rg-score svg").first().innerHTML();

  check((await p.locator(".rg-spot").count()) === 24, "twenty-four regions");
  check((await p.locator(".rg-map path").count()) === 2, "a way out and home on the first visit");
  const sizes = await p.locator(".rg-spot").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
  check(Math.min(...sizes) >= 30, "every region can be hit with a finger", String(Math.min(...sizes)));
  check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "nothing wider than the page");

  const before = await texts();
  await p.locator(".rg-way").nth(1).click();
  check((await texts()) !== before, "another door, another music");
  await at("1M").click();
  await at("9m").click();
  check((await p.locator(".rg-legs .wb-chip").count()) === 4, "three stops, four legs");
  await shot("way");
  await at("9m").click();
  check((await p.locator(".rg-legs .wb-chip").count()) === 3, "the last stop is taken back");
  await p.locator(".pn-listen .play-btn").click();
  await p.waitForTimeout(1500);
  check((await p.locator(".rg-spot.lit").count()) >= 1, "the map follows the music");
  await p.locator(".pn-listen .play-btn").click();
  await p.reload();
  await p.waitForSelector(".rg-score svg");
  check((await p.locator(".rg-legs .wb-chip").count()) === 3, "the way is kept");

  for (const home of ["-3major", "0minor", "6minor"]) {
    await p.locator(".rg-home").selectOption(home);
    if (await p.locator(".rg-legs").count()) await p.locator(".rg-legs .hz-link").click();
    const ids = await p.locator(".rg-spot:not(.ring0)").evaluateAll((els) => els.map((e) => e.dataset.region));
    let fine = 0;
    for (const id of ids) {
      await at(id).click();
      if ((await p.locator(".rg-way").count()) > 0 && (await p.locator(".rg-score svg").count())) fine++;
      await at(id).click();
    }
    check(fine === 23, `every region is reached from ${home}`, String(fine));
    check((await p.locator(".rg-empty").count()) === 1, "and the map is empty again");
  }

  await p.locator(".cp-levels").first().locator("button").nth(1).click();
  await p.locator(".wb-actions .play-btn").first().click();
  check((await p.locator(".rg-spot.lit, .rg-spot.ok").count()) === 0, "the map does not give the answer away");
  const near = await p.locator(".rg-spot.ring1").evaluateAll((els) => els.map((e) => e.dataset.region));
  for (const id of near) {
    if (await p.locator(".rg-answer.ok").count()) break;
    await at(id).click();
  }
  check((await p.locator(".rg-answer.ok").count()) === 1 && (await p.locator(".rg-score svg").count()) === 1, "found by ear, and shown in notes");
  await shot("ear");
  await p.locator(".rg-spot.ring0").focus();
  await p.keyboard.press("ArrowUp");
  check(await p.evaluate(() => document.activeElement.classList.contains("ring1")), "arrows walk on the map");
  console.log(`${good} good, ${bad} bad`);
  await b.close();
  process.exit(bad ? 1 : 0);
})();
