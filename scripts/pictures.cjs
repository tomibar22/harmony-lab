/* Draws the picture that a shared link shows, and the icons of the installed app.
   With a built page up (npm run build, npx vite preview), which has both languages:  node scripts/pictures.cjs */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "public");
const base = process.argv[2] || "http://localhost:4173";
(async () => {
  const b = await chromium.launch();
  const svg = fs.readFileSync(path.join(OUT, "icon.svg"), "utf8").replace(/rx="\d+"/, 'rx="0"');
  for (const [name, size] of [["icon-192.png", 192], ["icon-512.png", 512], ["apple-touch-icon.png", 180]]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent(`<body style="margin:0">${svg}</body>`);
    await p.screenshot({ path: path.join(OUT, name) });
    await p.close();
  }
  for (const [door, name] of [["/#/", "share.png"], ["/en/#/", "share-en.png"]]) {
    const p = await b.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light" });
    await p.goto(base + door);
    await p.waitForSelector(".hm-staff");
    await p.addStyleTag({ content: ".hero{height:630px;box-sizing:border-box;padding-top:120px!important}.hero-foot,.topbar{visibility:hidden}.hero h1{font-size:118px!important}.hero-words p{font-size:27px!important}.hero-line{margin-top:44px!important}" });
    await p.waitForTimeout(800);
    await p.screenshot({ path: path.join(OUT, name) });
    await p.close();
  }
  await b.close();
})();
