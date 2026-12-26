/* Walks through the solo piano tool in a browser.
   node scripts/try-solo.cjs [--base URL] [--phone] [--dark] [--out DIR] */
const { chromium } = require("playwright");
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const flag = (n) => process.argv.includes(`--${n}`);
const base = arg("base", "http://localhost:5176");
const out = arg("out", "");
let [good, bad] = [0, 0];
const check = (ok, what, more = "") => { ok ? good++ : bad++; console.log(`${ok ? "ok  " : "BAD "} ${what}${ok ? "" : ` ${more}`}`); };

const main = async () => {
  const b = await chromium.launch();
  const phone = flag("phone");
  const p = await b.newPage({ viewport: phone ? { width: 375, height: 760 } : { width: 1000, height: 900 }, colorScheme: flag("dark") ? "dark" : "light" });
  p.setDefaultTimeout(4000);
  p.on("pageerror", (e) => check(false, "page error", e.message));
  p.on("console", (m) => m.type() === "error" && !/net::|404/.test(m.text()) && check(false, "console error", m.text().slice(0, 200)));
  await p.goto(`${base}/#/tool/solo`);
  await p.waitForSelector(".so-score svg");
  const shot = (name) => out && p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  const chart = async () => (await p.locator(".so-sym").allTextContents()).join(" ");
  const key = () => p.locator(".so-head .hz-sub").textContent();
  const styles = p.locator(".so-styles button");
  const narrow = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const midis = () => p.locator(".so-score svg").first().innerHTML();

  check((await chart()) === "Dm7 G7 Cmaj7 Cmaj7", "the first progression", await chart());
  check(await narrow(), "nothing wider than the page");
  await shot("first");
  let last = "";
  for (let i = 0; i < 7; i++) {
    await styles.nth(i).click();
    await p.waitForTimeout(120);
    const now = await midis();
    check(now !== last && now.length > 2000, `style ${await styles.nth(i).textContent()} is written`);
    check(await narrow(), "and fits the page");
    last = now;
    await shot(`style-${i}`);
  }
  await p.locator(".so-options .hz-link").click();
  await p.waitForTimeout(100);
  check((await midis()) !== last, "another line");

  await p.locator(".so-sym").nth(1).click();
  check(/3=|B=3|F=7/.test(await p.locator(".so-story").textContent()), "a chord tells its notes");
  const note1 = p.locator('.so-score rect[data-col="1"]');
  await note1.scrollIntoViewIfNeeded();
  const box = await note1.boundingBox();
  await p.mouse.click(box.x + box.width / 2, box.y + box.height * 0.8);
  check((await p.locator(".so-cell").count()) === 1, "a note of the bass tells why it is there");
  await shot("story");

  // twelve keys, one after the other
  await p.locator(".so-play .cp-levels button").nth(2).click();
  await p.locator(".so-play input").fill("220");
  await p.locator(".so-play .play-btn").click();
  const heard = new Set();
  for (let i = 0; i < 28; i++) { heard.add(await key()); await p.waitForTimeout(500); }
  check(heard.size >= 3, "the key moves on by itself", [...heard].join());
  check((await p.locator(".so-sym.now").count()) === 1, "the chart follows");
  check((await p.locator(".so-keys .pn-key.down, .so-keys .pn-key.lock").count()) > 0, "the keys follow");
  await p.locator(".so-play .play-btn").click();
  await p.waitForTimeout(200);
  check((await key()) === "דו מז'ור", "and home again after a stop", await key());

  // every progression in every style
  const roads = await p.locator(".so-what option").evaluateAll((els) => els.map((e) => e.value));
  let fine = 0;
  for (const [i, id] of roads.entries()) {
    await p.locator(".so-what").selectOption(id);
    await styles.nth(i % 7).click();
    if ((await p.locator(".so-score svg").count()) && (await narrow())) fine++;
    if (["rhythm", "saints", "blues"].includes(id)) await shot(`road-${id}`);
  }
  check(fine === roads.length, "every progression is drawn", `${fine}/${roads.length}`);

  // one's own
  await p.locator(".so-new").click();
  check((await p.locator(".so-stage").count()) === 0, "an empty progression has no score");
  await shot("empty");
  await p.locator(".so-idea").nth(1).click();
  await p.locator(".so-idea").first().click();
  check((await chart()) === "Dm7 G7 Cmaj7", "two ideas make a progression", await chart());
  const area = p.locator(".so-type textarea");
  await area.fill("Cm7 F7 | Bb^7 | Am7b5 D7b9 | Gm6");
  check((await chart()) === "Cm7 F7 B♭maj7 Am7♭5 D7♭9 Gm6", "typed text becomes chords", await chart());
  check(/סול מינור/.test(await key()), "and finds its key", await key());
  await area.fill("Cm7 F7 | Bbmaj7 zz");
  check(/zz/.test(await p.locator(".so-slips").textContent()), "a slip is told");
  await area.fill("Cm7 F7 | Bbmaj7");
  await p.locator(".so-sym").nth(2).click();
  check((await p.locator(".so-change").count()) === 1, "a chord can be changed");
  await p.locator(".so-kinds button").nth(2).click();
  check((await chart()) === "Cm7 F7 B♭7", "its kind", await chart());
  await p.locator(".so-roots button").nth(5).click();
  await p.locator(".so-change .wb-chip", { hasText: "לחלק" }).click();
  check((await p.locator(".so-sym").count()) === 4, "a bar is shared");
  await p.locator(".so-change .wb-chip", { hasText: "לשכפל" }).click();
  check((await p.locator(".so-bar").count()) === 3, "a bar is doubled");
  await p.locator(".so-change .wb-chip", { hasText: "למחוק" }).click();
  await shot("editor");
  for (let i = 0; i < 5; i++) await p.locator(".so-foot .wb-chip").first().click();
  check((await chart()) === "Cm7 F7 B♭maj7", "and everything is taken back", await chart());
  await p.locator(".so-name").fill("בדיקה");
  const sizes = await p.locator(".so-sym, .so-roots button, .so-kinds button").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return Math.min(r.width, r.height); }));
  check(Math.min(...sizes) >= 28, "everything in the editor can be hit with a finger", String(Math.min(...sizes)));
  const before = await chart();
  await p.reload();
  await p.waitForSelector(".so-score svg");
  check((await chart()) === before && (await p.locator(".so-what option").first().textContent()) === "בדיקה", "it is kept");
  await p.goto(`${base}/#/tool/solo?k=-3M&n=From&c=Fm7_Bb7|Ebmaj7`);
  await p.waitForTimeout(300);
  check((await chart()) === "Fm7 B♭7 E♭maj7" && !(await p.evaluate(() => location.hash)).includes("?"), "a link opens a progression", await chart());

  // playing it
  await p.locator(".cp-tabs button").nth(1).click();
  const press = async (strip, name) => p.locator(`.so-hands .pn-keys`).nth(strip).locator(`[data-key="${name}"]`).click();
  check((await p.locator(".pn-task").count()) === 1, "a first chord is asked for");
  const whites = await p.locator(".so-hands .pn-keys").nth(1).locator(".pn-key.white").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
  check(Math.min(...whites) >= 19, "the keys have room for a finger", String(Math.min(...whites)));
  for (let step = 0; step < 3; step++) {
    await p.locator(".pn-acts button", { hasText: "רמז" }).click();
    await p.locator(".pn-acts button", { hasText: "הראו לי" }).click();
    if (step === 0 && out) await p.screenshot({ path: `${out}/practice.png` });
    for (let k = 0; k < 8; k++) {
      const show = p.locator(".so-hands .pn-key.show");
      if (!(await show.count())) break;
      await show.first().click();
      await p.waitForTimeout(40);
    }
  }
  check((await p.locator(".pn-end").count()) === 1, "following the gold keys leads to the end");
  await shot("done");
  await p.locator(".pn-acts .play-btn").first().click();
  check((await chart()) === "B♭m7 E♭7 A♭maj7", "and on to the next key", await chart());
  await press(0, 46);
  await press(0, 45);
  check(/אחר/.test(await p.locator(".pn-task p").textContent()), "a wrong bass is heard");
  console.log(`\n${good} fine, ${bad} not`);
  await b.close();
  process.exit(bad ? 1 : 0);
};
main().catch((e) => { console.log("BAD ", String(e).slice(0, 300)); process.exit(1); });
