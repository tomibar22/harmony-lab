/** Pictures of the English app beside the Hebrew one, page by page, and what of it still speaks Hebrew.
 *  Needs a built page (npm run build, npx vite preview).
 *
 *    node scripts/try-english.cjs <dir for pictures> "#/" "#/unit/01"… */
const { chromium } = require("playwright");
const [dir, ...pages] = process.argv.slice(2);
const at = process.env.AT ?? "http://localhost:4173";

(async () => {
  const browser = await chromium.launch();
  const width = Number(process.env.WIDTH ?? 1200);
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: process.env.DARK ? "dark" : "light" });
  await Promise.all(pages.map(async (p, i) => {
    const page = await ctx.newPage();
    page.on("pageerror", (e) => console.log("ERROR", p, e.message));
    await page.goto(`${at}/en/${p}`);
    await page.waitForSelector("h1");
    await page.waitForTimeout(1500);
    const said = await page.evaluate(() => {
      const out = [];
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) if (/[\u0590-\u05ff]/.test(walk.currentNode.textContent) && !walk.currentNode.parentElement.closest(".lang")) out.push(walk.currentNode.textContent.trim().slice(0, 60));
      return { out, wide: document.documentElement.scrollWidth - document.documentElement.clientWidth };
    });
    console.log(p, said.out.length ? `Hebrew ×${said.out.length}: ${[...new Set(said.out)].slice(0, 6).join(" | ")}` : "all English", said.wide > 0 ? `TOO WIDE by ${said.wide}` : "");
    await page.screenshot({ path: `${dir}/${String(i).padStart(2, "0")}${p.replace(/\W+/g, "-")}.png`, fullPage: !!process.env.FULL });
  }));
  await browser.close();
})();
