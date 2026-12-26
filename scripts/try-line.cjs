/* Walks the line workshop in a real browser, on a computer and on a phone.
   usage: node scripts/try-line.cjs [address] [folder for pictures] */
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.argv[2] ?? "http://localhost:5176";
const OUT = process.argv[3];
const bad = [];
const check = (name, ok, more = "") => {
  console.log(`${ok ? "ok " : "BAD"} ${name}${more ? `: ${more}` : ""}`);
  if (!ok) bad.push(name);
};

async function walk(browser, name, opts) {
  const ctx = await browser.newContext({ ...opts, acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(15000);
  page.on("pageerror", (e) => check(`${name}: page error`, false, e.message));
  page.on("console", (m) => m.type() === "error" && !/Failed to load resource|ERR_/.test(m.text()) && check(`${name}: console`, false, m.text().slice(0, 200)));
  const shot = async (id) => OUT && page.screenshot({ path: `${OUT}/${name}-${id}.png`, fullPage: true });
  const heads = () => page.$$eval(".ln-score svg .vf-notehead", (x) => x.length);
  const drawn = () => page.$eval(".ln-score svg", (x) => x.innerHTML);
  const settled = async (least = 0) => {
    await page.waitForFunction((n) => document.querySelector('.ln-score[aria-busy="false"] svg') && document.querySelectorAll(".ln-score svg .vf-notehead").length >= n, least);
    await page.waitForTimeout(300);
  };
  const progression = (id) => page.selectOption('select[aria-label="המהלך"]', id);

  await page.goto(`${BASE}/#/tool/line`);
  await settled(9);
  check(`${name}: opens with a line`, true, String(await heads()));
  await shot("1-open");
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(`${name}: nothing sticks out`, wide <= 1, String(wide));

  // a note tells its role, and offers other ways
  const count = (await page.$$(".ln-score svg .vf-stavenote")).length;
  let found = false;
  for (let i = 4; i < count && !found; i++) {
    const spot = (await page.$$(".ln-score svg .vf-stavenote"))[i];
    await spot.scrollIntoViewIfNeeded();
    const b = await spot.boundingBox();
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(100);
    found = (await page.$$(".ln-story .so-colours .wb-chip")).length > 1;
  }
  check(`${name}: a note has a story and other ways`, found, found ? (await page.textContent(".ln-story")).slice(0, 110) : "");
  await shot("2-story");
  if (found) {
    const before = await drawn();
    await page.click(".ln-story .so-colours .wb-chip");
    await page.waitForTimeout(400);
    check(`${name}: another way changes the line`, before !== (await drawn()));
    await page.click("text=לחזור לקו הקודם");
    await page.waitForTimeout(300);
  }

  // another line, another key, a longer form
  const old = await drawn();
  await page.click(".hz-go");
  await page.waitForTimeout(400);
  await settled(6);
  check(`${name}: another line`, old !== (await drawn()));
  await page.selectOption('select[aria-label="הסולם"]', { index: 3 });
  await progression("blues");
  await settled(25);
  check(`${name}: a blues`, true, String(await heads()));
  await shot("3-blues");

  // playing lights the columns
  await page.click(".so-play .play-btn");
  await page.waitForTimeout(4200);
  const lit = await page.$$eval(".ln-score svg rect[data-col]", (x) => x.filter((r) => Number(getComputedStyle(r).opacity) > 0).length);
  check(`${name}: playing lights a column`, lit > 0 && (await page.textContent(".so-play .play-btn")).includes("עצרו"), String(lit));
  await page.click(".so-play .play-btn");

  // writing by hand
  await progression("251");
  await settled(6);
  await page.click("text=דף ריק, אני כותב קו");
  await page.waitForTimeout(300);
  check(`${name}: an empty page`, (await heads()) === 0, String(await heads()));
  await shot("4-write");
  if (!opts.isMobile) {
    await page.click('.hz-durs [aria-label="רבע"]');
    await page.waitForTimeout(200);
    for (const k of ["d", "f", "a", "c"]) {
      await page.keyboard.press(k);
      await page.waitForTimeout(150);
    }
    check(`${name}: letters write notes`, (await heads()) >= 3, String(await heads()));
    await page.click("text=טריולה");
    await page.waitForTimeout(300);
    await shot("5-written");
  }
  await page.click('.ln-stage button:has-text("לקרוא")');
  await page.waitForTimeout(300);
  await shot("6-read");

  // own chords
  await progression("own");
  await page.fill("textarea", "Fm7 | Bb7 | Ebmaj7 | Q7");
  await page.waitForTimeout(700);
  check(`${name}: a word that is no chord is told`, !!(await page.$(".so-slips")));
  await page.fill("textarea", "Fm7 | Bb7alt | Ebmaj7");
  await page.waitForTimeout(900);
  await settled(9);
  await shot("7-own");
  for (const [label, ext] of [["MusicXML", "musicxml"], ["MIDI", "mid"]]) {
    const [d] = await Promise.all([page.waitForEvent("download"), page.click(`button:has-text("${label}")`)]);
    const size = fs.statSync(await d.path()).size;
    check(`${name}: ${label}`, d.suggestedFilename().endsWith(ext) && size > 200, `${d.suggestedFilename()} ${size}`);
  }
  // what was written is there after a reload
  const kept = await heads();
  await page.reload();
  await settled(1);
  check(`${name}: kept after a reload`, (await heads()) === kept, `${kept} ${await heads()}`);
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  const looks = [
    ["desk", { viewport: { width: 1180, height: 900 } }],
    ["phone", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "dark" }],
  ];
  await Promise.all(looks.map(([name, opts]) => walk(browser, name, opts).catch((e) => check(`${name}: walk`, false, e.message.slice(0, 500)))));
  await browser.close();
  console.log(bad.length ? `\n${bad.length} bad` : "\nall well");
  process.exit(bad.length ? 1 : 0);
})();
