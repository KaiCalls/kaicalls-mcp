// Renders every README image in light + dark. Usage: node assets/src/render.cjs [name]
const { chromium } = require('playwright');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const here = __dirname;
(async () => {
const out = path.resolve(here, '..');
const images = [
  { name: 'hero', width: 1280 }, { name: 'demo', width: 1100 },
  { name: 'trust-hero', width: 1280 }, { name: 'org-hero', width: 1280 },
].filter((i) => !process.argv[2] || i.name === process.argv[2]);
const browser = await chromium.launch();
for (const img of images) for (const theme of ['light', 'dark']) {
  const page = await browser.newPage({ viewport: { width: img.width, height: 600 }, deviceScaleFactor: 2 });
  await page.goto(pathToFileURL(path.join(here, `${img.name}.html`)).href, { waitUntil: 'networkidle' });
  await page.evaluate((t) => document.documentElement.classList.toggle('dark', t === 'dark'), theme);
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => ['700 20px "Space Grotesk"', '400 20px "Public Sans"', '400 20px "JetBrains Mono"'].map((f) => document.fonts.check(f)));
  const card = page.locator('.card');
  const box = await card.boundingBox();
  await card.screenshot({ path: path.join(out, `${img.name}-${theme}.png`), omitBackground: true });
  console.log(`${img.name}-${theme}.png ${box.width * 2}x${box.height * 2} fonts:${fonts}`);
  await page.close();
}
await browser.close();
})();
