// Run with Playwright and Chrome. An optional URL exercises the published build.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const assert = require("node:assert/strict");
const target = process.argv[2] || pathToFileURL(path.resolve(__dirname, "../index.html")).href;

async function check(browser) {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(7500);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(target, { waitUntil: "domcontentloaded", timeout: 25000 });
  for (const lang of ["en","de"]) {
    if(lang==="de") await page.click("#lang");
    for (const width of [320,390,768,950,1366]) {
      await page.setViewportSize({width,height:820});
      for (const [i,selector] of [".pulseWire",".volumeBar",".matchBand"].entries()) {
        await page.locator(".viewChoices button").nth(i).click();
        await page.locator(".trailArt").scrollIntoViewIfNeeded();
        await page.waitForSelector(".running "+selector, {state:"attached"});
        assert.equal(await page.locator(".viewChoices [aria-pressed=true]").count(),1);
        assert(await page.evaluate(()=>document.querySelector("#case").scrollWidth<=innerWidth));
      }
      await page.locator(".trailText button").press("Enter");
      await page.waitForSelector(".pulseWire", {state:"attached"});
      console.log(lang,width,"passed");
    }
    await page.click("#theme");
  }
  assert.deepEqual(errors, []);
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await check(browser);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
