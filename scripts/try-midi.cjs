/** Plays a pretended piano keyboard into every kind of staff the app has, and
 *  reports what was written. Needs Playwright and a running dev server.
 *
 *    node scripts/try-midi.cjs [--phone] [--dark] [--out DIR] [--url http://localhost:5176] */
const { chromium } = require("playwright");
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const value = (n, d) => (flag(n) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const base = value("url", "http://localhost:5176");
const out = value("out", null);

let bad = 0;
const check = (name, ok, more = "") => {
  if (!ok) bad += 1;
  console.log(`${ok ? "ok " : "BAD"} ${name}${more ? ` · ${more}` : ""}`);
};

/** What the page is given instead of the real thing. */
const fake = (mode) => {
  if (mode === "none") {
    delete Navigator.prototype.requestMIDIAccess;
    return;
  }
  const input = { name: "Test Piano", state: "connected", onmidimessage: null };
  const access = { inputs: new Map(mode === "empty" ? [] : [["1", input]]), onstatechange: null };
  window.__plug = () => { access.inputs.set("1", input); access.onstatechange?.({}); };
  window.__unplug = () => { input.state = "disconnected"; access.onstatechange?.({}); };
  window.__send = (...data) => input.onmidimessage?.({ data: new Uint8Array(data) });
  Navigator.prototype.requestMIDIAccess = () => (mode === "deny" ? Promise.reject(new Error("no")) : Promise.resolve(access));
};

(async () => {
  const b = await chromium.launch();
  const open = async (address, mode = "piano") => {
    const p = await b.newPage({ viewport: flag("phone") ? { width: 375, height: 800 } : { width: 1100, height: 900 }, colorScheme: flag("dark") ? "dark" : "light" });
    p.on("pageerror", (e) => check(`${address}: ${e.message}`, false));
    await p.addInitScript(fake, mode);
    await p.goto(`${base}/${address}`);
    return p;
  };
  /** keys struck together, let go, and time to be written */
  const strike = async (p, ...keys) => {
    await p.evaluate((ks) => ks.forEach((k) => window.__send(0x90, k, 90)), keys);
    await p.waitForTimeout(90);
    await p.evaluate((ks) => ks.forEach((k) => window.__send(0x80, k, 0)), keys);
    await p.waitForTimeout(110);
  };
  const shot = async (loc, name) => out && loc.screenshot({ path: `${out}/${name}.png` });
  const line = (p, store, get) => p.evaluate(([s, g]) => JSON.stringify(new Function("x", `return ${g}`)(JSON.parse(localStorage.getItem(s)))), [store, get]);

  /* ---- the workshops ---- */
  const walkCounterpoint = async () => {
    const p = await open("#/tool/counterpoint");
    await p.waitForSelector(".hz-panel");
    await p.getByRole("button", { name: "מנגינה עם קצב" }).click();
    await p.getByRole("button", { name: "מנגינה חדשה" }).click();
    await p.locator(".hz-panel .mk-button").click();
    await p.waitForSelector(".mk-panel");
    check("the keyboard is named", (await p.locator(".mk-panel").innerText()).includes("Test Piano"));
    for (const k of [48, 50, 52, 54, 55]) await strike(p, k);
    const got = () => line(p, "hl-counterpoint-tool", "x.entry.cells.filter((c) => c[0]).map((c) => c[0]).join(' ')");
    check("a line, note after note", (await got()) === '"C3 D3 E3 F#3 G3"', await got());
    await p.locator(".mk-rename").first().waitFor({ state: "detached", timeout: 500 }).catch(() => undefined);
    await strike(p, 56);
    check("the other name is offered", (await p.locator(".mk-rename").count()) === 1, await p.locator(".mk-rename").innerText().catch(() => ""));
    const was = await got();
    await p.locator(".mk-rename").click();
    check("and taken", (await got()) !== was, `${was} → ${await got()}`);
    // an arrow picks a note, and playing writes over it
    await p.keyboard.press("Tab");
    await p.locator(".hz-panel .pe-key[aria-label='לתו הקודם']").click();
    await strike(p, 53);
    check("a picked note is written over", (await got()).includes("F3"), await got());
    await shot(p.locator(".hz-panel"), "midi-composer");
    await p.getByRole("button", { name: "ניתוק" }).click();
    const last = await got();
    await strike(p, 60);
    check("after disconnecting nothing is written", (await got()) === last);
    await p.close();
  };
  const walkHarmonizer = async () => {
    const p = await open("#/tool/harmonizer", "empty");
    await p.waitForSelector(".hz-panel");
    await p.locator(".hz-panel .mk-button").click();
    check("no keyboard yet: it says so", (await p.locator(".mk-panel").innerText()).includes("לא נמצאו"));
    await p.evaluate(() => window.__plug());
    await p.waitForTimeout(100);
    check("a keyboard that comes later is found", (await p.locator(".mk-panel").innerText()).includes("Test Piano"));
    const n = () => p.evaluate(() => { const x = JSON.parse(Object.entries(localStorage).find(([k]) => /harmoni/.test(k))[1]); return JSON.stringify(x).length; });
    const before = await n();
    await strike(p, 67);
    check("it writes there as well", (await n()) !== before);
    await p.evaluate(() => window.__unplug());
    await p.waitForTimeout(80);
    check("pulling the cable is noticed", (await p.locator(".mk-panel").innerText()).includes("לא נמצאו"));
    await p.close();
  };

  /* ---- the workbooks ---- */
  const heads = (host) => host.locator("svg .vf-notehead").count();
  /** Opens the exercises one after another until one has what we look for. */
  const find = async (p, what) => {
    await p.waitForSelector(".wb-card, .pe", { timeout: 8000 });
    const cards = await p.locator(".wb-card").count();
    for (let k = 0; k < cards; k++) {
      const card = p.locator(".wb-card").nth(k);
      if (!(await card.locator(".wb-cardbody").count())) await card.locator(".wb-cardhead").click();
      await p.waitForTimeout(120);
      const dots = await card.locator(".wb-dot").count();
      for (let i = 0; i < Math.max(1, Math.min(dots, 4)); i++) {
        if (dots) await card.locator(".wb-dot").nth(i).click();
        await p.waitForTimeout(80);
        if (await card.locator(what).count()) return;
      }
    }
    throw new Error(`nothing like ${what}`);
  };
  const walkStaff = async (address) => {
    const p = await open(address);
    await find(p, ".staff-input:not(.satb-input)");
    const place = p.locator(".staff-input:not(.satb-input)").first();
    await place.scrollIntoViewIfNeeded();
    await place.locator(".mk-button").click();
    const before = await heads(place);
    await strike(p, 60);
    await strike(p, 62);
    check(`${address}: the slots fill one by one`, (await heads(place)) > before, `${before} → ${await heads(place)}`);
    await shot(place, "midi-staff");
    await p.close();
  };
  const walkSatb = async (address) => {
    const p = await open(address);
    await find(p, ".satb-input");
    const place = p.locator(".satb-input").first();
    await place.scrollIntoViewIfNeeded();
    await place.locator(".mk-button").click();
    await strike(p, 48, 55, 64, 72);
    check(`${address}: four keys are a chord in four voices`, (await place.locator(".si-voice.filled").count()) === 4);
    await shot(place, "midi-satb");
    await p.close();
  };
  const walkPassage = async (address) => {
    const p = await open(address);
    await find(p, ".pe-voices");
    const place = p.locator(".pe", { has: p.locator(".pe-voices") }).first();
    await place.scrollIntoViewIfNeeded();
    const voices = await place.locator(".pe-voices .si-voice").count();
    await place.locator(".mk-button").click();
    const filled = () => place.locator("svg .vf-notehead").count();
    const before = await filled();
    const chord = [49, 56, 61, 73].slice(4 - voices);
    await strike(p, ...chord);
    const one = await filled();
    await shot(place, "midi-passage-1");
    await strike(p, ...chord.map((x) => x + 2));
    const two = await filled();
    check(`${address}: a chord in ${voices} voices, and the next one after it`, one === before + voices && two > one, `${before} → ${one} → ${two}`);
    await shot(place, "midi-passage");
    check("nothing is pushed out of the page", (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0);
    await p.close();
  };

  const walkLine = async (address) => {
    const p = await open(address);
    await find(p, ".pe .mk-button");
    const place = p.locator(".pe").first();
    await place.scrollIntoViewIfNeeded();
    await place.locator(".mk-button").click();
    const before = await heads(place);
    await strike(p, 60);
    await strike(p, 62);
    check(`${address}: two notes of a line`, (await heads(place)) === before + 2, `${before} → ${await heads(place)}`);
    await p.close();
  };

  /* ---- where it cannot work ---- */
  const walkWithout = async () => {
    const p = await open("#/tool/counterpoint", "none");
    await p.waitForSelector(".hz-panel");
    check("no trace of it where the browser cannot listen", (await p.locator(".mk-button").count()) === 0);
    await p.close();
    const q = await open("#/tool/counterpoint", "deny");
    await q.waitForSelector(".hz-panel");
    await q.locator(".mk-button").first().click();
    await q.waitForTimeout(100);
    check("a refusal is explained", (await q.locator(".mk-panel").innerText()).includes("חסם"));
    await q.close();
  };

  const guard = (f) => f.catch((e) => check(String(e.message).split("\n")[0], false));
  await Promise.all([
    guard(walkCounterpoint()),
    guard(walkHarmonizer()),
    guard(walkWithout()),
  ]);
  await Promise.all([
    guard(walkStaff("#/unit/01/workbook")),
    guard(walkSatb("#/unit/06/workbook")),
    guard(walkPassage("#/unit/07/workbook")),
  ]);
  await Promise.all([
    guard(walkLine("#/counterpoint/02/workbook")),
    guard(walkLine("#/twentieth/08/workbook")),
    guard(walkPassage("#/unit/20/workbook")),
  ]);
  await b.close();
  console.log(bad ? `${bad} bad` : "all well");
  process.exit(bad ? 1 : 0);
})();
