/** The first visit over a slow line, and then no line at all: the home page still opens, with its sound and without it.
 *  Needs a built page (npm run build, npx vite preview): the service worker does not run in dev.
 *
 *    node scripts/try-offline.cjs [http://localhost:4173/] */
const { chromium } = require("playwright");
const url = process.argv[2] ?? "http://localhost:4173/";

(async () => {
  const browser = await chromium.launch();
  let bad = 0;
  for (const lost of [false, true]) {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    const net = await ctx.newCDPSession(page);
    await net.send("Network.enable");
    await net.send("Network.emulateNetworkConditions", { offline: false, latency: 250, downloadThroughput: 120e3, uploadThroughput: 50e3 });
    await page.goto(url);
    await page.waitForSelector("h1");
    await page.waitForTimeout(9000);
    const kept = await page.evaluate(async (lost) => {
      const store = await caches.open("hl");
      if (lost) for (const r of await store.keys()) if (/HeroSound/.test(r.url)) await store.delete(r);
      return (await store.keys()).length;
    }, lost);
    await page.close();
    await ctx.setOffline(true);
    const again = await ctx.newPage();
    await again.goto(url);
    await again.waitForSelector("h1");
    await again.waitForTimeout(1500);
    const silent = await again.evaluate(() => document.querySelector(".hero-play")?.disabled ?? null);
    const ok = silent === lost;
    if (!ok) bad++;
    console.log(ok ? "good" : "BAD ", lost ? "home without its sound" : "home as it was", `(${kept} files kept)`);
    await ctx.close();
  }
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
