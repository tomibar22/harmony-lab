/** Goes through "harmony at the piano" in a real browser: plays a progression with clicks,
 *  makes mistakes on purpose, asks for help, moves to another key, harmonizes a melody.
 *
 *    node scripts/try-piano.cjs [--phone] [--dark] [--out DIR] [--url http://localhost:5176] */
const fs = require("fs");
const { chromium } = require("playwright");

const argv = process.argv.slice(2);
const has = (n) => argv.includes(`--${n}`);
const value = (n, d) => (has(n) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const phone = has("phone");
const out = value("out", null);
const url = `${value("url", "http://localhost:5176")}/#/tool/piano`;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(phone ? { viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true } : { viewport: { width: 1000, height: 900 } });
  if (has("dark")) await ctx.addInitScript(() => localStorage.setItem("hl-theme", "dark"));
  const p = await ctx.newPage();
  p.setDefaultTimeout(12000);
  const errors = [];
  // a keyboard that is not there
  await p.addInitScript(() => {
    const input = { name: "Test Piano", state: "connected", onmidimessage: null };
    window.__send = (...data) => input.onmidimessage?.({ data: new Uint8Array(data), timeStamp: performance.now() });
    Navigator.prototype.requestMIDIAccess = () => Promise.resolve({ inputs: new Map([["1", input]]), onstatechange: null });
  });
  const strike = async (...keys) => {
    await p.evaluate((ks) => { ks.forEach((k) => window.__send(0x90, k, 90)); ks.forEach((k) => window.__send(0x80, k, 0)); }, keys);
    await p.waitForTimeout(110);
  };
  let [good, bad] = [0, 0];
  const check = (ok, name, text = "") => { ok ? good++ : bad++; console.log(ok ? "ok  " : "BAD ", name, String(text).replace(/\s+/g, " ").slice(0, 220)); };
  p.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
  p.on("pageerror", (e) => errors.push("PAGE " + e.message.slice(0, 300)));
  const shot = async (name) => { if (out) { fs.mkdirSync(out, { recursive: true }); await p.waitForTimeout(150); await p.screenshot({ path: `${out}/${name}${phone ? "-m" : ""}${has("dark") ? "-d" : ""}.png`, fullPage: true }); } };
  const wide = async (name) => { const by = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); check(by <= 1, `${name}: nothing sticks out`, by); };
  const L = '.pn-keys[aria-label="יד שמאל"]';
  const R = '.pn-keys[aria-label="יד ימין"]';
  const tap = async (hand, m) => {
    const at = p.locator(`${hand} [data-key="${m}"]`);
    const { width, height } = await at.boundingBox();
    await at.click({ position: { x: width / 2, y: height * 0.85 } });
  };
  const down = (hand) => p.locator(`${hand} .pn-key.down, ${hand} .pn-key.ok`).evaluateAll((xs) => xs.map((x) => Number(x.dataset.key)));
  const task = () => p.locator(".pn-task").innerText();
  const button = (t) => p.locator(".pn-acts button", { hasText: t }).first();
  const show = async () => { if (await button("רמז").count()) await button("רמז").click(); if (await button("הראו לי").isEnabled()) await button("הראו לי").click(); return { l: await p.locator(`${L} .show`).evaluateAll((xs) => xs.map((x) => +x.dataset.key)), r: await p.locator(`${R} .show`).evaluateAll((xs) => xs.map((x) => +x.dataset.key)) }; };
  const count = (t) => /(\d+) מתוך/.exec(t)[1];
  /** plays the way the tool shows, to the end */
  const follow = async () => {
    for (let k = 0; k < 14 && !(await p.locator(".pn-end").count()); k++) {
      const before = await task();
      const s = await show();
      const want = [...s.r, ...(await down(R))];
      for (const m of s.l) await tap(L, m);
      for (const m of want) if (!(await down(R)).includes(m) && !(await p.locator(".pn-end").count()) && (await task()) !== "") await tap(R, m);
      await p.waitForTimeout(30);
      if (!(await p.locator(".pn-end").count()) && count(await task()) === count(before)) {
        // a finger too many or two voices on one key
        const extra = await p.locator(`${R} .bad`).evaluateAll((xs) => xs.map((x) => +x.dataset.key));
        if (want.length === 2) for (const m of extra) await tap(R, m);
        await button("בדיקה").click();
        if (!(await p.locator(".pn-end").count()) && count(await task()) === count(before)) { console.log("     stuck", JSON.stringify(s), await down(R), await down(L), await task()); return 0; }
      }
    }
    return p.locator(".pn-end").count();
  };

  await p.goto(url);
  await p.waitForSelector(".pn-hands");
  await p.waitForTimeout(400);
  await shot("1-start");
  await wide("start");

  // a plain progression, clean
  for (const m of [64, 67, 72]) await tap(R, m);
  check((await task()).includes("2 מתוך 4"), "the first chord is taken by itself", await task());
  await shot("2-second");
  await tap(R, 65); await tap(R, 69);
  check((await task()).includes("3 מתוך 4"), "fingers move one at a time", await down(R));
  // parallel motion on purpose: F A C up to G B D
  for (const m of [67, 71, 74]) await tap(R, m);
  check(/מקבילות/.test(await task()), "parallels are heard", await task());
  await shot("3-parallels");
  for (const m of [62, 67, 71]) if (!(await down(R)).includes(m)) await tap(R, m);
  for (const m of await down(R)) if (![62, 67, 71].includes(m)) await tap(R, m);
  if ((await task()).includes("3 מתוך 4")) await button("בדיקה").click();
  check((await task()).includes("4 מתוך 4"), "and may be put right", await task());
  await button("רמז").click();
  check(/הבס/.test(await task()), "a hint in words", await task());
  for (const m of [64, 67, 72]) if (!(await down(R)).includes(m)) await tap(R, m);
  check((await p.locator(".pn-end").count()) === 1, "the end", await p.locator(".pn-end").innerText().catch(() => ""));
  await shot("4-end");
  check((await p.locator(".pn-spot.done").count()) === 1, "the key is marked on the wheel");
  for (const f of ["כמו פרלוד", "בס אלברטי", "ואלס"]) await p.locator(".pn-listen .wb-chip", { hasText: f }).click();
  await p.locator(".pn-listen .play-btn").click();
  await p.waitForTimeout(900);
  check((await p.locator(".pn-listen .play-btn.playing").count()) === 1, "it plays");
  await p.locator(".pn-listen .play-btn").click();
  await button("הלאה").click();
  check((await p.locator(".pn-head .hz-sub").innerText()).includes("לה מינור"), "on to the relative minor", await task());

  // by degrees only: the left hand plays too
  await p.locator(".pn-choice .cp-levels .wb-chip", { hasText: "דרגות" }).click();
  await button("בדיקה").click();
  check(/חסר הבס/.test(await task()), "asks for the bass", await task());
  await tap(L, 47);
  check((await p.locator(`${L} .bad`).count()) === 1, "a wrong bass is marked", await task());
  check(await follow(), "by degrees, with the keys that are shown", await p.locator(".pn-end").innerText().catch(() => ""));
  await shot("5-degrees");

  // the progressions may be shared out between runs that go side by side: --part 1, --part 2
  const part = Number(value("part", 0));
  const list = phone ? [["fifths", 1], ["tov", 3]] : [["deceptive", 1], ["fifths", 1], ["sus7", 1], ["v7inv", 2], ["dimsec", 1], ["tov", 2], ["torel", 1], ["ger", 1], ["moon", 0], ["bach", 1], ["lament", 3], ["folia", 1]];
  for (const [id, level] of list.filter((_, k) => !part || k % 2 === part - 1)) {
    await p.locator(".pn-what").selectOption(id);
    await p.locator(".pn-choice .cp-levels .wb-chip").nth(level).click();
    await p.waitForTimeout(150);
    await shot(`6-${id}-a`);
    check(await follow(), `${id}: to the end`, await p.locator(".pn-end").innerText().catch(() => task()));
    await shot(`6-${id}-b`);
    await wide(id);
  }

  // on a connected keyboard
  await p.locator(".pn-what").selectOption("three");
  await p.locator('.pn-spot[aria-label^="דו מז"]').click();
  await p.locator(".pn-choice .cp-levels .wb-chip").nth(2).click();
  await p.locator(".pn-pos .wb-chip").first().click();
  await p.locator(".mk-button").click();
  await p.waitForTimeout(100);
  await strike(48, 64, 67, 72);
  await strike(41);
  await strike(65, 69, 72);
  check((await task()).includes("3 מתוך 4"), "a chord at once, and a chord hand after hand", await task());
  await strike(43, 67, 71, 74);
  check(/מקבילות/.test(await task()), "parallels on the keyboard", await task());
  await p.waitForTimeout(400);
  await strike(31, 43, 62, 67, 71);
  await strike(48, 64, 67, 72);
  check((await p.locator(".pn-end").count()) === 1, "to the end, with an octave in the bass", await p.locator(".pn-end").innerText().catch(() => task()));

  // a melody
  await p.locator(".pn-what").selectOption("tune-old");
  await p.waitForTimeout(150);
  await tap(L, 43); await tap(R, 71); await tap(R, 67); await button("בדיקה").click();
  check((await task()).includes("2 מתוך 8"), "a chord under the melody is named", await task());
  await tap(L, 45); await button("בדיקה").click();
  check((await p.locator(".pn-task .bad").count()) === 1, "a stranger is refused", await task());
  await shot("7-tune");
  for (let k = 0; k < 12 && !(await p.locator(".pn-end").count()); k++) {
    await button("מה מתאים כאן?").click();
    if (k === 0) await shot("8-options");
    await p.locator(".pn-options .wb-chip").first().click();
    await button("בדיקה").click();
  }
  check((await p.locator(".pn-end").count()) === 1, "a melody to the end", await p.locator(".pn-end").innerText().catch(() => ""));
  await shot("9-tune-end");
  await wide("melody");
  await p.reload();
  await p.waitForSelector(".pn-hands");
  check((await p.locator(".pn-head h2").innerText()) === "המנון ישן", "everything is where it was left");
  check(errors.length === 0, "no errors in the console", errors.join(" | "));
  console.log(`${good} good, ${bad} bad`);
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
